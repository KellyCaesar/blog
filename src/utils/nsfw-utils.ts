import type { UserSubjectCollection } from "@/types/bangumi";
import type { NsfwMode } from "@/types/nsfw";

// Bangumi 的内容分级标签。
// 注：ecchi 属打码边缘，这里一并拦截。
const NSFW_KEYWORDS = [
	"Hentai",
	"Ecchi",
	"えっち",
	"エッチ",
	"NSFW",
	"R18",
	"R-18",
	"18禁",
	"黄油",
	"卖肉",
	"成人",
	"成人向け",
	"エロ",
];

export function isBangumiNsfw(item: UserSubjectCollection): boolean {
	if (item.subject?.nsfw === true) return true; // 原生布尔（首选）
	const names = [
		...(item.tags ?? []),
		...(item.subject?.tags ?? []).map((t) => t.name),
	];
	return names.some((n) => NSFW_KEYWORDS.includes(n)); // 标签回退
}

// mode === "hide" 时过滤掉 NSFW 条目
export function filterNsfw<T>(
	items: T[],
	mode: NsfwMode,
	isNsfw: (x: T) => boolean,
): T[] {
	return mode === "hide" ? items.filter((x) => !isNsfw(x)) : items;
}
