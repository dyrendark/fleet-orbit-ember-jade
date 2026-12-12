import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, pageMeta } from "@/components/shell";
import { UpcomingList } from "@/components/schedule-board";
import { getHome } from "@/lib/church/api";
import { formatRuDate } from "@/lib/church/dates";

export const Route = createFileRoute("/")({
  loader: () => getHome(),
  head: () =>
    pageMeta(
      "Храм преподобного Пимена Великого в Новых Воротниках",
      "Православный храм в Москве, Нововоротниковский переулок, 3. Расписание богослужений, новости и как добраться.",
    ),
  component: Home,
});

function Home() {
  const data = Route.useLoaderData();
  const { content, upcoming, news } = data;
  const tel = content.contacts.phone.replace(/[^\d+]/g, "");

  return (
    <Shell>
      <section className="relative h-hero min-h-96 overflow-hidden bg-ink">
        <img
          src="/photos/hero.jpg"
          alt="Северные ворота и колокольня храма преподобного Пимена Великого"
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-10 sm:px-6 sm:pb-14">
          <p className="text-xs font-semibold tracking-widest text-cream uppercase">Москва · Нововоротниковский пер., 3</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-milk sm:text-6xl">
            Храм преподобного Пимена Великого
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-milk/90">{content.greeting}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/schedule" className="inline-flex h-12 items-center bg-pompeian px-5 text-sm font-semibold text-milk hover:bg-lava">
              Расписание
            </Link>
            <Link
              to="/contacts"
              className="inline-flex h-12 items-center border border-milk/70 px-5 text-sm font-semibold text-milk hover:bg-milk hover:text-ink"
            >
              Как добраться
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-5 text-sm sm:grid-cols-3 sm:px-6">
          <p>
            <span className="block text-xs tracking-widest text-pompeian uppercase">Адрес</span>
            {content.contacts.address}
          </p>
          <p>
            <span className="block text-xs tracking-widest text-pompeian uppercase">Телефон</span>
            <a href={`tel:${tel}`} className="hover:text-pompeian">
              {content.contacts.phone}
            </a>
          </p>
          <p>
            <span className="block text-xs tracking-widest text-pompeian uppercase">Почта</span>
            <a href={`mailto:${content.contacts.email}`} className="hover:text-pompeian">
              {content.contacts.email}
            </a>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest text-pompeian uppercase">Богослужения</p>
            <h2 className="mt-2 font-serif text-4xl">Ближайшие дни</h2>
          </div>
          <Link to="/schedule" className="hidden text-sm text-rio underline decoration-pompeian underline-offset-4 sm:inline">
            Всё расписание
          </Link>
        </div>
        <UpcomingList services={upcoming} />
        <Link to="/schedule" className="mt-6 inline-flex h-11 items-center text-sm text-rio underline decoration-pompeian underline-offset-4 sm:hidden">
          Всё расписание
        </Link>
      </section>

      <section className="border-y border-line bg-cream/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-widest text-pompeian uppercase">Приход</p>
              <h2 className="mt-2 font-serif text-4xl">Новости</h2>
            </div>
            <Link to="/news" className="text-sm text-rio underline decoration-pompeian underline-offset-4">
              Все новости
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {news.map((item) => (
              <Link key={item.id} to="/news/$slug" params={{ slug: item.slug }} className="group bg-paper">
                {item.cover ? (
                  <img src={item.cover} alt="" className="aspect-video w-full object-cover" />
                ) : null}
                <div className="p-5">
                  <p className="text-xs tracking-wide text-muted uppercase">{formatRuDate(item.date)}</p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight group-hover:text-pompeian">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <img
          src="/photos/belltower.jpg"
          alt="Колокольня храма преподобного Пимена Великого"
          className="aspect-[3/4] w-full object-cover"
        />
        <div>
          <p className="text-xs font-semibold tracking-widest text-pompeian uppercase">С 1658 года</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight">Краткая история</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{content.historyLead}</p>
          <Link
            to="/history"
            className="mt-6 inline-flex h-12 items-center bg-pompeian px-5 text-sm font-semibold text-milk hover:bg-lava"
          >
            Читать историю
          </Link>
        </div>
      </section>
    </Shell>
  );
}
