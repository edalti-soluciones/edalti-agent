import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SeoManager from "@/components/site/SeoManager";
import { getPageSeo, PAGE_SEO } from "@/lib/seo";

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <SeoManager />
    </MemoryRouter>
  );

const meta = (sel: string) => document.head.querySelector(sel)?.getAttribute("content");

describe("SEO por página", () => {
  it("pone título, descripción, canonical y og:url absolutos en /precios", () => {
    renderAt("/precios");
    expect(document.title).toBe(PAGE_SEO["/precios"].title);
    expect(meta('meta[name="description"]')).toBe(PAGE_SEO["/precios"].description);
    expect(meta('meta[property="og:url"]')).toBe("https://www.edalti.com/precios");
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      "https://www.edalti.com/precios"
    );
    expect(meta('meta[name="robots"]')).toBe("index, follow");
  });

  it("la raíz usa los datos de /inicio", () => {
    expect(getPageSeo("/")).toBe(PAGE_SEO["/inicio"]);
    expect(getPageSeo("/precios/")).toBe(PAGE_SEO["/precios"]);
  });

  it("las rutas desconocidas quedan con noindex", () => {
    renderAt("/no-existe");
    expect(meta('meta[name="robots"]')).toBe("noindex, follow");
  });
});
