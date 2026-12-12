import { a as monthFromText, c as weekdayIndex, l as weekdayRu, n as eachDate, o as monthKey, s as moscowToday, t as addDays, u as yearFromText } from "./dates-CcUZcVjg.mjs";
import { n as readSync, r as utils, t as SSF } from "../_libs/xlsx.mjs";
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/repo.server-C0KYDuwt.js
var _0002_church_default = "create table if not exists settings (\n  key text primary key,\n  value text not null\n);\n\ncreate table if not exists news (\n  id text primary key,\n  slug text not null unique,\n  title text not null,\n  date text not null,\n  excerpt text not null,\n  body text not null,\n  cover text not null default ''\n);\n\ncreate table if not exists services (\n  id text primary key,\n  date text not null,\n  time text not null,\n  title text not null,\n  saints text not null default '',\n  clergy text not null default '',\n  notes text not null default '',\n  sort integer not null default 0\n);\n\ncreate index if not exists services_date_idx on services (date, sort);\n\ncreate table if not exists gallery (\n  id text primary key,\n  src text not null,\n  caption text not null,\n  credit text not null default '',\n  sort integer not null default 0\n);\n\ncreate table if not exists admin_auth (\n  id integer primary key check (id = 1),\n  password_hash text not null,\n  salt text not null\n);\n\ncreate table if not exists admin_sessions (\n  token_hash text primary key,\n  expires_at text not null\n);\n";
/**
* Migration bookkeeping shared by the two appliers — `scripts/migrate.mjs`
* (deploy, `readdir`) and `src/lib/db.ts` (PGLite preview, `import.meta.glob`).
*
* Applied files are keyed by BASENAME, so the same file applies once no matter
* which directory it is globbed from. That is what makes the auth schema safe to
* copy from `migrations/auth/` into `migrations/` when an app turns sign-in on:
* a database that already has `0001_auth.sql` will not re-run it.
*
* Neither applier descends into subdirectories, so `migrations/auth/*.sql` is
* out of scope for both until it is copied up.
*/
/**
* The `_migrations` key for a migration path (or bare filename).
* @param {string} path
* @returns {string}
*/
function migrationName(path) {
	return path.split("/").pop() ?? path;
}
/**
* @param {string} path
* @returns {boolean}
*/
function isMigrationFile(path) {
	return path.endsWith(".sql");
}
/**
* Migrations in `paths` that are not yet in `applied`, in apply order.
* Non-`.sql` entries (a `readdir` also yields `migrations/auth/`) are dropped.
* @param {Iterable<string>} paths
* @param {Iterable<string>} applied
* @returns {Array<{ name: string, path: string }>}
*/
function pendingMigrations(paths, applied) {
	const done = new Set(applied);
	return [...paths].filter(isMigrationFile).map((path) => ({
		name: migrationName(path),
		path
	})).sort((a, b) => a.name.localeCompare(b.name)).filter(({ name }) => !done.has(name));
}
var rawDatabaseUrl = typeof process !== "undefined" ? process.env.DATABASE_URL : void 0;
var databaseUrl = rawDatabaseUrl && rawDatabaseUrl.trim() ? rawDatabaseUrl : void 0;
/**
* Active backend: real **Neon** when `DATABASE_URL` is set (deployed / configured
* sandbox), otherwise a local embedded **PGLite** (Postgres compiled to WASM) so
* the app has a working database even with nothing configured — the live preview
* included. Swap in Neon later by just setting `DATABASE_URL`; no code changes.
*/
var dbSource = databaseUrl ? "neon" : "pglite";
/**
* Init state lives on globalThis as promises: dev HMR creates new instances of
* this module, and two instances racing module-level state would open a second
* pool or run two concurrent PGLite migration passes (whose duplicate
* `_migrations` insert rejects — and would get memoized, poisoning every later
* `getSql()`). A failed init clears its slot so the next call retries.
*/
var globalRef = globalThis;
/**
* Result-type parity: Postgres sends every value as text plus a type OID — the
* JS value is the DRIVER's parsing choice, and pg and PGLite disagree (pg:
* int8 -> string, date -> local-midnight Date; PGLite: int8 -> BigInt, which
* JSON.stringify rejects, date -> UTC Date). Normalize both so preview and
* production return identical, JSON-safe shapes:
*   int8/bigint (incl. count(*)) -> number (past 2^53 loses precision — cast
*                                   `::text` if you ever need huge integers)
*   date                         -> 'YYYY-MM-DD' string
*   interval                     -> Postgres interval text
* numeric already comes back as a string on both (arbitrary precision).
*/
var OID_INT8 = 20;
var OID_DATE = 1082;
var OID_INTERVAL = 1186;
var identity = (v) => v;
/** Wrap a query runner in the tagged-template + `.query()` `Sql` surface. */
function toSql(run) {
	const sql = (async (strings, ...values) => {
		let text = strings[0];
		for (let i = 0; i < values.length; i += 1) text += `$${i + 1}${strings[i + 1]}`;
		return run(text, values);
	});
	sql.query = (text, params = []) => run(text, params);
	return sql;
}
function createNeonSql() {
	globalRef.__pgSqlPromise__ ??= (async () => {
		const { Pool, types } = await import("../_libs/pg.mjs").then((n) => n.t);
		types.setTypeParser(OID_INT8, Number);
		types.setTypeParser(OID_DATE, identity);
		types.setTypeParser(OID_INTERVAL, identity);
		const pool = new Pool({ connectionString: databaseUrl });
		return toSql(async (text, params) => {
			return (await pool.query(text, params)).rows;
		});
	})().catch((err) => {
		globalRef.__pgSqlPromise__ = void 0;
		throw err;
	});
	return globalRef.__pgSqlPromise__;
}
async function createPgliteSql() {
	globalRef.__pgliteInstance__ ??= (async () => {
		const { PGlite } = await import("../_libs/electric-sql__pglite.mjs").then((n) => n.t);
		const pg = new PGlite({ parsers: {
			[OID_INT8]: Number,
			[OID_DATE]: identity,
			[OID_INTERVAL]: identity
		} });
		await pg.waitReady;
		await pg.exec("create table if not exists _migrations (name text primary key, applied_at timestamptz not null default now())");
		return pg;
	})().catch((err) => {
		globalRef.__pgliteInstance__ = void 0;
		throw err;
	});
	const pg = await globalRef.__pgliteInstance__;
	const migrate = async () => {
		const migrations = /* #__PURE__ */ Object.assign({ "/migrations/0002_church.sql": _0002_church_default });
		const done = (await pg.query("select name from _migrations")).rows.map((r) => r.name);
		for (const { name, path } of pendingMigrations(Object.keys(migrations), done)) await pg.transaction(async (tx) => {
			await tx.exec(migrations[path]);
			await tx.query("insert into _migrations (name) values ($1)", [name]);
		});
	};
	const pass = (globalRef.__pgliteMigrateChain__ ?? Promise.resolve()).catch(() => void 0).then(migrate);
	globalRef.__pgliteMigrateChain__ = pass;
	await pass;
	return toSql(async (text, params) => {
		return (await pg.query(text, params)).rows;
	});
}
var sqlPromise = null;
async function createSql() {
	if (typeof window !== "undefined") throw new Error("@/lib/db is server-only — call getSql() from a createServerFn handler or a server route loader, never from client code.");
	return dbSource === "neon" ? createNeonSql() : createPgliteSql();
}
/**
* Get the shared, **server-only** SQL client. Neon when `DATABASE_URL` is set,
* otherwise the local PGLite fallback. Memoized — safe to call per request.
*
* Schema comes from `migrations/*.sql`, auto-applied before the first query on
* both backends — define tables there, never inline in server functions.
*/
function getSql() {
	sqlPromise ??= createSql().catch((err) => {
		sqlPromise = null;
		throw err;
	});
	return sqlPromise;
}
/**
* Finish DB bootstrap before the server handles traffic.
*
* - **PGLite** (preview / no `DATABASE_URL`): open the in-memory DB and apply
*   `migrations/*.sql`. Idempotent — concurrent callers share one promise.
* - **Neon**: no-op (pool is created lazily on first query).
*
* Vite `configureServer` awaits this at dev startup; production imports of this
* module kick it off immediately (see bottom of file).
*/
function ensureDbReady() {
	if (dbSource !== "pglite") return Promise.resolve();
	return getSql().then(() => void 0);
}
var globalBoot = globalThis;
if (typeof window === "undefined" && dbSource === "pglite") globalBoot.__pgBootstrapPromise__ ??= ensureDbReady().catch((err) => {
	globalBoot.__pgBootstrapPromise__ = void 0;
	console.error("[db] PGLite bootstrap failed:", err);
	throw err;
});
var HEADER_ALIASES = {
	date: [
		"дата",
		"число",
		"день месяца"
	],
	weekday: ["день недели", "weekday"],
	saints: [
		"свят",
		"памят",
		"праздн"
	],
	time: ["время", "час"],
	service: [
		"богослуж",
		"служб",
		"чинопоследован",
		"описан"
	],
	clergy: [
		"священ",
		"клир",
		"служащ"
	]
};
function pad(n) {
	return String(n).padStart(2, "0");
}
function isoFromParts(y, m, d) {
	if (y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return null;
	const check = new Date(Date.UTC(y, m - 1, d));
	if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) return null;
	return `${y}-${pad(m)}-${pad(d)}`;
}
function isoFromDate(date) {
	if (Number.isNaN(date.getTime())) return null;
	return isoFromParts(date.getFullYear(), date.getMonth() + 1, date.getDate());
}
function normalizeTime(hour, minute) {
	const h = Number(hour);
	const m = Number(minute);
	if (h > 23 || m > 59) return null;
	return `${h}:${pad(m)}`;
}
function timesIn(text) {
	const re = /(?:^|[^\d])(\d{1,2})\s*[:.\-]\s*(\d{2})(?!\d)/g;
	const found = [];
	for (const match of text.matchAll(re)) {
		const time = normalizeTime(match[1] ?? "", match[2] ?? "");
		if (time && !found.includes(time)) found.push(time);
	}
	return found;
}
function clean(value) {
	return value.replace(/\u00a0/g, " ").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
function dateFromLoose(text, fallbackYear, fallbackMonth) {
	const source = clean(text);
	if (!source) return null;
	const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(source);
	if (iso) return isoFromParts(Number(iso[1]), Number(iso[2]), Number(iso[3]));
	const dotted = /^(\d{1,2})[./](\d{1,2})[./](\d{2,4})$/.exec(source);
	if (dotted) return isoFromParts(dotted[3].length === 2 ? 2e3 + Number(dotted[3]) : Number(dotted[3]), Number(dotted[2]), Number(dotted[1]));
	const monthNamed = /^(\d{1,2})\s+([а-яё]+)/i.exec(source.toLowerCase().replaceAll("ё", "е"));
	if (monthNamed) {
		const month = monthFromText(monthNamed[2] ?? "");
		const year = yearFromText(source) ?? fallbackYear;
		if (month) return isoFromParts(year, month, Number(monthNamed[1]));
	}
	if (/^\d{1,2}$/.test(source) && fallbackMonth) return isoFromParts(fallbackYear, fallbackMonth, Number(source));
	return null;
}
function scoreHeader(cells) {
	const joined = cells.map((cell) => cell.toLowerCase().replaceAll("ё", "е"));
	let score = 0;
	for (const aliases of Object.values(HEADER_ALIASES)) if (joined.some((cell) => aliases.some((alias) => cell.includes(alias)))) score += 1;
	if (joined.some((cell) => cell === "день")) score += 1;
	return score;
}
function columnMap(headers) {
	const map = {};
	headers.forEach((header, index) => {
		const value = header.toLowerCase().replaceAll("ё", "е");
		if (!value) return;
		if (value === "день" && map.date === void 0 && map.weekday === void 0) {
			map.date = index;
			return;
		}
		for (const key of Object.keys(HEADER_ALIASES)) {
			if (map[key] !== void 0) continue;
			if (HEADER_ALIASES[key].some((alias) => value.includes(alias))) {
				map[key] = index;
				return;
			}
		}
	});
	return map;
}
function cellText(cell) {
	if (!cell) return {
		text: "",
		iso: null
	};
	if (cell.t === "d" && cell.v instanceof Date) return {
		text: clean(String(cell.w ?? "")),
		iso: isoFromDate(cell.v)
	};
	if (cell.t === "n" && typeof cell.v === "number") {
		const coded = SSF.parse_date_code(cell.v);
		if (coded && cell.v > 2e4 && cell.v < 8e4) return {
			text: clean(String(cell.w ?? "")),
			iso: isoFromParts(coded.y, coded.m, coded.d)
		};
	}
	return {
		text: clean(String(cell.w ?? cell.v ?? "")),
		iso: null
	};
}
function splitServiceText(timeCell, serviceCell) {
	const service = clean(serviceCell);
	const lines = service.split(/\n+/).map((line) => line.trim()).filter(Boolean);
	const lined = lines.map((line) => {
		const match = /^(\d{1,2})\s*[:.\-]\s*(\d{2})\s*[-–—.]?\s*(.*)$/.exec(line);
		if (!match) return null;
		const time = normalizeTime(match[1] ?? "", match[2] ?? "");
		if (!time) return null;
		return {
			time,
			title: clean(match[3] ?? "")
		};
	}).filter((item) => Boolean(item && item.title));
	if (lined.length >= 1 && (lined.length >= 2 || timesIn(timeCell).length === 0)) return lined.map((item) => ({
		...item,
		notes: ""
	}));
	const columnTimes = timesIn(timeCell);
	if (columnTimes.length > 1) {
		const chunks = lines.length >= columnTimes.length ? lines : [service];
		return columnTimes.map((time, index) => ({
			time,
			title: clean((chunks[index] ?? service).replace(/^\d{1,2}\s*[:.\-]\s*\d{2}\s*/, "")),
			notes: ""
		}));
	}
	const time = columnTimes[0] ?? timesIn(service)[0] ?? "";
	if (!time || !service) return [];
	const [head, ...rest] = (clean(service.replace(new RegExp(`^${time.replace(":", "[:.\\-]\\s*")}\\s*[-–—.]?\\s*`), "")) || service).split(/\n+/);
	return [{
		time,
		title: clean(head ?? service),
		notes: clean(rest.join("\n"))
	}];
}
function parseScheduleBuffer(data) {
	const workbook = readSync(data, {
		type: "buffer",
		cellDates: true
	});
	const sheetName = workbook.SheetNames[0];
	if (!sheetName) return {
		services: [],
		warnings: ["В файле нет листов."],
		label: ""
	};
	const sheet = workbook.Sheets[sheetName];
	if (!sheet?.["!ref"]) return {
		services: [],
		warnings: ["Первый лист пуст."],
		label: ""
	};
	const range = utils.decode_range(sheet["!ref"]);
	const grid = [];
	for (let row = range.s.r; row <= range.e.r; row += 1) {
		const line = [];
		for (let col = range.s.c; col <= range.e.c; col += 1) line.push(cellText(sheet[utils.encode_cell({
			r: row,
			c: col
		})]));
		grid.push(line);
	}
	for (const merge of sheet["!merges"] ?? []) {
		const origin = grid[merge.s.r]?.[merge.s.c];
		if (!origin) continue;
		for (let row = merge.s.r; row <= merge.e.r; row += 1) for (let col = merge.s.c; col <= merge.e.c; col += 1) {
			const current = grid[row]?.[col];
			if (!current) continue;
			if (!current.text && origin.text) current.text = origin.text;
			if (!current.iso && origin.iso) current.iso = origin.iso;
		}
	}
	const warnings = [];
	const preamble = grid.slice(0, 8).map((row) => row.map((cell) => cell.text).join(" ")).join("\n");
	const fallbackYear = yearFromText(preamble) ?? yearFromText(sheetName) ?? (/* @__PURE__ */ new Date()).getFullYear();
	const fallbackMonth = monthFromText(preamble) ?? monthFromText(sheetName);
	let headerAt = -1;
	let best = 1;
	grid.forEach((row, index) => {
		const score = scoreHeader(row.map((cell) => cell.text));
		if (score > best) {
			best = score;
			headerAt = index;
		}
	});
	let columns = {};
	let start = 0;
	if (headerAt >= 0) {
		columns = columnMap(grid[headerAt]?.map((cell) => cell.text) ?? []);
		start = headerAt + 1;
	} else {
		warnings.push("Строка заголовков не найдена: дата ищется в первых колонках, службы — в последней.");
		const width = grid.reduce((max, row) => Math.max(max, row.length), 0);
		columns = {
			date: 0,
			saints: 1,
			time: 2,
			service: Math.max(3, width - 1)
		};
		if (width < 4) columns = {
			date: 0,
			service: Math.max(1, width - 1)
		};
	}
	const services = [];
	let carriedDate = null;
	let carriedSaints = "";
	let carriedClergy = "";
	for (let index = start; index < grid.length; index += 1) {
		const row = grid[index] ?? [];
		const pick = (key) => {
			const col = columns[key];
			return col === void 0 ? {
				text: "",
				iso: null
			} : row[col] ?? {
				text: "",
				iso: null
			};
		};
		const dateCell = pick("date");
		const saintsCell = pick("saints");
		const timeCell = pick("time");
		const serviceCell = pick("service");
		const clergyCell = pick("clergy");
		const explicit = dateCell.iso ?? dateFromLoose(dateCell.text, fallbackYear, fallbackMonth);
		if (explicit && explicit !== carriedDate) {
			if (!saintsCell.text) carriedSaints = "";
			if (!clergyCell.text) carriedClergy = "";
		}
		if (explicit) carriedDate = explicit;
		if (saintsCell.text) carriedSaints = saintsCell.text;
		if (clergyCell.text) carriedClergy = clergyCell.text;
		const chunks = splitServiceText(timeCell.text, serviceCell.text || (!columns.service ? timeCell.text : ""));
		if (!carriedDate || chunks.length === 0) continue;
		const date = carriedDate;
		for (const chunk of chunks) {
			if (!chunk.title) continue;
			services.push({
				date,
				time: chunk.time,
				title: chunk.title,
				saints: carriedSaints,
				clergy: clergyCell.text || carriedClergy,
				notes: chunk.notes
			});
		}
	}
	if (services.length === 0) warnings.push("Службы не распознаны. Проверьте колонки «Дата», «Время» и «Богослужение» или внесите расписание вручную.");
	const first = services[0]?.date ?? "";
	return {
		services,
		warnings,
		label: first ? `${weekdayRu(first) ? "" : ""}${first.slice(0, 7)}` : sheetName
	};
}
var CLERGY = [
	"протоиерей Алексий Круглик",
	"протоиерей Александр Торопов",
	"иерей Константин Федулов"
];
function priest(date, index) {
	return CLERGY[(Number(date.slice(-2)) + index) % CLERGY.length] ?? CLERGY[0];
}
var SUNDAYS = {
	"2026-12-06": "Неделя 27-я по Пятидесятнице.",
	"2026-12-13": "Неделя 28-я по Пятидесятнице. Апостола Андрея Первозванного.",
	"2026-12-20": "Неделя 29-я по Пятидесятнице.",
	"2026-12-27": "Неделя святых праотец.",
	"2027-01-03": "Неделя святых отец, перед Рождеством Христовым."
};
var SAINTS = {
	"2026-12-04": "Введение во храм Пресвятой Богородицы.",
	"2026-12-07": "Великомученицы Екатерины.",
	"2026-12-10": "Иконы Божией Матери «Знамение».",
	"2026-12-13": "Неделя 28-я по Пятидесятнице. Апостола Андрея Первозванного.",
	"2026-12-17": "Великомученицы Варвары. Преподобного Иоанна Дамаскина.",
	"2026-12-18": "Преподобного Саввы Освященного.",
	"2026-12-19": "Святителя Николая, архиепископа Мир Ликийских, чудотворца.",
	"2026-12-22": "Зачатие праведной Анною Пресвятой Богородицы.",
	"2026-12-25": "Святителя Спиридона, епископа Тримифунтского, чудотворца.",
	"2027-01-06": "Навечерие Рождества Христова (Рождественский сочельник).",
	"2027-01-07": "Рождество Господа Бога и Спаса нашего Иисуса Христа.",
	"2027-01-08": "Собор Пресвятой Богородицы."
};
function defaultSaints(date) {
	if (SUNDAYS[date]) return `${SUNDAYS[date]} Рождественский пост.`;
	if (SAINTS[date] && date < "2027-01-06") return `${SAINTS[date]} Рождественский пост.`;
	if (SAINTS[date]) return SAINTS[date];
	if (date >= "2027-01-08") return "Святки.";
	if (date === "2027-01-07") return SAINTS[date] ?? "Рождество Христово.";
	if (date >= "2027-01-02") return "Предпразднство Рождества Христова. Рождественский пост.";
	return "Рождественский пост.";
}
function weekdaySlots(date) {
	const dow = weekdayIndex(date);
	if (dow === 0) return [
		{
			time: "7:00",
			title: "Ранняя Божественная литургия",
			notes: "Исповедь — с начала литургии."
		},
		{
			time: "10:00",
			title: "Поздняя Божественная литургия"
		},
		{
			time: "17:00",
			title: `Вечерня. Утреня. Акафист ${Number(date.slice(-2)) % 2 === 0 ? "Живоначальной Троице" : "преподобному Пимену Великому"}`
		}
	];
	if (dow === 6) return [{
		time: "8:00",
		title: "Божественная литургия",
		notes: "Исповедь — с начала литургии."
	}, {
		time: "17:00",
		title: "Всенощное бдение"
	}];
	if (dow === 5) return [{
		time: "8:00",
		title: "Божественная литургия",
		notes: "Исповедь — с начала литургии."
	}, {
		time: "17:00",
		title: "Вечерня. Утреня. Параклисис Божией Матери"
	}];
	return [{
		time: "8:00",
		title: "Божественная литургия",
		notes: "Исповедь — с начала литургии."
	}, {
		time: "17:00",
		title: "Вечерня и утреня"
	}];
}
var FULL = {
	"2026-12-03": [{
		time: "8:00",
		title: "Божественная литургия",
		notes: "Исповедь — с начала литургии."
	}, {
		time: "17:00",
		title: "Всенощное бдение. Введение во храм Пресвятой Богородицы"
	}],
	"2026-12-04": [
		{
			time: "7:00",
			title: "Ранняя Божественная литургия",
			notes: "Исповедь — с начала литургии."
		},
		{
			time: "10:00",
			title: "Поздняя Божественная литургия"
		},
		{
			time: "17:00",
			title: "Вечерня и утреня"
		}
	],
	"2026-12-18": [{
		time: "8:00",
		title: "Божественная литургия",
		notes: "Исповедь — с начала литургии."
	}, {
		time: "17:00",
		title: "Всенощное бдение. Святителя Николая Чудотворца"
	}],
	"2026-12-19": [
		{
			time: "7:00",
			title: "Ранняя Божественная литургия",
			notes: "Исповедь — с начала литургии."
		},
		{
			time: "10:00",
			title: "Поздняя Божественная литургия. Молебен святителю Николаю"
		},
		{
			time: "17:00",
			title: "Всенощное бдение"
		}
	],
	"2027-01-06": [
		{
			time: "8:00",
			title: "Царские часы"
		},
		{
			time: "13:00",
			title: "Вечерня и Божественная литургия Василия Великого"
		},
		{
			time: "17:00",
			title: "Всенощное бдение Рождества Христова"
		}
	],
	"2027-01-07": [{
		time: "7:00",
		title: "Ранняя Божественная литургия",
		notes: "Исповедь — с начала литургии."
	}, {
		time: "10:00",
		title: "Поздняя Божественная литургия Рождества Христова"
	}],
	"2027-01-08": [
		{
			time: "7:00",
			title: "Ранняя Божественная литургия",
			notes: "Исповедь — с начала литургии."
		},
		{
			time: "10:00",
			title: "Поздняя Божественная литургия. Собор Пресвятой Богородицы"
		},
		{
			time: "17:00",
			title: "Вечерня и утреня"
		}
	]
};
function buildSeedServices() {
	const dates = eachDate("2026-12-01", "2027-01-08");
	const rows = [];
	for (const date of dates) {
		const slots = FULL[date] ?? weekdaySlots(date);
		const saints = SAINTS[date] ? date < "2027-01-06" ? `${SAINTS[date]} Рождественский пост.` : SAINTS[date] : defaultSaints(date);
		slots.forEach((slot, index) => {
			rows.push({
				date,
				time: slot.time,
				title: slot.title,
				saints,
				clergy: priest(date, index),
				notes: slot.notes ?? ""
			});
		});
	}
	return rows;
}
var DEFAULT_CONTACTS = {
	phone: "+7 (993) 625-22-60",
	email: "prpspimen22@mail.ru",
	address: "127006, Москва, Нововоротниковский пер., д. 3, стр. 1",
	hours: "Храм открыт ежедневно с 7:00 до 19:00, по воскресеньям — с 6:00.",
	metro: "Станция метро «Новослободская», далее пешком около 7 минут.",
	howTo: "Выйдите из метро «Новослободская» к Селезнёвской улице, поверните налево и идите прямо. Первый поворот направо — Нововоротниковский переулок. Храм сразу за красными воротами, дом 3.",
	note: "Записки на богослужение можно подать в свечном ящике или заранее в WhatsApp по телефону храма. Исповедь — ежедневно с начала литургии и во время вечернего богослужения."
};
var DEFAULT_CLERGY = [
	{
		id: "kruglik",
		name: "Алексий Демьянович Круглик",
		rank: "Протоиерей, настоятель",
		bio: "Родился 24 мая 1970 года. Окончил Московскую духовную семинарию и академию. 19 ноября 1995 года рукоположён во диакона, 13 сентября 1997 года — во пресвитера. Настоятель храма преподобного Пимена Великого в Новых Воротниках."
	},
	{
		id: "toropov",
		name: "Александр Анатольевич Торопов",
		rank: "Протоиерей",
		bio: "Родился 26 февраля 1950 года. Окончил Московскую духовную семинарию. 22 июля 1973 года рукоположён во диакона, 13 июня 1974 года — во пресвитера. Несёт пастырское служение в Пименовском храме."
	},
	{
		id: "fedulov",
		name: "Константин Александрович Федулов",
		rank: "Иерей",
		bio: "Родился 1 марта 1985 года. Окончил Николо-Угрешскую духовную семинарию. 12 июля 2006 года рукоположён во диакона, 14 октября 2010 года — во пресвитера."
	}
];
var DEFAULT_GREETING_TITLE = "Добро пожаловать";
var DEFAULT_GREETING = "Храм преподобного Пимена Великого в Новых Воротниках — один из старейших приходов Москвы, у Новослободской. Здесь ежедневно совершается Божественная литургия и вечернее богослужение. Приходите помолиться, поставить свечу и подать записку.";
var DEFAULT_HISTORY_LEAD = "Деревянная церковь слободы воротников появилась в Сущеве в 1658 году. Каменный храм, красные ворота и мраморный иконостас Фёдора Шехтеля хранят память четырёх столетий.";
var DEFAULT_HISTORY = `## Слобода воротников

Начало прихода относят к середине XVII века. В 1658 году, при государе Алексее Михайловиче и патриархе Никоне, слобода воротников — служилых людей, стерегших проездные башни крепости, — была переведена из Земляного города в село Сущево. На новом месте, у большого пруда, воротники поставили деревянную церковь: главный престол — во имя Живоначальной Троицы, придел — во имя преподобного Пимена Великого, которого они издавна почитали своим небесным покровителем.

Память о более древнем почитании связана с 1382 годом: летопись относит взятие Москвы Тохтамышем к кануну дня памяти преподобного Пимена. У стражей ворот со временем было два одноименных храма — «Пимен Старый» ближе к стенам и «Пимен Новый» в Новых Воротниках.

Каменный храм, дошедший до нас, сложился на рубеже XVII–XVIII веков. Ограда с воротами, шатровая по силуэту колокольня и красно-белые фасады в духе нарышкинского барокко стали привычной приметой Нововоротниковского переулка.

## Иконостас Шехтеля

На рубеже XIX и XX веков внутреннее убранство было пересоздано по проекту Фёдора Осиповича Шехтеля. Он обратился к византийскому строю: три алтаря объединил единый двухъярусный иконостас из белого итальянского мрамора. Росписи, резьба и оклады делали лучшие московские мастера той поры. Этот интерьер — один из самых цельных храмовых ансамблей Москвы своего времени — сохранился.

## Испытания XX века

После революции храм не закрывался. В 1920–1930-е годы настоятелем был протоиерей Николай Бажанов; вместе с ним служили священники, позднее прославленные в лике новомучеников. С 1936 года храм захватили обновленцы, и несколько лет он был связан с именем Александра Введенского.

В конце декабря 1946 года Пименовский храм вернулся к Московской Патриархии. Первым послевоенным настоятелем стал протоиерей Николай Чепурин. В следующие десятилетия восстанавливали иконы, росписи, ризницу, золочение куполов. 27 февраля 2012 года Божественную литургию в храме совершил Святейший Патриарх Кирилл.

Сегодня приход живёт ежедневным богослужением. Главный престол освящён в честь Живоначальной Троицы, приделы — во имя преподобного Пимена Великого и в честь Владимирской иконы Божией Матери.`;
var DEFAULT_SHRINES = `## Престолы

Главный престол — во имя Живоначальной Троицы. Престольный праздник — День Святой Троицы, Пятидесятница.

Правый придел — во имя преподобного Пимена Великого. Память преподобного — 9 сентября.

Левый придел — в честь Владимирской иконы Божией Матери. Праздники образа — 3 июня, 6 июля и 8 сентября.

## Чтимые иконы

Храмовый образ преподобного Пимена Великого начала XVIII века находится в иконостасе правого придела. Рядом на аналое — чтимый уменьшенный список с частицей мощей. В том же приделе — икона «Благовещение Пресвятой Богородицы», московское письмо конца XVII века.

В левом приделе — храмовый образ Владимирской иконы Божией Матери конца XVII века, Тихвинская икона XVIII века и «Спас — Великий Архиерей» начала XVIII века.

В храме также почиваются иконы великомученицы Анастасии Узорешительницы, блаженной Матроны Московской и мученика Иоанна Воина с частицами мощей.

## Преподобный Пимен Великий

Преподобный Пимен — один из великих египетских авв IV–V веков. Ещё юношей он вместе с братьями ушёл в скит, где просиял смирением и рассудительностью. Братия записывала его короткие слова: «Человеку нужно три вещи: бояться Бога, часто молиться и делать добро людям». Память его Церковь совершает 9 сентября. Тропарь, глас 8: «Слез твоих теченьми пустыни безплодное возделал еси… Пимене, отче наш, моли Христа Бога спастися душам нашим».`;
var SEED_NEWS = [
	{
		slug: "rozhdestvo-2027",
		title: "Рождественские богослужения",
		date: "2026-12-10",
		excerpt: "6 января — царские часы, литургия Василия Великого и всенощное бдение. 7 января — две Божественные литургии, в 7:00 и в 10:00.",
		cover: "/photos/wide.jpg",
		body: `Рождество Христово в нашем храме встретим так.

6 января, в навечерие:
— 8:00 — царские часы;
— 13:00 — вечерня и Божественная литургия святителя Василия Великого;
— 17:00 — всенощное бдение.

7 января, в самый праздник:
— 7:00 — ранняя Божественная литургия;
— 10:00 — поздняя Божественная литургия.

Исповедь — с начала каждой литургии. Записки на Рождество можно подать в свечном ящике или заранее в WhatsApp по телефону храма.

8 января, в Собор Пресвятой Богородицы, литургии в 7:00 и в 10:00.`
	},
	{
		slug: "vvedenie-2026",
		title: "Введение во храм Пресвятой Богородицы",
		date: "2026-12-03",
		excerpt: "3 декабря в 17:00 — всенощное бдение. 4 декабря две Божественные литургии: в 7:00 и в 10:00.",
		cover: "/photos/facade.jpg",
		body: `4 декабря Церковь празднует Введение во храм Пресвятой Богородицы — двунадесятый праздник.

Накануне, 3 декабря, в 17:00 совершается всенощное бдение.

В самый день праздника — ранняя Божественная литургия в 7:00 и поздняя в 10:00. Исповедь с начала литургии.

Вечером 4 декабря в 17:00 — вечернее богослужение.`
	},
	{
		slug: "post-i-zapiski",
		title: "Рождественский пост, исповедь и записки",
		date: "2026-11-28",
		excerpt: "Пост продолжается до рождественского сочельника. Исповедь ежедневно. Записки принимают в храме и по WhatsApp.",
		cover: "/photos/gate.jpg",
		body: `Рождественский пост идёт до 6 января.

Божественная литургия в будни — в 8:00, по воскресеньям и великим праздникам — в 7:00 и в 10:00. Вечернее богослужение — в 17:00. По субботам вечером и накануне праздников — всенощное бдение. По пятницам к вечерне присоединяется параклисис Божией Матери, если не совпадёт с бдением.

Исповедь совершается ежедневно: с начала литургии и во время вечернего богослужения.

Записки о здравии и об упокоении можно подать в свечной ящик или заранее в WhatsApp по номеру +7 (993) 625-22-60. В конце богослужения имена поминаются.`
	},
	{
		slug: "prestol-2024",
		title: "Престольный праздник преподобного Пимена",
		date: "2024-09-10",
		excerpt: "9 сентября 2024 года Божественную литургию в день памяти преподобного Пимена Великого возглавил митрополит Воскресенский Григорий.",
		cover: "/photos/belltower.jpg",
		body: `9 сентября 2024 года, в день памяти преподобного Пимена Великого, Божественную литургию в нашем храме совершил митрополит Воскресенский Григорий.

Его Высокопреосвященству сослужили протопресвитер Владимир Диваков, секретарь Святейшего Патриарха по городу Москве, благочинный и настоятель храма протоиерей Алексий Круглик вместе с духовенством.

За крестным ходом пропели вечную память Патриарху Пимену, тезоименитому в этот день. У иконы преподобного Пимена с частицей мощей было совершено славление.

Митрополит Григорий передал молящимся благословение Святейшего Патриарха Кирилла и посетил приходской музей истории храма.`
	}
];
var SEED_GALLERY = [
	{
		src: "/photos/hero.jpg",
		caption: "Северные ворота и колокольня с Нововоротниковского переулка",
		credit: "Wikimedia Commons, CC BY-SA",
		sort: 1
	},
	{
		src: "/photos/belltower.jpg",
		caption: "Колокольня храма",
		credit: "Lodo27, Wikimedia Commons, CC BY-SA 3.0",
		sort: 2
	},
	{
		src: "/photos/yard.jpg",
		caption: "Храм и Святые врата летом",
		credit: "Wikimedia Commons, CC BY-SA 3.0",
		sort: 3
	},
	{
		src: "/photos/wide.jpg",
		caption: "Купола и колокольня",
		credit: "Wikimedia Commons, CC BY-SA 4.0",
		sort: 4
	},
	{
		src: "/photos/facade.jpg",
		caption: "Красно-белый фасад храма",
		credit: "Wikimedia Commons, CC BY-SA 3.0",
		sort: 5
	},
	{
		src: "/photos/winter.jpg",
		caption: "Купол зимой, январь 2026 года",
		credit: "Wikimedia Commons, CC0",
		sort: 6
	},
	{
		src: "/photos/gate.jpg",
		caption: "Ограда с северными воротами",
		credit: "EACraske, Wikimedia Commons, CC BY-SA 4.0",
		sort: 7
	},
	{
		src: "/photos/dome.jpg",
		caption: "Главный купол",
		credit: "Wikimedia Commons, CC BY 3.0",
		sort: 8
	},
	{
		src: "/photos/interior.jpg",
		caption: "Мраморный иконостас по проекту Ф. О. Шехтеля. Исторический снимок",
		credit: "Общественное достояние",
		sort: 9
	},
	{
		src: "/photos/vertical.jpg",
		caption: "Храм преподобного Пимена Великого",
		credit: "A. Savin, Wikimedia Commons, CC BY-SA 3.0",
		sort: 10
	},
	{
		src: "/photos/south.jpg",
		caption: "Вид на храмовый двор",
		credit: "Wikimedia Commons, CC BY-SA 3.0",
		sort: 11
	}
];
var DEFAULT_PASSWORD = "Pimen1702";
var SEED_KEY = "seed_version";
function id() {
	return randomBytes(12).toString("hex");
}
function hashPassword(password, salt) {
	return scryptSync(password, salt, 32).toString("hex");
}
function safeEqual(a, b) {
	const left = Buffer.from(a);
	const right = Buffer.from(b);
	if (left.length !== right.length) return false;
	return timingSafeEqual(left, right);
}
function tokenHash(token) {
	return createHash("sha256").update(token).digest("hex");
}
async function setting(key) {
	return (await (await getSql())`select value from settings where key = ${key}`)[0]?.value ?? null;
}
async function putSetting(key, value) {
	await (await getSql())`
    insert into settings (key, value) values (${key}, ${value})
    on conflict (key) do update set value = excluded.value
  `;
}
var seeding = null;
async function seed() {
	const sql = await getSql();
	if ((await sql`select value from settings where key = ${SEED_KEY}`)[0]) return;
	await sql`delete from news`;
	await sql`delete from services`;
	await sql`delete from gallery`;
	const salt = randomBytes(16).toString("hex");
	await sql`
    insert into admin_auth (id, password_hash, salt)
    values (1, ${hashPassword(DEFAULT_PASSWORD, salt)}, ${salt})
    on conflict (id) do nothing
  `;
	await putSetting("greetingTitle", DEFAULT_GREETING_TITLE);
	await putSetting("greeting", DEFAULT_GREETING);
	await putSetting("historyLead", DEFAULT_HISTORY_LEAD);
	await putSetting("history", DEFAULT_HISTORY);
	await putSetting("shrines", DEFAULT_SHRINES);
	await putSetting("clergy", JSON.stringify(DEFAULT_CLERGY));
	await putSetting("contacts", JSON.stringify(DEFAULT_CONTACTS));
	for (const item of SEED_NEWS) await sql`
      insert into news (id, slug, title, date, excerpt, body, cover)
      values (${id()}, ${item.slug}, ${item.title}, ${item.date}, ${item.excerpt}, ${item.body}, ${item.cover})
    `;
	const services = buildSeedServices();
	for (let index = 0; index < services.length; index += 1) {
		const row = services[index];
		await sql`
      insert into services (id, date, time, title, saints, clergy, notes, sort)
      values (${id()}, ${row.date}, ${row.time}, ${row.title}, ${row.saints}, ${row.clergy}, ${row.notes}, ${index})
    `;
	}
	for (const item of SEED_GALLERY) await sql`
      insert into gallery (id, src, caption, credit, sort)
      values (${id()}, ${item.src}, ${item.caption}, ${item.credit}, ${item.sort})
    `;
	await putSetting(SEED_KEY, "1");
}
function ensureSeed() {
	if (!seeding) seeding = seed().catch((error) => {
		seeding = null;
		throw error;
	});
	return seeding;
}
function parseContacts(raw) {
	if (!raw) return DEFAULT_CONTACTS;
	try {
		const value = JSON.parse(raw);
		return {
			...DEFAULT_CONTACTS,
			...value
		};
	} catch {
		return DEFAULT_CONTACTS;
	}
}
function parseClergy(raw) {
	if (!raw) return DEFAULT_CLERGY;
	try {
		const value = JSON.parse(raw);
		if (!Array.isArray(value)) return DEFAULT_CLERGY;
		return value.filter((person) => person && person.name && person.rank);
	} catch {
		return DEFAULT_CLERGY;
	}
}
async function loadContent() {
	await ensureSeed();
	const [greetingTitle, greeting, historyLead, history, shrines, clergy, contacts] = await Promise.all([
		setting("greetingTitle"),
		setting("greeting"),
		setting("historyLead"),
		setting("history"),
		setting("shrines"),
		setting("clergy"),
		setting("contacts")
	]);
	return {
		greetingTitle: greetingTitle || "Добро пожаловать",
		greeting: greeting || "Храм преподобного Пимена Великого в Новых Воротниках — один из старейших приходов Москвы, у Новослободской. Здесь ежедневно совершается Божественная литургия и вечернее богослужение. Приходите помолиться, поставить свечу и подать записку.",
		historyLead: historyLead || "Деревянная церковь слободы воротников появилась в Сущеве в 1658 году. Каменный храм, красные ворота и мраморный иконостас Фёдора Шехтеля хранят память четырёх столетий.",
		history: history || DEFAULT_HISTORY,
		shrines: shrines || DEFAULT_SHRINES,
		clergy: parseClergy(clergy),
		contacts: parseContacts(contacts)
	};
}
async function loadServices() {
	await ensureSeed();
	return (await getSql())`
    select id, date, time, title, saints, clergy, notes, sort
    from services
    order by date, sort, time
  `;
}
async function loadNews() {
	await ensureSeed();
	return (await getSql())`
    select id, slug, title, date, excerpt, body, cover
    from news
    order by date desc, title
  `;
}
async function loadNewsItem(slug) {
	await ensureSeed();
	return (await (await getSql())`
    select id, slug, title, date, excerpt, body, cover
    from news
    where slug = ${slug}
  `)[0] ?? null;
}
async function loadGallery() {
	await ensureSeed();
	return (await getSql())`
    select id, src, caption, credit, sort
    from gallery
    order by sort, caption
  `;
}
async function loadHome() {
	const [content, services, news] = await Promise.all([
		loadContent(),
		loadServices(),
		loadNews()
	]);
	const today = moscowToday();
	const until = addDays(today, 2);
	return {
		content,
		upcoming: services.filter((service) => service.date >= today && service.date <= until),
		news: news.slice(0, 3),
		today
	};
}
async function requireAdmin(token) {
	if (!token || token.length < 20) throw new Error("Нужно войти в админку");
	await ensureSeed();
	const row = (await (await getSql())`
    select expires_at from admin_sessions where token_hash = ${tokenHash(token)}
  `)[0];
	if (!row || row.expires_at < (/* @__PURE__ */ new Date()).toISOString()) throw new Error("Сессия истекла. Войдите снова.");
}
async function login(password) {
	await ensureSeed();
	const sql = await getSql();
	const row = (await sql`
    select password_hash, salt from admin_auth where id = 1
  `)[0];
	if (!row || !safeEqual(hashPassword(password, row.salt), row.password_hash)) throw new Error("Неверный пароль");
	const token = randomBytes(32).toString("hex");
	const expires = new Date(Date.now() + 12096e5).toISOString();
	await sql`
    insert into admin_sessions (token_hash, expires_at) values (${tokenHash(token)}, ${expires})
  `;
	return token;
}
async function logout(token) {
	if (!token) return;
	await (await getSql())`delete from admin_sessions where token_hash = ${tokenHash(token)}`;
}
function slugify(value) {
	const map = {
		а: "a",
		б: "b",
		в: "v",
		г: "g",
		д: "d",
		е: "e",
		ё: "e",
		ж: "zh",
		з: "z",
		и: "i",
		й: "y",
		к: "k",
		л: "l",
		м: "m",
		н: "n",
		о: "o",
		п: "p",
		р: "r",
		с: "s",
		т: "t",
		у: "u",
		ф: "f",
		х: "h",
		ц: "ts",
		ч: "ch",
		ш: "sh",
		щ: "sch",
		ъ: "",
		ы: "y",
		ь: "",
		э: "e",
		ю: "yu",
		я: "ya"
	};
	const lower = value.toLowerCase().trim();
	let out = "";
	for (const char of lower) out += map[char] ?? char;
	out = out.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
	return out || `news-${Date.now()}`;
}
function cleanService(input) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) throw new Error("Дата в формате ГГГГ-ММ-ДД");
	const time = input.time.trim();
	const title = input.title.trim();
	if (!time || !title) throw new Error("У службы нужны время и название");
	return {
		id: id(),
		date: input.date,
		time,
		title,
		saints: (input.saints ?? "").trim(),
		clergy: (input.clergy ?? "").trim(),
		notes: (input.notes ?? "").trim(),
		sort: 0
	};
}
async function replaceServices(token, rows, mode, month) {
	await requireAdmin(token);
	const prepared = rows.map(cleanService);
	const sql = await getSql();
	if (mode === "month") {
		if (!month || !/^\d{4}-\d{2}$/.test(month)) throw new Error("Выберите месяц");
		await sql`delete from services where date like ${`${month}-%`}`;
	} else {
		const dates = [...new Set(prepared.map((row) => row.date))];
		for (const date of dates) await sql`delete from services where date = ${date}`;
	}
	for (let index = 0; index < prepared.length; index += 1) {
		const row = prepared[index];
		if (mode === "month" && monthKey(row.date) !== month) continue;
		await sql`
      insert into services (id, date, time, title, saints, clergy, notes, sort)
      values (${row.id}, ${row.date}, ${row.time}, ${row.title}, ${row.saints}, ${row.clergy}, ${row.notes}, ${index})
    `;
	}
	return prepared.length;
}
async function importExcel(token, base64) {
	await requireAdmin(token);
	const buffer = Buffer.from(base64, "base64");
	if (buffer.length < 16) throw new Error("Файл пустой");
	if (buffer.length > 6e6) throw new Error("Файл больше 6 МБ");
	const parsed = parseScheduleBuffer(buffer);
	if (parsed.services.length === 0) throw new Error(parsed.warnings[0] ?? "Не удалось разобрать файл");
	await replaceServices(token, parsed.services, "dates");
	return {
		count: parsed.services.length,
		warnings: parsed.warnings
	};
}
async function saveNews(token, input) {
	await requireAdmin(token);
	const title = input.title.trim();
	const body = input.body.trim();
	if (!title || !body) throw new Error("Нужны заголовок и текст");
	if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) throw new Error("Укажите дату");
	const sql = await getSql();
	const cover = input.cover.trim();
	if (input.id) {
		await sql`
      update news
      set title = ${title},
          date = ${input.date},
          excerpt = ${input.excerpt.trim() || title},
          body = ${body},
          cover = ${cover}
      where id = ${input.id}
    `;
		return;
	}
	let slug = slugify(input.slug || title);
	if ((await sql`select id from news where slug = ${slug}`)[0]) slug = `${slug}-${id().slice(0, 4)}`;
	await sql`
    insert into news (id, slug, title, date, excerpt, body, cover)
    values (${id()}, ${slug}, ${title}, ${input.date}, ${input.excerpt.trim() || title}, ${body}, ${cover})
  `;
}
async function deleteNews(token, newsId) {
	await requireAdmin(token);
	await (await getSql())`delete from news where id = ${newsId}`;
}
async function saveTexts(token, input) {
	await requireAdmin(token);
	await putSetting("greetingTitle", input.greetingTitle.trim() || "Добро пожаловать");
	await putSetting("greeting", input.greeting.trim());
	await putSetting("historyLead", input.historyLead.trim());
	await putSetting("history", input.history.trim());
	await putSetting("shrines", input.shrines.trim());
	const clergy = input.clergy.map((person) => ({
		id: person.id || id(),
		name: person.name.trim(),
		rank: person.rank.trim(),
		bio: person.bio.trim()
	})).filter((person) => person.name);
	await putSetting("clergy", JSON.stringify(clergy));
}
async function saveContacts(token, contacts) {
	await requireAdmin(token);
	const next = {
		phone: contacts.phone.trim(),
		email: contacts.email.trim(),
		address: contacts.address.trim(),
		hours: contacts.hours.trim(),
		metro: contacts.metro.trim(),
		howTo: contacts.howTo.trim(),
		note: contacts.note.trim()
	};
	if (!next.phone || !next.address) throw new Error("Нужны телефон и адрес");
	await putSetting("contacts", JSON.stringify(next));
}
function safeSrc(src) {
	if (src.startsWith("/photos/")) return src;
	if (src.startsWith("data:image/")) return src;
	if (/^https:\/\/.+/i.test(src)) return src;
	throw new Error("Фото должно быть файлом изображения");
}
async function addPhoto(token, input) {
	await requireAdmin(token);
	const src = safeSrc(input.src.trim());
	if (src.startsWith("data:") && src.length > 28e5) throw new Error("Слишком большой файл. Сожмите фото до 1,5 МБ.");
	const sql = await getSql();
	const rows = await sql`select coalesce(max(sort), 0) as sort from gallery`;
	const sort = Number(rows[0]?.sort ?? 0) + 1;
	await sql`
    insert into gallery (id, src, caption, credit, sort)
    values (${id()}, ${src}, ${input.caption.trim() || "Фотография храма"}, ${input.credit.trim()}, ${sort})
  `;
}
async function deletePhoto(token, photoId) {
	await requireAdmin(token);
	await (await getSql())`delete from gallery where id = ${photoId}`;
}
async function changePassword(token, current, next) {
	await requireAdmin(token);
	if (next.trim().length < 8) throw new Error("Новый пароль — не короче 8 символов");
	const sql = await getSql();
	const row = (await sql`
    select password_hash, salt from admin_auth where id = 1
  `)[0];
	if (!row || !safeEqual(hashPassword(current, row.salt), row.password_hash)) throw new Error("Текущий пароль не подошёл");
	const salt = randomBytes(16).toString("hex");
	await sql`
    update admin_auth set password_hash = ${hashPassword(next.trim(), salt)}, salt = ${salt} where id = 1
  `;
	await sql`delete from admin_sessions where token_hash <> ${tokenHash(token)}`;
}
//#endregion
export { addPhoto, changePassword, deleteNews, deletePhoto, importExcel, loadContent, loadGallery, loadHome, loadNews, loadNewsItem, loadServices, login, logout, replaceServices, saveContacts, saveNews, saveTexts };
