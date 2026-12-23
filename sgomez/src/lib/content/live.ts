/**
 * Direcciones propias que hoy no abren y a dónde se manda a la persona mientras tanto.
 *
 * Vercel tiene esos despliegues parados (402 DEPLOYMENT_DISABLED) o ya no existen (404). La identidad de cada
 * proyecto no cambia (API, JSON-LD y llms.txt siguen con su dirección); solo cambia lo que se puede pulsar en la web.
 * Cuando una dirección vuelva a responder, se borra su línea y todos los enlaces vuelven solos.
 * `null` = no hay ningún sitio público al que llevar: se pinta sin enlace.
 */
const DOWN: Record<string, string | null> = {
  "claude-canvas.sgomez.dev": "https://github.com/sgomez-dev/claude-canvas",
  "nudaui.dev": "https://github.com/sgomez-dev/NudaUI",
  "blog.sgomez.dev/rag-busqueda-semantica-nudaui": "https://github.com/sgomez-dev/nudaui-rag",
  "blog.sgomez.dev": null,
  "elite-estate-manager.vercel.app": null,
  "sortlab.sgomez.dev": "https://github.com/sgomez-dev/sortlab",
  "docs.sgomez.dev": "https://github.com/sgomez-dev/docs",
  "corvex-talk-ai.vercel.app": "https://github.com/sgomez-dev/CorvexTalk.AI",
  "skyzen.sgomez.dev": "https://github.com/sgomez-dev/Skyzen",
  "galardon-gamma.vercel.app": "https://github.com/sgomez-dev/galardon",
};

const key = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** La dirección que se puede pulsar hoy: la propia, su repositorio si está parada, o `null` si no hay ninguna. */
export function liveUrl(url: string): string | null {
  const k = key(url);
  return k in DOWN ? DOWN[k]! : url;
}
