import { monthFromText, weekdayRu, yearFromText } from "./dates.ts";
import type { ParsedService } from "./types";
import * as XLSX from "xlsx";

export type ParseResult = {
  services: ParsedService[];
  warnings: string[];
  label: string;
};

type Cell = { text: string; iso: string | null };

const HEADER_ALIASES: Record<"date" | "weekday" | "saints" | "time" | "service" | "clergy", string[]> = {
  date: ["дата", "число", "день месяца"],
  weekday: ["день недели", "weekday"],
  saints: ["свят", "памят", "праздн"],
  time: ["время", "час"],
  service: ["богослуж", "служб", "чинопоследован", "описан"],
  clergy: ["священ", "клир", "служащ"],
};

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function isoFromParts(y: number, m: number, d: number): string | null {
  if (y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const check = new Date(Date.UTC(y, m - 1, d));
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) return null;
  return `${y}-${pad(m)}-${pad(d)}`;
}

function isoFromDate(date: Date): string | null {
  if (Number.isNaN(date.getTime())) return null;
  return isoFromParts(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

function normalizeTime(hour: string, minute: string): string | null {
  const h = Number(hour);
  const m = Number(minute);
  if (h > 23 || m > 59) return null;
  return `${h}:${pad(m)}`;
}

function timesIn(text: string): string[] {
  const re = /(?:^|[^\d])(\d{1,2})\s*[:.\-]\s*(\d{2})(?!\d)/g;
  const found: string[] = [];
  for (const match of text.matchAll(re)) {
    const time = normalizeTime(match[1] ?? "", match[2] ?? "");
    if (time && !found.includes(time)) found.push(time);
  }
  return found;
}

function clean(value: string): string {
  return value.replace(/\u00a0/g, " ").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

function dateFromLoose(text: string, fallbackYear: number, fallbackMonth: number | null): string | null {
  const source = clean(text);
  if (!source) return null;
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(source);
  if (iso) return isoFromParts(Number(iso[1]), Number(iso[2]), Number(iso[3]));
  const dotted = /^(\d{1,2})[./](\d{1,2})[./](\d{2,4})$/.exec(source);
  if (dotted) {
    const year = dotted[3]!.length === 2 ? 2000 + Number(dotted[3]) : Number(dotted[3]);
    return isoFromParts(year, Number(dotted[2]), Number(dotted[1]));
  }
  const monthNamed = /^(\d{1,2})\s+([а-яё]+)/i.exec(source.toLowerCase().replaceAll("ё", "е"));
  if (monthNamed) {
    const month = monthFromText(monthNamed[2] ?? "");
    const year = yearFromText(source) ?? fallbackYear;
    if (month) return isoFromParts(year, month, Number(monthNamed[1]));
  }
  if (/^\d{1,2}$/.test(source) && fallbackMonth) {
    return isoFromParts(fallbackYear, fallbackMonth, Number(source));
  }
  return null;
}

function scoreHeader(cells: string[]): number {
  const joined = cells.map((cell) => cell.toLowerCase().replaceAll("ё", "е"));
  let score = 0;
  for (const aliases of Object.values(HEADER_ALIASES)) {
    if (joined.some((cell) => aliases.some((alias) => cell.includes(alias)))) score += 1;
  }
  if (joined.some((cell) => cell === "день")) score += 1;
  return score;
}

function columnMap(headers: string[]): Partial<Record<keyof typeof HEADER_ALIASES, number>> {
  const map: Partial<Record<keyof typeof HEADER_ALIASES, number>> = {};
  headers.forEach((header, index) => {
    const value = header.toLowerCase().replaceAll("ё", "е");
    if (!value) return;
    if (value === "день" && map.date === undefined && map.weekday === undefined) {
      map.date = index;
      return;
    }
    for (const key of Object.keys(HEADER_ALIASES) as Array<keyof typeof HEADER_ALIASES>) {
      if (map[key] !== undefined) continue;
      if (HEADER_ALIASES[key].some((alias) => value.includes(alias))) {
        map[key] = index;
        return;
      }
    }
  });
  return map;
}

function cellText(cell: XLSX.CellObject | undefined): Cell {
  if (!cell) return { text: "", iso: null };
  if (cell.t === "d" && cell.v instanceof Date) {
    return { text: clean(String(cell.w ?? "")), iso: isoFromDate(cell.v) };
  }
  if (cell.t === "n" && typeof cell.v === "number") {
    const coded = XLSX.SSF.parse_date_code(cell.v);
    if (coded && cell.v > 20000 && cell.v < 80000) {
      return {
        text: clean(String(cell.w ?? "")),
        iso: isoFromParts(coded.y, coded.m, coded.d),
      };
    }
  }
  const text = clean(String(cell.w ?? cell.v ?? ""));
  return { text, iso: null };
}

function splitServiceText(timeCell: string, serviceCell: string): Array<{ time: string; title: string; notes: string }> {
  const service = clean(serviceCell);
  const lines = service.split(/\n+/).map((line) => line.trim()).filter(Boolean);
  const lined = lines
    .map((line) => {
      const match = /^(\d{1,2})\s*[:.\-]\s*(\d{2})\s*[-–—.]?\s*(.*)$/.exec(line);
      if (!match) return null;
      const time = normalizeTime(match[1] ?? "", match[2] ?? "");
      if (!time) return null;
      return { time, title: clean(match[3] ?? "") };
    })
    .filter((item): item is { time: string; title: string } => Boolean(item && item.title));

  if (lined.length >= 1 && (lined.length >= 2 || timesIn(timeCell).length === 0)) {
    return lined.map((item) => ({ ...item, notes: "" }));
  }

  const columnTimes = timesIn(timeCell);
  if (columnTimes.length > 1) {
    const chunks = lines.length >= columnTimes.length ? lines : [service];
    return columnTimes.map((time, index) => ({
      time,
      title: clean((chunks[index] ?? service).replace(/^\d{1,2}\s*[:.\-]\s*\d{2}\s*/, "")),
      notes: "",
    }));
  }

  const time = columnTimes[0] ?? timesIn(service)[0] ?? "";
  if (!time || !service) return [];
  const title = clean(service.replace(new RegExp(`^${time.replace(":", "[:.\\-]\\s*")}\\s*[-–—.]?\\s*`), ""));
  const [head, ...rest] = (title || service).split(/\n+/);
  return [{ time, title: clean(head ?? service), notes: clean(rest.join("\n")) }];
}

export function parseScheduleBuffer(data: Buffer | Uint8Array): ParseResult {
  const workbook = XLSX.read(data, { type: "buffer", cellDates: true });
  const sheetName = workbook.SheetNames[0];
  if (!sheetName) return { services: [], warnings: ["В файле нет листов."], label: "" };
  const sheet = workbook.Sheets[sheetName];
  if (!sheet?.["!ref"]) return { services: [], warnings: ["Первый лист пуст."], label: "" };

  const range = XLSX.utils.decode_range(sheet["!ref"]);
  const grid: Cell[][] = [];
  for (let row = range.s.r; row <= range.e.r; row += 1) {
    const line: Cell[] = [];
    for (let col = range.s.c; col <= range.e.c; col += 1) {
      line.push(cellText(sheet[XLSX.utils.encode_cell({ r: row, c: col })]));
    }
    grid.push(line);
  }

  for (const merge of sheet["!merges"] ?? []) {
    const origin = grid[merge.s.r]?.[merge.s.c];
    if (!origin) continue;
    for (let row = merge.s.r; row <= merge.e.r; row += 1) {
      for (let col = merge.s.c; col <= merge.e.c; col += 1) {
        const current = grid[row]?.[col];
        if (!current) continue;
        if (!current.text && origin.text) current.text = origin.text;
        if (!current.iso && origin.iso) current.iso = origin.iso;
      }
    }
  }

  const warnings: string[] = [];
  const preamble = grid
    .slice(0, 8)
    .map((row) => row.map((cell) => cell.text).join(" "))
    .join("\n");
  const fallbackYear = yearFromText(preamble) ?? yearFromText(sheetName) ?? new Date().getFullYear();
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

  let columns: Partial<Record<keyof typeof HEADER_ALIASES, number>> = {};
  let start = 0;
  if (headerAt >= 0) {
    columns = columnMap(grid[headerAt]?.map((cell) => cell.text) ?? []);
    start = headerAt + 1;
  } else {
    warnings.push("Строка заголовков не найдена: дата ищется в первых колонках, службы — в последней.");
    const width = grid.reduce((max, row) => Math.max(max, row.length), 0);
    columns = { date: 0, saints: 1, time: 2, service: Math.max(3, width - 1) };
    if (width < 4) {
      columns = { date: 0, service: Math.max(1, width - 1) };
    }
  }

  const services: ParsedService[] = [];
  let carriedDate: string | null = null;
  let carriedSaints = "";
  let carriedClergy = "";

  for (let index = start; index < grid.length; index += 1) {
    const row = grid[index] ?? [];
    const pick = (key: keyof typeof HEADER_ALIASES) => {
      const col = columns[key];
      return col === undefined ? { text: "", iso: null } : (row[col] ?? { text: "", iso: null });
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
        notes: chunk.notes,
      });
    }
  }

  if (services.length === 0) {
    warnings.push("Службы не распознаны. Проверьте колонки «Дата», «Время» и «Богослужение» или внесите расписание вручную.");
  }

  const first = services[0]?.date ?? "";
  const label = first ? `${weekdayRu(first) ? "" : ""}${first.slice(0, 7)}` : sheetName;
  return { services, warnings, label };
}
