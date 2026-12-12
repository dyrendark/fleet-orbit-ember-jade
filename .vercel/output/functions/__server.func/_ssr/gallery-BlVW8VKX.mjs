import { o as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Z as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as X } from "../_libs/lucide-react.mjs";
import { n as Shell, t as PageHeading } from "./shell-BjEaYd7x.mjs";
import { s as Route$5 } from "./router-KXnmvwcl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-BlVW8VKX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function GalleryPage() {
	const photos = Route$5.useLoaderData();
	const [active, setActive] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			kicker: "Храм",
			title: "Фотогалерея",
			lead: "Внешний облик, колокольня, ворота и исторический снимок иконостаса."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-10 sm:px-6 md:grid-cols-3",
			children: photos.map((photo) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "group text-left",
				onClick: () => setActive(photo),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: photo.src,
					alt: photo.caption,
					className: "aspect-[4/3] w-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-2 block text-sm leading-snug text-muted group-hover:text-ink",
					children: photo.caption
				})]
			}, photo.id))
		}),
		active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": active.caption,
			onClick: () => setActive(null),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center bg-milk text-ink",
				"aria-label": "Закрыть",
				onClick: () => setActive(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "max-h-full max-w-5xl",
				onClick: (event) => event.stopPropagation(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: active.src,
					alt: active.caption,
					className: "max-h-[75vh] w-full object-contain"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
					className: "mt-3 text-sm text-milk",
					children: [active.caption, active.credit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-cream/80",
						children: active.credit
					}) : null]
				})]
			})]
		}) : null
	] });
}
//#endregion
export { GalleryPage as component };
