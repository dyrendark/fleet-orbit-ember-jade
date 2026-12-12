import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHeading } from "./shell-BjEaYd7x.mjs";
import { c as Route$6 } from "./router-KXnmvwcl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contacts-BpBhY9GX.js
var import_jsx_runtime = require_jsx_runtime();
function ContactsPage() {
	const { contacts } = Route$6.useLoaderData();
	const tel = contacts.phone.replace(/[^\d+]/g, "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
		kicker: "Приход",
		title: "Контакты",
		lead: contacts.address
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6 text-base leading-relaxed",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-pompeian uppercase",
					children: "Телефон"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `tel:${tel}`,
					className: "mt-1 inline-flex font-serif text-3xl hover:text-pompeian",
					children: contacts.phone
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-pompeian uppercase",
					children: "Почта"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `mailto:${contacts.email}`,
					className: "mt-1 inline-flex text-lg hover:text-pompeian",
					children: contacts.email
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-pompeian uppercase",
					children: "Часы работы"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1",
					children: contacts.hours
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-pompeian uppercase",
						children: "Как добраться"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1",
						children: contacts.metro
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted",
						children: contacts.howTo
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "border-t border-line pt-4 text-sm text-muted",
					children: contacts.note
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "https://yandex.ru/maps/?pt=37.604332,55.778464&z=17&l=map",
					className: "inline-flex h-12 items-center bg-pompeian px-5 text-sm font-semibold text-milk hover:bg-lava",
					target: "_blank",
					rel: "noreferrer",
					children: "Открыть в Яндекс Картах"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-80 overflow-hidden border border-line bg-cream",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				title: "Карта: Нововоротниковский переулок, 3",
				src: "https://yandex.ru/map-widget/v1/?ll=37.604332%2C55.778464&z=16&pt=37.604332%2C55.778464%2Cpm2rdm&l=map",
				className: "h-96 w-full border-0 lg:h-full",
				loading: "lazy"
			})
		})]
	})] });
}
//#endregion
export { ContactsPage as component };
