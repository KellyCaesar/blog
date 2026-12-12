// 页面级交互模块的全局初始化
//
// Swup 导航后新页面 HTML 中的 is:inline 脚本不会执行（SwupScriptsPlugin 在
// 本项目环境下未生效），导致 mg-tabs / music-cards 等页面内
// tab 交互在从其他页面导航过来时点击无响应。
//
// 因此所有页面级 tab 初始化统一注册在全局模块脚本（Layout.astro）中，
// 通过 astro:page-load / swup:contentReplaced / DOMContentLoaded 事件
// 在每次页面切换后执行，与新页面的 DOM 根节点（#swup-container）绑定。

import type {
	MusicSourceData as MusicData,
	MusicSourceTrack as MusicTrack,
} from "./music-source";
// 统一 meting 解析逻辑在 src/utils/music-source.ts(纯函数模块),
// 本文件只保留页面绑定 / 高亮 / 缓存等 DOM 交互部分
import { resolveMusicPlaylist } from "./music-source";

type MusicManager = {
	setPlaylist: (playlist: MusicTrack[]) => void;
	playTrackByIndex: (index: number) => void;
	getState: () => {
		playlist: MusicTrack[];
		currentIndex: number;
		track: MusicTrack | null;
		isPlaying: boolean;
	};
};

const TAB_ACTIVE_CLASSES = [
	"bg-[var(--card-bg)]",
	"dark:bg-[var(--btn-regular-bg)]",
	"text-[var(--primary)]",
	"shadow-sm",
];
const TAB_INACTIVE_CLASSES = [
	"text-[var(--content-meta)]",
	"hover:text-[var(--deep-text)]",
	"hover:bg-[var(--btn-card-bg-hover)]",
];
// 防重复绑定：mg-tab 通过 clone 去重，无全局状态；
// music manager 的事件监听需要全局标记避免累积
let musicListenersAttached = false;

// 本页激活的播放列表引用（playMusicByIndex 在 setPlaylist 前记录）。
// 全局播放器切换到其他歌单（如本地歌单）时引用不同，据此避免误更新本页高亮
let activeResolvedPlaylist: MusicTrack[] | null = null;

// 激活数据的内容指纹，与 activeResolvedPlaylist 配对做解析缓存命中判断
let activeDataKey = "";

// 正在播放的专辑 key（影视页整专播放），用于专辑卡片高亮；单曲播放时为空
let activeAlbumKey = "";

// 页面注入数据可携带的专辑子列表（albums[key] = 该专辑可播曲目）
// 与"播放全部"的起播索引（跳过歌单开头不可播的曲目，保持行号对齐）
interface PageMusicData extends MusicData {
	albums?: Record<string, MusicTrack[]>;
	firstPlayable?: number;
}

function initMgTabs(root: HTMLElement): void {
	const tabButtons = root.querySelectorAll<HTMLElement>(".mg-tab");
	if (tabButtons.length === 0) return;
	// 只用真正的 section 容器，避免误伤 filter / 分页按钮上的 data-section
	const sections = root.querySelectorAll<HTMLElement>(".mg-section");

	// clone 后重新绑定，避免 Swup 多事件触发导致 listener 累积
	tabButtons.forEach((btn) => {
		const clone = btn.cloneNode(true) as HTMLElement;
		btn.parentNode?.replaceChild(clone, btn);
	});

	root.querySelectorAll<HTMLElement>(".mg-tab").forEach((btn) => {
		btn.addEventListener("click", () => {
			const target = btn.dataset.tab;
			root.querySelectorAll<HTMLElement>(".mg-tab").forEach((b) => {
				b.classList.remove(...TAB_ACTIVE_CLASSES);
				b.classList.add(...TAB_INACTIVE_CLASSES);
			});
			btn.classList.remove(...TAB_INACTIVE_CLASSES);
			btn.classList.add(...TAB_ACTIVE_CLASSES);
			sections.forEach((section) => {
				section.classList.toggle("hidden", section.dataset.section !== target);
			});
		});
	});
}

// ============ 音乐卡片（影视和音乐页） ============

function getMgr(): MusicManager | undefined {
	return (window as unknown as { __fireflyMusic?: MusicManager })
		.__fireflyMusic;
}

