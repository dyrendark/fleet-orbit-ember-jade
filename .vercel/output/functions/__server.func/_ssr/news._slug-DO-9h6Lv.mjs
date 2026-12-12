import { i as formatRuDate } from "./dates-CcUZcVjg.mjs";
import { C as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell } from "./shell-BjEaYd7x.mjs";
import { n as Route } from "./router-KXnmvwcl.mjs";
import { t as Prose } from "./prose-X69f4HGQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/news._slug-DO-9h6Lv.js
var import_jsx_runtime = require_jsx_runtime();
function NewsItemPage() {
	const item = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [item.cover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: item.cover,
		alt: "",
		className: "h-72 w-full object-cover sm:h-96"
	}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-10 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-widest text-pompeian uppercase",
				children: formatRuDate(item.date)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-serif text-4xl leading-tight sm:text-5xl",
				children: item.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Prose, { text: item.body })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/news",
				className: "mt-10 inline-flex h-11 items-center text-sm text-rio underline decoration-pompeian underline-offset-4",
				children: "Все новости"
			})
		]
	})] }) });
}
//#endregion
export { NewsItemPage as component };
