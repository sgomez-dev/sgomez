import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import Projects from "@/chapters/Projects";
import OpenSource from "@/chapters/OpenSource";
import Contact from "@/chapters/Contact";
import { liveUrl } from "@/lib/content/live";
import { contactWhatsapp } from "@/lib/contact/whatsapp";

const PAUSED = /href="https:\/\/(claude-canvas\.sgomez\.dev|nudaui\.dev|blog\.sgomez\.dev|elite-estate-manager\.vercel\.app|sortlab\.sgomez\.dev|docs\.sgomez\.dev|corvex-talk-ai\.vercel\.app|skyzen\.sgomez\.dev|galardon-gamma\.vercel\.app)/;

describe("ningún enlace pulsable lleva a una web parada", () => {
  for (const lang of ["es", "en"] as const) {
    it(lang, () => {
      const html = renderToStaticMarkup(<><Projects lang={lang} /><OpenSource lang={lang} /></>);
      expect(html).not.toMatch(PAUSED);
      expect(html.match(/data-motion="tile"/g)).toHaveLength(12);
    });
  }
  it("una dirección que abre no se toca, con o sin barra final", () => {
    expect(liveUrl("https://github.com/sgomez-dev/GeekLab")).toBe("https://github.com/sgomez-dev/GeekLab");
    expect(liveUrl("https://elite-estate-manager.vercel.app/")).toBeNull();
  });
});

describe("WhatsApp es la vía principal de contacto", () => {
  for (const lang of ["es", "en"] as const) {
    it(lang, () => {
      const html = renderToStaticMarkup(<Contact lang={lang} />);
      expect(html).toContain(`href="${contactWhatsapp(lang).replaceAll("'", "&#x27;")}"`);
      expect(html.indexOf("wa.me")).toBeLessThan(html.indexOf("mailto:"));
    });
  }
});

it("la luz del nombre no oscurece el papel", () => {
  const css = readFileSync("src/motion/motion.css", "utf8");
  const block = css.slice(css.indexOf("/* Nombre escrito con luz"), css.indexOf("/* Fin nombre escrito con luz */"));
  expect(block).not.toMatch(/mix-blend-mode:\s*multiply/);
});
