import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHeading } from "./shell-BjEaYd7x.mjs";
import { i as Route$2 } from "./router-KXnmvwcl.mjs";
import { t as ScheduleBoard } from "./schedule-board-DI_GKdSd.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/schedule-C7gPg4xq.js
var import_jsx_runtime = require_jsx_runtime();
function SchedulePage() {
	const data = Route$2.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
		kicker: "Богослужения",
		title: "Расписание",
		lead: "В будни литургия в 8:00, по воскресеньям и великим праздникам — в 7:00 и в 10:00. Вечернее богослужение в 17:00."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-4 py-10 sm:px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-8 max-w-3xl text-sm leading-relaxed text-muted",
			children: data.note
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScheduleBoard, { services: data.services })]
	})] });
}
//#endregion
export { SchedulePage as component };
