import { o as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, S as useRouter, X as notFound, Z as require_react, _ as lazyRouteComponent, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { r as pageMeta } from "./shell-BjEaYd7x.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-DWHgZ8JO.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getHome = createServerFn({ method: "GET" }).handler(createSsrRpc("d9745863713109022ab5bd50494b7657f4fd97376472a533ce3cf2c114d2834e"));
var getServices = createServerFn({ method: "GET" }).handler(createSsrRpc("3f21d5d3cfbd953e79687129ab51cc0f8f72a3782489d0e9e69508bccbeeff56"));
var getNews = createServerFn({ method: "GET" }).handler(createSsrRpc("d42eeb59dad5213b1b15aa4789fb8e0e33c93394fd224359cfeb4e29c7367ea3"));
var getNewsItem = createServerFn({ method: "GET" }).validator((slug) => slug).handler(createSsrRpc("89f40c0c6fc23d4bec88969049f4b968e4235d9ac08b7092fa27166490686d66"));
var getGallery = createServerFn({ method: "GET" }).handler(createSsrRpc("933907d304f4586996f0e7bf2244b0da1e098f90a47afaaaaedabf7fb895c273"));
var getContent = createServerFn({ method: "GET" }).handler(createSsrRpc("06c9832b2216aeb12a49b5ff85cf87d109d3c9b5f7dfc7428e8aa0e750b6c2b0"));
var loginAdmin = createServerFn({ method: "POST" }).validator((password) => password).handler(createSsrRpc("b516e04d73922616ac8fecda11d80da41ef151b18214cffc6d9b5728fc0756db"));
var logoutAdmin = createServerFn({ method: "POST" }).validator((token) => token).handler(createSsrRpc("0313cdb33a05d899fe75d615cf3543ee93470a243944b4f0861ac0a8ef1c8ec5"));
var saveSchedule = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("f85dd8eaa370fd515f5869dad870304477ef373ad933219ca48f3525999a9594"));
var uploadSchedule = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("00e28238ff334babc493db3946fa729adab67d7e5410e6b292cd6ee47c81f394"));
var saveNewsItem = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("69a84c9aa5292d685e3f147112f53e954a197779220dfce91e28f49f0834e273"));
var removeNews = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("f53c15bfc43805a4c037c7ced62736181148eeba9e559a630674f488a62909f3"));
var saveSiteTexts = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("4ae379972b9bd6b857d13658bcf468e1d40bbae46e670bf65064fd5875e3a379"));
var saveSiteContacts = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("a9beeced29b9d8ebf8eb6aa5ab849ba5c143dff155ce628fbb94e7ed6aeb135f"));
var addGalleryPhoto = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("e5f072c4536124f55a355c2bd139c1ae19fe84e645e398d3bcf3ec25fd66a5a8"));
var removeGalleryPhoto = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("a76e5f97d418bf554fac0eae36ea21c8dd2ebdb3c1f4a7f76821159f795576db"));
var updatePassword = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("ea6acb8a7bde840489bd7f530d6297bb5283bac962dfd38cc0c27b2cbceb1c2f"));
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-KXnmvwcl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "Что-то пошло не так. Обновите страницу.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 bg-milk px-6 text-center text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-pompeian",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-serif text-3xl",
				children: "Не удалось открыть страницу"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-muted",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-B8aOuR9P.css";
