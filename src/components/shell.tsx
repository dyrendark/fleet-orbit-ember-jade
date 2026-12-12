import { getRouteApi, Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const LINKS = [
  { to: "/schedule", label: "Расписание" },
  { to: "/news", label: "Новости" },
  { to: "/history", label: "История" },
  { to: "/shrine", label: "Святыни" },
  { to: "/clergy", label: "Духовенство" },
  { to: "/gallery", label: "Галерея" },
  { to: "/contacts", label: "Контакты" },
] as const;

function CrossMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 32" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M10 2h4v7h7v3h-7v4.2h4.2v3H14V30h-4v-10.8H5.8v-3H10V12H3v-3h7V2z"
      />
    </svg>
  );
}

const rootApi = getRouteApi("__root__");

export function Shell({ children }: { children: React.ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const { contacts } = rootApi.useLoaderData();
  const tel = contacts.phone.replace(/[^\d+]/g, "");

  return (
    <div className="min-h-screen bg-milk text-ink">
      <div className="h-1 bg-pompeian" />
      <header className="sticky top-0 z-30 border-b border-line bg-milk/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
            <CrossMark className="h-8 w-6 shrink-0 text-pompeian" />
            <span className="min-w-0">
              <span className="block truncate font-serif text-xl leading-none text-ink sm:text-2xl">
                Храм прп. Пимена Великого
              </span>
              <span className="mt-1 block truncate text-xs tracking-wide text-muted">в Новых Воротниках</span>
            </span>
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line text-ink lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <nav className="hidden items-center gap-5 lg:flex">
            {LINKS.map((link) => {
              const active = path === link.to || path.startsWith(`${link.to}/`);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={
                    active
                      ? "border-b border-pompeian pb-0.5 text-sm text-pompeian"
                      : "pb-0.5 text-sm text-ink hover:text-pompeian"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
        {open ? (
          <nav className="border-t border-line px-4 py-3 lg:hidden">
            <div className="grid gap-1">
              <Link
                to="/"
                className="flex h-11 items-center text-base"
                onClick={() => setOpen(false)}
              >
                Главная
              </Link>
              {LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex h-11 items-center text-base"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        ) : null}
      </header>
      <main>{children}</main>
      <footer className="mt-20 border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div>
            <p className="font-serif text-2xl">Храм прп. Пимена Великого</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{contacts.address}</p>
          </div>
          <div className="text-sm leading-relaxed">
            <p>
              <a className="hover:text-pompeian" href={`tel:${tel}`}>
                {contacts.phone}
              </a>
            </p>
            <p className="mt-1">
              <a className="hover:text-pompeian" href={`mailto:${contacts.email}`}>
                {contacts.email}
              </a>
            </p>
            <p className="mt-3 text-muted">{contacts.hours}</p>
          </div>
          <div className="text-sm">
            <Link to="/schedule" className="block py-1 hover:text-pompeian">
              Расписание богослужений
            </Link>
            <Link to="/contacts" className="block py-1 hover:text-pompeian">
              Как добраться
            </Link>
          </div>
        </div>
        <p className="border-t border-line px-4 py-4 text-center text-xs text-muted">
          Фотографии храма — из открытых собраний Wikimedia Commons.
        </p>
      </footer>
    </div>
  );
}

export function PageHeading({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-xs font-semibold tracking-widest text-pompeian uppercase">{kicker}</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-ink sm:text-5xl">{title}</h1>
        {lead ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{lead}</p> : null}
      </div>
    </header>
  );
}

export function pageMeta(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Храм прп. Пимена Великого` },
      { name: "description", content: description },
    ],
  };
}
