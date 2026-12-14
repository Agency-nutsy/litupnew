import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { RestaurantData, GalleryPhoto } from "@/lib/restaurant-data";

const rootRoute = getRouteApi("__root__");

type Cat = "all" | "food_drinks" | "ambience" | "party";
const CAT_LABELS: Record<GalleryPhoto["cat"], string> = {
  food: "Food",
  drinks: "Drinks",
  food_drinks: "Food & Drinks",
  ambience: "Ambience",
  party: "Parties",
};

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | The Litup Cafe" },
      { name: "description", content: "See the neon lounge, sizzlers, mocktails, and party nights inside The Litup Cafe, Hudson Lane." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const data = rootRoute.useLoaderData() as RestaurantData;
  const items: GalleryPhoto[] = data.galleryPhotos || [];

  const [cat, setCat] = useState<Cat>("all");
  const [zoom, setZoom] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  const visible = cat === "all" ? items : items.filter((i) => i.cat === cat);

  // Organic rotation values for playful scrapbook aesthetic
  const rotations = [-1.4, 1.1, -0.8, 1.3, -1.2, 0.9, -1.6, 1.5, -0.6, 1.2];

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
      <div className="max-w-3xl">
        <p className="font-script text-mustard text-3xl">come look around</p>
        <h1 className="mt-2 text-5xl md:text-6xl lg:text-7xl leading-[0.95]">
          The <span className="marker-underline">gallery.</span>
        </h1>
        <p className="mt-5 text-cream/75 text-lg">
          Authentic moments, signature dishes, and party vibes straight from The Litup Cafe.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-2.5">
        {([
          { id: "all", label: "Everything" },
          { id: "food_drinks", label: "Food & Drinks" },
          { id: "ambience", label: "Ambience" },
          { id: "party", label: "Parties" },
        ] as { id: Cat; label: string }[]).map((c) => {
          const count = c.id === "all" ? items.length : items.filter((i) => i.cat === c.id).length;
          return (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`rounded-full px-5 py-2 text-sm font-semibold border-2 capitalize transition-all duration-200 flex items-center gap-2 ${
                cat === c.id
                  ? "bg-mustard text-ink border-mustard shadow-[0_0_18px_rgba(255,107,0,0.35)]"
                  : "border-cream/25 bg-[#161113] hover:border-mustard hover:text-mustard text-cream"
              }`}
            >
              <span>{c.label}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  cat === c.id ? "bg-ink/20 text-ink font-bold" : "bg-cream/10 text-cream/80"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Randomized Masonry Grid */}
      <div className="mt-10 columns-2 md:columns-3 lg:columns-4 gap-4 sm:gap-6 [column-fill:_balance]">
        {visible.map((p, i) => {
          const rotation = rotations[i % rotations.length];
          const cardCls =
            "mb-5 sm:mb-6 group block w-full break-inside-avoid relative rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.5)] hover:shadow-[0_0_24px_rgba(255,107,0,0.45)] border-2 border-orange-500/60 bg-[#161113] hover:-translate-y-1.5 transition-all duration-300 text-left focus:outline-none focus:ring-2 focus:ring-mustard";

          if (!p.src) {
            return (
              <div
                key={`empty-${i}`}
                className="mb-5 sm:mb-6 block w-full break-inside-avoid relative rounded-2xl overflow-hidden border-2 border-dashed border-orange-500/30 bg-[#161113]/60"
                style={{ transform: `rotate(${rotation}deg)` }}
              >
                <div className="w-full aspect-[4/3] flex flex-col items-center justify-center gap-1 text-cream/40 text-xs font-medium uppercase tracking-wider p-4 text-center">
                  <span>Empty slot</span>
                  <span className="text-[11px] normal-case text-cream/30">{p.caption}</span>
                </div>
              </div>
            );
          }

          return (
            <button
              key={p.src + i}
              onClick={() => setZoom({ src: p.src, caption: p.caption })}
              className={cardCls}
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              <img
                src={p.src}
                alt={p.caption}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-mustard text-ink mb-1.5 shadow-sm">
                    {CAT_LABELS[p.cat] || p.cat}
                  </span>
                  <p className="text-cream text-lg font-script leading-snug drop-shadow-md">
                    {p.caption}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {visible.length === 0 && (
        <p className="text-cream/60 italic mt-8">No photos in this category yet — check back soon.</p>
      )}

      {/* Lightbox / Zoom Modal */}
      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoom.caption || "Enlarged photo"}
          className="fixed inset-0 bg-charcoal/90 backdrop-blur-md z-[100] flex items-center justify-center p-4 sm:p-8 cursor-zoom-out animate-[fade-up_.2s_ease-out]"
          onClick={() => setZoom(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-[95vw] overflow-hidden rounded-2xl border-2 border-mustard shadow-2xl bg-[#161113] cursor-default"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setZoom(null)}
              className="absolute top-3 right-3 z-10 h-9 w-9 rounded-full bg-charcoal/80 text-cream border border-cream/25 flex items-center justify-center hover:bg-mustard hover:text-ink transition-colors"
            >
              ✕
            </button>
            <img src={zoom.src} alt={zoom.caption || "Enlarged view"} className="max-h-[82vh] max-w-full object-contain" />
            {zoom.caption && (
              <div className="px-5 py-3 text-center font-script text-xl text-mustard border-t border-cream/10">
                {zoom.caption}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}