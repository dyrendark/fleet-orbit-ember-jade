import { createFileRoute } from "@tanstack/react-router";
import { PageHeading, Shell, pageMeta } from "@/components/shell";
import { getContent } from "@/lib/church/api";

export const Route = createFileRoute("/clergy")({
  loader: () => getContent(),
  head: () => pageMeta("Духовенство", "Духовенство храма преподобного Пимена Великого в Новых Воротниках."),
  component: ClergyPage,
});

function ClergyPage() {
  const content = Route.useLoaderData();
  return (
    <Shell>
      <PageHeading kicker="Приход" title="Духовенство" lead="Священники, совершающие богослужения в храме." />
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-12 sm:px-6">
        {content.clergy.map((person) => (
          <article key={person.id} className="border border-line bg-paper p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-widest text-pompeian uppercase">{person.rank}</p>
            <h2 className="mt-2 font-serif text-3xl">{person.name}</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">{person.bio}</p>
          </article>
        ))}
      </div>
    </Shell>
  );
}