var Route$10 = createRootRoute({
	loader: () => getContent(),
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Храм преподобного Пимена Великого в Новых Воротниках" },
			{
				name: "description",
				content: "Храм преподобного Пимена Великого в Новых Воротниках, Москва. Расписание богослужений, новости, история, святыни и контакты."
			},
			{
				name: "theme-color",
				content: "#F6F1E7"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Manrope:wght@400;500;600;700&display=swap"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "ru",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$9 = () => import("./routes-BbpjpQqh.mjs");
var Route$9 = createFileRoute("/")({
	loader: () => getHome(),
	head: () => pageMeta("Храм преподобного Пимена Великого в Новых Воротниках", "Православный храм в Москве, Нововоротниковский переулок, 3. Расписание богослужений, новости и как добраться."),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./admin-e9ZYYdiN.mjs");
var Route$8 = createFileRoute("/admin")({
	loader: async () => {
		const [services, news, content, gallery] = await Promise.all([
			getServices(),
			getNews(),
			getContent(),
			getGallery()
		]);
		return {
			services,
			news,
			content,
			gallery
		};
	},
	head: () => pageMeta("Админка", "Управление расписанием, новостями и текстами храма."),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./clergy-j7WCpHy4.mjs");
var Route$7 = createFileRoute("/clergy")({
	loader: () => getContent(),
	head: () => pageMeta("Духовенство", "Духовенство храма преподобного Пимена Великого в Новых Воротниках."),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./contacts-BpBhY9GX.mjs");
var Route$6 = createFileRoute("/contacts")({
	loader: () => getContent(),
	head: () => pageMeta("Контакты", "Адрес храма преподобного Пимена Великого: Москва, Нововоротниковский переулок, дом 3. Телефон, почта, как добраться."),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./gallery-BlVW8VKX.mjs");
var Route$5 = createFileRoute("/gallery")({
	loader: () => getGallery(),
	head: () => pageMeta("Фотогалерея", "Фотографии храма преподобного Пимена Великого в Новых Воротниках: фасады, колокольня, иконостас."),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./history-bEDkgN7f.mjs");
var Route$4 = createFileRoute("/history")({
	loader: () => getContent(),
	head: () => pageMeta("История храма", "История храма преподобного Пимена Великого в Новых Воротниках: слобода воротников, иконостас Шехтеля, XX век."),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./news-BXgvvOxa.mjs");
var Route$3 = createFileRoute("/news")({
	loader: () => getNews(),
	head: () => pageMeta("Новости", "Новости прихода храма преподобного Пимена Великого в Новых Воротниках."),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./schedule-C7gPg4xq.mjs");
var Route$2 = createFileRoute("/schedule")({
	loader: async () => {
		const [services, content] = await Promise.all([getServices(), getContent()]);
		return {
			services,
			note: content.contacts.note
		};
	},
	head: () => pageMeta("Расписание богослужений", "Расписание богослужений храма преподобного Пимена Великого в Новых Воротниках: литургии, всенощные бдения, праздники."),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./shrine-BFTAGuiC.mjs");
var Route$1 = createFileRoute("/shrine")({
	loader: () => getContent(),
	head: () => pageMeta("Святыни и храм", "Престолы, чтимые иконы и святыни храма преподобного Пимена Великого в Новых Воротниках."),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitNotFoundComponentImporter = () => import("./news._slug-2oGEZEwF.mjs");
var $$splitComponentImporter = () => import("./news._slug-DO-9h6Lv.mjs");
var Route = createFileRoute("/news/$slug")({
	loader: async ({ params }) => {
		const item = await getNewsItem({ data: params.slug });
		if (!item) throw notFound();
		return item;
	},
	head: ({ loaderData }) => pageMeta(loaderData?.title ?? "Новость", loaderData?.excerpt ?? "Новость прихода храма преподобного Пимена Великого."),
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
var IndexRoute = Route$9.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$10
});
var AdminRoute = Route$8.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$10
});
var ClergyRoute = Route$7.update({
	id: "/clergy",
	path: "/clergy",
	getParentRoute: () => Route$10
});
var ContactsRoute = Route$6.update({
	id: "/contacts",
	path: "/contacts",
	getParentRoute: () => Route$10
});
var GalleryRoute = Route$5.update({
	id: "/gallery",
	path: "/gallery",
	getParentRoute: () => Route$10
});
var HistoryRoute = Route$4.update({
	id: "/history",
	path: "/history",
	getParentRoute: () => Route$10
});
var NewsRoute = Route$3.update({
	id: "/news",
	path: "/news",
	getParentRoute: () => Route$10
});
var ScheduleRoute = Route$2.update({
	id: "/schedule",
	path: "/schedule",
	getParentRoute: () => Route$10
});
var ShrineRoute = Route$1.update({
	id: "/shrine",
	path: "/shrine",
	getParentRoute: () => Route$10
});
var NewsRouteChildren = { NewsSlugRoute: Route.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => NewsRoute
}) };
var rootRouteChildren = {
	IndexRoute,
	AdminRoute,
	ClergyRoute,
	ContactsRoute,
	GalleryRoute,
	HistoryRoute,
	NewsRoute: NewsRoute._addFileChildren(NewsRouteChildren),
	ScheduleRoute,
	ShrineRoute
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent,
		scrollRestoration: true
	});
}
//#endregion
export { uploadSchedule as S, saveNewsItem as _, Route$3 as a, saveSiteTexts as b, Route$6 as c, Route$9 as d, addGalleryPhoto as f, removeNews as g, removeGalleryPhoto as h, Route$2 as i, Route$7 as l, logoutAdmin as m, Route as n, Route$4 as o, loginAdmin as p, Route$1 as r, Route$5 as s, router_exports as t, Route$8 as u, saveSchedule as v, updatePassword as x, saveSiteContacts as y };
