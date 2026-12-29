import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

import { COVERS, COVER_VARIANTS, type CoverVariant } from "@/lib/covers";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

const WIDTH = 1200;
const HEIGHT = 630;

function truncate(value: string, max: number): string {
  return value.length > max ? `${value.slice(0, max - 1).trimEnd()}…` : value;
}

function resolveVariant(value: string | null): CoverVariant {
  return (COVER_VARIANTS as readonly string[]).includes(value ?? "")
    ? (value as CoverVariant)
    : "aurora";
}

function resolveTitle(request: NextRequest): string {
  const title = request.nextUrl.searchParams.get("title")?.trim();
  return truncate(title || `${SITE_NAME} · ${SITE_TAGLINE}`, 88);
}

function resolveDescription(request: NextRequest): string {
  const description = request.nextUrl.searchParams.get("description")?.trim();
  return truncate(
    description ||
      "Un blog estático con Next.js 16, MDX tipado, Tailwind CSS 4 y una guía completa en español.",
    150,
  );
}

export function GET(request: NextRequest) {
  const title = resolveTitle(request);
  const description = resolveDescription(request);
  const variant = resolveVariant(request.nextUrl.searchParams.get("variant"));
  const accent = COVERS[variant].accent;

  const response = new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#f6f1e7",
        color: "#141c2c",
        padding: 56,
        gap: 44,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingTop: 8,
          paddingBottom: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 58,
              height: 58,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 16,
              background: "#141c2c",
              color: "#f6f1e7",
              fontSize: 36,
              fontWeight: 700,
            }}
          >
            B
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.5 }}
            >
              {SITE_NAME}
            </span>
            <span style={{ fontSize: 17, color: "#58657a", letterSpacing: 2 }}>
              BLOG · ESPAÑOL
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2.4,
              display: "flex",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 25,
              lineHeight: 1.4,
              color: "#58657a",
              display: "flex",
            }}
          >
            {description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 19,
            color: "#58657a",
          }}
        >
          <span
            style={{
              width: 36,
              height: 5,
              borderRadius: 99,
              background: accent,
              display: "flex",
            }}
          />
          blog-starter-eight-tau.vercel.app
        </div>
      </div>

      <div
        style={{
          width: 336,
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          borderRadius: 34,
          background: "#141c2c",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 330,
            height: 330,
            borderRadius: 999,
            background: accent,
            top: 84,
            left: 64,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 210,
            height: 210,
            borderRadius: 999,
            background: "#f1b83a",
            top: 238,
            left: -52,
            opacity: 0.95,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 186,
            height: 186,
            borderRadius: 999,
            border: "18px solid #f6f1e7",
            top: 56,
            left: 136,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 140,
            height: 20,
            borderRadius: 99,
            background: "#f6f1e7",
            top: 462,
            left: 58,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 90,
            height: 20,
            borderRadius: 99,
            background: "#f6f1e7",
            top: 498,
            left: 58,
            opacity: 0.55,
            display: "flex",
          }}
        />
      </div>
    </div>,
    {
      width: WIDTH,
      height: HEIGHT,
    },
  );

  response.headers.set(
    "Cache-Control",
    "public, s-maxage=31536000, stale-while-revalidate=604800",
  );
  return response;
}
