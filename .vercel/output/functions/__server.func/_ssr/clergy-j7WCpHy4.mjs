import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHeading } from "./shell-BjEaYd7x.mjs";
import { l as Route$7 } from "./router-KXnmvwcl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clergy-j7WCpHy4.js
var import_jsx_runtime = require_jsx_runtime();
function ClergyPage() {
	const content = Route$7.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
		kicker: "Приход",
		title: "Духовенство",
		lead: "Священники, совершающие богослужения в храме."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto grid max-w-5xl gap-6 px-4 py-12 sm:px-6",
		children: content.clergy.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "border border-line bg-paper p-6 sm:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-pompeian uppercase",
					children: person.rank
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-serif text-3xl",
					children: person.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-3xl leading-relaxed text-muted",
					children: person.bio
				})
			]
		}, person.id))
	})] });
}
//#endregion
export { ClergyPage as component };
