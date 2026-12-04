import type { Artwork } from "@/content/schools";

type AcademyArtworkProps = {
  artwork: Artwork;
  sizes: string;
  kind: "crest" | "scene" | "portrait";
  decorative?: boolean;
  highPriority?: boolean;
  originalForPrint?: boolean;
  lazy?: boolean;
};

export function AcademyArtwork({
  artwork,
  kind,
  sizes,
  decorative = false,
  highPriority = false,
  originalForPrint = false,
  lazy = false,
}: AcademyArtworkProps) {
  const stem = artwork.src.slice("/images/".length, -".png".length);
  const widths = kind === "crest" ? [160, 384] :
    kind === "portrait" ? [480, 800, artwork.width] : [480, 800, 1200, artwork.width];
  const srcSet = widths
    .map((width) => `/images/academy/${stem}-${width}.avif ${width}w`)
    .join(", ");

  return (
    <picture className="academy-artwork" style={{ aspectRatio: `${artwork.width} / ${artwork.height}` }}>
      {originalForPrint && <source media="print" srcSet={artwork.src} />}
      <source type="image/avif" srcSet={srcSet} sizes={sizes} />
      <img
        src={artwork.src}
        width={artwork.width}
        height={artwork.height}
        alt={decorative ? "" : artwork.alt}
        fetchPriority={highPriority ? "high" : undefined}
        loading={highPriority ? "eager" : lazy ? "lazy" : undefined}
        decoding="async"
      />
    </picture>
  );
}
