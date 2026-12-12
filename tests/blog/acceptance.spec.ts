import { expect, type Page, test } from "@playwright/test";

let hasPosts = false;
const tocFixture = process.env.BLOG_TEST_TOC_FIXTURE;
const query = "下周同样时间";
const resultLink = '#search-panel a[href="/TV-albums/"]';

async function ready(page: Page, route = "/"): Promise<void> {
	await page.goto(route);
	await expect(
		page
			.locator("astro-island")
			.filter({ has: page.locator("#search-input-desktop") }),
	).not.toHaveAttribute("ssr", "");
}

test.beforeAll(async ({ request }) => {
	const response = await request.get("/api/allPostMeta.json");
	expect(response.ok()).toBeTruthy();
	const posts = await response.json();
	expect(Array.isArray(posts)).toBe(true);
	hasPosts = posts.length > 0;
	const expected = process.env.BLOG_TEST_HAS_POSTS;
	if (expected !== undefined) expect(hasPosts).toBe(expected === "true");
});

test("公开内容入口、恢复栏目与草稿边界", async ({ page, request }) => {
	await ready(page);
	await expect(page.locator('#navbar a[href="/posts/"]')).toHaveCount(1);
	await expect(page.locator(".ed-action--solid")).toHaveAttribute(
		"href",
		hasPosts ? "/posts/" : "/about/",
	);
	await expect(page.locator(".ed-home")).not.toContainText("1970");
	await expect(page.locator(".ed-home")).not.toContainText("Firefly Wiki Link");
	for (const icon of await page.locator(".ed-portal__icon svg").all()) {
		await expect(icon.locator("path")).not.toHaveCount(0);
	}
	for (const route of [
		"/books/",
		"/dynamic/",
		"/moments/",
		"/moments/gallery/",
		"/moments/notebooks/",
		"/moments/guestbook/",
		"/guestbook/",
		"/api/dynamic.json",
	]) {
		expect((await request.get(route)).status(), route).toBe(200);
	}
	for (const route of [
		"/gallery/encrypted-test/",
		"/gallery/firefly-2026/",
		"/gallery/firefly-2026/cover.avif",
		"/gallery/firefly-2026/urls.txt",
		"/gallery/encrypted-test/urls.txt",
		"/moments/gallery/encrypted-test/",
		"/moments/gallery/firefly-2026/",
		"/life/routines/",
		"/projects/",
		"/dynamic/comments/",
	]) {
		expect((await request.get(route)).status(), route).toBe(404);
	}
	await page.goto("/posts/");
	if (!hasPosts)
		await expect(page.locator("#swup-container")).toContainText("文章整理中");
	expect((await request.get("/rss.xml")).ok()).toBeTruthy();
	expect((await request.get("/atom.xml")).ok()).toBeTruthy();
});

test("桌面首次查询、无结果和清空", async ({ page }) => {
	await page.route("**/pagefind/pagefind.js*", async (route) => {
		await new Promise((resolve) => setTimeout(resolve, 650));
		await route.continue();
	});
	await ready(page, "/TV-albums/");
	const input = page.locator("#search-input-desktop");
	await input.fill(query);
	await expect(page.locator("#search-panel")).toContainText("正在搜索");
	await expect(page.locator(resultLink)).toBeVisible();
	await input.fill("zxqv948_no_matching_document");
	await expect(page.locator("#search-panel")).toContainText("找不到相关结果");
	await input.fill("");
	await expect(page.locator("#search-panel")).toHaveAttribute(
		"aria-hidden",
		"true",
	);
	await input.fill(query);
	await expect(page.locator(resultLink)).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(input).toBeFocused();
	await expect(page.locator("#search-panel")).toHaveAttribute(
		"aria-hidden",
		"true",
	);
});

