import { o as __toESM } from "../_runtime.mjs";
import { i as formatRuDate, o as monthKey, r as formatMonth, s as moscowToday } from "./dates-CcUZcVjg.mjs";
import { C as require_jsx_runtime, S as useRouter, Z as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell } from "./shell-BjEaYd7x.mjs";
import { S as uploadSchedule, _ as saveNewsItem, b as saveSiteTexts, f as addGalleryPhoto, g as removeNews, h as removeGalleryPhoto, m as logoutAdmin, p as loginAdmin, u as Route$8, v as saveSchedule, x as updatePassword, y as saveSiteContacts } from "./router-KXnmvwcl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-e9ZYYdiN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TOKEN_KEY = "pimen-admin-token";
var TABS = [
	{
		id: "schedule",
		label: "Расписание"
	},
	{
		id: "news",
		label: "Новости"
	},
	{
		id: "texts",
		label: "Тексты"
	},
	{
		id: "gallery",
		label: "Галерея"
	},
	{
		id: "contacts",
		label: "Контакты"
	},
	{
		id: "password",
		label: "Пароль"
	}
];
function readFile(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result ?? ""));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Не удалось прочитать файл"));
		reader.readAsDataURL(file);
	});
}
async function fileToBase64(file) {
	const bytes = new Uint8Array(await file.arrayBuffer());
	let binary = "";
	const size = 32768;
	for (let index = 0; index < bytes.length; index += size) binary += String.fromCharCode(...bytes.subarray(index, index + size));
	return btoa(binary);
}
function rowsFrom(services, month) {
	return services.filter((service) => monthKey(service.date) === month).map((service) => ({
		key: service.id,
		date: service.date,
		time: service.time,
		title: service.title,
		saints: service.saints,
		clergy: service.clergy,
		notes: service.notes
	}));
}
function AdminApp({ services, news, content, gallery }) {
	const router = useRouter();
	const [token, setToken] = (0, import_react.useState)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [tab, setTab] = (0, import_react.useState)("schedule");
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setToken(localStorage.getItem(TOKEN_KEY));
		setReady(true);
	}, []);
	async function refresh() {
		await router.invalidate();
	}
	function fail(reason) {
		const message = reason instanceof Error ? reason.message : "Не получилось сохранить";
		if (message.includes("Сессия") || message.includes("войти")) {
			localStorage.removeItem(TOKEN_KEY);
			setToken(null);
		}
		setError(message);
	}
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-16 text-muted",
		children: "Загрузка…"
	});
	if (!token) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Login, { onSuccess: (value) => {
		localStorage.setItem(TOKEN_KEY, value);
		setToken(value);
		setError("");
	} });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-8 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-pompeian uppercase",
					children: "Служебный вход"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-serif text-4xl",
					children: "Админка"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 border border-line px-4 text-sm",
					onClick: () => {
						logoutAdmin({ data: token }).finally(() => {
							localStorage.removeItem(TOKEN_KEY);
							setToken(null);
						});
					},
					children: "Выйти"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex gap-2 overflow-x-auto pb-1",
				children: TABS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setTab(item.id);
						setError("");
						setNotice("");
					},
					className: tab === item.id ? "h-11 shrink-0 bg-pompeian px-4 text-sm text-milk" : "h-11 shrink-0 border border-line bg-paper px-4 text-sm",
					children: item.label
				}, item.id))
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 border border-pompeian bg-paper px-4 py-3 text-sm text-rio",
				children: error
			}) : null,
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 border border-line bg-paper px-4 py-3 text-sm text-ink",
				children: notice
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [
					tab === "schedule" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScheduleEditor, {
						token,
						services,
						onError: fail,
						onSaved: async (message) => {
							setNotice(message);
							setError("");
							await refresh();
						}
					}) : null,
					tab === "news" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsEditor, {
						token,
						news,
						onError: fail,
						onSaved: async (message) => {
							setNotice(message);
							setError("");
							await refresh();
						}
					}) : null,
					tab === "texts" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextsEditor, {
						token,
						content,
						onError: fail,
						onSaved: async () => {
							setNotice("Тексты сохранены");
							setError("");
							await refresh();
						}
					}) : null,
					tab === "gallery" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryEditor, {
						token,
						gallery,
						onError: fail,
						onSaved: async (message) => {
							setNotice(message);
							setError("");
							await refresh();
						}
					}) : null,
					tab === "contacts" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactsEditor, {
						token,
						contacts: content.contacts,
						onError: fail,
						onSaved: async () => {
							setNotice("Контакты сохранены");
							setError("");
							await refresh();
						}
					}) : null,
					tab === "password" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordEditor, {
						token,
						onError: fail,
						onSaved: () => {
							setNotice("Пароль изменён");
							setError("");
						}
					}) : null
				]
			})
		]
	});
}
function Login({ onSuccess }) {
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mx-auto max-w-md px-4 py-16",
		onSubmit: (event) => {
			event.preventDefault();
			setPending(true);
			setError("");
			loginAdmin({ data: password }).then(onSuccess).catch((reason) => setError(reason instanceof Error ? reason.message : "Ошибка входа")).finally(() => setPending(false));
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-widest text-pompeian uppercase",
				children: "Храм"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-serif text-4xl",
				children: "Вход для администратора"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted",
				children: [
					"Пароль по умолчанию: ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-ink",
						children: "Pimen1702"
					}),
					". После входа смените его во вкладке «Пароль»."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-6 block text-sm",
				children: ["Пароль", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "password",
					value: password,
					onChange: (event) => setPassword(event.target.value),
					className: "field mt-2 focus:border-pompeian",
					autoComplete: "current-password",
					required: true
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-rio",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				disabled: pending,
				className: "mt-5 h-12 bg-pompeian px-6 text-sm font-semibold text-milk hover:bg-lava disabled:opacity-60",
				children: pending ? "Входим…" : "Войти"
			})
		]
	});
}
function ScheduleEditor({ token, services, onError, onSaved }) {
	const months = (0, import_react.useMemo)(() => {
		const keys = [...new Set(services.map((service) => monthKey(service.date)))].sort();
		const today = moscowToday().slice(0, 7);
		if (!keys.includes(today)) keys.push(today);
		return keys.sort();
	}, [services]);
	const [month, setMonth] = (0, import_react.useState)(months.includes(moscowToday().slice(0, 7)) ? moscowToday().slice(0, 7) : months[0]);
	const [rows, setRows] = (0, import_react.useState)(() => rowsFrom(services, month));
	const [pending, setPending] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setRows(rowsFrom(services, month));
	}, [services, month]);
	function update(key, patch) {
		setRows((current) => current.map((row) => row.key === key ? {
			...row,
			...patch
		} : row));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border border-line bg-paper p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl",
						children: "Файл Excel"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-3xl text-sm leading-relaxed text-muted",
						children: "Первые строки могут быть названием («Расписание на декабрь 2026»). Дальше шапка: Дата, День недели, Память святых, Время, Богослужение, Священнослужитель. Объединённые ячейки даты поддерживаются. Несколько литургий в один день — отдельные строки или несколько строк в одной ячейке, каждая начинается со времени (7:00, 10:00). Если колонки названы чуть иначе — «Число», «Служба», «Священник» — файл тоже разберётся. После загрузки расписание можно поправить вручную."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "text-rio underline decoration-pompeian underline-offset-4",
							href: "/samples/raspisanie-dekabr-2026.xlsx",
							children: "Скачать пример на декабрь"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 inline-flex h-12 cursor-pointer items-center bg-pompeian px-5 text-sm font-semibold text-milk hover:bg-lava",
						children: ["Загрузить .xlsx", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "file",
							accept: ".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
							className: "sr-only",
							onChange: (event) => {
								const file = event.target.files?.[0];
								event.target.value = "";
								if (!file) return;
								setPending(true);
								fileToBase64(file).then((fileBase64) => uploadSchedule({ data: {
									token,
									fileBase64
								} })).then((result) => onSaved(`Загружено служб: ${result.count}${result.warnings.length ? `. ${result.warnings.join(" ")}` : ""}`)).catch(onError).finally(() => setPending(false));
							}
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center gap-2 text-sm",
					children: ["Месяц", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: month,
						onChange: (event) => setMonth(event.target.value),
						className: "h-11 border border-line bg-paper px-3",
						children: months.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: item,
							children: formatMonth(item)
						}, item))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 border border-line px-4 text-sm",
					onClick: () => setRows((current) => [...current, {
						key: `new-${Date.now()}`,
						date: `${month}-01`,
						time: "8:00",
						title: "Божественная литургия",
						saints: "",
						clergy: "",
						notes: ""
					}]),
					children: "Добавить службу"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 border border-line bg-paper p-4 md:grid-cols-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs text-muted md:col-span-1",
							children: ["Дата", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: row.date,
								onChange: (event) => update(row.key, { date: event.target.value }),
								className: "field mt-1"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs text-muted",
							children: ["Время", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: row.time,
								onChange: (event) => update(row.key, { time: event.target.value }),
								className: "field mt-1"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs text-muted md:col-span-2",
							children: ["Богослужение", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: row.title,
								onChange: (event) => update(row.key, { title: event.target.value }),
								className: "field mt-1"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs text-muted md:col-span-2",
							children: ["Священник", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: row.clergy,
								onChange: (event) => update(row.key, { clergy: event.target.value }),
								className: "field mt-1"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs text-muted md:col-span-3",
							children: ["Святые / день", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: row.saints,
								onChange: (event) => update(row.key, { saints: event.target.value }),
								className: "field mt-1"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs text-muted md:col-span-2",
							children: ["Примечание", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: row.notes,
								onChange: (event) => update(row.key, { notes: event.target.value }),
								className: "field mt-1"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 self-end text-sm text-rio",
							onClick: () => setRows((current) => current.filter((item) => item.key !== row.key)),
							children: "Удалить"
						})
					]
				}, row.key)), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "В этом месяце служб нет."
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: pending,
				className: "h-12 bg-pompeian px-6 text-sm font-semibold text-milk hover:bg-lava disabled:opacity-60",
				onClick: () => {
					setPending(true);
					saveSchedule({ data: {
						token,
						month,
						services: rows.map(({ date, time, title, saints, clergy, notes }) => ({
							date,
							time,
							title,
							saints,
							clergy,
							notes
						}))
					} }).then(() => onSaved(`Сохранён ${formatMonth(month)}`)).catch(onError).finally(() => setPending(false));
				},
				children: "Сохранить месяц"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: "Сохранение заменяет службы только выбранного месяца. Остальные месяцы не трогает."
			})
		]
	});
}
var emptyNews = {
	id: "",
	title: "",
	date: moscowToday(),
	excerpt: "",
	body: "",
	cover: ""
};
function NewsEditor({ token, news, onError, onSaved }) {
	const [form, setForm] = (0, import_react.useState)(emptyNews);
	const [pending, setPending] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-8 lg:grid-cols-[1fr_18rem]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-3",
			onSubmit: (event) => {
				event.preventDefault();
				setPending(true);
				saveNewsItem({ data: {
					token,
					id: form.id || void 0,
					title: form.title,
					date: form.date,
					excerpt: form.excerpt,
					body: form.body,
					cover: form.cover
				} }).then(() => {
					setForm(emptyNews);
					return onSaved("Новость сохранена");
				}).catch(onError).finally(() => setPending(false));
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: form.id ? "Редактирование" : "Новая новость"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "field",
					placeholder: "Заголовок",
					value: form.title,
					onChange: (event) => setForm({
						...form,
						title: event.target.value
					}),
					required: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "field",
					type: "date",
					value: form.date,
					onChange: (event) => setForm({
						...form,
						date: event.target.value
					}),
					required: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "field",
					placeholder: "Кратко",
					value: form.excerpt,
					onChange: (event) => setForm({
						...form,
						excerpt: event.target.value
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "field min-h-48",
					placeholder: "Текст. Абзацы разделяйте пустой строкой. Подзаголовок — строка «## Название».",
					value: form.body,
					onChange: (event) => setForm({
						...form,
						body: event.target.value
					}),
					required: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "field",
					placeholder: "Обложка: /photos/hero.jpg или ссылка",
					value: form.cover,
					onChange: (event) => setForm({
						...form,
						cover: event.target.value
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "inline-flex h-11 cursor-pointer items-center border border-line px-4 text-sm",
					children: ["Загрузить обложку", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "file",
						accept: "image/*",
						className: "sr-only",
						onChange: (event) => {
							const file = event.target.files?.[0];
							if (!file) return;
							readFile(file).then((src) => setForm((current) => ({
								...current,
								cover: src
							})));
						}
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: pending,
						className: "h-12 bg-pompeian px-5 text-sm font-semibold text-milk disabled:opacity-60",
						children: "Сохранить"
					}), form.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-12 px-4 text-sm",
						onClick: () => setForm(emptyNews),
						children: "Отмена"
					}) : null]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-3",
			children: news.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "border border-line bg-paper p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: formatRuDate(item.date)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-medium",
						children: item.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-rio",
							onClick: () => setForm({
								id: item.id,
								title: item.title,
								date: item.date,
								excerpt: item.excerpt,
								body: item.body,
								cover: item.cover
							}),
							children: "Править"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-muted",
							onClick: () => {
								if (!confirm("Удалить новость?")) return;
								removeNews({ data: {
									token,
									id: item.id
								} }).then(() => onSaved("Новость удалена")).catch(onError);
							},
							children: "Удалить"
						})]
					})
				]
			}, item.id))
		})]
	});
}
function TextsEditor({ token, content, onError, onSaved }) {
	const [form, setForm] = (0, import_react.useState)(content);
	(0, import_react.useEffect)(() => setForm(content), [content]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "space-y-4",
		onSubmit: (event) => {
			event.preventDefault();
			saveSiteTexts({ data: {
				token,
				...form
			} }).then(() => onSaved()).catch(onError);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Подзаголовки в истории и святынях: строка «## Название». Абзацы — через пустую строку."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: ["Заголовок приветствия", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "field mt-1",
					value: form.greetingTitle,
					onChange: (event) => setForm({
						...form,
						greetingTitle: event.target.value
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: ["Приветствие на главной", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "field mt-1 min-h-28",
					value: form.greeting,
					onChange: (event) => setForm({
						...form,
						greeting: event.target.value
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: ["Кратко об истории", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "field mt-1 min-h-24",
					value: form.historyLead,
					onChange: (event) => setForm({
						...form,
						historyLead: event.target.value
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: ["История", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "field mt-1 min-h-64",
					value: form.history,
					onChange: (event) => setForm({
						...form,
						history: event.target.value
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: ["Святыни", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "field mt-1 min-h-64",
					value: form.shrines,
					onChange: (event) => setForm({
						...form,
						shrines: event.target.value
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl",
						children: "Духовенство"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 border border-line px-3 text-sm",
						onClick: () => setForm({
							...form,
							clergy: [...form.clergy, {
								id: `new-${Date.now()}`,
								name: "",
								rank: "",
								bio: ""
							}]
						}),
						children: "Добавить"
					})]
				}), form.clergy.map((person, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 border border-line bg-paper p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "field",
							placeholder: "Сан",
							value: person.rank,
							onChange: (event) => patchClergy(index, { rank: event.target.value })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "field",
							placeholder: "Имя",
							value: person.name,
							onChange: (event) => patchClergy(index, { name: event.target.value })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: "field min-h-24",
							placeholder: "Краткая биография",
							value: person.bio,
							onChange: (event) => patchClergy(index, { bio: event.target.value })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-left text-sm text-rio",
							onClick: () => setForm({
								...form,
								clergy: form.clergy.filter((_, item) => item !== index)
							}),
							children: "Убрать"
						})
					]
				}, person.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "h-12 bg-pompeian px-6 text-sm font-semibold text-milk",
				children: "Сохранить тексты"
			})
		]
	});
	function patchClergy(index, patch) {
		setForm((current) => ({
			...current,
			clergy: current.clergy.map((person, item) => item === index ? {
				...person,
				...patch
			} : person)
		}));
	}
}
function ContactsEditor({ token, contacts, onError, onSaved }) {
	const [form, setForm] = (0, import_react.useState)(contacts);
	(0, import_react.useEffect)(() => setForm(contacts), [contacts]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "space-y-3",
		onSubmit: (event) => {
			event.preventDefault();
			saveSiteContacts({ data: {
				token,
				contacts: form
			} }).then(() => onSaved()).catch(onError);
		},
		children: [[
			["phone", "Телефон"],
			["email", "Почта"],
			["address", "Адрес"],
			["hours", "Часы работы"],
			["metro", "Метро"],
			["howTo", "Как добраться"],
			["note", "Записки и исповедь"]
		].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "block text-sm",
			children: [label, key === "howTo" || key === "note" || key === "hours" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				className: "field mt-1 min-h-24",
				value: form[key],
				onChange: (event) => setForm({
					...form,
					[key]: event.target.value
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "field mt-1",
				value: form[key],
				onChange: (event) => setForm({
					...form,
					[key]: event.target.value
				})
			})]
		}, key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "submit",
			className: "h-12 bg-pompeian px-6 text-sm font-semibold text-milk",
			children: "Сохранить контакты"
		})]
	});
}
function GalleryEditor({ token, gallery, onError, onSaved }) {
	const [caption, setCaption] = (0, import_react.useState)("");
	const [credit, setCredit] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "inline-flex h-12 cursor-pointer items-center bg-pompeian px-5 text-sm font-semibold text-milk",
			children: [pending ? "Загрузка…" : "Добавить фото", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "file",
				accept: "image/*",
				className: "sr-only",
				onChange: (event) => {
					const file = event.target.files?.[0];
					event.target.value = "";
					if (!file) return;
					setPending(true);
					readFile(file).then((src) => addGalleryPhoto({ data: {
						token,
						src,
						caption,
						credit
					} })).then(() => {
						setCaption("");
						setCredit("");
						return onSaved("Фото добавлено");
					}).catch(onError).finally(() => setPending(false));
				}
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-3 sm:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "field",
				placeholder: "Подпись",
				value: caption,
				onChange: (event) => setCaption(event.target.value)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "field",
				placeholder: "Автор / источник",
				value: credit,
				onChange: (event) => setCredit(event.target.value)
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 grid grid-cols-2 gap-3 md:grid-cols-3",
			children: gallery.map((photo) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "border border-line bg-paper",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: photo.src,
					alt: "",
					className: "aspect-[4/3] w-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
					className: "p-3 text-sm",
					children: [photo.caption, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-2 block text-rio",
						onClick: () => {
							if (!confirm("Удалить фото?")) return;
							removeGalleryPhoto({ data: {
								token,
								id: photo.id
							} }).then(() => onSaved("Фото удалено")).catch(onError);
						},
						children: "Удалить"
					})]
				})]
			}, photo.id))
		})
	] });
}
function PasswordEditor({ token, onError, onSaved }) {
	const [current, setCurrent] = (0, import_react.useState)("");
	const [next, setNext] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "max-w-md space-y-3",
		onSubmit: (event) => {
			event.preventDefault();
			updatePassword({ data: {
				token,
				current,
				next
			} }).then(() => {
				setCurrent("");
				setNext("");
				onSaved();
			}).catch(onError);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: ["Текущий пароль", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "password",
					className: "field mt-1",
					value: current,
					onChange: (event) => setCurrent(event.target.value),
					required: true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: ["Новый пароль", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "password",
					className: "field mt-1",
					value: next,
					onChange: (event) => setNext(event.target.value),
					required: true,
					minLength: 8
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "h-12 bg-pompeian px-6 text-sm font-semibold text-milk",
				children: "Сменить пароль"
			})
		]
	});
}
function AdminPage() {
	const data = Route$8.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminApp, {
		services: data.services,
		news: data.news,
		content: data.content,
		gallery: data.gallery
	}) });
}
//#endregion
export { AdminPage as component };
