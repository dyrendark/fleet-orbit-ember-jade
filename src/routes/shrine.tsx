import { createFileRoute } from "@tanstack/react-router";
import { PageHeading, Shell, pageMeta } from "@/components/shell";
import { Prose } from "@/components/prose";
import { getContent } from "@/lib/church/api";

export const Route = createFileRoute("/shrine")({
  loader: () => getContent(),
  head: () =>
    pageMeta(
      "Святыни и храм",
      "Престолы, чтимые иконы и святыни храма преподобного Пимена Великого в Новых Воротниках.",
    ),
  component: ShrinePage,
});

function ShrinePage() {
  const content = Route.useLoaderData();
  return (
    <Shell>
      <PageHeading
        kicker="Храм"
        title="Святыни"
        lead="Три престола, мраморный иконостас Шехтеля и чтимые образы с частицами мощей."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_18rem]">
        <Prose text={content.shrines} />
        <aside className="h-fit border border-line bg-paper">
          <img
            src="/photos/interior.jpg"
            alt="Исторический снимок мраморного иконостаса храма"
            className="w-full object-cover"
          />
          <p className="p-4 text-sm leading-relaxed text-muted">
            Мраморный иконостас по проекту Ф. О. Шехтеля. Историческая фотография, общественное достояние.
          </p>
        </aside>
      </div>
    </Shell>
  );
}
