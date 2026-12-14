import { createFileRoute, getRouteApi, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Check, MessageCircle, Music, PartyPopper, Phone, Sparkles, Users } from "lucide-react";
import type { GalleryPhoto, RestaurantData } from "@/lib/restaurant-data";

const rootRoute = getRouteApi("__root__");

export const Route = createFileRoute("/parties")({
  head: () => ({
    meta: [
      { title: "Parties, Birthdays & Private Events | The Litup Cafe" },
      { name: "description", content: "Host kids' birthdays, adult DJ bashes, ring ceremonies, and college farewells at The Litup Cafe in Hudson Lane with custom decor and BYOB." },
    ],
  }),
  component: PartiesPage,
});

const EVENT_TYPES = [
  {
    id: "kids-birthday",
    tag: "Family & Kids",
    title: "Kids' & Family Birthdays",
    description:
      "Balloon walls, themed table setups, kid-friendly snacks & shakes, and a warm, lively space where families and kids celebrate stress-free.",
    highlights: ["Custom balloon & backdrop decor", "Kid-friendly platters & mocktails", "Dedicated seating & cake table"],
    photo: "/photos/party4.webp",
  },
  {
    id: "adult-birthday",
    tag: "Most Popular",
    title: "Adult Birthdays & Night Bashes",
    description:
      "Turn up the music under our neon lights. Live DJ console, dance-ready vibe, BYOB-friendly tables, and sizzling starters till late.",
    highlights: ["Live DJ & neon party lighting", "BYOB-friendly lounge seating", "Unlimited starter & sizzler packages"],
    photo: "/photos/party3.webp",
  },
  {
    id: "ring-ceremony",
    tag: "Milestones",
    title: "Ring Ceremonies & Engagements",
    description:
      "Intimate, photogenic celebrations for your close circle — plush striped sofas, curated multi-course spreads, and custom decor.",
    highlights: ["Photogenic neon & lounge backdrops", "Custom veg & non-veg buffet/platters", "Private section reservations"],
    photo: "/photos/party7.webp",
  },
  {
    id: "corporate-farewell",
    tag: "Groups & Squads",
    title: "Farewells, Reunions & Corporate Mixers",
    description:
      "Built for DU squads, college societies, and office teams in Hudson Lane. Easy per-person group packages with zero planning headaches.",
    highlights: ["Budget-friendly group packages", "Space for 15 to 70+ guests", "Quick setup & dedicated staff"],
    photo: "/photos/party8.webp",
  },
] as const;

const INCLUDED_PERKS = [
  {
    title: "Custom Decor & Balloon Wall",
    detail: "Birthday banners, balloon arches, table styling, and cake-cutting setups ready before you arrive.",
  },
  {
    title: "Live DJ & Neon Dance Vibe",
    detail: "In-house DJ console, curated playlists, and signature orange & green neon lighting.",
  },
  {
    title: "Massive Veg & Non-Veg Spreads",
    detail: "Sizzlers, wood-fired pizzas, Chinese platters, tandoori starters, and thick shakes.",
  },
  {
    title: "BYOB-Friendly Lounge",
    detail: "Bring your own booze with zero hassle — chilled mixers, ice, and glassware handled by us.",
  },
  {
    title: "Prime Hudson Lane Spot",
    detail: "Steps from GTB Nagar Metro — easy for every guest to reach.",
  },
  {
    title: "Dedicated Event Host",
    detail: "One point of contact from inquiry to cake-cutting so you actually enjoy your own party.",
  },
];

const LOUNGE_EXTRAS: GalleryPhoto[] = [
  { src: "/photos/cafe-lounge-1.jpg", cat: "ambience", caption: "Neon Lounge & Striped Sofas" },
  { src: "/photos/cafe-lounge-2.jpg", cat: "ambience", caption: "DJ Booth & Party Lights" },
  { src: "/photos/photo_43.jpeg", cat: "ambience", caption: "Live DJ Console" },
];

