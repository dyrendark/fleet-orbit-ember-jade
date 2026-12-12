import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHeading } from "./shell-BjEaYd7x.mjs";
import { r as Route$1 } from "./router-KXnmvwcl.mjs";
import { t as Prose } from "./prose-X69f4HGQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shrine-BFTAGuiC.js
var import_jsx_runtime = require_jsx_runtime();
function ShrinePage() {
	const content = Route$1.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
		kicker: "Храм",
		title: "Святыни",
		lead: "Три престола, мраморный иконостас Шехтеля и чтимые образы с частицами мощей."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_18rem]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Prose, { text: content.shrines }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "h-fit border border-line bg-paper",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/photos/interior.jpg",
				alt: "Исторический снимок мраморного иконостаса храма",
				className: "w-full object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-4 text-sm leading-relaxed text-muted",
				children: "Мраморный иконостас по проекту Ф. О. Шехтеля. Историческая фотография, общественное достояние."
			})]
		})]
	})] });
}
//#endregion
export { ShrinePage as component };
