import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading, Shell, pageMeta } from "@/components/shell";
import { getNews } from "@/lib/church/api";
import { formatRuDate } from "@/lib/church/dates";

export const Route = createFileRoute("/news")({
  loader: () => getNews(),
  head: () => pageMeta("Новости", "Новости прихода храма преподобного Пимена Великого в Новых Воротниках."),
  component: NewsPage,
});

function NewsPage() {
  const news = Route.useLoaderData();
  return (
    <Shell>
      <PageHeading kicker="Приход" title="Новости" lead="Объявления о праздниках, богослужениях и жизни храма." />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        {news.length === 0 ? <p className="text-muted">Пока нет новостей.</p> : null}
        <div className="grid gap-8">
          {news.map((item) => (
            <article key={item.id} className="grid gap-5 border-b border-line pb-8 md:grid-cols-[16rem_1fr]">
              {item.cover ? (
                <img src={item.cover} alt="" className="aspect-video w-full object-cover md:aspect-[4/3]" />
              ) : (
                <div className="hidden bg-cream md:block" />
              )}
              <div>
                <p className="text-xs tracking-widest text-pompeian uppercase">{formatRuDate(item.date)}</p>
                <h2 className="mt-2 font-serif text-3xl leading-tight">
                  <Link to="/news/$slug" params={{ slug: item.slug }} className="hover:text-pompeian">
                    {item.title}
                  </Link>
                </h2>
                <p className="mt-3 leading-relaxed text-muted">{item.excerpt}</p>
                <Link
                  to="/news/$slug"
                  params={{ slug: item.slug }}
                  className="mt-4 inline-flex h-11 items-center text-sm text-rio underline decoration-pompeian underline-offset-4"
                >
                  Читать
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Shell>
  );
}
