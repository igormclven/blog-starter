# Blog Starter · Next.js 16

Plantilla de blog estática, editorial y documentada en español. Está construida con **Next.js 16 (App Router)**, **React 19**, **MDX tipado con Content Collections**, **Tailwind CSS 4** y **TypeScript estricto**. Funciona recién clonada, sin backend ni variables obligatorias, y todo el flujo de build y despliegue lo lleva Vercel.

El ejemplo incluye siete artículos originales, un borrador de demostración, un archivo con búsqueda y filtros, páginas de temas y autoría, RSS, SEO técnico completo y un laboratorio aislado con Cache Components.

## Stack y versiones

Versiones exactas fijadas en `package.json` y bloqueadas en `package-lock.json`.

| Pieza               | Versión                                                                                                             | Notas                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Node.js             | 26 LTS                                                                                                              | `.nvmrc`, `engines.node >= 26` y `.npmrc` con `engine-strict=true`             |
| Next.js             | 16.5.3                                                                                                              | App Router, Turbopack, `typedRoutes`, `cacheComponents` y `partialPrefetching` |
| React / React DOM   | 19.3.1                                                                                                              | Server Components y componentes cliente aislados                               |
| TypeScript          | 6.0.3                                                                                                               | Estricto; ver [Decisiones técnicas](#decisiones-técnicas)                      |
| Tailwind CSS        | 4.3.5                                                                                                               | Configuración CSS-first con `@theme inline` y `@tailwindcss/postcss`           |
| Content Collections | `@content-collections/core` 0.15.6, `@content-collections/next` 0.2.14, CLI 0.1.10                                  | Colección tipada de artículos                                                  |
| Zod                 | 4.6.7                                                                                                               | Validación estricta del frontmatter en el build                                |
| MDX                 | `@next/mdx` 16.5.3, `@mdx-js/loader` 3.1.1, `@mdx-js/react` 3.1.1                                                   | Compilación con Turbopack y plugins serializables                              |
| Markdown / código   | `remark-gfm` 4.0.1, `rehype-slug` 6.0.0, `rehype-autolink-headings` 7.1.0, `rehype-pretty-code` 0.14.6, Shiki 4.8.3 | GFM, encabezados con ancla y resaltado con temas de alto contraste             |
| RSS                 | `feed` 6.0.0                                                                                                        | Única dependencia de runtime más allá de Next y React                          |
| ESLint              | 10.17.0                                                                                                             | `eslint-config-next` 16.5.3 y `eslint-config-prettier` 10.2.0                  |
| Prettier            | 3.10.3                                                                                                              | `prettier-plugin-tailwindcss` 0.8.1                                            |
| Vitest              | 5.1.2                                                                                                               | Testing Library 16.3.3, jest-dom 8.0.0, user-event 14.6.15 y jsdom 31.3.0      |
| Playwright          | 1.66.1                                                                                                              | Con `@axe-core/playwright` 4.14.1                                              |

## Características

- **Portada editorial:** hero, artículo destacado, últimos artículos, temas, bloque de plantilla y acceso al RSS.
- **Archivo con búsqueda y filtros:** búsqueda sin acentos por título, descripción, tema o autoría; filtro por etiqueta; orden por fecha o tiempo de lectura; estado vacío y limpieza. Los filtros viven en la URL y la lista completa se renderiza sin JavaScript.
- **Artículos MDX:** índice lateral con sección activa, índice plegable en móvil, barra de progreso de lectura, tiempo de lectura, autoría, temas, artículo anterior y siguiente, tres relacionados, bloque de autoría, código con Shiki y botón de copiar, tablas accesibles, notas al pie y avisos con `<Callout>`.
- **Contenido tipado:** Content Collections valida cada artículo con Zod; autor, temas y portada son enumeraciones. Un error de frontmatter detiene el build.
- **Borradores y programados:** ocultos en producción (404, fuera de listados, RSS y sitemap) y visibles en desarrollo con distintivo. Hay un borrador de ejemplo.
- **Etiquetas y autoría:** páginas estáticas por tema y por autor, generadas desde sus catálogos.
- **Diseño propio:** tokens semánticos, tema claro/oscuro/sistema sin destellos, tipografías variables locales, portadas SVG deterministas y siete variantes de portada.
- **SEO técnico:** canonical, Open Graph con imágenes 1200 × 630 generadas con `next/og`, Twitter Card, JSON-LD (`WebSite`, `BlogPosting`, `BreadcrumbList`, organización), sitemap, `robots.txt`, manifest, iconos y RSS 2.0 en `/feed.xml`.
- **404 reales:** `proxy.ts` comprueba slugs en producción para que rutas inexistentes o borradores respondan 404 antes del streaming.
- **Laboratorio Next.js 16:** ruta `/laboratorio` con `use cache`, `cacheLife`, `cacheTag`, `connection()` dentro de `<Suspense>`, Server Action con `updateTag` y formulario progresivo.
- **Accesibilidad y pruebas:** enlace de salto, foco visible, contraste AA en ambos temas, `prefers-reduced-motion`, WCAG 2.1 A/AA con axe-core en todas las rutas y pruebas en escritorio y móvil.
- **Guía integrada:** `/guia` explica instalación, scripts, frontmatter, componentes MDX, arquitectura, personalización, laboratorio, pruebas, despliegue y decisiones.

## Inicio rápido

Requisitos: Node.js 26 LTS y npm.

```bash
nvm use
npm install
npm run dev
```

Abre `http://localhost:3000`. No hay variables obligatorias. Si quieres fijar la URL canónica, copia `.env.example` a `.env.local` y define `NEXT_PUBLIC_SITE_URL`.

### Scripts

| Comando                           | Descripción                                                                     |
| --------------------------------- | ------------------------------------------------------------------------------- |
| `npm run dev`                     | Servidor de desarrollo con Turbopack; regenera contenido y manifiesto de rutas. |
| `npm run build`                   | Build de producción para Vercel.                                                |
| `npm run start`                   | Sirve el build de producción.                                                   |
| `npm run content:build`           | Genera la colección tipada y el manifiesto de slugs publicados.                 |
| `npm run lint` / `lint:fix`       | ESLint 10 con configuración plana.                                              |
| `npm run typecheck`               | Genera contenido, tipos de rutas y ejecuta `tsc --noEmit`.                      |
| `npm run format` / `format:check` | Prettier con el plugin de Tailwind CSS.                                         |
| `npm test` / `test:watch`         | Vitest + Testing Library.                                                       |
| `npm run test:e2e`                | Playwright + axe-core sobre el build de producción.                             |
| `npm run check`                   | Formato, lint, tipos, tests unitarios y build.                                  |

La primera vez que ejecutes Playwright necesitarás el navegador: `npx playwright install chromium`.

## Variables de entorno

No hay variables obligatorias.

| Variable               | Obligatoria | Uso                                                             |
| ---------------------- | ----------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | No          | URL pública para canonical, sitemap, RSS, JSON-LD y Open Graph. |

Orden de resolución en `lib/site.ts`: `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `https://blog-starter-eight-tau.vercel.app`. Solo se aceptan URLs `http` o `https` sin credenciales, ruta, query ni hash; se elimina la barra final.

## Estructura del proyecto

```text
app/
  layout.tsx                   # fuentes locales, tema, cabecera/pie, metadatos y JSON-LD WebSite
  page.tsx                     # portada editorial
  articulos/                   # archivo (isla cliente) y artículo dinámico
  etiquetas/                   # índice y páginas estáticas por tema
  autores/[autor]/             # perfil de autoría
  guia/                        # documentación integrada
  laboratorio/                 # demo aislada de Cache Components + Server Action
  og/route.tsx                 # imágenes Open Graph 1200 × 630 con next/og
  feed.xml/route.ts            # RSS 2.0
  sitemap.ts, robots.ts        # SEO técnico
  manifest.ts, icon.svg        # manifest e iconografía
  not-found.tsx, error.tsx     # 404 y límite de error
  globals.css                  # Tailwind 4, tokens, prosa, código y utilidades
  fonts/                       # WOFF2 locales + licencias OFL
components/                    # cabecera, pie, portadas, tarjetas, explorador, TOC, MDX…
content/posts/                 # 7 artículos publicados + 1 borrador de ejemplo
content-collections.ts         # esquema Zod, transform y generación de la colección
lib/                           # sitio, SEO, fechas, markdown, búsqueda, posts, feed, laboratorio…
proxy.ts                       # 404 reales para slugs desconocidos en producción
scripts/generate-route-manifest.mts # manifiesto de slugs publicados usado por el proxy
mdx-components.tsx             # mapeo global de enlaces, tablas y bloques de código
tests/                         # Vitest + Testing Library
e2e/                           # Playwright + axe-core
```

## Escribir artículos

Crea un archivo `.mdx` en `content/posts`. El nombre, en kebab-case, es el slug.

```mdx
---
title: "Mi primer artículo"
description: "Una descripción breve que aparece en las tarjetas y en SEO."
date: "2027-01-15"
author: "equipo-editorial"
tags:
  - nextjs
  - mdx
cover: aurora
featured: false
draft: false
---

import { Callout } from "@/components/mdx/callout";

Tu contenido empieza aquí.
```

| Campo         | Reglas                                                                           |
| ------------- | -------------------------------------------------------------------------------- |
| `title`       | 4–110 caracteres.                                                                |
| `description` | 20–280 caracteres.                                                               |
| `date`        | Fecha `AAAA-MM-DD` válida. Si es futura, queda programado.                       |
| `updatedAt`   | Opcional; igual o posterior a `date`.                                            |
| `author`      | Slug registrado en `lib/authors.ts`.                                             |
| `tags`        | 1–4 slugs registrados en `lib/taxonomy.ts`, sin repetir.                         |
| `cover`       | `aurora`, `trama`, `ondas`, `constelacion`, `bloques`, `horizonte` o `pliegues`. |
| `featured`    | `true` lo convierte en destacado de la portada.                                  |
| `draft`       | `true` lo oculta en producción.                                                  |

Los bloques de código admiten título y líneas resaltadas con la sintaxis de `rehype-pretty-code`:

````md
```ts title="lib/ejemplo.ts" {2}
const mensaje = "Hola";
console.log(mensaje);
```
````

El componente `Callout` admite `tipo="nota" | "consejo" | "aviso" | "peligro"` y un `titulo` opcional. Los encabezados de nivel 2 y 3 alimentan automáticamente el índice del artículo.

### Borradores y programados

El estado (`published`, `draft` o `scheduled`) se calcula al generar Content Collections, no durante el renderizado. En desarrollo los borradores y programados se ven con distintivo; en producción se excluyen de todas las salidas y su URL responde 404. Un artículo con fecha futura se publica en el primer build posterior a esa fecha.

## Arquitectura

- **Contenido:** Content Collections descubre los `.mdx`, valida el frontmatter con Zod y genera `allPosts` en `.content-collections`. El `transform` añade slug, estado, índice, tiempo de lectura, palabras y un import estático al cuerpo MDX. `lib/posts.ts` es la única puerta de entrada desde las páginas.
- **MDX:** `next.config.ts` encadena `withContentCollections(withMDX(nextConfig))`. Los plugins de remark y rehype se declaran por nombre con opciones serializables para Turbopack. Shiki usa `github-light-high-contrast` y `github-dark-high-contrast` para superar AA en ambos temas.
- **Archivo:** la página es estática. `ArticleExplorer` usa la URL como única fuente de verdad mediante `useSyncExternalStore` y `history.replaceState`; al hidratar aplica los parámetros `q`, `etiqueta` y `orden`. Sin JavaScript se muestran todos los artículos y las páginas de tema siguen siendo navegables.
- **Tema:** un script mínimo en el `<head>` aplica la preferencia antes del primer pintado. `ThemeToggle` usa `useSyncExternalStore`, guarda en `localStorage` (`blog-starter:theme`) y escucha los cambios del sistema.
- **RSS, sitemap y metadatos:** todos derivan de `getPostSummaries()`, los catálogos y `getSiteUrl()`. Las imágenes Open Graph se generan al vuelo en `/og` a partir de título, descripción y variante.
- **404 con Cache Components:** al activar `cacheComponents`, los parámetros dinámicos desconocidos pueden empezar a transmitirse con estado 200 antes de ejecutar `notFound()`. `proxy.ts` valida en producción los slugs de artículos, temas y autoría contra `lib/route-manifest.json` (generado en cada build y en desarrollo) y reescribe las rutas inválidas a `/_not-found` con estado 404. En desarrollo se omite la validación para que un archivo nuevo funcione al instante.
- **Next.js 16:** `poweredByHeader: false`, cabeceras de seguridad (`nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), `typedRoutes`, `cacheComponents` y `partialPrefetching`.

## Laboratorio de Next.js 16

`/laboratorio` es una demo aislada de Cache Components:

- `getLabSeal()` usa `"use cache"`, `cacheLife("minutes")` y `cacheTag("laboratorio")`. El sello se mantiene entre recargas.
- `RequestPanel` espera a `connection()` dentro de `<Suspense>` y muestra hora e identificador nuevos en cada petición.
- `renovarSello` es una Server Action que llama a `updateTag("laboratorio")` y provoca un nuevo render con otro sello. El formulario usa `useActionState` y `<form action={...}>`; **funciona sin JavaScript**.
- No hay `loading.tsx` de ruta para que el formulario y el sello formen parte del shell estático. El panel dinámico usa streaming de React: sin JavaScript se queda en su esqueleto, mientras el resto de la página y la acción siguen operativos.
- Para eliminar la demo: borra `app/laboratorio`, quita `cacheComponents` y `partialPrefetching` de `next.config.ts` y retira las referencias en navegación, guía y portada. El blog no depende de ella.

## Pruebas

```bash
npm run check
npm run test:e2e
npm audit
```

- **Vitest + Testing Library (42 pruebas):** fechas en español y UTC, extracción de índice, lectura y palabras, búsqueda sin acentos, filtros y orden, selección de publicados, relacionados, resumen de temas, URL del sitio, metadatos OG, RSS, esquema Zod, `ArticleExplorer`, `ThemeToggle`, `Callout`, `CodeBlock`, `TableOfContents` y portadas SVG.
- **Playwright + axe-core (62 pruebas; 60 efectivas y 2 omitidas según proyecto):** navegación, tema persistente, menú móvil, búsqueda y filtros con URL, artículo (índice, copiar código, progreso, anterior/siguiente, relacionados), borradores ausentes en producción, 404 reales, RSS, sitemap, robots, manifest, imágenes Open Graph, cabeceras de seguridad, laboratorio con y sin JavaScript, archivo sin JavaScript, axe WCAG 2.1 A/AA en todas las rutas y estados (incluido tema oscuro), sin desbordamiento horizontal ni errores de consola.
- `npm audit` no reporta vulnerabilidades conocidas en el momento de preparar esta versión.

## Despliegue en Vercel

El flujo de build y despliegue lo lleva Vercel; el repositorio no incluye `.github/workflows/ci.yml`.

1. Importa el repositorio en Vercel: Next.js se detecta automáticamente y no hace falta `vercel.json`.
2. Opcional: define `NEXT_PUBLIC_SITE_URL` en **Settings → Environment Variables** para Production y Preview.
3. Despliega. Sin variable se usa la URL de producción de Vercel y, como último recurso, `https://blog-starter-eight-tau.vercel.app`.

El comando `npm run build` ejecuta `prebuild` (manifiesto de rutas) y Next genera la colección de contenido y la salida de Vercel.

## Personalización

- **Marca, descripción, URL y navegación:** `lib/site.ts`.
- **Temas y autoría:** `lib/taxonomy.ts` y `lib/authors.ts`.
- **Portadas:** `lib/covers.ts` y `components/post-cover.tsx`.
- **Colores, tipografía y estilos:** `app/globals.css`, `app/fonts` y `app/layout.tsx`.
- **Contenido de ejemplo:** `content/posts`; puedes borrar los artículos y el borrador que no necesites.
- **Imágenes Open Graph:** `app/og/route.tsx`.
- **Guía integrada:** `app/guia/page.tsx`.

Para conectar un CMS o una base de datos, sustituye la lectura de `lib/posts.ts` manteniendo la forma de `PostSummary`; las páginas y componentes no necesitan cambios.

## Decisiones técnicas

- **TypeScript 6.0.3 en lugar de 7.1.2:** `eslint-config-next` 16.5.3 y `typescript-eslint` 8.79.0 declaran el peer `>=4.8.4 <6.1.0`. Usar 6.0.3 permite lint completo con reglas de tipos. Dependabot abrirá una propuesta cuando exista soporte.
- **MDX con `@next/mdx` y no con `mdx-bundler`:** el cuerpo se compila con el bundler de Next; Content Collections solo valida los metadatos y genera la colección tipada.
- **Shiki de alto contraste:** los temas `github-light` y `github-dark` no alcanzaban 4.5:1 en comentarios y palabras clave sobre el fondo de código. Los temas `*-high-contrast` sí lo cumplen en claro y oscuro.
- **Proxy para 404 reales:** con Cache Components, llamar a `notFound()` tras iniciar el streaming devuelve 200 con `noindex` en la primera petición. El proxy evita ese soft 404 en producción; el manifiesto de slugs se regenera en `prebuild`, `predev`, `pretest` y `typecheck`.
- **Archivo sin Suspense:** leer `searchParams` en el servidor convertía el archivo en una ruta parcial y dejaba un esqueleto visible sin JavaScript. La URL como store externo mantiene la página estática y funcional sin JS.
- **Sin backend ni cookies:** el blog es estático; el tema vive en `localStorage` y el laboratorio no guarda datos de usuario.
- **Fuentes locales:** Newsreader, Instrument Sans y JetBrains Mono se sirven desde el propio dominio con sus licencias OFL en `app/fonts/licenses`.
- **Dependencias fijadas:** Dependabot abre actualizaciones npm semanales agrupadas. Revisa a mano los saltos mayores de Next.js, React, Tailwind o TypeScript.

## Origen

Basado en el ejemplo [`blog-starter`](https://github.com/vercel/next.js/tree/canary/examples/blog-starter) de Vercel, reescrito con App Router, TypeScript, MDX tipado, Tailwind CSS 4 y pruebas automatizadas.

## Licencia

Distribuido bajo la licencia MIT. Consulta el archivo [LICENSE](./LICENSE). Las fuentes incluidas mantienen su licencia SIL Open Font License 1.1.