test("加载失败后重试仍执行当前关键词", async ({ page }) => {
	await page.route("**/pagefind/pagefind.js*", (route) => route.abort());
	await ready(page, "/TV-albums/");
	await page.locator("#search-input-desktop").fill(query);
	await expect(page.locator("#search-panel")).toContainText("搜索暂时不可用");
	await page.unroute("**/pagefind/pagefind.js*");
	await page
		.locator("#search-panel")
		.getByRole("button", { name: "重试搜索" })
		.click();
	await expect(page.locator(resultLink)).toBeVisible();
});

test("慢查询不能覆盖新查询，关闭后不能重开", async ({ page }) => {
	await ready(page, "/TV-albums/");
	await page.evaluate(() => {
		window.pagefind = {
			search: async (text: string) => {
				await new Promise((resolve) =>
					setTimeout(resolve, text === "slow" ? 900 : 10),
				);
				return {
					results: [
						{
							data: async () => ({
								url: "/about/",
								meta: { title: text },
								excerpt: text,
							}),
						},
					],
				};
			},
		};
	});
	const input = page.locator("#search-input-desktop");
	await input.fill("slow");
	await page.waitForTimeout(400);
	await input.fill("new");
	await expect(page.locator("#search-panel a").first()).toContainText("new");
	await page.waitForTimeout(1000);
	await expect(page.locator("#search-panel a").first()).not.toContainText(
		"slow",
	);
	await input.fill("slow");
	await page.waitForTimeout(400);
	await input.fill("");
	await page.waitForTimeout(1000);
	await expect(page.locator("#search-panel")).toHaveAttribute(
		"aria-hidden",
		"true",
	);
});

test("手机搜索聚焦与父级链接", async ({ page }, testInfo) => {
	await page.setViewportSize({ width: 390, height: 850 });
	await ready(page);
	await expect(page.locator("[data-navbar-search-control]")).toBeHidden();
	await ready(page, "/TV-albums/");
	await page.locator("#search-switch").click();
	await expect(page.locator("#search-input-mobile")).toBeFocused();
	await expect(page.locator("#search-panel")).toContainText("请输入搜索关键词");
	await page.locator("#search-input-mobile").fill(query);
	await expect(page.locator(resultLink)).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(page.locator("#search-switch")).toBeFocused();
	await ready(page);
	await page.locator("#nav-menu-switch").click();
	await expect(page.locator(".mobile-menu-close")).toBeFocused();
	await page.keyboard.press("Shift+Tab");
	await expect(
		page.locator("#nav-menu-panel [data-mobile-dropdown-trigger]").last(),
	).toBeFocused();
	await page.keyboard.press("Tab");
	await expect(page.locator(".mobile-menu-close")).toBeFocused();
	const parent = page.locator(
		`#nav-menu-panel .mobile-menu-parent > a[href="${hasPosts ? "/posts/" : "/books/"}"]`,
	);
	const row = parent.locator("..");
	await row.locator("button").click();
	await expect(row.locator("button")).toHaveAttribute("aria-expanded", "true");
	await page.screenshot({
		path: testInfo.outputPath("mobile-menu.png"),
		fullPage: true,
	});
	await parent.click();
	await expect(page).toHaveURL(
		new RegExp(`${hasPosts ? "/posts/" : "/books/"}$`),
	);
	await expect(page.locator("#nav-menu-panel")).toHaveAttribute(
		"aria-hidden",
		"true",
	);
	await expect(page.locator("body")).not.toHaveClass(/menu-open/);
	await page.locator("#nav-menu-switch").click();
	await page.keyboard.press("Escape");
	await expect(page.locator("#nav-menu-switch")).toBeFocused();
	await expect(page.locator("body")).not.toHaveClass(/menu-open/);
});

