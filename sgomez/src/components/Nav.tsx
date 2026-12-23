import { liveUrl } from "@/lib/content/live";
import Link from "next/link";
import { getDictionary } from "@/i18n";
import { localizedPath, type Lang } from "@/i18n/languages";
import { caseLogicalPaths } from "@/lib/routing/cases";
import LangSwitch from "./LangSwitch";
import NavDisclosure from "./NavDisclosure";

const LINK = "inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-[color:var(--text-2)] hover:text-[color:var(--text)] transition-colors";

export default function Nav({ lang }: { lang: Lang }) {
  const d = getDictionary(lang);
  const home = localizedPath(lang, "/");
  // Mismo orden que las secciones de la home: forgia, about, work, open-source, contact.
  // Anclas de página: `<a>` y no el componente Link de Next. El router de Next duplica el
  // fragmento (`/en#work#about`) cuando la URL ya lleva uno y se navega a otro
  // ancla de la misma página; el navegador lo resuelve bien por sí solo.
  const anchors = [
    { href: `${home}#forgia`, label: d.nav.forgia },
    { href: `${home}#about`, label: d.nav.about },
    { href: `${home}#work`, label: d.nav.work },
    { href: `${home}#open-source`, label: d.nav.openSource },
    { href: `${home}#contact`, label: d.nav.contact },
  ];
  const external = [
    { href: "https://skills.sgomez.dev", label: d.nav.skills },
    { href: "https://blog.sgomez.dev", label: d.nav.blog },
  ].filter((l) => l.href.startsWith("/") || liveUrl(l.href) === l.href);

  return (
    <header className="[view-transition-name:site-nav] fixed inset-x-0 top-0 z-50 h-[calc(4rem+var(--safe-top))] pt-[var(--safe-top)] bg-[color-mix(in_oklab,var(--bg)_82%,transparent)] shadow-[0_10px_30px_-18px_var(--lo)] backdrop-blur-[12px]">
      <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-between gap-3 pl-[max(var(--gutter),var(--safe-left))] pr-[max(var(--gutter),var(--safe-right))]">
        <Link
          prefetch={false}
          href={home}
          className="inline-flex min-h-11 min-w-0 items-center text-[length:var(--step--1)] leading-tight font-semibold tracking-[-0.02em] sm:text-sm text-[color:var(--text)]"
        >
          Santiago Gómez de la Torre
        </Link>

        <nav aria-label={d.nav.ariaMain} className="hidden items-center gap-6 lg:flex">
          {anchors.map((a) => (
            <a key={a.href} href={a.href} className={LINK}>
              {a.label}
            </a>
          ))}
          {external.map((a) => (
            <a key={a.href} href={a.href} className={LINK}>
              {a.label}
            </a>
          ))}
          <LangSwitch lang={lang} label={d.nav.switchTo} casePaths={caseLogicalPaths()} />
        </nav>

        <NavDisclosure className="group relative lg:hidden">
          <summary
            aria-label={d.nav.menu}
            className="flex h-11 w-11 shrink-0 cursor-pointer list-none items-center justify-center neu-sm rounded-full text-[color:var(--text)] [&::-webkit-details-marker]:hidden"
          >
            <span aria-hidden="true" className="text-lg leading-none group-open:hidden">☰</span>
            <span aria-hidden="true" className="hidden text-lg leading-none group-open:inline">✕</span>
          </summary>
          <nav
            aria-label={d.nav.ariaMain}
            className="absolute right-0 top-12 flex w-[min(14rem,calc(100vw-2rem))] max-h-[calc(100dvh-5rem-var(--safe-top)-var(--safe-bottom))] overflow-y-auto overscroll-contain flex-col gap-1 neu p-3"
          >
            {anchors.map((a) => (
              <a key={a.href} href={a.href} className={`${LINK} rounded-lg px-3 !justify-start`}>
                {a.label}
              </a>
            ))}
            {external.map((a) => (
              <a key={a.href} href={a.href} className={`${LINK} rounded-lg px-3 !justify-start`}>
                {a.label}
              </a>
            ))}
            <div className="px-3 py-1">
              <LangSwitch lang={lang} label={d.nav.switchTo} casePaths={caseLogicalPaths()} />
            </div>
          </nav>
        </NavDisclosure>
      </div>
    </header>
  );
}
