import Link from "next/link";
import { getDictionary } from "@/i18n";
import { fill } from "@/i18n/fill";
import { localizedPath, type Lang } from "@/i18n/languages";
import { about } from "@/app/content";
import { t } from "@/lib/content/localized";
import { siteFigures } from "@/lib/content/figures";
import { Container } from "@/components/ui/Container";
import { Display } from "@/components/ui/Display";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { WordReveal, wordRevealStyle } from "@/components/motion/WordReveal";

/** Capítulo 02. Las cifras salen de los datos; si los años no se pueden derivar, son dos, no tres. */
export default function About({ lang }: { lang: Lang }) {
  const d = getDictionary(lang);
  const figures = siteFigures();
  const lead = t(about.description, lang).trim().split(/\n+/)[0]!.trim();
  const items: { key: string; n: number; template: string }[] = [
    ...(figures.years === null ? [] : [{ key: "years", n: figures.years, template: d.figures.years }]),
    { key: "projects", n: figures.projects, template: d.figures.projects },
    { key: "certs", n: figures.certifications, template: d.figures.certs },
  ];
  return (
    <Section id="about" labelledBy="about-h">
      <Container>
        <Eyebrow motion>{d.chapters.about.eyebrow}</Eyebrow>
        <Display as="h2" id="about-h" lead={d.chapters.about.heading} size="text-[length:var(--step-4)]" motion="text-reveal" className="mt-4 max-w-[22ch]" />
        <div data-reveal-scope="" className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <p data-motion="word-reveal" style={wordRevealStyle(lead)} className="lg:sticky lg:top-[calc(4rem+var(--safe-top)+2rem)] lg:self-start text-[length:clamp(1.5rem,1.2rem+1.2vw,1.75rem)] font-medium leading-[1.3] tracking-[-0.02em] text-[color:var(--text)]">
            <WordReveal text={lead} />
          </p>
          <div className="space-y-5 text-[length:var(--step-0)] leading-[1.65] text-[color:var(--text-2)]">
            {about.home.map((p, i) => (
              <p key={i} data-motion="lede">{t(p, lang)}</p>
            ))}
            <Link
              href={localizedPath(lang, "/about")}
              prefetch={false}
              className="inline-flex min-h-11 items-center font-medium text-[color:var(--light-1)] underline decoration-[color:var(--line)] underline-offset-4 hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--light-1)]"
            >
              {d.chapters.about.more}
              <span aria-hidden="true">&nbsp;→</span>
            </Link>
          </div>
        </div>
        <dl className="mt-14 grid gap-5 sm:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
          {items.map((it) => (
            <div key={it.key} className="neu flex flex-col-reverse justify-end gap-2 p-6">
              <dt className="text-[length:var(--step-0)] text-[color:var(--text-2)]">{fill(it.template, { n: "" }).trim()}</dt>
              <dd data-motion="count" data-value={it.n} className="text-[length:var(--step-4)] font-semibold leading-none tracking-[-0.04em] text-[color:var(--text)]">
                <span aria-hidden="true" data-count="" className="inline-block select-none tabular-nums" style={{ minWidth: `${String(it.n).length}ch` }}>
                  {it.n}
                </span>
                <span className="sr-only">{it.n}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