function clearPlayingUI(): void {
	document
		.querySelectorAll<HTMLElement>(".music-card.playing, .mg-track.playing")
		.forEach((el) => {
			el.classList.remove("playing");
		});
}

// 高亮当前播放:曲目行按歌单索引匹配(data-track-index),防重名误亮;
// 单曲卡片优先按歌单索引(data-playlist-index)匹配,无索引才按曲名兜底;
// 整专播放按专辑 key(data-album)匹配
function updatePlayingUI(): void {
	const mgr = getMgr();
	if (!mgr || !isActivePlaylist()) {
		clearPlayingUI();
		return;
	}
	const state = mgr.getState();
	const idx = state.currentIndex;
	document
		.querySelectorAll<HTMLElement>(".mg-track[data-track-index]")
		.forEach((row) => {
			row.classList.toggle(
				"playing",
				Number.parseInt(row.dataset.trackIndex || "-1", 10) === idx,
			);
		});
	const track = state.track;
	document.querySelectorAll<HTMLElement>(".music-card").forEach((card) => {
		const albumKey = card.dataset.album || "";
		let match = false;
		if (activeAlbumKey) {
			match = albumKey === activeAlbumKey;
		} else if (track?.name) {
			const pi = Number.parseInt(card.dataset.playlistIndex || "-1", 10);
			if (pi >= 0) {
				match = pi === idx;
			} else {
				match = card.querySelector(".music-title")?.textContent === track.name;
			}
		}
		card.classList.toggle("playing", match);
	});
}

// 播放任一源数据中的曲目：缓存命中跳过重解析与 setPlaylist；
// 单曲/详情页入口统一走这里
async function playSource(source: PageMusicData, index: number): Promise<void> {
	const mgr = getMgr();
	if (!mgr) {
		console.warn("[MoviesGamesMusic] Music manager not found");
		return;
	}
	// 注：activeAlbumKey 由入口管理——playAlbum 设置、playMusicByIndex 清空，
	// 这里不重置,否则专辑卡整专播放的高亮会被立即清除
	const dataKey = JSON.stringify(source);
	let resolved: MusicTrack[];
	if (
		activeDataKey === dataKey &&
		activeResolvedPlaylist !== null &&
		mgr.getState().playlist === activeResolvedPlaylist
	) {
		// 缓存命中：跳过重解析与 setPlaylist，直接切歌或切换暂停
		resolved = activeResolvedPlaylist;
	} else {
		resolved = await resolveMusicPlaylist(source);
		activeDataKey = dataKey;
		activeResolvedPlaylist = resolved;
		mgr.setPlaylist(resolved);
	}
	if (index >= 0 && index < resolved.length) {
		mgr.playTrackByIndex(index);
	}
}

async function playMusicByIndex(data: MusicData, index: number): Promise<void> {
	activeAlbumKey = ""; // 单曲/曲目行播放：退出整专卡片高亮
	await playSource(data, index);
}

// 影视页整专播放：albums[key] 为该专辑可播曲目列表
async function playAlbum(data: PageMusicData, albumKey: string): Promise<void> {
	const album = data.albums?.[albumKey];
	if (!album || album.length === 0) return;
	const mgr = getMgr();
	if (!mgr) return;
	activeAlbumKey = albumKey;
	await playSource({ ...data, playlist: album }, 0);
}

function initMusicCards(root: HTMLElement, data: PageMusicData): void {
	const section = root.querySelector('[data-section="music"]');
	if (!section) return;

	section
		.querySelectorAll<HTMLElement>('.music-card[data-has-audio="1"]')
		.forEach((card) => {
			const clone = card.cloneNode(true) as HTMLElement;
			card.parentNode?.replaceChild(clone, card);
		});

	section
		.querySelectorAll<HTMLElement>('.music-card[data-has-audio="1"]')
		.forEach((card) => {
			card.addEventListener("click", (e) => {
				// 只有显式播放按钮触发播放；卡片主体点击放行外层链接进详情页
				if (!(e.target as HTMLElement).closest(".music-play-btn")) return;
				e.preventDefault();
				// 阻止冒泡到外层 <a>，避免 swup 在 document 层拦截点击触发导航
				e.stopPropagation();
				const albumKey = card.dataset.album;
				if (albumKey) {
					void playAlbum(data, albumKey);
					return;
				}
				const idx = Number.parseInt(card.dataset.playlistIndex || "-1", 10);
				if (idx >= 0) {
					void playMusicByIndex(data, idx);
				}
			});
		});
}

