import { o as __toESM } from "../_runtime.mjs";
import { i as formatRuDate, l as weekdayRu, o as monthKey, r as formatMonth, s as moscowToday, t as addDays } from "./dates-CcUZcVjg.mjs";
import { C as require_jsx_runtime, Z as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/schedule-board-DI_GKdSd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function group(services) {
	const days = [];
	for (const service of services) {
		const last = days[days.length - 1];
		if (!last || last.date !== service.date) days.push({
			date: service.date,
			saints: service.saints,
			services: [service]
		});
		else {
			last.services.push(service);
			if (!last.saints && service.saints) last.saints = service.saints;
		}
	}
	return days;
}
function ScheduleBoard({ services, initial = "upcoming" }) {
	const today = moscowToday();
	const months = (0, import_react.useMemo)(() => {
		return [...new Set(services.map((service) => monthKey(service.date)))].sort();
	}, [services]);
	const currentMonth = months.includes(today.slice(0, 7)) ? today.slice(0, 7) : months[0] ?? today.slice(0, 7);
	const [view, setView] = (0, import_react.useState)(initial);
	const [month, setMonth] = (0, import_react.useState)(currentMonth);
	const days = group((0, import_react.useMemo)(() => {
		if (view === "today") return services.filter((service) => service.date === today);
		if (view === "upcoming") {
			const until = addDays(today, 13);
			return services.filter((service) => service.date >= today && service.date <= until);
		}
		return services.filter((service) => monthKey(service.date) === month);
	}, [
		services,
		view,
		today,
		month
	]));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: [
				["today", "Сегодня"],
				["upcoming", "Ближайшие"],
				["month", "Весь месяц"]
			].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setView(id),
				className: view === id ? "h-11 bg-pompeian px-4 text-sm text-milk" : "h-11 border border-line bg-paper px-4 text-sm text-ink hover:border-pompeian",
				children: label
			}, id))
		}), view === "month" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "flex items-center gap-2 text-sm text-muted",
			children: ["Месяц", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
				value: month,
				onChange: (event) => setMonth(event.target.value),
				className: "h-11 border border-line bg-paper px-3 text-ink",
				children: months.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: item,
					children: formatMonth(item)
				}, item))
			})]
		}) : null]
	}), days.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-10 text-muted",
		children: "На эти дни расписание ещё не внесено."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-8",
		children: days.map((day) => {
			const isToday = day.date === today;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: isToday ? "border-l-4 border-pompeian py-6 pl-4" : "border-b border-line py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-serif text-3xl text-ink",
							children: formatRuDate(day.date)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm tracking-wide text-pompeian uppercase",
							children: weekdayRu(day.date)
						})]
					}),
					day.saints ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-3xl text-sm leading-relaxed text-muted",
						children: day.saints
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4",
						children: day.services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "grid gap-1 border-t border-line py-3 sm:grid-cols-[5.5rem_1fr_14rem] sm:gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
									className: "font-serif text-2xl text-rio",
									children: service.time
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-ink",
									children: service.title
								}), service.notes ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted",
									children: service.notes
								}) : null] }),
								service.clergy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted sm:text-right",
									children: service.clergy
								}) : null
							]
						}, service.id))
					})
				]
			}, day.date);
		})
	})] });
}
function UpcomingList({ services }) {
	const days = group(services);
	if (days.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-muted",
		children: "Ближайшие службы появятся, когда расписание будет загружено."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-4 md:grid-cols-3",
		children: days.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "border border-line bg-paper p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-pompeian uppercase",
					children: weekdayRu(day.date)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-2 font-serif text-2xl",
					children: formatRuDate(day.date, false)
				}),
				day.saints ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 line-clamp-3 text-sm leading-relaxed text-muted",
					children: day.saints
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-2",
					children: day.services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-12 shrink-0 font-semibold text-rio",
							children: service.time
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: service.title })]
					}, service.id))
				})
			]
		}, day.date))
	});
}
//#endregion
export { UpcomingList as n, ScheduleBoard as t };
