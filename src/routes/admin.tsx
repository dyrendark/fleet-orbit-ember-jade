import { createFileRoute } from "@tanstack/react-router";
import { AdminApp } from "@/components/admin-app";
import { Shell, pageMeta } from "@/components/shell";
import { getContent, getGallery, getNews, getServices } from "@/lib/church/api";

export const Route = createFileRoute("/admin")({
  loader: async () => {
    const [services, news, content, gallery] = await Promise.all([
      getServices(),
      getNews(),
      getContent(),
      getGallery(),
    ]);
    return { services, news, content, gallery };
  },
  head: () => pageMeta("Админка", "Управление расписанием, новостями и текстами храма."),
  component: AdminPage,
});

function AdminPage() {
  const data = Route.useLoaderData();
  return (
    <Shell>
      <AdminApp services={data.services} news={data.news} content={data.content} gallery={data.gallery} />
    </Shell>
  );
}
