import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { X } from "lucide-react";
import { PageHeading, Shell, pageMeta } from "@/components/shell";
import { getGallery } from "@/lib/church/api";
import type { GalleryItem } from "@/lib/church/types";

export const Route = createFileRoute("/gallery")({
  loader: () => getGallery(),
  head: () =>
    pageMeta("Фотогалерея", "Фотографии храма преподобного Пимена Великого в Новых Воротниках: фасады, колокольня, иконостас."),
  component: GalleryPage,
});

function GalleryPage() {
  const photos = Route.useLoaderData();
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <Shell>
      <PageHeading kicker="Храм" title="Фотогалерея" lead="Внешний облик, колокольня, ворота и исторический снимок иконостаса." />
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-10 sm:px-6 md:grid-cols-3">
        {photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            className="group text-left"
            onClick={() => setActive(photo)}
          >
            <img src={photo.src} alt={photo.caption} className="aspect-[4/3] w-full object-cover" />
            <span className="mt-2 block text-sm leading-snug text-muted group-hover:text-ink">{photo.caption}</span>
          </button>
        ))}
      </div>
      {active ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center bg-milk text-ink"
            aria-label="Закрыть"
            onClick={() => setActive(null)}
          >
            <X className="size-5" />
          </button>
          <figure className="max-h-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <img src={active.src} alt={active.caption} className="max-h-[75vh] w-full object-contain" />
            <figcaption className="mt-3 text-sm text-milk">
              {active.caption}
              {active.credit ? <span className="mt-1 block text-cream/80">{active.credit}</span> : null}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </Shell>
  );
}
