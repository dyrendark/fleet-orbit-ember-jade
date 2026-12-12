import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { getSql } from "@/lib/db";
import { addDays, moscowToday, monthKey } from "./dates";
import { parseScheduleBuffer } from "./parse-schedule";
import {
  buildSeedServices,
  DEFAULT_CLERGY,
  DEFAULT_CONTACTS,
  DEFAULT_GREETING,
  DEFAULT_GREETING_TITLE,
  DEFAULT_HISTORY,
  DEFAULT_HISTORY_LEAD,
  DEFAULT_PASSWORD,
  DEFAULT_SHRINES,
  SEED_GALLERY,
  SEED_NEWS,
} from "./seed-data";
import type { ClergyPerson, Contacts, GalleryItem, NewsItem, Service, SiteContent } from "./types";

const SEED_KEY = "seed_version";

function id(): string {
  return randomBytes(12).toString("hex");
}

function hashPassword(password: string, salt: string): string {
  return scryptSync(password, salt, 32).toString("hex");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

function tokenHash(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

async function setting(key: string): Promise<string | null> {
  const sql = await getSql();
  const rows = await sql<{ value: string }>`select value from settings where key = ${key}`;
  return rows[0]?.value ?? null;
}

async function putSetting(key: string, value: string): Promise<void> {
  const sql = await getSql();
  await sql`
    insert into settings (key, value) values (${key}, ${value})
    on conflict (key) do update set value = excluded.value
  `;
}

let seeding: Promise<void> | null = null;

async function seed(): Promise<void> {
  const sql = await getSql();
  const existing = await sql<{ value: string }>`select value from settings where key = ${SEED_KEY}`;
  if (existing[0]) return;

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

  for (const item of SEED_NEWS) {
    await sql`
      insert into news (id, slug, title, date, excerpt, body, cover)
      values (${id()}, ${item.slug}, ${item.title}, ${item.date}, ${item.excerpt}, ${item.body}, ${item.cover})
    `;
  }

  const services = buildSeedServices();
  for (let index = 0; index < services.length; index += 1) {
    const row = services[index]!;
    await sql`
      insert into services (id, date, time, title, saints, clergy, notes, sort)
      values (${id()}, ${row.date}, ${row.time}, ${row.title}, ${row.saints}, ${row.clergy}, ${row.notes}, ${index})
    `;
  }

  for (const item of SEED_GALLERY) {
    await sql`
      insert into gallery (id, src, caption, credit, sort)
      values (${id()}, ${item.src}, ${item.caption}, ${item.credit}, ${item.sort})
    `;
  }

  await putSetting(SEED_KEY, "1");
}

export function ensureSeed(): Promise<void> {
  if (!seeding) {
    seeding = seed().catch((error) => {
      seeding = null;
      throw error;
    });
  }
  return seeding;
}

function parseContacts(raw: string | null): Contacts {
  if (!raw) return DEFAULT_CONTACTS;
  try {
    const value = JSON.parse(raw) as Partial<Contacts>;
    return { ...DEFAULT_CONTACTS, ...value };
  } catch {
    return DEFAULT_CONTACTS;
  }
}

function parseClergy(raw: string | null): ClergyPerson[] {
  if (!raw) return DEFAULT_CLERGY;
  try {
    const value = JSON.parse(raw) as ClergyPerson[];
    if (!Array.isArray(value)) return DEFAULT_CLERGY;
    return value.filter((person) => person && person.name && person.rank);
  } catch {
    return DEFAULT_CLERGY;
  }
}

export async function loadContent(): Promise<SiteContent> {
  await ensureSeed();
  const [greetingTitle, greeting, historyLead, history, shrines, clergy, contacts] = await Promise.all([
    setting("greetingTitle"),
    setting("greeting"),
    setting("historyLead"),
    setting("history"),
    setting("shrines"),
    setting("clergy"),
    setting("contacts"),
  ]);
  return {
    greetingTitle: greetingTitle || DEFAULT_GREETING_TITLE,
    greeting: greeting || DEFAULT_GREETING,
    historyLead: historyLead || DEFAULT_HISTORY_LEAD,
    history: history || DEFAULT_HISTORY,
    shrines: shrines || DEFAULT_SHRINES,
    clergy: parseClergy(clergy),
    contacts: parseContacts(contacts),
  };
}

export async function loadServices(): Promise<Service[]> {
  await ensureSeed();
  const sql = await getSql();
  return sql<Service>`
    select id, date, time, title, saints, clergy, notes, sort
    from services
    order by date, sort, time
  `;
}

export async function loadNews(): Promise<NewsItem[]> {
  await ensureSeed();
  const sql = await getSql();
  return sql<NewsItem>`
    select id, slug, title, date, excerpt, body, cover
    from news
    order by date desc, title
  `;
}

export async function loadNewsItem(slug: string): Promise<NewsItem | null> {
  await ensureSeed();
  const sql = await getSql();
  const rows = await sql<NewsItem>`
    select id, slug, title, date, excerpt, body, cover
    from news
    where slug = ${slug}
  `;
  return rows[0] ?? null;
}

export async function loadGallery(): Promise<GalleryItem[]> {
  await ensureSeed();
  const sql = await getSql();
  return sql<GalleryItem>`
    select id, src, caption, credit, sort
    from gallery
    order by sort, caption
  `;
}

export async function loadHome() {
  const [content, services, news] = await Promise.all([loadContent(), loadServices(), loadNews()]);
  const today = moscowToday();
  const until = addDays(today, 2);
  const upcoming = services.filter((service) => service.date >= today && service.date <= until);
  return {
    content,
    upcoming,
    news: news.slice(0, 3),
    today,
  };
}

async function requireAdmin(token: string): Promise<void> {
  if (!token || token.length < 20) throw new Error("Нужно войти в админку");
  await ensureSeed();
  const sql = await getSql();
  const rows = await sql<{ expires_at: string }>`
    select expires_at from admin_sessions where token_hash = ${tokenHash(token)}
  `;
  const row = rows[0];
  if (!row || row.expires_at < new Date().toISOString()) {
    throw new Error("Сессия истекла. Войдите снова.");
  }
}

export async function login(password: string): Promise<string> {
  await ensureSeed();
  const sql = await getSql();
  const rows = await sql<{ password_hash: string; salt: string }>`
    select password_hash, salt from admin_auth where id = 1
  `;
  const row = rows[0];
  if (!row || !safeEqual(hashPassword(password, row.salt), row.password_hash)) {
    throw new Error("Неверный пароль");
  }
  const token = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString();
  await sql`
    insert into admin_sessions (token_hash, expires_at) values (${tokenHash(token)}, ${expires})
  `;
  return token;
}

export async function logout(token: string): Promise<void> {
  if (!token) return;
  const sql = await getSql();
  await sql`delete from admin_sessions where token_hash = ${tokenHash(token)}`;
}

function slugify(value: string): string {
  const map: Record<string, string> = {
    а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z", и: "i", й: "y",
    к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f",
    х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
  };
  const lower = value.toLowerCase().trim();
  let out = "";
  for (const char of lower) out += map[char] ?? char;
  out = out.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
  return out || `news-${Date.now()}`;
}

function cleanService(input: {
  date: string;
  time: string;
  title: string;
  saints?: string;
  clergy?: string;
  notes?: string;
}): Service {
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
    sort: 0,
  };
}

export async function replaceServices(
  token: string,
  rows: Array<{ date: string; time: string; title: string; saints?: string; clergy?: string; notes?: string }>,
  mode: "dates" | "month",
  month?: string,
): Promise<number> {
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
    const row = prepared[index]!;
    if (mode === "month" && monthKey(row.date) !== month) continue;
    await sql`
      insert into services (id, date, time, title, saints, clergy, notes, sort)
      values (${row.id}, ${row.date}, ${row.time}, ${row.title}, ${row.saints}, ${row.clergy}, ${row.notes}, ${index})
    `;
  }
  return prepared.length;
}