// 详情页"播放全部"按钮
function initPlayAllButton(root: HTMLElement, data: PageMusicData): void {
	const btn = root.querySelector<HTMLElement>(
		".mg-playall-btn[data-mg-playall]",
	);
	if (!btn) return;
	const clone = btn.cloneNode(true) as HTMLElement;
	btn.parentNode?.replaceChild(clone, btn);
	clone.addEventListener("click", () => {
		// 歌单与行号对齐、可能以不可播曲目开头：从首个可播曲目起播
		const startIndex =
			typeof data.firstPlayable === "number" && data.firstPlayable >= 0
				? data.firstPlayable
				: 0;
		void playMusicByIndex(data, startIndex);
	});
}

function initDetailTracklist(root: HTMLElement, data: MusicData): void {
	const rows = root.querySelectorAll<HTMLElement>(
		".mg-track[data-track-index]",
	);
	if (rows.length === 0) return;

	rows.forEach((row) => {
		const clone = row.cloneNode(true) as HTMLElement;
		row.parentNode?.replaceChild(clone, row);
	});

	root
		.querySelectorAll<HTMLElement>(".mg-track[data-track-index]")
		.forEach((row) => {
			row.addEventListener("click", (e) => {
				// 配置了外链的曲目由链接自身处理跳转
				if ((e.target as HTMLElement).closest("a")) return;
				const idx = Number.parseInt(row.dataset.trackIndex || "-1", 10);
				if (idx >= 0) {
					void playMusicByIndex(data, idx);
				}
			});
		});
}

function isActivePlaylist(): boolean {
	const mgr = getMgr();
	return (
		activeResolvedPlaylist !== null &&
		mgr !== undefined &&
		mgr.getState().playlist === activeResolvedPlaylist
	);
}

function listenToPlayState(): void {
	if (musicListenersAttached) return;
	musicListenersAttached = true;

	// 高亮统一由事件驱动：点击、切歌、自动播完下一首都经过 fm:track
	window.addEventListener("fm:track", () => {
		updatePlayingUI();
	});

	window.addEventListener("fm:play-state", (event) => {
		if (!isActivePlaylist()) {
			clearPlayingUI();
			return;
		}
		const isPlaying = (event as CustomEvent<{ isPlaying?: boolean }>).detail
			?.isPlaying;
		if (isPlaying === true) {
			// 暂停后恢复：从播放器当前状态还原高亮
			updatePlayingUI();
		} else if (isPlaying === false) {
			clearPlayingUI();
		}
	});
}

function getMusicData(
	root: HTMLElement,
	selector = "#mg-music-data",
): PageMusicData | null {
	const el = root.querySelector<HTMLElement>(selector);
	if (!el) return null;
	try {
		return JSON.parse(el.textContent || "{}") as PageMusicData;
	} catch {
		return null;
	}
}

/**
 * 页面级 tab 交互初始化入口。
 * 由 Layout.astro 在 DOMContentLoaded / astro:page-load / swup:contentReplaced
 * 时调用，自动检测当前页面包含的交互模块并初始化。
 */
export function initPageTabs(): void {
	const root = document.getElementById("swup-container");
	if (!root) return;

	const hasMgTabs = root.querySelector(".mg-tab") !== null;
	const hasMusic = root.querySelector(".music-card") !== null;
	const hasDetailTracklist =
		root.querySelector(".mg-track[data-track-index]") !== null;

	if (hasMgTabs) initMgTabs(root);
	if (hasMusic) {
		const data = getMusicData(root);
		if (data) {
			initMusicCards(root, data);
			listenToPlayState();
		}
	}
	if (hasDetailTracklist) {
		const data = getMusicData(root, "#mg-detail-music-data");
		if (data) {
			initDetailTracklist(root, data);
			initPlayAllButton(root, data);
			listenToPlayState();
		}
	}
}
