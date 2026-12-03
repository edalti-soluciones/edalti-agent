import { SITE_URL } from "@/lib/constants";

export interface PageSeo {
  title: string;
  description: string;
  /** Ruta canónica (sin dominio). */
  path: string;
  noindex?: boolean;
}

const DEFAULT_DESCRIPTION =
  "Automatiza recepción, agendamiento y recordatorios de citas por WhatsApp con IA. Para PyMEs en Colombia. Implementación en 2 días.";

// Mantener sincronizado con public/sitemap.xml.
export const PAGE_SEO: Record<string, PageSeo> = {
  "/inicio": {
    title: "Edalti Solutions | Agente IA de agendamiento por WhatsApp 24/7",
    description: DEFAULT_DESCRIPTION,
    path: "/inicio",
  },
  "/precios": {
    title: "Precios y planes | Edalti Solutions",
    description:
      "Planes del agente IA de agendamiento por WhatsApp para consultorios, clínicas y salones. Sin costos ocultos ni contratos a largo plazo.",
    path: "/precios",
  },
  "/privacidad": {
    title: "Política de Privacidad | Edalti Solutions",
    description:
      "Cómo Edalti Solutions trata los datos personales y usa cookies, conforme a la Ley 1581 de 2012.",
    path: "/privacidad",
  },
  "/terminos": {
    title: "Términos y Condiciones | Edalti Solutions",
    description: "Términos y condiciones del servicio de agente IA de agendamiento de Edalti Solutions.",
    path: "/terminos",
  },
};

export const NOT_FOUND_SEO: PageSeo = {
  title: "Página no encontrada | Edalti Solutions",
  description: DEFAULT_DESCRIPTION,
  path: "/inicio",
  noindex: true,
};

export function getPageSeo(pathname: string): PageSeo {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return PAGE_SEO["/inicio"];
  return PAGE_SEO[clean] ?? NOT_FOUND_SEO;
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function applySeo(seo: PageSeo): void {
  const url = SITE_URL + seo.path;
  document.title = seo.title;
  setMeta("name", "description", seo.description);
  setMeta("property", "og:title", seo.title);
  setMeta("property", "og:description", seo.description);
  setMeta("property", "og:url", url);
  setMeta("name", "twitter:title", seo.title);
  setMeta("name", "twitter:description", seo.description);
  setMeta("name", "robots", seo.noindex ? "noindex, follow" : "index, follow");

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = url;
}
