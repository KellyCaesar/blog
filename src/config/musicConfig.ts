import type { MusicPlayerConfig } from "../types/musicConfig";

// 音乐播放器配置
export const musicPlayerConfig: MusicPlayerConfig = {
	// 是否在导航栏显示音乐播放器入口
	showInNavbar: true,
	showOnHomepage: true,

	// 是否在侧边栏显示音乐播放器组件
	showInSidebar: false,

	// 使用方式："meting" 使用 Meting API，"local" 使用本地音乐列表
	mode: "local",

	// 默认音量 (0-1)
	volume: 0.7,

	// 播放模式：'list'=列表循环, 'one'=单曲循环, 'random'=随机播放
	playMode: "list",

	// 是否显启用歌词
	showLyrics: true,

	// 是否启用底部悬浮歌词（桌面端为三行歌词，移动端为一行歌词，播放时显示允许手动关闭，重新播放后会再次展示）
	showFloatingLyrics: true,

	// Meting API 配置
	meting: {
		// Meting API 地址(主源)
		// mikus.ink 返回完整版直链且 CORS 放行,作为首选;
		// 不可用时自动降级到下面的自建实例
		api: "https://meting.mikus.ink/api?server=:server&type=:type&id=:id",
		// 音乐平台：netease=网易云音乐, tencent=QQ音乐, kugou=酷狗音乐
		server: "netease",
		// 类型：song=单曲, playlist=歌单, album=专辑, search=搜索, artist=艺术家
		type: "playlist",
		// 歌单/专辑/单曲 ID 或搜索关键词
		id: "3778678",
		// 认证 token（可选）
		auth: "",
		// 备用 API 配置：主源不可用时按顺序降级——先自建 meting-api
		// (腾讯云 124.221.153.114,经 Cloudflare Tunnel 暴露为 meting.kinley7.cn;其响应
		// 已带 CORS 头,跨域可直接使用),
		// 再到 injahow/moeyao 公共实例(HTTPS 且 CORS 放行,直链可能为试听版)
		fallbackApis: [
			"https://meting.kinley7.cn/api?server=:server&type=:type&id=:id",
			"https://api.injahow.cn/meting/?server=:server&type=:type&id=:id",
			"https://api.moeyao.cn/meting/?server=:server&type=:type&id=:id",
		],
	},

	// 本地音乐配置（当 mode 为 'local' 时使用）
	// 1. 支持传入歌词文件的路径
	// lrc: "/assets/music/lrc/使一颗心免于哀伤-哼唱.lrc",
	// 2. 或者直接填入歌词字符串内容
	// lrc: "[00:00.00]歌词内容...",
	local: {
		playlist: [
			{
				name: "失眠的人",
				artist: "曾沛慈",
				url: "/assets/music/曾沛慈 - 失眠的人.mp3",
				cover: "/assets/music/cover/cover.jpg",
				lrc: "/assets/music/lyrics/曾沛慈 - 失眠的人.lrc",
			},
			{
				name: "下周同样时间",
				artist: "曾沛慈",
				url: "/assets/music/曾沛慈 - 下周同样时间.mp3",
				cover: "/assets/music/cover/cover.jpg",
				lrc: "/assets/music/lyrics/曾沛慈 - 下周同样时间.lrc",
			},
		],
	},
};
