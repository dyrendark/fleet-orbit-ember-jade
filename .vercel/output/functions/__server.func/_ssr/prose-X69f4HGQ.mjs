import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/prose-X69f4HGQ.js
var import_jsx_runtime = require_jsx_runtime();
function rich(text) {
	return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
		if (part.startsWith("**") && part.endsWith("**")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
			className: "font-semibold",
			children: part.slice(2, -2)
		}, index);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part }, index);
	});
}
function Prose({ text }) {
	const blocks = text.trim().split(/\n{2,}/);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "max-w-3xl text-base leading-relaxed text-ink",
		children: blocks.map((block, index) => {
			const line = block.trim();
			if (line.startsWith("## ")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-10 font-serif text-3xl leading-tight text-ink first:mt-0",
				children: line.slice(3)
			}, index);
			const rows = line.split("\n");
			if (rows.every((row) => row.startsWith("— ") || row.startsWith("- "))) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-2",
				children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-2 h-px w-4 shrink-0 bg-pompeian" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rich(row.replace(/^[—-]\s/, "")) })]
				}, row))
			}, index);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 first:mt-0",
				children: rows.map((row, rowIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [rowIndex > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}) : null, rich(row)] }, rowIndex))
			}, index);
		})
	});
}
//#endregion
export { Prose as t };
