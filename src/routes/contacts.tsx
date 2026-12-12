import { createFileRoute } from "@tanstack/react-router";
import { PageHeading, Shell, pageMeta } from "@/components/shell";
import { getContent } from "@/lib/church/api";

export const Route = createFileRoute("/contacts")({
  loader: () => getContent(),
  head: () =>
    pageMeta(
      "Контакты",
      "Адрес храма преподобного Пимена Великого: Москва, Нововоротниковский переулок, дом 3. Телефон, почта, как добраться.",
    ),
  component: ContactsPage,
});

function ContactsPage() {
  const { contacts } = Route.useLoaderData();
  const tel = contacts.phone.replace(/[^\d+]/g, "");
  const mapSrc =
    "https://yandex.ru/map-widget/v1/?ll=37.604332%2C55.778464&z=16&pt=37.604332%2C55.778464%2Cpm2rdm&l=map";

  return (
    <Shell>
      <PageHeading kicker="Приход" title="Контакты" lead={contacts.address} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="space-y-6 text-base leading-relaxed">
          <div>
            <p className="text-xs font-semibold tracking-widest text-pompeian uppercase">Телефон</p>
            <a href={`tel:${tel}`} className="mt-1 inline-flex font-serif text-3xl hover:text-pompeian">
              {contacts.phone}
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-widest text-pompeian uppercase">Почта</p>
            <a href={`mailto:${contacts.email}`} className="mt-1 inline-flex text-lg hover:text-pompeian">
              {contacts.email}
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-widest text-pompeian uppercase">Часы работы</p>
            <p className="mt-1">{contacts.hours}</p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-widest text-pompeian uppercase">Как добраться</p>
            <p className="mt-1">{contacts.metro}</p>
            <p className="mt-2 text-muted">{contacts.howTo}</p>
          </div>
          <p className="border-t border-line pt-4 text-sm text-muted">{contacts.note}</p>
          <a
            href="https://yandex.ru/maps/?pt=37.604332,55.778464&z=17&l=map"
            className="inline-flex h-12 items-center bg-pompeian px-5 text-sm font-semibold text-milk hover:bg-lava"
            target="_blank"
            rel="noreferrer"
          >
            Открыть в Яндекс Картах
          </a>
        </div>
        <div className="min-h-80 overflow-hidden border border-line bg-cream">
          <iframe title="Карта: Нововоротниковский переулок, 3" src={mapSrc} className="h-96 w-full border-0 lg:h-full" loading="lazy" />
        </div>
      </div>
    </Shell>
  );
}
