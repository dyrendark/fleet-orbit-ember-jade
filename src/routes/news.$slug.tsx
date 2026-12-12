import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Shell, pageMeta } from "@/components/shell";
import { Prose } from "@/components/prose";
import { getNewsItem } from "@/lib/church/api";
import { formatRuDate } from "@/lib/church/dates";

export const Route = createFileRoute("/news/$slug")({
  loader: async ({ params }) => {
    const item = await getNewsItem({ data: params.slug });
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) =>
    pageMeta(loaderData?.title ?? "Новость", loaderData?.excerpt ?? "Новость прихода храма преподобного Пимена Великого."),
  component: NewsItemPage,
  notFoundComponent: () => (
    <Shell>
      <div className="mx-auto max-w-3xl px-4 py-20">
        <h1 className="font-serif text-4xl">Новость не найдена</h1>
        <Link to="/news" className="mt-6 inline-flex text-rio underline decoration-pompeian underline-offset-4">
          Ко всем новостям
        </Link>
      </div>
    </Shell>
  ),
});

function NewsItemPage() {
  const item = Route.useLoaderData();
  return (
    <Shell>
      <article>
        {item.cover ? (
          <img src={item.cover} alt="" className="h-72 w-full object-cover sm:h-96" />
        ) : null}
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <p className="text-xs tracking-widest text-pompeian uppercase">{formatRuDate(item.date)}</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">{item.title}</h1>
          <div className="mt-8">
            <Prose text={item.body} />
          </div>
          <Link to="/news" className="mt-10 inline-flex h-11 items-center text-sm text-rio underline decoration-pompeian underline-offset-4">
            Все новости
          </Link>
        </div>
      </article>
    </Shell>
  );
}