function PartiesPage() {
  const data = rootRoute.useLoaderData() as RestaurantData;
  const { name, phone, whatsappNumber, galleryPhotos, reviews } = data;

  const [zoom, setZoom] = useState<{ src: string; caption: string } | null>(null);
  const [occasion, setOccasion] = useState("Birthday Party");
  const [guestCount, setGuestCount] = useState("20–35 Guests");
  const [eventDate, setEventDate] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  // Pull real party photos from CMS gallery + add key lounge/DJ shots without duplicating
  const partyPhotos = useMemo(() => {
    const seen = new Set<string>();
    const list: GalleryPhoto[] = [];

    for (const item of galleryPhotos || []) {
      if (item.cat === "party" && item.src && !seen.has(item.src)) {
        seen.add(item.src);
        list.push(item);
      }
    }
    for (const extra of LOUNGE_EXTRAS) {
      if (extra.src && !seen.has(extra.src)) {
        seen.add(extra.src);
        list.push(extra);
      }
    }
    return list;
  }, [galleryPhotos]);

  // Pick a real party review if available
  const partyReview = useMemo(() => {
    return (
      reviews?.find((r) => /birthday|party|celebrat|event/i.test(r.text)) ??
      reviews?.[0] ?? {
        text: "We hosted my husband's birthday party here and had an amazing time. All our friends enjoyed the scrumptious food and drinks. The service was also top notch.",
        who: "Sumina Gupta",
      }
    );
  }, [reviews]);

  const cleanWhatsapp = whatsappNumber.replace(/[^0-9]/g, "");
  const cleanPhone = phone?.replace(/[^+0-9]/g, "") || phone;

  const buildWhatsappHref = (customMessage?: string) => {
    const msg =
      customMessage ||
      `Hi ${name}! I'd like to book a ${occasion} for ${guestCount}${
        eventDate ? ` on ${eventDate}` : ""
      }.${notes.trim() ? ` Notes: ${notes.trim()}` : ""} Please share your party packages.`;
    return `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(msg)}`;
  };

  const handleSelectOccasion = (label: string) => {
    setOccasion(label);
    const el = document.getElementById("party-inquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const rotations = [-1.4, 1.1, -0.8, 1.3, -1.2, 0.9, -1.5, 1.2];

  return (
    <div className="pb-12">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pt-12 sm:pt-16 pb-12 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <p className="font-script text-mustard text-3xl">celebrate under the neon lights</p>
          <h1 className="mt-2 text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.04]">
            Parties, Birthdays &amp;{" "}
            <span className="marker-underline">Private Events.</span>
          </h1>
          <p className="mt-6 text-lg text-cream/80 max-w-xl leading-relaxed">
            From kids&apos; birthday bashes and ring ceremonies to late-night DJ parties and college
            farewells — we handle the decor, music, food, and vibe in one place at Hudson Lane.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={buildWhatsappHref(
                `Hi ${name}! I'm interested in hosting a party/event. Please share your packages and availability.`
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-mustard text-ink font-semibold px-6 py-3.5 text-sm sm:text-base hover:bg-coral hover:text-cream transition-all shadow-[0_0_24px_rgba(255,107,0,0.4)] hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              Book Your Party on WhatsApp
            </a>
            <a
              href={`tel:${cleanPhone}`}
              className="inline-flex items-center gap-2 rounded-full border-2 border-orange-500/50 bg-[#161113]/80 text-cream font-medium px-6 py-3 text-sm sm:text-base hover:border-mustard hover:text-mustard transition-colors"
            >
              <Phone className="w-4 h-4 text-mustard" />
              Call {phone}
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: PartyPopper, label: "Kids & Adults" },
              { icon: Music, label: "Live DJ Booth" },
              { icon: Sparkles, label: "Custom Decor" },
              { icon: Users, label: "15–70+ Guests" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-[#161113]/90 border border-orange-500/25 px-3 py-2.5 flex items-center gap-2 text-xs sm:text-sm text-cream/90"
              >
                <item.icon className="w-4 h-4 text-mustard shrink-0" />
                <span className="font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Photo Collage */}
        <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-center">
          <div className="col-span-7">
            <div className="rounded-2xl overflow-hidden border-2 border-orange-500/75 shadow-[0_0_32px_rgba(255,107,0,0.22)] bg-[#161113] aspect-[4/5]">
              <img
                src="/photos/party1.webp"
                alt="Birthday party celebration at The Litup Cafe"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="col-span-5 flex flex-col gap-4">
            <div className="rounded-2xl overflow-hidden border-2 border-orange-500/50 shadow-xl bg-[#161113] aspect-square">
              <img
                src="/photos/cafe-lounge-2.jpg"
                alt="DJ Booth and neon party lights"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border-2 border-orange-500/50 shadow-xl bg-[#161113] aspect-[4/3]">
              <img
                src="/photos/party6.webp"
                alt="Weekend party crowd enjoying music"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Occasions We Host */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="max-w-2xl">
          <p className="font-script text-mustard text-3xl">every reason to celebrate</p>
          <h2 className="mt-1 text-4xl md:text-5xl leading-[1.05]">
            Pick your <span className="text-mustard">occasion.</span>
          </h2>
          <p className="mt-3 text-cream/75 text-base">
            Whether it&apos;s an afternoon kids&apos; birthday or a midnight DJ blowout, we tailor
            the seating, menu, and decor to your crowd.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {EVENT_TYPES.map((ev) => (
            <div
              key={ev.id}
              className="group rounded-2xl bg-[#161113]/90 border border-orange-500/25 hover:border-mustard transition-all overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.45)] flex flex-col sm:flex-row"
            >
              <div className="sm:w-2/5 h-56 sm:h-auto overflow-hidden bg-[#1c1518] shrink-0">
                <img
                  src={ev.photo}
                  alt={ev.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <span className="inline-block rounded-full bg-mustard/15 border border-mustard/40 text-mustard text-[11px] font-bold uppercase tracking-wider px-3 py-0.5">
                    {ev.tag}
                  </span>
                  <h3 className="mt-3 text-2xl leading-tight text-cream">{ev.title}</h3>
                  <p className="mt-2 text-sm text-cream/75 leading-relaxed">{ev.description}</p>
                  <ul className="mt-4 space-y-1.5">
                    {ev.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs sm:text-sm text-cream/90">
                        <Check className="w-4 h-4 text-sage shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectOccasion(ev.title)}
                  className="mt-5 w-fit inline-flex items-center gap-1.5 text-sm font-semibold text-mustard hover:text-cream border-b border-mustard/60 pb-0.5 transition-colors"
                >
                  Plan this event →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Party Moments Gallery */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-script text-mustard text-3xl">real nights, real smiles</p>
            <h2 className="mt-1 text-4xl md:text-5xl leading-[1.05]">
              Inside our <span className="marker-underline">party gallery.</span>
            </h2>
          </div>
          <Link
            to="/gallery"
            className="rounded-full border-2 border-mustard/60 px-5 py-2 text-sm font-medium text-mustard hover:bg-mustard hover:text-ink transition-colors"
          >
            View full gallery →
          </Link>
        </div>

        <div className="mt-10 columns-2 md:columns-3 lg:columns-4 gap-4 sm:gap-6 [column-fill:_balance]">
          {partyPhotos.map((p, i) => {
            const rotation = rotations[i % rotations.length];
            return (
              <button
                key={p.src + i}
                type="button"
                onClick={() => setZoom({ src: p.src, caption: p.caption })}
                className="mb-5 sm:mb-6 group block w-full break-inside-avoid relative rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.5)] hover:shadow-[0_0_24px_rgba(255,107,0,0.45)] border-2 border-orange-500/60 bg-[#161113] hover:-translate-y-1.5 transition-all duration-300 text-left focus:outline-none focus:ring-2 focus:ring-mustard"
                style={{ transform: `rotate(${rotation}deg)` }}
              >
                <img
                  src={p.src}
                  alt={p.caption || "Party moment at The Litup Cafe"}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {p.caption && (
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-cream text-lg font-script leading-snug drop-shadow-md">
                      {p.caption}
                    </p>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* What's Included + Guest Review */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-14 grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 rounded-2xl bg-[#161113]/90 border border-orange-500/25 p-7 sm:p-10 shadow-2xl">
          <p className="font-script text-mustard text-3xl">zero stress for the host</p>
          <h2 className="mt-1 text-3xl sm:text-4xl">Everything you need, ready.</h2>
          <div className="mt-7 grid sm:grid-cols-2 gap-5">
            {INCLUDED_PERKS.map((perk) => (
              <div key={perk.title} className="flex items-start gap-3">
                <span className="mt-1 h-6 w-6 rounded-full bg-mustard/20 border border-mustard/50 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-mustard" />
                </span>
                <div>
                  <h3 className="font-body font-bold text-base text-cream">{perk.title}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-cream/70 leading-relaxed">
                    {perk.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="sticky-note rounded-2xl p-7 sm:p-8 shadow-2xl">
            <p className="font-script text-2xl font-bold">from a real host</p>
            <p className="mt-3 text-base sm:text-lg leading-relaxed font-medium">
              &ldquo;{partyReview.text}&rdquo;
            </p>
            <p className="mt-4 text-sm font-bold uppercase tracking-wider">
              — {partyReview.who}
            </p>
          </div>

          <div className="rounded-2xl bg-[#161113]/90 border border-orange-500/30 p-6">
            <p className="text-xs uppercase tracking-widest text-mustard font-bold">
              Custom Menu &amp; Packages
            </p>
            <p className="mt-2 text-sm text-cream/80 leading-relaxed">
              Want to see what your guests will be eating? Browse our full selection of sizzlers,
              pizzas, platters, and shakes.
            </p>
            <Link
              to="/menu"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-mustard hover:text-cream transition-colors"
            >
              Explore full menu →
            </Link>
          </div>
        </div>
      </section>

      {/* Instant Party Inquiry Builder */}
      <section id="party-inquiry" className="mx-auto max-w-5xl px-5 sm:px-8 pt-6">
        <div className="rounded-2xl bg-[#161113]/95 border-2 border-orange-500/40 p-7 sm:p-10 shadow-[0_16px_48px_rgba(0,0,0,0.6)]">
          <div className="max-w-2xl">
            <p className="font-script text-mustard text-3xl">lock in your date</p>
            <h2 className="mt-1 text-3xl sm:text-4xl">
              Get your party package in 30 seconds.
            </h2>
            <p className="mt-2 text-sm text-cream/75">
              Pick your occasion and group size below — we&apos;ll send you our best per-person
              package directly on WhatsApp.
            </p>
          </div>

          <div className="mt-7 grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-mustard font-bold mb-2">
                Occasion
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full rounded-xl bg-[#0d0a0b] border border-orange-500/30 px-4 py-3 text-sm text-cream focus:outline-none focus:border-mustard"
              >
                <option value="Birthday Party">Birthday Party</option>
                <option value="Kids' & Family Birthday">Kids&apos; &amp; Family Birthday</option>
                <option value="Adult Birthday & DJ Bash">Adult Birthday &amp; DJ Bash</option>
                <option value="Ring Ceremony / Engagement">Ring Ceremony / Engagement</option>
                <option value="Farewell / College Party">Farewell / College Party</option>
                <option value="Corporate / Team Mixer">Corporate / Team Mixer</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-mustard font-bold mb-2">
                Approx. Guests
              </label>
              <select
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                className="w-full rounded-xl bg-[#0d0a0b] border border-orange-500/30 px-4 py-3 text-sm text-cream focus:outline-none focus:border-mustard"
              >
                <option value="10–20 Guests">10–20 Guests</option>
                <option value="20–35 Guests">20–35 Guests</option>
                <option value="35–50 Guests">35–50 Guests</option>
                <option value="50+ Guests (Full Lounge)">50+ Guests (Full Lounge)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-mustard font-bold mb-2">
                Preferred Date (Optional)
              </label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full rounded-xl bg-[#0d0a0b] border border-orange-500/30 px-4 py-3 text-sm text-cream focus:outline-none focus:border-mustard"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs uppercase tracking-wider text-mustard font-bold mb-2">
              Decor, DJ or Food Preferences (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Balloon wall, veg starters, evening slot..."
              className="w-full rounded-xl bg-[#0d0a0b] border border-orange-500/30 px-4 py-3 text-sm text-cream placeholder:text-cream/40 focus:outline-none focus:border-mustard"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsappHref()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-mustard text-ink font-semibold px-7 py-3.5 text-sm sm:text-base hover:bg-coral hover:text-cream transition-all shadow-[0_0_24px_rgba(255,107,0,0.4)]"
            >
              <MessageCircle className="w-4 h-4" />
              Send Inquiry on WhatsApp →
            </a>
            <Link
              to="/contact"
              className="rounded-full border border-cream/25 px-6 py-3.5 text-sm font-medium text-cream hover:border-mustard hover:text-mustard transition-colors"
            >
              Or use contact form
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoom.caption || "Enlarged party photo"}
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
            <img
              src={zoom.src}
              alt={zoom.caption || "Enlarged party view"}
              className="max-h-[82vh] max-w-full object-contain"
            />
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
