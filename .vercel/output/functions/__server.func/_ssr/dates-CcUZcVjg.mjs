//#region node_modules/.nitro/vite/services/ssr/assets/dates-CcUZcVjg.js
var MONTHS_GEN = [
	"января",
	"февраля",
	"марта",
	"апреля",
	"мая",
	"июня",
	"июля",
	"августа",
	"сентября",
	"октября",
	"ноября",
	"декабря"
];
var MONTHS_NOM = [
	"январь",
	"февраль",
	"март",
	"апрель",
	"май",
	"июнь",
	"июль",
	"август",
	"сентябрь",
	"октябрь",
	"ноябрь",
	"декабрь"
];
var WEEKDAYS = [
	"воскресенье",
	"понедельник",
	"вторник",
	"среда",
	"четверг",
	"пятница",
	"суббота"
];
function moscowToday() {
	return new Intl.DateTimeFormat("en-CA", {
		timeZone: "Europe/Moscow",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).format(/* @__PURE__ */ new Date());
}
function parseIso(iso) {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
	if (!match) return null;
	return {
		y: Number(match[1]),
		m: Number(match[2]),
		d: Number(match[3])
	};
}
function weekdayIndex(iso) {
	const parts = parseIso(iso);
	if (!parts) return 0;
	return new Date(Date.UTC(parts.y, parts.m - 1, parts.d)).getUTCDay();
}
function weekdayRu(iso) {
	return WEEKDAYS[weekdayIndex(iso)] ?? "";
}
function formatRuDate(iso, withYear = true) {
	const parts = parseIso(iso);
	if (!parts) return iso;
	const month = MONTHS_GEN[parts.m - 1] ?? "";
	return withYear ? `${parts.d} ${month} ${parts.y}` : `${parts.d} ${month}`;
}
function formatMonth(ym) {
	const match = /^(\d{4})-(\d{2})$/.exec(ym);
	if (!match) return ym;
	return `${MONTHS_NOM[Number(match[2]) - 1] ?? ym} ${match[1]}`;
}
function monthKey(iso) {
	return iso.slice(0, 7);
}
function addDays(iso, days) {
	const parts = parseIso(iso);
	if (!parts) return iso;
	const date = new Date(Date.UTC(parts.y, parts.m - 1, parts.d));
	date.setUTCDate(date.getUTCDate() + days);
	return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}
function eachDate(start, end) {
	const out = [];
	let cursor = start;
	while (cursor <= end) {
		out.push(cursor);
		cursor = addDays(cursor, 1);
	}
	return out;
}
var MONTH_INDEX = {
	январ: 1,
	феврал: 2,
	март: 3,
	апрел: 4,
	мая: 5,
	май: 5,
	июн: 6,
	июл: 7,
	август: 8,
	сентябр: 9,
	октябр: 10,
	ноябр: 11,
	декабр: 12
};
function monthFromText(text) {
	const lower = text.toLowerCase().replaceAll("ё", "е");
	for (const [stem, month] of Object.entries(MONTH_INDEX)) if (lower.includes(stem)) return month;
	return null;
}
function yearFromText(text) {
	const match = /(20\d{2})/.exec(text);
	return match ? Number(match[1]) : null;
}
//#endregion
export { monthFromText as a, weekdayIndex as c, formatRuDate as i, weekdayRu as l, eachDate as n, monthKey as o, formatMonth as r, moscowToday as s, addDays as t, yearFromText as u };
