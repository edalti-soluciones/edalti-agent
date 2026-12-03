# Edalti Solutions: sitio web

Sitio de marketing de [Edalti Solutions](https://www.edalti.com): agente de IA que agenda citas por WhatsApp para PyMEs en Colombia (consultorios, clínicas, centros de estética, salones). Todo el contenido visible está en español (es_CO).

SPA hecha con Vite + React 18 + TypeScript, Tailwind CSS y componentes shadcn/ui. No tiene backend: precios, características y preguntas frecuentes viven como datos dentro de cada página.

## Requisitos

- Node.js 20 o superior
- npm (el único lockfile es `package-lock.json`)

## Comandos

```sh
npm ci              # instala dependencias exactas del lockfile
npm run dev         # servidor de desarrollo en http://localhost:8080
npm run build       # build de producción en dist/
npm run preview     # sirve el build localmente
npm run lint        # ESLint
npm test            # Vitest (una pasada)
```

## Estructura

| Ruta | Qué contiene |
| --- | --- |
| `src/App.tsx` | Rutas: `/` redirige a `/inicio`; `/precios`, `/privacidad`, `/terminos`; el resto cae en la 404. Las rutas nuevas van **antes** del `*`. |
| `src/pages/` | Una página por ruta, envuelta en `SiteLayout` (navbar, footer, CTA flotante y banner de cookies). |
| `src/components/site/` | Componentes propios del sitio (mockup de WhatsApp, demo, banner de cookies, SEO). |
| `src/components/ui/` | Primitivas de shadcn/ui en uso. Para añadir una nueva: `npx shadcn@latest add <componente>`. |
| `src/lib/seo.ts` | Título, descripción y canonical de cada ruta. Mantener sincronizado con `public/sitemap.xml`. |
| `src/lib/consent.ts` | Consentimiento de cookies (Google Consent Mode v2). |
| `public/js/` | Scripts de Google Analytics y Chatwoot (fuera de `index.html` por la CSP). |
| `vercel.json` | Rewrites de la SPA y headers de seguridad, incluida la CSP en modo report-only. |
| `docs/Legal/` | Textos fuente de la Política de Privacidad y los Términos. |

## Terceros

- **Google Analytics 4** (`G-HH6HM9DZFB`): solo guarda cookies si el visitante acepta en el banner.
- **Chatwoot** (`chat.edalti.com`): widget de chat de soporte.
- **Google Fonts**: fuente Inter.

Si se añade un servicio externo nuevo (script, iframe, API), hay que agregar su dominio a la CSP de `vercel.json` y, si pone cookies, actualizar la sección 11 de la Política de Privacidad.

## Ramas y despliegue

- `main` es producción: Vercel publica en www.edalti.com en cada merge.
- `Development-Edalti_web` es la rama de integración. Los cambios llegan por PR desde ramas de trabajo y luego pasan a `main` con otro PR.
- Cada PR genera un preview en Vercel (protegido con login de Vercel).
