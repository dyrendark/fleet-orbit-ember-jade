import { i as formatRuDate } from "./dates-CcUZcVjg.mjs";
import { C as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHeading } from "./shell-BjEaYd7x.mjs";
import { a as Route$3 } from "./router-KXnmvwcl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/news-BXgvvOxa.js
var import_jsx_runtime = require_jsx_runtime();
function NewsPage() {
	const news = Route$3.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
		kicker: "Приход",
		title: "Новости",
		lead: "Объявления о праздниках, богослужениях и жизни храма."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-4 py-10 sm:px-6",
		children: [news.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: "Пока нет новостей."
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-8",
			children: news.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "grid gap-5 border-b border-line pb-8 md:grid-cols-[16rem_1fr]",
				children: [item.cover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: item.cover,
					alt: "",
					className: "aspect-video w-full object-cover md:aspect-[4/3]"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden bg-cream md:block" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-pompeian uppercase",
						children: formatRuDate(item.date)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-serif text-3xl leading-tight",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/news/$slug",
							params: { slug: item.slug },
							className: "hover:text-pompeian",
							children: item.title
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 leading-relaxed text-muted",
						children: item.excerpt
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/news/$slug",
						params: { slug: item.slug },
						className: "mt-4 inline-flex h-11 items-center text-sm text-rio underline decoration-pompeian underline-offset-4",
						children: "Читать"
					})
				] })]
			}, item.id))
		})]
	})] });
}
//#endregion
export { NewsPage as component };
