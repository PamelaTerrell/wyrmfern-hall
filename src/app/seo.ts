import type { Metadata } from "next";
import { academy, type Artwork } from "@/content/schools";

export const siteOrigin = "https://www.wyrmfernhall.com";

const siteName = "Wyrmfern Hall";
const title = "Wyrmfern Hall | Explore the Academy";
const description = "Explore the Great Hall and four schools at Wyrmfern Hall, a magical learning world. Play Lantern School’s free Sleeping Garden adventure.";

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  applicationName: siteName,
  title,
  description,
};

export function publicPageMetadata(
  path: string,
  title: string,
  description: string,
  artwork: Artwork,
): Metadata {
  const image = {
    url: artwork.src,
    width: artwork.width,
    height: artwork.height,
    alt: artwork.alt,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName,
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export const homeMetadata = publicPageMetadata("/", title, description, academy.hall);
