import { createFileRoute } from "@tanstack/react-router";
import { PageHeading, Shell, pageMeta } from "@/components/shell";
import { ScheduleBoard } from "@/components/schedule-board";
import { getContent, getServices } from "@/lib/church/api";

export const Route = createFileRoute("/schedule")({
  loader: async () => {
    const [services, content] = await Promise.all([getServices(), getContent()]);
    return { services, note: content.contacts.note };
  },
  head: () =>
    pageMeta(
      "Расписание богослужений",
      "Расписание богослужений храма преподобного Пимена Великого в Новых Воротниках: литургии, всенощные бдения, праздники.",
    ),
  component: SchedulePage,
});

function SchedulePage() {
  const data = Route.useLoaderData();
  return (
    <Shell>
      <PageHeading
        kicker="Богослужения"
        title="Расписание"
        lead="В будни литургия в 8:00, по воскресеньям и великим праздникам — в 7:00 и в 10:00. Вечернее богослужение в 17:00."
      />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <p className="mb-8 max-w-3xl text-sm leading-relaxed text-muted">{data.note}</p>
        <ScheduleBoard services={data.services} />
      </div>
    </Shell>
  );
}
