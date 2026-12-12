import { useMemo, useState } from "react";
import { addDays, formatMonth, formatRuDate, monthKey, moscowToday, weekdayRu } from "@/lib/church/dates";
import type { Service } from "@/lib/church/types";

type View = "today" | "upcoming" | "month";

function group(services: Service[]) {
  const days: Array<{ date: string; saints: string; services: Service[] }> = [];
  for (const service of services) {
    const last = days[days.length - 1];
    if (!last || last.date !== service.date) {
      days.push({ date: service.date, saints: service.saints, services: [service] });
    } else {
      last.services.push(service);
      if (!last.saints && service.saints) last.saints = service.saints;
    }
  }
  return days;
}

export function ScheduleBoard({ services, initial = "upcoming" }: { services: Service[]; initial?: View }) {
  const today = moscowToday();
  const months = useMemo(() => {
    const keys = [...new Set(services.map((service) => monthKey(service.date)))].sort();
    return keys;
  }, [services]);
  const currentMonth = months.includes(today.slice(0, 7)) ? today.slice(0, 7) : (months[0] ?? today.slice(0, 7));
  const [view, setView] = useState<View>(initial);
  const [month, setMonth] = useState(currentMonth);

  const filtered = useMemo(() => {
    if (view === "today") return services.filter((service) => service.date === today);
    if (view === "upcoming") {
      const until = addDays(today, 13);
      return services.filter((service) => service.date >= today && service.date <= until);
    }
    return services.filter((service) => monthKey(service.date) === month);
  }, [services, view, today, month]);

  const days = group(filtered);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["today", "Сегодня"],
              ["upcoming", "Ближайшие"],
              ["month", "Весь месяц"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id)}
              className={
                view === id
                  ? "h-11 bg-pompeian px-4 text-sm text-milk"
                  : "h-11 border border-line bg-paper px-4 text-sm text-ink hover:border-pompeian"
              }
            >
              {label}
            </button>
          ))}
        </div>
        {view === "month" ? (
          <label className="flex items-center gap-2 text-sm text-muted">
            Месяц
            <select
              value={month}
              onChange={(event) => setMonth(event.target.value)}
              className="h-11 border border-line bg-paper px-3 text-ink"
            >
              {months.map((item) => (
                <option key={item} value={item}>
                  {formatMonth(item)}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>

      {days.length === 0 ? (
        <p className="mt-10 text-muted">На эти дни расписание ещё не внесено.</p>
      ) : (
        <div className="mt-8">
          {days.map((day) => {
            const isToday = day.date === today;
            return (
              <article
                key={day.date}
                className={isToday ? "border-l-4 border-pompeian py-6 pl-4" : "border-b border-line py-6"}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h2 className="font-serif text-3xl text-ink">{formatRuDate(day.date)}</h2>
                  <p className="text-sm tracking-wide text-pompeian uppercase">{weekdayRu(day.date)}</p>
                </div>
                {day.saints ? <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{day.saints}</p> : null}
                <ul className="mt-4">
                  {day.services.map((service) => (
                    <li
                      key={service.id}
                      className="grid gap-1 border-t border-line py-3 sm:grid-cols-[5.5rem_1fr_14rem] sm:gap-4"
                    >
                      <time className="font-serif text-2xl text-rio">{service.time}</time>
                      <div>
                        <p className="text-ink">{service.title}</p>
                        {service.notes ? <p className="mt-1 text-sm text-muted">{service.notes}</p> : null}
                      </div>
                      {service.clergy ? <p className="text-sm text-muted sm:text-right">{service.clergy}</p> : null}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function UpcomingList({ services }: { services: Service[] }) {
  const days = group(services);
  if (days.length === 0) {
    return <p className="text-muted">Ближайшие службы появятся, когда расписание будет загружено.</p>;
  }
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {days.map((day) => (
        <article key={day.date} className="border border-line bg-paper p-5">
          <p className="text-xs tracking-widest text-pompeian uppercase">{weekdayRu(day.date)}</p>
          <h3 className="mt-2 font-serif text-2xl">{formatRuDate(day.date, false)}</h3>
          {day.saints ? <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{day.saints}</p> : null}
          <ul className="mt-4 space-y-2">
            {day.services.map((service) => (
              <li key={service.id} className="flex gap-3 text-sm">
                <span className="w-12 shrink-0 font-semibold text-rio">{service.time}</span>
                <span>{service.title}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
