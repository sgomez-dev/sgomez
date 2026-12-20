import { describe, expect, it } from "vitest";
import { viaSelfOrigin } from "@/lib/lost/molde";

describe("viaSelfOrigin", () => {
  it("sin SELF_ORIGIN deja la URL igual", () => {
    expect(viaSelfOrigin("https://sgomez.dev/es/perdido", "")).toBe("https://sgomez.dev/es/perdido");
  });

  it("con SELF_ORIGIN cambia protocolo y host, y conserva ruta y query", () => {
    const url = viaSelfOrigin(new URL("https://sgomez.dev/en/perdido?x=1"), "http://127.0.0.1:3000");
    expect(String(url)).toBe("http://127.0.0.1:3000/en/perdido?x=1");
  });

  it("no toca un Request", () => {
    const req = new Request("https://sgomez.dev/es/perdido");
    expect(viaSelfOrigin(req, "http://127.0.0.1:3000")).toBe(req);
  });
});
