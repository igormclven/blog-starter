import type { Metadata } from "next";

import { ogImageMetadata, SITE_LOCALE, SITE_NAME } from "@/lib/site";

interface StaticPageMetadataOptions {
  title: string;
  description: string;
  path: string;
  variant?: string;
  noIndex?: boolean;
}

export function staticPageMetadata({
  title,
  description,
  path,
  variant,
  noIndex = false,
}: StaticPageMetadataOptions): Metadata {
  const socialTitle = `${title} · ${SITE_NAME}`;
  const image = ogImageMetadata({ title: socialTitle, description, variant });

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: SITE_LOCALE,
      url: path,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image.url],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
