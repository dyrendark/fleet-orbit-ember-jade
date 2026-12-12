import { mkdirSync, writeFileSync } from "node:fs";
import * as XLSX from "xlsx";
import { parseScheduleBuffer } from "../src/lib/church/parse-schedule.ts";

const rows = [
  ["Расписание богослужений храма прп. Пимена Великого"],
  ["Декабрь 2026"],
  [],
  ["Дата", "День недели", "Память святых", "Время", "Богослужение", "Священнослужитель"],
  ["1 декабря", "Вторник", "Рождественский пост.", "8:00", "Божественная литургия.\nИсповедь — с начала литургии.", "иерей Константин Федулов"],
  [null, null, null, "17:00", "Вечерня и утреня.\nЗаписки читаются в конце богослужения.", "протоиерей Александр Торопов"],
  ["13 декабря", "Воскресенье", "Неделя 28-я по Пятидесятнице.\nАпостол Андрей Первозванный.", "7:00", "Ранняя Божественная литургия", "протоиерей Алексий Круглик"],
  [null, null, null, "10:00", "Поздняя Божественная литургия", "протоиерей Александр Торопов"],
  [null, null, null, "17:00", "Вечерня. Утреня. Акафист преподобному Пимену Великому", "иерей Константин Федулов"],
  ["19 декабря", "Суббота", "Святителя Николая Чудотворца. Рождественский пост.", "", "7:00 Ранняя Божественная литургия\n10:00 Поздняя Божественная литургия. Молебен святителю Николаю\n17:00 Всенощное бдение", "протоиерей Алексий Круглик"],
];

const sheet = XLSX.utils.aoa_to_sheet(rows);
sheet["!merges"] = [
  { s: { r: 0, c: 0 }, e: { r: 0, c: 5 } },
  { s: { r: 4, c: 0 }, e: { r: 5, c: 0 } },
  { s: { r: 4, c: 1 }, e: { r: 5, c: 1 } },
  { s: { r: 4, c: 2 }, e: { r: 5, c: 2 } },
  { s: { r: 6, c: 0 }, e: { r: 8, c: 0 } },
  { s: { r: 6, c: 1 }, e: { r: 8, c: 1 } },
  { s: { r: 6, c: 2 }, e: { r: 8, c: 2 } },
];
sheet["!cols"] = [{ wch: 16 }, { wch: 16 }, { wch: 42 }, { wch: 10 }, { wch: 62 }, { wch: 36 }];

const book = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(book, sheet, "Декабрь 2026");
mkdirSync("public/samples", { recursive: true });
const buffer = XLSX.write(book, { type: "buffer", bookType: "xlsx" });
writeFileSync("public/samples/raspisanie-dekabr-2026.xlsx", buffer);

const parsed = parseScheduleBuffer(buffer);
const summary = parsed.services.map((service) => `${service.date} ${service.time} ${service.title}`).join("\n");
if (parsed.services.length !== 8) {
  console.error(summary);
  console.error(parsed.warnings);
  throw new Error(`expected 8 services, got ${parsed.services.length}`);
}
const nicholas = parsed.services.filter((service) => service.date === "2026-12-19");
if (nicholas.length !== 3) throw new Error("Nicholas day should have 3 services");
const sunday = parsed.services.filter((service) => service.date === "2026-12-13");
if (sunday.length !== 3) throw new Error("Sunday should keep merged date across 3 liturgies");
if (!sunday.every((service) => service.saints.includes("Андрей"))) throw new Error("saints were not copied from merged cells");
console.log("sample xlsx ok\n" + summary);
