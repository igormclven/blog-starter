import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata({
  title: "Guía de inicio",
  description:
    "Guía completa de Blog Starter: inicio rápido, escritura de artículos MDX, frontmatter, componentes, personalización, laboratorio, pruebas y despliegue en Vercel.",
  path: "/guia",
  variant: "bloques",
});

const GUIDE_LINKS = [
  { id: "inicio", label: "Inicio rápido" },
  { id: "scripts", label: "Scripts" },
  { id: "estructura", label: "Estructura" },
  { id: "contenido", label: "Escribir artículos" },
  { id: "mdx", label: "Componentes MDX" },
  { id: "arquitectura", label: "Arquitectura" },
  { id: "personalizacion", label: "Personalización" },
  { id: "laboratorio", label: "Laboratorio" },
  { id: "pruebas", label: "Pruebas" },
  { id: "despliegue", label: "Despliegue" },
  { id: "decisiones", label: "Decisiones" },
];

const FRONTMATTER_SAMPLE = `---
title: "Mi primer artículo"
description: "Una descripción breve que aparece en las tarjetas y en SEO."
date: "2026-12-29"
updatedAt: "2027-01-10" # opcional
author: "equipo-editorial"
tags:
  - nextjs
  - mdx
cover: aurora
featured: false
draft: false
---

import { Callout } from "@/components/mdx/callout";

Tu contenido en MDX empieza aquí.`;

const CALLOUT_SAMPLE = `<Callout tipo="consejo" titulo="Un título opcional">
  El cuerpo admite **Markdown** y enlaces como [la guía](/guia).
</Callout>`;

const CODE_SAMPLE =
  '```ts title="lib/ejemplo.ts"\nexport const saludo = "Hola, mundo";\n```';

const CACHE_SAMPLE = `// app/laboratorio/data.ts
import "server-only";
import { cacheLife, cacheTag } from "next/cache";

export async function getLabSeal() {
  "use cache";
  cacheLife("minutes");
  cacheTag("laboratorio");
  return { id: crypto.randomUUID(), generatedAt: new Date().toISOString() };
}`;

const ACTION_SAMPLE = `// app/laboratorio/actions.ts
"use server";
import { updateTag } from "next/cache";

export async function renovarSello(_estado, _formData) {
  updateTag("laboratorio");
  return { ok: true, message: "Sello renovado." };
}`;

const STRUCTURE = `app/
  layout.tsx                 # fuentes, tema, cabecera/pie y metadatos globales
  page.tsx                   # portada editorial
  articulos/                 # archivo y página de artículo
  etiquetas/                 # índice y páginas por tema
  autores/[autor]/           # perfil público de autoría
  guia/                      # esta guía
  laboratorio/               # demo aislada de Next.js 16
  feed.xml/route.ts          # RSS 2.0
  sitemap.ts, robots.ts      # SEO técnico
  manifest.ts                # manifest web
  og/route.tsx               # imágenes Open Graph generadas al vuelo
components/                  # UI reutilizable y componentes MDX
content/posts/               # artículos .mdx (el contenido del blog)
content-collections.ts       # colección tipada, esquema Zod y transformaciones
lib/                         # configuración, datos, fechas, búsqueda y SEO
tests/                       # Vitest + Testing Library
e2e/                         # Playwright + axe-core`;

function Code({ children, label }: { children: string; label: string }) {
  return (
    <pre className="lab-code my-5" tabIndex={0} aria-label={label}>
      <code>{children}</code>
    </pre>
  );
}

function GuideSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-24">
      <h2
        id={`${id}-titulo`}
        className="font-serif text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl"
      >
        {title}
      </h2>
      <div className="mt-5 space-y-4 text-[0.975rem] leading-relaxed text-ink-soft">
        {children}
      </div>
    </section>
  );
}

const inlineCode =
  "rounded border border-line bg-code-bg px-1.5 py-0.5 font-mono text-[0.84em] text-ink";

