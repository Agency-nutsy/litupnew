import { createFileRoute, getRouteApi, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { type RestaurantData, getGoogleMapsEmbedUrl } from "@/lib/restaurant-data";

const rootRoute = getRouteApi("__root__");

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const data = rootRoute.useLoaderData() as RestaurantData;
  const {
    heroLocationBadge,
    heroHeadline,
    heroHeadlineSince,
    heroSubcopy,
    heroStats,
    heroCollagePhotos,
    heroCollageAlts,
    heroCollageAnnotation,
    marqueeItems,
    storyTeaserPhoto,
    storyTeaserPhotoAlt,
    storyTeaserScriptLabel,
    storyTeaserPrefix,
    storyTeaserH2,
    storyTeaserBody,
    signatureDishes,
    reviews,
    address,
    hours,
    phone,
    priceRange,
    mapsEmbedQuery,
    socialLinks,
  } = data;

  // Moving marquee strip: combines custom dishes and marquee highlights from CMS with star separators
  const displayMarquee = useMemo(() => {
    const combined: string[] = [];
    const seen = new Set<string>();

    const addUnique = (raw?: string) => {
      const val = raw?.trim();
      if (!val || val === "★") return;
      const key = val.toUpperCase();
      if (!seen.has(key)) {
        seen.add(key);
        combined.push(key);
      }
    };

    if (data.marqueeDishes && data.marqueeDishes.length > 0) {
      data.marqueeDishes.forEach(addUnique);
    }
    if (data.marqueeItems && data.marqueeItems.length > 0) {
      data.marqueeItems.forEach(addUnique);
    }

    if (combined.length === 0) {
      ["KitKat Shake", "Steamy Momos", "Watermelon Mojito", "Brownie Fudge", "Cheesy Burgers"].forEach(addUnique);
    }

    const itemsWithStars: string[] = [];
    combined.forEach((item) => {
      itemsWithStars.push(item);
      itemsWithStars.push("★");
    });
    return itemsWithStars;
  }, [data.marqueeDishes, data.marqueeItems]);

  return (
    <>
      {/* HERO — full-bleed cafe backdrop with soft left scrim & neon-rimmed collage */}
      <section className="relative overflow-hidden -mt-20 sm:-mt-24 pt-20 sm:pt-24">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <img
            src="/photos/cafe-lounge-1.jpg"
            alt=""
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0a0b]/85 via-[#0d0a0b]/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0d0a0b] to-transparent" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 pt-4 pb-10 sm:pt-6 sm:pb-12 lg:pt-16 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            <div className="lg:col-span-7 fade-up">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0d0a0b]/65 backdrop-blur-md border border-orange-500/30 px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-semibold">
                <span className="h-2 w-2 rounded-full bg-mustard animate-pulse shadow-[0_0_10px_#ff6b00] shrink-0" />
                <span className="uppercase tracking-[0.12em] sm:tracking-[0.2em] text-cream/90 truncate">{heroLocationBadge}</span>
              </div>
              <h1 className="mt-4 sm:mt-5 font-display text-[clamp(2.4rem,10.5vw,5.5rem)] leading-[0.9] tracking-tight text-cream">
                {heroHeadline[0]}<br />
                <span className="text-mustard">{heroHeadline[1]}</span><br />
                <span className="marker-underline">{heroHeadline[2]}</span>{" "}
                <span className="font-script text-sage text-[0.55em] inline-block wiggle">{heroHeadlineSince}</span>
              </h1>
              <p className="hidden sm:block mt-7 max-w-xl text-lg text-cream/85 leading-relaxed">
                {heroSubcopy}
              </p>
              <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
                <Link to="/menu" className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-mustard text-ink font-semibold px-4 sm:px-6 py-3 text-xs sm:text-base hover:bg-coral hover:text-cream transition-colors shadow-[0_0_22px_rgba(255,107,0,0.4)]">
                  Eat the menu
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
                <Link to="/contact" className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full border-2 border-cream/70 bg-[#0d0a0b]/55 backdrop-blur-sm text-cream px-4 sm:px-6 py-3 text-xs sm:text-base font-medium hover:bg-cream hover:text-ink transition-colors">
                  Book a table
                </Link>
              </div>
              {heroStats && heroStats.length > 0 && (
                <div className="mt-6 sm:mt-10 flex flex-wrap items-center gap-x-5 sm:gap-x-8 gap-y-2 text-xs sm:text-sm text-cream/75">
                  {heroStats.map((s, i) => (
                    <span key={i}>{s}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Overlapping Neon Circles Collage (mobile + desktop) */}
            <div className="lg:col-span-5 mt-2 lg:mt-0">
              <div className="relative mx-auto max-w-[340px] sm:max-w-[520px] lg:max-w-none h-[290px] sm:h-[460px] lg:h-[560px]">
                {/* Image 1 - Top Right (Orange Neon Ring) */}
                <div className="absolute top-0 right-2 sm:top-4 sm:right-8 lg:top-1 lg:right-[-12px] w-44 h-44 sm:w-72 sm:h-72 lg:w-[295px] lg:h-[295px] rounded-full overflow-hidden shadow-[0_0_28px_rgba(255,107,0,0.35)] ring-4 ring-orange-500/80 z-20 group">
                  <img src={heroCollagePhotos[0]} alt={heroCollageAlts[0]} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>

                {/* Image 2 - Bottom Left (Green Neon Ring) */}
                <div className="absolute bottom-2 left-0 sm:bottom-6 sm:left-4 lg:bottom-6 lg:left-[30px] w-48 h-48 sm:w-80 sm:h-80 lg:w-[332px] lg:h-[332px] rounded-full overflow-hidden shadow-[0_0_30px_rgba(57,230,100,0.3)] ring-4 ring-[#39e664]/80 z-30 group">
                  <img src={heroCollagePhotos[1]} alt={heroCollageAlts[1]} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>

                <div className="absolute -bottom-3 left-[48px] hidden lg:block font-script text-sage text-2xl rotate-[-6deg] z-40">
                  {heroCollageAnnotation}
                </div>
              </div>

              <Link
                to="/parties"
                className="lg:hidden mt-4 flex items-center justify-between rounded-xl bg-[#161113]/85 backdrop-blur-md border border-orange-500/35 px-3.5 py-2.5 text-xs font-medium text-cream/90 hover:border-mustard transition-colors"
              >
                <span>🎉 Planning a birthday, ring ceremony or party?</span>
                <span className="text-mustard font-semibold shrink-0 ml-2">Explore →</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Edison bulb string */}
        <div className="pointer-events-none absolute top-0 inset-x-0 flex justify-around opacity-80">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="bulb -mt-2 text-amber-400" style={{ animationDelay: `${i * 0.3}s` }}>
              <svg width="14" height="22" viewBox="0 0 14 22"><line x1="7" y1="0" x2="7" y2="8" stroke="currentColor" strokeWidth="0.8" /><ellipse cx="7" cy="14" rx="6" ry="7" fill="#f5c45a" /></svg>
            </span>
          ))}
        </div>
      </section>

      {/* MARQUEE strip */}
      <section className="bg-mustard text-ink py-3.5 sm:py-4 border-y-2 border-ink overflow-hidden shadow-[0_0_24px_rgba(255,107,0,0.35)]">
        <div className="flex marquee-track w-max whitespace-nowrap font-display text-xl sm:text-2xl font-black uppercase tracking-wider">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-8 sm:gap-10 px-5 shrink-0 items-center">
              {displayMarquee.map((w: string, j: number) => (
                <span key={j} className={w === "★" ? "text-ink/80 text-lg sm:text-xl font-sans" : "hover:text-cream transition-colors"}>
                  {w}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* STORY teaser */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 py-14 sm:py-20 lg:py-24 grid md:grid-cols-12 gap-8 md:gap-12 items-center">
        <div className="md:col-span-5 relative">
          <div className="absolute -top-3 -left-3 w-14 h-14 sm:-top-6 sm:-left-6 sm:w-24 sm:h-24 stripe-pillar rounded-md -z-10" />
          {storyTeaserPhoto ? (
            <img src={storyTeaserPhoto} alt={storyTeaserPhotoAlt} loading="lazy" decoding="async" className="rounded-2xl border-2 border-orange-500/75 shadow-[0_0_32px_rgba(255,107,0,0.22)] w-full" />
          ) : (
            <div className="rounded-2xl shadow-2xl w-full aspect-[4/3] bg-[#161113] border-2 border-dashed border-orange-500/30 flex items-center justify-center text-cream/40 text-xs font-medium uppercase tracking-wider">
              Empty photo slot
            </div>
          )}
        </div>
        <div className="md:col-span-7">
          <p className="font-script text-mustard text-2xl sm:text-3xl">{storyTeaserScriptLabel}</p>
          <h2 className="mt-1.5 sm:mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.08]">
            {storyTeaserPrefix || "Years of"}{" "}
            <span className="text-cream">{storyTeaserH2[0]}</span>{" "}
            <span className="text-mustard marker-underline">{storyTeaserH2[1]}</span>
          </h2>
          <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-cream/80 leading-relaxed max-w-2xl">
            {storyTeaserBody}
          </p>
          <Link to="/about" className="mt-5 sm:mt-7 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-mustard border-b-2 border-mustard/60 pb-1 hover:border-cream hover:text-cream transition-colors">
            Read the full story →
          </Link>
        </div>
      </section>

      {/* SIGNATURE MENU — staggered scattered cards */}
      <section className="bg-[#130e10]/55 backdrop-blur-sm text-cream py-14 sm:py-20 lg:py-24 relative overflow-hidden border-y border-orange-500/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6">
            <div>
              <p className="font-script text-mustard text-2xl sm:text-3xl">the regulars know</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-1.5 sm:mt-2">What everybody orders.</h2>
            </div>
            <Link to="/menu" className="inline-flex items-center gap-2 rounded-full bg-mustard text-ink px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-medium hover:bg-coral hover:text-cream transition-colors w-fit">
              See the full menu →
            </Link>
          </div>

          <div className="mt-8 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {(signatureDishes || []).slice(0, 4).map((s, i) => (
              <article
                key={s.name || i}
                className={`group relative bg-[#1c1518] text-cream border border-orange-500/20 rounded-xl overflow-hidden shadow-xl transition-all duration-500 hover:-translate-y-2 hover:rotate-0 hover:border-mustard ${
                  i % 2 === 0 ? "lg:translate-y-8 sm:rotate-[-1.5deg]" : "sm:rotate-[1.5deg]"
                }`}
              >
                <div className="aspect-[4/5] overflow-hidden bg-slate-200">
                  <img
                    src={s.img || "/photos/7.jpg"}
                    alt={s.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold text-coral">
                    <span className={s.veg ? "veg-dot" : "nonveg-dot"} /> {s.tag || "Special"}
                  </span>
                  <h3 className="mt-1.5 sm:mt-2 text-sm sm:text-lg leading-tight font-black">{s.name}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS sticky-note wall */}
      <section className="py-14 sm:py-20 lg:py-24 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-script text-sage text-2xl sm:text-3xl">straight from the wishes wall</p>
            <h2 className="mt-1.5 sm:mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              Things people <span className="marker-underline">actually</span> said.
            </h2>
          </div>
        </div>

        <div className="mt-8 sm:mt-14 overflow-hidden py-8 sm:py-10 -my-8 sm:-my-10 w-full relative [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="flex marquee-track w-max hover:[animation-play-state:paused]" style={{ animationDuration: '60s' }}>
            {Array.from({ length: 2 }).map((_, copyIndex) => (
              <div key={copyIndex} className="flex gap-4 sm:gap-6 shrink-0 pr-4 sm:pr-6">
                {reviews.map((r, i) => (
                  <div
                    key={`${copyIndex}-${i}`}
                    className="sticky-note p-5 sm:p-6 rounded-sm w-[265px] sm:w-[340px] shrink-0 whitespace-normal flex flex-col justify-between"
                    style={{ ["--rot" as never]: `${([-3, 2, -1, 3])[i % 4]}deg` }}
                  >
                    <p className="font-script text-lg sm:text-xl text-ink leading-snug">"{r.text}"</p>
                    <p className="mt-5 sm:mt-6 text-xs uppercase tracking-widest text-ink/85 font-semibold">— {r.who}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY teaser */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 py-12 sm:py-20">
        <div className="flex items-end justify-between flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">A peek inside.</h2>
          <Link to="/gallery" className="rounded-full border-2 border-mustard/60 px-4 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-mustard hover:bg-mustard hover:text-ink transition-colors">Full gallery →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {(() => {
            const defaultPhotos = [
              "/photos/photo_20.jpeg",
              "/photos/photo_16.jpeg",
              "/photos/photo_15.jpeg",
              "/photos/party1.webp",
              "/photos/photo_23.jpeg",
              "/photos/photo_52.jpeg",
              "/photos/photo_38.jpeg",
              "/photos/photo_32.jpeg",
            ];
            const photos =
              data.homepageGalleryPhotos && data.homepageGalleryPhotos.length > 0
                ? data.homepageGalleryPhotos.filter(Boolean).slice(0, 8)
                : defaultPhotos;

            const radii = ["rounded-2xl", "rounded-3xl", "rounded-2xl", "rounded-3xl"];
            const rotations = ["rotate-[-1deg]", "rotate-[1.2deg]", "rotate-[-0.8deg]", "rotate-[1deg]"];

            return photos.map((src, i) => (
              <div
                key={i}
                className={`group overflow-hidden border-2 border-orange-500/50 bg-[#161113] shadow-[0_8px_24px_rgba(0,0,0,0.5)] hover:shadow-[0_0_24px_rgba(255,107,0,0.4)] hover:-translate-y-1 transition-all duration-300 aspect-square ${radii[i % radii.length]} ${rotations[i % rotations.length]}`}
              >
                <img
                  src={src}
                  alt={`Cafe vibe ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-[-2deg] filter contrast-125 saturate-[1.1]"
                />
              </div>
            ));
          })()}
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-[#120d0f]/55 backdrop-blur-sm border-t border-orange-500/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 py-14 sm:py-20 grid md:grid-cols-2 gap-8 sm:gap-10 items-stretch">
          <div>
            <p className="font-script text-mustard text-2xl sm:text-3xl">come hang</p>
            <h2 className="mt-1.5 sm:mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">Find the door with the fairy lights.</h2>
            <ul className="mt-6 sm:mt-8 space-y-3 sm:space-y-4 text-sm sm:text-base text-cream/80">
              <li><strong className="text-mustard block">Address</strong>{address}</li>
              <li><strong className="text-mustard block">Hours</strong>{hours}</li>
              <li>
                <strong className="text-mustard block">Phone</strong>
                <a href={`tel:${phone?.replace(/[^+0-9]/g, "") || phone}`} className="hover:text-mustard transition-colors font-medium">
                  {phone}
                </a>
              </li>
            </ul>
            <a
              href={socialLinks.maps}
              target="_blank"
              rel="noreferrer"
              className="mt-6 sm:mt-8 inline-flex items-center gap-2 rounded-full bg-mustard text-ink font-semibold px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base hover:bg-coral hover:text-cream transition-colors shadow-[0_0_20px_rgba(255,107,0,0.3)]"
            >
              Open in Google Maps →
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-orange-500/40 min-h-[260px] sm:min-h-[380px] bg-[#161113]">
            <iframe
              title={`${data.name} location`}
              src={getGoogleMapsEmbedUrl(mapsEmbedQuery)}
              loading="lazy"
              className="w-full h-full min-h-[260px] sm:min-h-[380px]"
              style={{ filter: "invert(90%) hue-rotate(180deg) contrast(0.95)" }}
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
