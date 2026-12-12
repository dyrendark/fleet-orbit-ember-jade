import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHeading } from "./shell-BjEaYd7x.mjs";
import { o as Route$4 } from "./router-KXnmvwcl.mjs";
import { t as Prose } from "./prose-X69f4HGQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/history-bEDkgN7f.js
var import_jsx_runtime = require_jsx_runtime();
function HistoryPage() {
	const content = Route$4.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			kicker: "Приход",
			title: "История храма",
			lead: content.historyLead
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: "/photos/wide.jpg",
			alt: "Храм преподобного Пимена Великого с куполами и колокольней",
			className: "h-72 w-full object-cover sm:h-96"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-3xl px-4 py-12 sm:px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Prose, { text: content.history })
		})
	] });
}
//#endregion
export { HistoryPage as component };
