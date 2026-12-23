import { getDictionary } from "@/i18n";
import type { Lang } from "@/i18n/languages";

/** El mismo número que ya publica links.sgomez.dev. */
const NUMBER = "34600013216";

/** `wa.me` con el primer mensaje escrito en el idioma de la página. */
export function contactWhatsapp(lang: Lang): string {
  return `https://wa.me/${NUMBER}?text=${encodeURIComponent(getDictionary(lang).contact.whatsapp.message)}`;
}
