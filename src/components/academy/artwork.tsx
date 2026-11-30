import type { Artwork } from "@/content/schools";

type AcademyArtworkProps = {
  artwork: Artwork;
  sizes: string;
  kind: "crest" | "scene";
  decorative?: boolean;
  highPriority?: boolean;
};

export function AcademyArtwork({
  artwork,
  kind,
  sizes,
  decorative = false,
  highPriority = false,
}: AcademyArtworkProps) {
  const stem = artwork.src.slice("/images/".length, -".png".length);
  const widths = kind === "crest" ? [160, 384] : [480, 800, 1200, artwork.width];
  const srcSet = widths
    .map((width) => `/images/academy/${stem}-${width}.avif ${width}w`)
    .join(", ");

  return (
    <picture className="academy-artwork" style={{ aspectRatio: `${artwork.width} / ${artwork.height}` }}>
      <source type="image/avif" srcSet={srcSet} sizes={sizes} />
      <img
        src={artwork.src}
        width={artwork.width}
        height={artwork.height}
        alt={decorative ? "" : artwork.alt}
        fetchPriority={highPriority ? "high" : undefined}
        loading={highPriority ? "eager" : undefined}
        decoding="async"
      />
    </picture>
  );
}
