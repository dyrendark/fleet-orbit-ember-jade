import { createFileRoute } from "@tanstack/react-router";
import { PageHeading, Shell, pageMeta } from "@/components/shell";
import { Prose } from "@/components/prose";
import { getContent } from "@/lib/church/api";

export const Route = createFileRoute("/history")({
  loader: () => getContent(),
  head: () =>
    pageMeta(
      "История храма",
      "История храма преподобного Пимена Великого в Новых Воротниках: слобода воротников, иконостас Шехтеля, XX век.",
    ),
  component: HistoryPage,
});

function HistoryPage() {
  const content = Route.useLoaderData();
  return (
    <Shell>
      <PageHeading kicker="Приход" title="История храма" lead={content.historyLead} />
      <img
        src="/photos/wide.jpg"
        alt="Храм преподобного Пимена Великого с куполами и колокольней"
        className="h-72 w-full object-cover sm:h-96"
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Prose text={content.history} />
      </div>
    </Shell>
  );
}