export default function GuiaPage() {
  return (
    <div className="site-shell py-14 md:py-20">
      <header className="max-w-3xl">
        <p className="eyebrow">Documentación integrada</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.02] font-semibold tracking-[-0.035em] text-ink sm:text-6xl">
          Guía de inicio
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Todo lo necesario para instalar, escribir, personalizar y desplegar
          Blog Starter. El README del repositorio resume esta misma información
          para consultarla fuera de la web.
        </p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
        <aside className="hidden lg:block">
          <nav aria-label="Secciones de la guía" className="sticky top-24">
            <p className="mb-3 text-xs font-bold tracking-[0.14em] text-muted uppercase">
              En esta guía
            </p>
            <ol className="space-y-1.5 text-sm">
              {GUIDE_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="block rounded-md border-l-2 border-line py-1 pl-3 text-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 space-y-16">
          <GuideSection id="inicio" title="Inicio rápido">
            <p>
              Necesitas <strong className="text-ink">Node.js 26 LTS</strong> y
              npm. El proyecto fija las versiones exactas en{" "}
              <code className={inlineCode}>package.json</code> y las bloquea en{" "}
              <code className={inlineCode}>package-lock.json</code>.
            </p>
            <Code label="Comandos de inicio">{`nvm use
npm install
npm run dev`}</Code>
            <p>
              La web estará en{" "}
              <code className={inlineCode}>http://localhost:3000</code>. No hay
              variables obligatorias: funciona recién clonada. Si quieres fijar
              la URL canónica, copia{" "}
              <code className={inlineCode}>.env.example</code> a{" "}
              <code className={inlineCode}>.env.local</code> y define{" "}
              <code className={inlineCode}>NEXT_PUBLIC_SITE_URL</code>.
            </p>
          </GuideSection>

          <GuideSection id="scripts" title="Scripts">
            <div
              className="overflow-x-auto rounded-2xl border border-line bg-surface"
              tabIndex={0}
              role="region"
              aria-label="Tabla de referencia"
            >
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                <thead className="bg-surface-strong text-ink">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Comando</th>
                    <th className="px-4 py-3 font-semibold">Qué hace</th>
                  </tr>
                </thead>
                <tbody className="text-muted">
                  {[
                    ["npm run dev", "Servidor de desarrollo con Turbopack."],
                    ["npm run build", "Build de producción."],
                    ["npm run start", "Sirve el build de producción."],
                    [
                      "npm run content:build",
                      "Genera la colección tipada de contenido.",
                    ],
                    ["npm run lint", "ESLint 10 con configuración plana."],
                    [
                      "npm run typecheck",
                      "Genera contenido, tipos de rutas y ejecuta tsc estricto.",
                    ],
                    ["npm test", "Vitest + Testing Library."],
                    [
                      "npm run test:e2e",
                      "Playwright + axe-core sobre el build de producción.",
                    ],
                    ["npm run check", "Formato, lint, tipos, tests y build."],
                  ].map(([command, description]) => (
                    <tr key={command} className="border-t border-line">
                      <td className="px-4 py-3 font-mono text-xs text-ink">
                        {command}
                      </td>
                      <td className="px-4 py-3">{description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              La primera vez que ejecutes Playwright en tu equipo tendrás que
              instalar el navegador:{" "}
              <code className={inlineCode}>
                npx playwright install chromium
              </code>
              .
            </p>
          </GuideSection>

          <GuideSection id="estructura" title="Estructura del proyecto">
            <Code label="Árbol de carpetas del proyecto">{STRUCTURE}</Code>
          </GuideSection>

          <GuideSection id="contenido" title="Escribir artículos">
            <p>
              Crea un archivo <code className={inlineCode}>.mdx</code> dentro de{" "}
              <code className={inlineCode}>content/posts</code>. El nombre del
              archivo, en minúsculas y separado por guiones, se convierte en el
              slug de la URL.
            </p>
            <Code label="Ejemplo de frontmatter y cuerpo">
              {FRONTMATTER_SAMPLE}
            </Code>
            <div
              className="overflow-x-auto rounded-2xl border border-line bg-surface"
              tabIndex={0}
              role="region"
              aria-label="Tabla de referencia"
            >
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                <thead className="bg-surface-strong text-ink">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Campo</th>
                    <th className="px-4 py-3 font-semibold">Reglas</th>
                  </tr>
                </thead>
                <tbody className="text-muted">
                  {[
                    ["title", "4–110 caracteres. Obligatorio."],
                    [
                      "description",
                      "20–280 caracteres. Se usa en tarjetas, SEO y RSS.",
                    ],
                    [
                      "date",
                      "Fecha AAAA-MM-DD válida. Si es futura, queda programado.",
                    ],
                    [
                      "updatedAt",
                      "Opcional. Debe ser igual o posterior a date.",
                    ],
                    ["author", "Slug registrado en lib/authors.ts."],
                    [
                      "tags",
                      "1–4 slugs registrados en lib/taxonomy.ts, sin repetir.",
                    ],
                    [
                      "cover",
                      "Variante SVG: aurora, trama, ondas, constelacion, bloques, horizonte o pliegues.",
                    ],
                    [
                      "featured",
                      "true lo convierte en el artículo destacado de la portada.",
                    ],
                    [
                      "draft",
                      "true lo oculta en producción y lo marca como borrador en desarrollo.",
                    ],
                  ].map(([field, rule]) => (
                    <tr key={field} className="border-t border-line">
                      <td className="px-4 py-3 font-mono text-xs text-ink">
                        {field}
                      </td>
                      <td className="px-4 py-3">{rule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Los borradores y los artículos con fecha futura se ven en
              desarrollo con una etiqueta, pero nunca llegan a producción: se
              excluyen de la portada, del archivo, de las páginas de tema, del
              RSS y del sitemap, y su URL responde 404. La fecha se evalúa al
              generar el contenido en cada build, así que un artículo programado
              se publicará en el siguiente despliegue posterior a su fecha.
            </p>
            <p>
              El tiempo de lectura, el índice del artículo y el recuento de
              palabras se calculan automáticamente en el build. Las páginas de
              temas y autoría se generan solas a partir de los catálogos de{" "}
              <code className={inlineCode}>lib/taxonomy.ts</code> y{" "}
              <code className={inlineCode}>lib/authors.ts</code>.
            </p>
          </GuideSection>

          <GuideSection id="mdx" title="Componentes MDX">
            <p>
              El Markdown estándar y GFM (tablas, tareas, notas al pie, tachado)
              funciona sin configuración. Los encabezados reciben un id y un
              enlace permanente automáticamente, y los bloques de código se
              resaltan con Shiki 4, cambian de tema con el modo oscuro e
              incluyen un botón para copiar.
            </p>
            <p>
              Para usar un componente dentro de un artículo, impórtalo después
              del frontmatter. El componente{" "}
              <code className={inlineCode}>Callout</code> admite los tipos{" "}
              <code className={inlineCode}>nota</code>,{" "}
              <code className={inlineCode}>consejo</code>,{" "}
              <code className={inlineCode}>aviso</code> y{" "}
              <code className={inlineCode}>peligro</code>.
            </p>
            <Code label="Uso del componente Callout en MDX">
              {CALLOUT_SAMPLE}
            </Code>
            <Code label="Ejemplo de bloque de código con título">
              {CODE_SAMPLE}
            </Code>
            <p>
              El mapeo global de elementos Markdown está en{" "}
              <code className={inlineCode}>mdx-components.tsx</code>: enlaces
              internos con <code className={inlineCode}>next/link</code>, tablas
              con desplazamiento horizontal y bloques de código con botón de
              copiar.
            </p>
          </GuideSection>

          <GuideSection id="arquitectura" title="Arquitectura">
            <ul className="space-y-2.5">
              {[
                "Content Collections descubre los .mdx, valida el frontmatter con Zod y genera una colección tipada en .content-collections. El cuerpo se compila con @next/mdx y plugins serializables para Turbopack.",
                "lib/posts.ts es la única puerta de entrada al contenido en las páginas. Filtra borradores y programados, resuelve autor y etiquetas y expone resúmenes serializables al cliente.",
                "La búsqueda del archivo es una isla cliente pequeña: usa la URL como fuente de verdad, normaliza acentos, filtra y ordena en memoria y sincroniza los parámetros q, etiqueta y orden. Sin JavaScript se muestra la lista completa.",
                "Las rutas dinámicas inválidas se rechazan en producción desde proxy.ts con un manifiesto de slugs publicados generado en cada build. Así los borradores y las URL inexistentes devuelven un 404 real aunque Cache Components esté activo.",
                "El tema se aplica antes del primer pintado con un script mínimo en el head y se guarda en localStorage. El selector permite Claro, Oscuro o Sistema.",
                "Las imágenes Open Graph se generan con next/og en /og a partir del título, la descripción y la variante de portada; no hay servicios externos de imágenes.",
                "Los metadatos, el JSON-LD, el RSS, el sitemap y el manifest se construyen con la misma configuración de sitio y contenido, de modo que un artículo nuevo aparece en todos ellos a la vez.",
              ].map((item) => (
                <li key={item} className="flex gap-2.5">
                  <CheckIcon className="mt-1 size-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>
              La URL canónica se resuelve en{" "}
              <code className={inlineCode}>lib/site.ts</code> con este orden:{" "}
              <code className={inlineCode}>NEXT_PUBLIC_SITE_URL</code>,{" "}
              <code className={inlineCode}>VERCEL_PROJECT_PRODUCTION_URL</code>{" "}
              y, si no existe ninguno,{" "}
              <code className={inlineCode}>
                https://blog-starter-eight-tau.vercel.app
              </code>
              . Solo se aceptan URLs http o https sin ruta, query ni hash.
            </p>
          </GuideSection>

          <GuideSection id="personalizacion" title="Personalización">
            <ul className="space-y-2.5">
              {[
                "Marca, descripción, URL por defecto y navegación: lib/site.ts.",
                "Temas y autoría: lib/taxonomy.ts y lib/authors.ts. Al añadir un slug, el esquema Zod lo acepta y se generan sus páginas.",
                "Portadas: componentes SVG en components/post-cover.tsx y paletas en lib/covers.ts.",
                "Colores, tipografía y estilos del artículo: variables y clases en app/globals.css.",
                "Fuentes locales: archivos WOFF2 en app/fonts y configuración de next/font/local en app/layout.tsx.",
                "Contenido de ejemplo: content/posts. El borrador de ejemplo se puede borrar sin afectar al resto.",
              ].map((item) => (
                <li key={item} className="flex gap-2.5">
                  <CheckIcon className="mt-1 size-3.5 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>
              Para conectar un CMS o una base de datos más adelante, sustituye
              las funciones de lectura de{" "}
              <code className={inlineCode}>lib/posts.ts</code> manteniendo la
              forma de <code className={inlineCode}>PostSummary</code>. Las
              páginas y componentes no necesitan cambios.
            </p>
          </GuideSection>

          <GuideSection id="laboratorio" title="Laboratorio de Next.js 16">
            <p>
              <Link
                href="/laboratorio"
                className="font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-current"
              >
                /laboratorio
              </Link>{" "}
              es una demo aislada de Cache Components. El sello de la izquierda
              se genera con <code className={inlineCode}>use cache</code>,{" "}
              <code className={inlineCode}>cacheLife</code> y{" "}
              <code className={inlineCode}>cacheTag</code>: permanece igual
              entre recargas y solo cambia cuando la Server Action ejecuta{" "}
              <code className={inlineCode}>updateTag</code>. El panel derecho
              espera a <code className={inlineCode}>connection()</code> dentro
              de un <code className={inlineCode}>Suspense</code>, por lo que
              muestra un valor nuevo en cada petición.
            </p>
            <Code label="Función con use cache y etiqueta">{CACHE_SAMPLE}</Code>
            <Code label="Server Action que invalida la etiqueta">
              {ACTION_SAMPLE}
            </Code>
            <p>
              El formulario usa{" "}
              <code className={inlineCode}>useActionState</code> y un{" "}
              <code className={inlineCode}>
                &lt;form action=&#123;...&#125;&gt;
              </code>
              , así que también funciona sin JavaScript. La bandera{" "}
              <code className={inlineCode}>cacheComponents: true</code> está en{" "}
              <code className={inlineCode}>next.config.ts</code>; si prefieres
              no usarla, borra la carpeta{" "}
              <code className={inlineCode}>app/laboratorio</code>, quita la
              bandera y elimina las referencias en la navegación y la guía.
            </p>
          </GuideSection>

          <GuideSection id="pruebas" title="Pruebas">
            <p>
              <code className={inlineCode}>npm run check</code> encadena
              formato, ESLint, TypeScript, Vitest y el build. Las pruebas
              unitarias cubren la lógica pura (fechas, búsqueda, índice,
              lectura, filtros de publicación, RSS, URL del sitio) y los
              componentes interactivos. Las pruebas de extremo a extremo
              construyen la web de producción y la recorren en escritorio y
              móvil con Playwright y axe-core.
            </p>
            <p>
              La suite e2e comprueba que el borrador no existe en producción,
              que la búsqueda ignora acentos y sincroniza la URL, que el tema
              persiste, que el laboratorio renueva el sello y que todas las
              rutas cumplen WCAG 2.1 A/AA sin desbordamiento horizontal ni
              errores de consola.
            </p>
            <Code label="Comandos de verificación">{`npm run check
npm run test:e2e
npm audit`}</Code>
          </GuideSection>

          <GuideSection id="despliegue" title="Despliegue en Vercel">
            <p>
              El flujo de build y despliegue lo lleva Vercel; el repositorio no
              incluye{" "}
              <code className={inlineCode}>.github/workflows/ci.yml</code>.
              Importa el repositorio en Vercel y detectará Next.js
              automáticamente: no hace falta{" "}
              <code className={inlineCode}>vercel.json</code>.
            </p>
            <p>
              Opcionalmente, define{" "}
              <code className={inlineCode}>NEXT_PUBLIC_SITE_URL</code> en
              Settings → Environment Variables para Production y Preview. Sin
              esa variable se usa la URL de producción del proyecto en Vercel y,
              como último recurso, la URL por defecto de la plantilla. Tras
              cambiar una variable hay que volver a desplegar.
            </p>
          </GuideSection>

          <GuideSection id="decisiones" title="Decisiones técnicas">
            <ul className="space-y-3">
              <li>
                <strong className="text-ink">TypeScript 6.0.3:</strong> es la
                versión más reciente compatible con el peer de{" "}
                <code className={inlineCode}>eslint-config-next</code> 16.5.3 y{" "}
                <code className={inlineCode}>typescript-eslint</code>, que aún
                exigen <code className={inlineCode}>&lt;6.1.0</code>. Dependabot
                propondrá la siguiente cuando sea compatible.
              </li>
              <li>
                <strong className="text-ink">
                  MDX con @next/mdx + Content Collections:
                </strong>{" "}
                Content Collections valida los metadatos y genera la colección
                tipada; Next compila los archivos con Turbopack. Los plugins de
                remark y rehype se declaran por nombre para que la configuración
                sea serializable.
              </li>
              <li>
                <strong className="text-ink">Sin backend ni cookies:</strong> el
                blog es estático. Las preferencias de tema viven en localStorage
                y el laboratorio no guarda datos de usuario.
              </li>
              <li>
                <strong className="text-ink">Sin analítica ni terceros:</strong>{" "}
                las fuentes se sirven desde el propio dominio y las imágenes
                Open Graph se generan en el servidor. No hay peticiones a CDN de
                fuentes ni a servicios de métricas.
              </li>
              <li>
                <strong className="text-ink">Dependencias fijadas:</strong>{" "}
                Dependabot abre actualizaciones npm semanales agrupadas. Revisa
                a mano los saltos mayores de Next.js, React, Tailwind o
                TypeScript.
              </li>
            </ul>
          </GuideSection>

          <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="font-serif text-2xl font-semibold text-ink">
                ¿Listo para escribir?
              </p>
              <p className="mt-1 text-sm text-muted">
                Crea un archivo en{" "}
                <code className={inlineCode}>content/posts</code> o explora la
                demo del laboratorio.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/articulos" className="btn btn-primary">
                Ver artículos
                <ArrowRightIcon className="size-4" />
              </Link>
              <Link href="/laboratorio" className="btn btn-secondary">
                Ir al laboratorio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
