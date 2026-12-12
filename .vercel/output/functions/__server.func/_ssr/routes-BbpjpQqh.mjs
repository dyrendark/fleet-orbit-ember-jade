import { i as formatRuDate } from "./dates-CcUZcVjg.mjs";
import { C as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell } from "./shell-BjEaYd7x.mjs";
import { d as Route$9 } from "./router-KXnmvwcl.mjs";
import { n as UpcomingList } from "./schedule-board-DI_GKdSd.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BbpjpQqh.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const { content, upcoming, news } = Route$9.useLoaderData();
	const tel = content.contacts.phone.replace(/[^\d+]/g, "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative h-hero min-h-96 overflow-hidden bg-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/photos/hero.jpg",
					alt: "Северные ворота и колокольня храма преподобного Пимена Великого",
					className: "absolute inset-0 h-full w-full object-cover",
					fetchPriority: "high"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-10 sm:px-6 sm:pb-14",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold tracking-widest text-cream uppercase",
							children: "Москва · Нововоротниковский пер., 3"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 max-w-3xl font-serif text-4xl leading-tight text-milk sm:text-6xl",
							children: "Храм преподобного Пимена Великого"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xl text-base leading-relaxed text-milk/90",
							children: content.greeting
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/schedule",
								className: "inline-flex h-12 items-center bg-pompeian px-5 text-sm font-semibold text-milk hover:bg-lava",
								children: "Расписание"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contacts",
								className: "inline-flex h-12 items-center border border-milk/70 px-5 text-sm font-semibold text-milk hover:bg-milk hover:text-ink",
								children: "Как добраться"
							})]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-b border-line bg-paper",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-4 px-4 py-5 text-sm sm:grid-cols-3 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs tracking-widest text-pompeian uppercase",
						children: "Адрес"
					}), content.contacts.address] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs tracking-widest text-pompeian uppercase",
						children: "Телефон"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `tel:${tel}`,
						className: "hover:text-pompeian",
						children: content.contacts.phone
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs tracking-widest text-pompeian uppercase",
						children: "Почта"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `mailto:${content.contacts.email}`,
						className: "hover:text-pompeian",
						children: content.contacts.email
					})] })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-14 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8 flex items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-pompeian uppercase",
						children: "Богослужения"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-serif text-4xl",
						children: "Ближайшие дни"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/schedule",
						className: "hidden text-sm text-rio underline decoration-pompeian underline-offset-4 sm:inline",
						children: "Всё расписание"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpcomingList, { services: upcoming }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/schedule",
					className: "mt-6 inline-flex h-11 items-center text-sm text-rio underline decoration-pompeian underline-offset-4 sm:hidden",
					children: "Всё расписание"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y border-line bg-cream/60",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-14 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8 flex items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-pompeian uppercase",
						children: "Приход"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-serif text-4xl",
						children: "Новости"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/news",
						className: "text-sm text-rio underline decoration-pompeian underline-offset-4",
						children: "Все новости"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 md:grid-cols-3",
					children: news.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/news/$slug",
						params: { slug: item.slug },
						className: "group bg-paper",
						children: [item.cover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: item.cover,
							alt: "",
							className: "aspect-video w-full object-cover"
						}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs tracking-wide text-muted uppercase",
									children: formatRuDate(item.date)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 font-serif text-2xl leading-tight group-hover:text-pompeian",
									children: item.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-muted",
									children: item.excerpt
								})
							]
						})]
					}, item.id))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/photos/belltower.jpg",
				alt: "Колокольня храма преподобного Пимена Великого",
				className: "aspect-[3/4] w-full object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-pompeian uppercase",
					children: "С 1658 года"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-serif text-4xl leading-tight",
					children: "Краткая история"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-base leading-relaxed text-muted",
					children: content.historyLead
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/history",
					className: "mt-6 inline-flex h-12 items-center bg-pompeian px-5 text-sm font-semibold text-milk hover:bg-lava",
					children: "Читать историю"
				})
			] })]
		})
	] });
}
//#endregion
export { Home as component };
