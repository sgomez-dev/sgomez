import type { CSSProperties } from "react";
import { getDictionary } from "@/i18n";
import type { Lang } from "@/i18n/languages";
import { contactLinks } from "@/app/content";
import { IDENTITY } from "@/app/seo";
import { contactMailto, type ContactIntent } from "@/lib/contact/mailto";
import { contactWhatsapp } from "@/lib/contact/whatsapp";
import { Container } from "@/components/ui/Container";
import { Display } from "@/components/ui/Display";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import GlassPoster from "@/components/GlassPoster";
import GlassStage from "@/components/GlassStage";

const CV = "/CV_Santiago_Gómez_de_la_Torre_Romero.pdf";
const INTENTS: ContactIntent[] = ["freelance", "job", "other"];

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--light-1)]";
const linkClass = `inline-flex min-h-11 items-center gap-1.5 text-[length:var(--step-0)] font-medium text-[color:var(--light-2)] underline-offset-4 hover:underline ${focus}`;

/**
 * Capítulo 09. Cierre: WhatsApp como vía principal (igual que links.sgomez.dev), tres intenciones que abren el correo ya redactado, el
 * correo en texto plano, los perfiles que están en `IDENTITY.sameAs` (Facebook
 * sigue en los datos pero no se muestra). El CV cuelga de la intención de empleo. El cristal es decoración.
 */
export default function Contact({ lang }: { lang: Lang }) {
  const d = getDictionary(lang);
  const sameAs: readonly string[] = IDENTITY.sameAs;
  const profiles = contactLinks.filter((l) => sameAs.includes(l.url));
  return (
    <Section id="contact" labelledBy="contact-h">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-14">
          <div className="min-w-0">
            <Eyebrow motion>{d.chapters.contact.eyebrow}</Eyebrow>
            <Display
              as="h2"
              id="contact-h"
              lead={d.chapters.contact.heading}
              serif={d.chapters.contact.serif}
              size="text-[length:var(--step-5)]"
              motion="text-reveal"
              className="mt-4"
            />
            <a
              href={contactWhatsapp(lang)}
              target="_blank"
              rel="noopener"
              className={`mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[color:var(--text)] px-6 text-[length:var(--step-0)] font-semibold text-[color:var(--bg)] transition-transform hover:-translate-y-0.5 lg:mt-10 ${focus}`}
            >
              {d.contact.whatsapp.label}
              <span aria-hidden="true">↗</span>
            </a>
            <p className="mt-10 text-[length:var(--step--1)] uppercase tracking-[0.14em] text-[color:var(--text-2)]">{d.contact.byEmail}</p>
            <ul className="mt-4 grid list-none gap-3 sm:grid-cols-3 sm:gap-4">
              {INTENTS.map((intent, index) => {
                const c = d.contact.intent[intent];
                return (
                  <li key={intent} data-motion="intent" style={{ "--i": index } as CSSProperties} className="relative flex min-w-0 flex-col gap-3 neu p-5 transition-colors focus-within:bg-[color:var(--bg-3)] hover:bg-[color:var(--bg-3)]">
                    <a
                      href={contactMailto(intent, lang)}
                      className={`group flex min-h-11 items-start justify-between gap-3 rounded-[var(--radius)] text-[length:var(--step-1)] font-semibold leading-[1.15] tracking-[-0.02em] text-[color:var(--text)] after:absolute after:inset-0 after:rounded-[var(--radius)] after:content-[''] ${focus}`}
                    >
                      {c.label}
                      <span aria-hidden="true" className="text-[color:var(--text-2)]">↗</span>
                    </a>
                    <p className="flex-1 text-[length:var(--step-0)] leading-[1.55] text-[color:var(--text-2)]">{c.desc}</p>
                    {intent === "job" ? (
                      <a href={CV} download className={`${linkClass} relative z-10 self-start`}>
                        {d.cta.cv}
                        <span aria-hidden="true">↓</span>
                      </a>
                    ) : null}
                  </li>
                );
              })}
            </ul>
            <p className="mt-8 text-[length:var(--step--1)] uppercase tracking-[0.14em] text-[color:var(--text-2)]">{d.contact.emailLabel}</p>
            <a
              href={`mailto:${IDENTITY.email}`}
              data-motion="magnetic"
              className={`mt-1 inline-flex min-h-11 items-center text-[length:var(--step-2)] font-semibold tracking-[-0.02em] text-[color:var(--text)] underline-offset-4 [overflow-wrap:anywhere] hover:underline ${focus}`}
            >
              {IDENTITY.email}
            </a>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1">
              <p className="text-[length:var(--step--1)] uppercase tracking-[0.14em] text-[color:var(--text-2)]">{d.contact.profiles}</p>
              {profiles.map((p) => (
                <a key={p.url} href={p.url} rel="noopener" className={linkClass}>
                  {p.label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
          <div className="relative isolate mx-auto hidden aspect-square w-full max-w-[420px] lg:block">
            <GlassStage id="contact" pauseLabel={d.lost.pause} className="absolute inset-0">
              <GlassPoster className="h-full w-full" />
            </GlassStage>
          </div>
        </div>
      </Container>
    </Section>
  );
}