export async function importExcel(token: string, base64: string): Promise<{ count: number; warnings: string[] }> {
  await requireAdmin(token);
  const buffer = Buffer.from(base64, "base64");
  if (buffer.length < 16) throw new Error("Файл пустой");
  if (buffer.length > 6_000_000) throw new Error("Файл больше 6 МБ");
  const parsed = parseScheduleBuffer(buffer);
  if (parsed.services.length === 0) {
    throw new Error(parsed.warnings[0] ?? "Не удалось разобрать файл");
  }
  await replaceServices(token, parsed.services, "dates");
  return { count: parsed.services.length, warnings: parsed.warnings };
}

export async function saveNews(
  token: string,
  input: { id?: string; title: string; date: string; excerpt: string; body: string; cover: string; slug?: string },
): Promise<void> {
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
  const clash = await sql<{ id: string }>`select id from news where slug = ${slug}`;
  if (clash[0]) slug = `${slug}-${id().slice(0, 4)}`;
  await sql`
    insert into news (id, slug, title, date, excerpt, body, cover)
    values (${id()}, ${slug}, ${title}, ${input.date}, ${input.excerpt.trim() || title}, ${body}, ${cover})
  `;
}

export async function deleteNews(token: string, newsId: string): Promise<void> {
  await requireAdmin(token);
  const sql = await getSql();
  await sql`delete from news where id = ${newsId}`;
}