test("响应式、主题、Swup 往返及唯一播放器", async ({ page }, testInfo) => {
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await ready(page);
	for (const width of [320, 390, 768, 1024, 1440]) {
		await page.setViewportSize({ width, height: 950 });
		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth <= innerWidth,
			),
			String(width),
		).toBeTruthy();
		expect(
			await page
				.locator(".ed-portals")
				.evaluate(
					(el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
				),
		).toBe(width >= 1280 ? 4 : width >= 768 ? 3 : 2);
		for (const selector of [".ed-portal__title", ".ed-portal__desc"]) {
			for (const node of await page.locator(selector).all()) {
				expect(
					await node.evaluate((el) => el.scrollWidth <= el.clientWidth),
					`${width}: ${selector}`,
				).toBe(true);
			}
		}
	}
	await page.screenshot({
		path: testInfo.outputPath("desktop.png"),
		fullPage: true,
	});
	await page.evaluate(() => document.documentElement.classList.add("dark"));
	await page.screenshot({
		path: testInfo.outputPath("dark.png"),
		fullPage: true,
	});
	await page.evaluate(() => document.documentElement.classList.remove("dark"));
	await page.emulateMedia({ reducedMotion: "reduce" });
	await expect(page.locator(".ed-hero__title")).toHaveCSS(
		"animation-name",
		"none",
	);
	await page.evaluate(() =>
		Reflect.set(window, "blogVerificationMarker", true),
	);
	await page.locator(".ed-action--solid").click();
	await expect(page).toHaveURL(
		new RegExp(`${hasPosts ? "/posts/" : "/about/"}$`),
	);
	expect(
		await page.evaluate(() => Reflect.get(window, "blogVerificationMarker")),
	).toBe(true);
	await page.goBack();
	await expect(page.locator(".ed-home")).toBeVisible();
	await expect(page.locator(".ed-portal__icon path").first()).toBeAttached();
	await page.goForward();
	await expect(page.locator(".ed-home")).toHaveCount(0);
	await expect(page.locator("audio")).toHaveCount(1);
	expect(errors).toEqual([]);
	await page.setViewportSize({ width: 390, height: 850 });
	await page.goto("/");
	await page.screenshot({
		path: testInfo.outputPath("mobile.png"),
		fullPage: true,
	});
});

