import type { CSSProperties } from "react";
import { getDictionary } from "@/i18n";
import type { Lang } from "@/i18n/languages";
import { experience } from "@/app/content";
import { getExperience } from "@/lib/api/data";
import { t } from "@/lib/content/localized";
import { Container } from "@/components/ui/Container";
import { Display } from "@/components/ui/Display";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";

/**
 * Capítulo 04. Lista vertical en móvil; desde md, una pista horizontal que se
 * desplaza dentro de sí misma (nunca el documento), con imán en cada tarjeta.
 */
export default function Experience({ lang }: { lang: Lang }) {
  const d = getDictionary(lang);
  // Las entradas con `onPage: false` siguen en la API y en el grafo, pero no se pintan aquí.
  const entries = getExperience(lang)
    .map((e, i) => ({ ...e, summary: experience[i].summary }))
    .filter((_, i) => experience[i].onPage !== false);
  return (
    <Section id="experience" labelledBy="experience-h" dataAttrs={{ "data-pin": "" }} style={{ "--n": entries.length } as CSSProperties}>
      <div data-pin-stage="" className="flex flex-col justify-center">
      <Container>
        <Eyebrow motion>{d.chapters.experience.eyebrow}</Eyebrow>
        <Display as="h2" id="experience-h" lead={d.chapters.experience.heading} size="text-[length:var(--step-4)]" motion="text-reveal" className="mt-4 max-w-[24ch]" />
      </Container>
      <Container className="mt-10 [container-type:inline-size] lg:mt-14">
        <ol
          data-motion="timeline"
          tabIndex={0}
          aria-labelledby="experience-h"
          className="flex min-w-0 list-none flex-col gap-3 pb-1 md:snap-x md:snap-mandatory md:flex-row md:gap-4 md:overflow-x-auto md:overscroll-x-contain md:pb-5 md:[scrollbar-color:var(--line)_transparent] md:[scrollbar-width:thin] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--light-1)]"
        >
          {entries.map((e, i) => (
            <li
              key={e.slug}
              data-motion="card"
              data-index={i}
              className="flex flex-col gap-3 neu p-5 sm:p-6 md:w-[min(360px,72vw)] md:shrink-0 md:snap-start"
            >
              <p data-e="period" className="text-[length:var(--step--1)] uppercase tracking-[0.12em] tabular-nums text-[color:var(--text-2)] [font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace]">
                {e.period}
              </p>
              <h3 data-e="role" className="text-[length:var(--step-1)] font-semibold leading-[1.15] tracking-[-0.02em] text-[color:var(--text)]">{e.role}</h3>
              <p data-e="org" className="text-[length:var(--step-0)] text-[color:var(--light-2)]">{e.organization}</p>
              <p data-e="summary" className="text-[length:var(--step-0)] leading-[1.55] text-[color:var(--text)]">{t(e.summary, lang)}</p>
              {/* El detalle, a un toque, también en la escena fijada. */}
              <details data-e="desc" className="group/more relative">
                <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-[length:var(--step-0)] font-medium text-[color:var(--light-1)] underline decoration-[color:var(--line)] underline-offset-4 hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--light-1)] [&::-webkit-details-marker]:hidden">
                  {d.chapters.experience.more}
                  <span className="sr-only">. {e.organization}</span>
                  <svg aria-hidden="true" focusable="false" viewBox="0 0 12 12" className="size-[0.8em] transition-transform group-open/more:rotate-90" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 2 8.5 6 4.5 10" />
                  </svg>
                </summary>
                <p className="pt-1 text-[length:var(--step-0)] leading-[1.6] text-[color:var(--text-2)]">{e.description}</p>
              </details>
            </li>
          ))}
        </ol>
        <div data-pin-progress="" aria-hidden="true" className="mt-6 hidden h-0.5 w-full origin-left bg-[color:var(--light-1)]" />
      </Container>
      </div>
    </Section>
  );
}