export async function saveTexts(
  token: string,
  input: {
    greetingTitle: string;
    greeting: string;
    historyLead: string;
    history: string;
    shrines: string;
    clergy: ClergyPerson[];
  },
): Promise<void> {
  await requireAdmin(token);
  await putSetting("greetingTitle", input.greetingTitle.trim() || DEFAULT_GREETING_TITLE);
  await putSetting("greeting", input.greeting.trim());
  await putSetting("historyLead", input.historyLead.trim());
  await putSetting("history", input.history.trim());
  await putSetting("shrines", input.shrines.trim());
  const clergy = input.clergy
    .map((person) => ({
      id: person.id || id(),
      name: person.name.trim(),
      rank: person.rank.trim(),
      bio: person.bio.trim(),
    }))
    .filter((person) => person.name);
  await putSetting("clergy", JSON.stringify(clergy));
}

export async function saveContacts(token: string, contacts: Contacts): Promise<void> {
  await requireAdmin(token);
  const next: Contacts = {
    phone: contacts.phone.trim(),
    email: contacts.email.trim(),
    address: contacts.address.trim(),
    hours: contacts.hours.trim(),
    metro: contacts.metro.trim(),
    howTo: contacts.howTo.trim(),
    note: contacts.note.trim(),
  };
  if (!next.phone || !next.address) throw new Error("Нужны телефон и адрес");
  await putSetting("contacts", JSON.stringify(next));
}

function safeSrc(src: string): string {
  if (src.startsWith("/photos/")) return src;
  if (src.startsWith("data:image/")) return src;
  if (/^https:\/\/.+/i.test(src)) return src;
  throw new Error("Фото должно быть файлом изображения");
}

export async function addPhoto(token: string, input: { src: string; caption: string; credit: string }): Promise<void> {
  await requireAdmin(token);
  const src = safeSrc(input.src.trim());
  if (src.startsWith("data:") && src.length > 2_800_000) throw new Error("Слишком большой файл. Сожмите фото до 1,5 МБ.");
  const sql = await getSql();
  const rows = await sql<{ sort: number }>`select coalesce(max(sort), 0) as sort from gallery`;
  const sort = Number(rows[0]?.sort ?? 0) + 1;
  await sql`
    insert into gallery (id, src, caption, credit, sort)
    values (${id()}, ${src}, ${input.caption.trim() || "Фотография храма"}, ${input.credit.trim()}, ${sort})
  `;
}

export async function deletePhoto(token: string, photoId: string): Promise<void> {
  await requireAdmin(token);
  const sql = await getSql();
  await sql`delete from gallery where id = ${photoId}`;
}

export async function changePassword(token: string, current: string, next: string): Promise<void> {
  await requireAdmin(token);
  if (next.trim().length < 8) throw new Error("Новый пароль — не короче 8 символов");
  const sql = await getSql();
  const rows = await sql<{ password_hash: string; salt: string }>`
    select password_hash, salt from admin_auth where id = 1
  `;
  const row = rows[0];
  if (!row || !safeEqual(hashPassword(current, row.salt), row.password_hash)) {
    throw new Error("Текущий пароль не подошёл");
  }
  const salt = randomBytes(16).toString("hex");
  await sql`
    update admin_auth set password_hash = ${hashPassword(next.trim(), salt)}, salt = ${salt} where id = 1
  `;
  await sql`delete from admin_sessions where token_hash <> ${tokenHash(token)}`;
}