test("本地封面、单一标题与无目录空列", async ({ page }) => {
	await ready(page, "/TV-albums/");
	await expect(page.locator("h1")).toHaveCount(1);
	await expect(page.locator('img[src*="doubanio.com"]')).toHaveCount(0);
	for (const route of ["congmingzhen", "xianzai-bushi-chugui-de-wenti"]) {
		await page.goto(`/bangumi/real/${route}/`);
		await page.locator(".mg-cover-img").scrollIntoViewIfNeeded();
		await expect
			.poll(() =>
				page
					.locator(".mg-cover-img")
					.evaluate(
						(img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
					),
			)
			.toBe(true);
		await expect(page.locator("h1")).toHaveCount(1);
	}
	await page.goto("/bangumi/music/xiazhou-tongyang-shijian/");
	if (
		(await page.locator("#swup-container").getAttribute("data-has-toc")) ===
		"false"
	) {
		await expect(page.locator("#left-sidebar")).toBeHidden();
	}
	if (tocFixture) {
		await page.goto(tocFixture);
		await expect(page.locator("#sidebar-toc")).toBeVisible();
		await expect(page.locator("#sidebar-toc")).toContainText("验收章节");
	}
});

test("切页取消迟到查询，滚动后搜索可用", async ({ page }) => {
	await ready(page, "/TV-albums/");
	await page.evaluate(() => {
		window.pagefind = {
			search: async () => {
				await new Promise((resolve) => setTimeout(resolve, 900));
				return {
					results: [
						{
							data: async () => ({
								url: "/about/",
								meta: { title: "迟到结果" },
								excerpt: "迟到结果",
							}),
						},
					],
				};
			},
		};
	});
	await page.locator("#search-input-desktop").fill("slow");
	await page.waitForTimeout(400);
	await page.locator('#life-nav-wrapper a[href="/changelog/"]').click();
	await expect(page).toHaveURL(/\/changelog\/$/);
	await page.waitForTimeout(1000);
	await expect(page.locator("#search-panel")).toHaveAttribute(
		"aria-hidden",
		"true",
	);
	await expect(page.locator("audio")).toHaveCount(1);
	await page.setViewportSize({ width: 1440, height: 600 });
	await page.goto("/TV-albums/");
	await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
	await page.waitForTimeout(500);
	await expect(page.locator("#navbar")).toHaveClass(/navbar-compact/);
	await page.mouse.wheel(0, -60);
	await expect(page.locator("#navbar-wrapper")).not.toHaveClass(/navbar-hidden/);
	await page.locator(".navbar-seg--right").hover();
	const input = page.locator("#search-input-desktop");
	await input.click();
	await page.keyboard.type(query);
	await expect(page.locator(resultLink)).toBeVisible();
});

test("文章视图切换保留公共页头、空状态和偏好", async ({ page }) => {
	await ready(page, "/posts/");
	await expect(page.locator("h1")).toHaveCount(1);
	await expect(page.locator(".content-header__title")).toBeVisible();
	await page.locator('[data-post-index-view="visual"]').click();
	await expect(page.locator('[data-post-index-panel="visual"]')).toBeVisible();
	await expect(page.locator('[data-post-index-panel="list"]')).toBeHidden();
	if (hasPosts) await expect(page.locator(".post-index-card").first()).toBeVisible();
	else await expect(page.locator('[data-post-index-panel="visual"]')).toContainText("文章整理中");
	await page.reload();
	await expect(page.locator('[data-post-index-view="visual"]')).toHaveAttribute("aria-pressed", "true");
	await page.locator('[data-post-index-view="list"]').click();
	await expect(page.locator('[data-post-index-panel="list"]')).toBeVisible();
	if (!hasPosts) await expect(page.locator('[data-post-index-panel="list"]')).toContainText("文章整理中");
});

test("搜索入口按页面切换并清理查询", async ({ page }) => {
	await ready(page);
	await expect(page.locator("[data-navbar-search-control]")).toBeHidden();
	await ready(page, "/TV-albums/");
	await expect(page.locator("[data-navbar-search-control]")).toBeVisible();
	await page.locator("#search-input-desktop").fill(query);
	await expect(page.locator(resultLink)).toBeVisible();
	await page.locator('#navbar a[href="/"]').first().click();
	await expect(page.locator(".ed-home")).toBeVisible();
	await expect(page.locator("[data-navbar-search-control]")).toBeHidden();
	await expect(page.locator("#search-panel")).toHaveAttribute("aria-hidden", "true");
	await expect(page.locator("#search-input-desktop")).toHaveValue("");
});

test("内页窄屏、明暗主题和键盘焦点", async ({ page }, testInfo) => {
	test.setTimeout(60000);
	for (const route of [
		"/about/",
		"/booknav/",
		"/TV-albums/",
		"/posts/",
		"/changelog/",
		"/bangumi/real/congmingzhen/",
		"/books/",
		"/dynamic/",
		"/moments/",
		"/moments/gallery/",
		"/moments/notebooks/",
		"/moments/guestbook/",
	]) {
		await ready(page, route);
		await expect(page.locator("h1")).toHaveCount(1);
		for (const width of [320, 390, 768, 1024, 1440]) {
			await page.setViewportSize({ width, height: 950 });
			for (const dark of [false, true]) {
				await page.evaluate(
					(enabled) =>
						document.documentElement.classList.toggle("dark", enabled),
					dark,
				);
				expect(
					await page.evaluate(
						() => document.documentElement.scrollWidth <= innerWidth,
					),
					`${route} ${width} dark=${dark}`,
				).toBe(true);
			}
		}
		await expect(page.locator("audio")).toHaveCount(1);
	}
	await ready(page, "/TV-albums/");
	await page.setViewportSize({ width: 1440, height: 1000 });
	await page.screenshot({
		path: testInfo.outputPath("records-desktop.png"),
		fullPage: true,
	});
	await page.setViewportSize({ width: 390, height: 850 });
	await page.screenshot({
		path: testInfo.outputPath("records-mobile.png"),
		fullPage: true,
	});
	await page.setViewportSize({ width: 1440, height: 1000 });
	await page.goto("/TV-albums/");
	for (let step = 0; step < 25; step += 1) {
		await page.keyboard.press("Tab");
		if (
			await page
				.locator("#search-input-desktop")
				.evaluate((el) => el === document.activeElement)
		)
			break;
	}
	await expect(page.locator("#search-input-desktop")).toBeFocused();
	await expect(page.locator("#search-input-desktop")).toHaveCSS(
		"outline-style",
		"solid",
	);
	await expect(page.locator("#search-input-desktop")).toHaveCSS(
		"outline-width",
		"2px",
	);
});

test("恢复栏目空状态", async ({ page }) => {
	test.setTimeout(60000);
	for (const [route, empty] of [
		["/books/", "书架上还没有书籍"],
		["/dynamic/", "还没有发布动态"],
		["/moments/", "暂时没有生活记录"],
		["/moments/gallery/", "暂无相册"],
		["/moments/notebooks/", "还没有日记本"],
		["/moments/guestbook/", "留言暂未开放"],
	]) {
		await ready(page, route);
		await expect(page.locator("#swup-container")).toContainText(empty);
		await expect(page.locator("h1")).toHaveCount(1);
	}
	await expect(
		page.locator('#swup-container a[href^="mailto:"]'),
	).toBeVisible();
});

test("首页与导航播放器共享状态", async ({ page }) => {
	await ready(page);
	const grid = page.locator(".ed-home-bento");
	await expect(grid.locator(".ed-featured")).toHaveCount(hasPosts ? 1 : 0);
	await expect(grid.locator(".ed-now")).toBeVisible();
	const home = grid.locator("#home-music-player");
	await expect(home).toBeVisible();
	await page.locator("#music-player-switch").click();
	const navbar = page.locator("#music-nav-panel .music-player-widget");
	await expect(home.locator(".music-title")).toHaveText("失眠的人");
	const volume = home.locator(".vol-container");
	const box = await volume.boundingBox();
	if (!box) throw new Error("Home volume control is not visible");
	await page.mouse.click(box.x + box.width * 0.8, box.y + box.height / 2);
	await expect(volume).toHaveAttribute("aria-valuenow", "80");
	await expect(navbar.locator(".vol-container")).toHaveAttribute(
		"aria-valuenow",
		"80",
	);
	await page.evaluate(() => window.__fireflyMusic?.setVolume(0));
	await page.keyboard.press("Escape");
	await home.locator(".btn-play").click();
	await expect
		.poll(() =>
			page
				.locator("audio")
				.evaluate(
					(audio: HTMLAudioElement) => !audio.paused && audio.currentTime > 0,
				),
		)
		.toBe(true);
	await expect(home.locator(".icon-pause")).toBeVisible();
	// 滚回页首，让随下滚收起的导航栏重新出现。
	await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
	await expect(page.locator("#navbar-wrapper")).not.toHaveClass(/navbar-hidden/);
	await page.locator("#music-player-switch").click();
	await expect(navbar.locator(".icon-pause")).toBeVisible();
	await navbar.locator(".btn-next").click();
	await expect(home.locator(".music-title")).toHaveText("下周同样时间");
	await expect(navbar.locator(".music-title")).toHaveText("下周同样时间");
	await page.keyboard.press("Escape");
	await home.locator(".btn-drawer-toggle").click();
	await expect(home.locator(".playlist-item")).toHaveCount(2);
	await page.evaluate(() =>
		Reflect.set(window, "verificationAudio", document.querySelector("audio")),
	);
	await page.locator('.ed-portals a[href="/TV-albums/"]').click();
	await expect(page).toHaveURL(/\/TV-albums\/$/);
	await page.goBack();
	await expect(home).toHaveAttribute("data-music-init", "1");
	await expect(home.locator(".music-title")).toHaveText("下周同样时间");
	expect(
		await page.evaluate(
			() =>
				Reflect.get(window, "verificationAudio") ===
				document.querySelector("audio"),
		),
	).toBe(true);
	await expect(page.locator("audio")).toHaveCount(1);
	await home.locator(".btn-next").click();
	await expect(home.locator(".music-title")).toHaveText("失眠的人");
	await expect(home.locator(".icon-pause")).toBeVisible();
	await home.locator(".btn-play").click();
	await expect
		.poll(() =>
			page.locator("audio").evaluate((audio: HTMLAudioElement) => audio.paused),
		)
		.toBe(true);
});

test("平台动态切换和旧游戏路由移除", async ({ page, request }) => {
	let isOnline: boolean | undefined = true;
	await page.route("**/api/waken-status", async (route) => {
		if (isOnline === undefined) {
			await route.fulfill({ status: 503 });
			return;
		}
		await route.fulfill({ json: { isOnline, activity: isOnline ? { name: "Visual Studio Code", device: "desktop" } : undefined } });
	});
	await page.clock.install();
	await ready(page);
	const activity = page.locator("#platform-activity");
	const github = activity.locator('[data-platform="github"]');
	const steam = activity.locator('[data-platform="steam"]');
	const waken = activity.locator('[data-platform="waken"]');
	const status = waken.getByRole("status");
	await expect(activity.locator('[data-platform="bilibili"]')).toHaveCount(0);
	await expect(activity.locator("[data-platform]:visible")).toHaveCount(4);
	const wide = await github.boundingBox();
	const compact = await waken.boundingBox();
	expect(wide?.width ?? 0).toBeGreaterThan(compact?.width ?? 0);
	expect((await steam.boundingBox())?.width ?? 0).toBeGreaterThan(wide?.width ?? 0);
	await expect(
		page.locator('#navbar a[href="/#platform-activity"]'),
	).toHaveCount(1);
	await activity.getByRole("button", { name: "逐张查看" }).click();
	await expect(activity.locator("[data-platform]:visible")).toHaveCount(1);
	await activity.getByRole("button", { name: "Waken-wa", exact: true }).click();
	await waken.scrollIntoViewIfNeeded();
	await expect(
		waken.getByRole("link", { name: "访问 Waken-wa 主页" }),
	).toHaveAttribute("href", "https://waken.kinley7.cn/");
	await expect(status).toHaveText("在线");
	await expect(waken.getByText("Visual Studio Code")).toBeVisible();
	await expect(waken.getByText("电脑", { exact: true })).toBeVisible();
	await expect(waken.locator("time")).toBeVisible();
	isOnline = false;
	await page.clock.fastForward(30_000);
	await expect(status).toHaveText("离线");
	await expect(waken.getByText("Visual Studio Code")).toHaveCount(0);
	isOnline = undefined;
	await page.clock.fastForward(30_000);
	await expect(status).toHaveText("暂时无法读取状态");
	isOnline = true;
	await page.clock.fastForward(30_000);
	await expect(status).toHaveText("在线");
	await activity.getByRole("button", { name: "GitHub", exact: true }).click();
	await expect(activity.locator('[data-platform="github"]')).toBeVisible();
	await activity.getByRole("button", { name: "概览" }).click();
	await expect(activity.locator("[data-platform]:visible")).toHaveCount(4);
	await page.setViewportSize({ width: 320, height: 780 });
	const positions = await activity.locator("[data-platform]").evaluateAll((cards) =>
		cards.map((card) => {
			const { x, y, width } = card.getBoundingClientRect();
			return { x, y, width };
		}),
	);
	expect(new Set(positions.map(({ x, width }) => `${x}/${width}`)).size).toBe(1);
	expect(positions[0].y).toBeLessThan(positions.at(-1)?.y ?? 0);
	for (const route of ["/games/", "/vndb/"]) {
		expect((await request.get(route)).status(), route).toBe(404);
	}
});
