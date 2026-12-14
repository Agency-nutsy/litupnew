import { createFileRoute, getRouteApi, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { RestaurantData } from "@/lib/restaurant-data";

const rootRoute = getRouteApi("__root__");

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu | The Litup Cafe" },
      { name: "description", content: "Explore our sizzlers, wood-fired pizzas, Chinese platters, momos, shakes, and mocktails in Hudson Lane." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const data = rootRoute.useLoaderData() as RestaurantData;
  const { menu } = data;

  const [active, setActive] = useState<string>(menu[0]?.id ?? "");
  const isClicking = useRef(false);
  const pillContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu[0]) return;
    setActive(menu[0].id);
  }, [menu]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isClicking.current) return;

        let newActive = active;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            newActive = entry.target.id;
          }
        });

        if (newActive !== active) {
          setActive(newActive);
          const activePill = document.getElementById(`pill-${newActive}`);
          if (activePill && pillContainerRef.current) {
            const container = pillContainerRef.current;
            const scrollLeft = activePill.offsetLeft - container.offsetWidth / 2 + activePill.offsetWidth / 2;
            container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    menu.forEach((cat) => {
      const el = document.getElementById(cat.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [active, menu]);

  const handleNavClick = (id: string) => {
    isClicking.current = true;
    setActive(id);

    const activePill = document.getElementById(`pill-${id}`);
    if (activePill && pillContainerRef.current) {
      const container = pillContainerRef.current;
      const scrollLeft = activePill.offsetLeft - container.offsetWidth / 2 + activePill.offsetWidth / 2;
      container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    }

    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 180;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }

    setTimeout(() => {
      isClicking.current = false;
    }, 1000);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <p className="font-script text-mustard text-3xl">the menu board</p>
        <h1 className="mt-2 text-5xl md:text-6xl lg:text-7xl leading-[1.08]">
          Everything <span className="marker-underline whitespace-nowrap">we make.</span>
        </h1>
        <p className="mt-6 text-xs uppercase tracking-widest text-cream/60">Prices are indicative · please confirm at the cafe</p>
        <p className="mt-3 inline-flex items-center gap-2 rounded-2xl sm:rounded-full bg-[#161113]/90 border border-orange-500/50 px-4 sm:px-5 py-2 text-xs font-medium text-cream/90 shadow-[0_0_18px_rgba(255,107,0,0.18)]">
          BYOB (Bring Your Own Booze) friendly · chilled glasses, ice &amp; mixers ready at the cafe
        </p>
      </div>

      {/* Category pills */}
      <div
        ref={pillContainerRef}
        className="mt-10 flex gap-2 overflow-x-auto no-scrollbar sticky top-20 sm:top-24 z-20 py-3 px-4 rounded-2xl bg-[#0d0a0b]/85 backdrop-blur-md border border-orange-500/20 shadow-lg"
      >
        {menu.map((c) => (
          <button
            key={c.id}
            id={`pill-${c.id}`}
            onClick={() => handleNavClick(c.id)}
            className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium border-2 transition-all shrink-0 ${
              active === c.id
                ? "bg-mustard text-ink font-semibold border-mustard shadow-[0_0_16px_rgba(255,107,0,0.35)]"
                : "border-cream/20 text-cream hover:border-mustard hover:text-mustard"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Sections */}
      <div className="mt-14 space-y-12">
        {menu.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-44 sm:scroll-mt-48 rounded-2xl bg-[#161113]/85 border border-orange-500/25 p-6 sm:p-8 shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl">{cat.label}</h2>
              <div className="flex-1 h-1 stripe-pillar rounded-full" />
            </div>
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-4">
              {cat.items.map((it) => (
                <div key={it.name} className="group flex items-baseline gap-4 py-3 border-b border-dashed border-cream/15 hover:border-mustard transition-colors">
                  <span className={`${it.veg !== false ? "veg-dot" : "nonveg-dot"} translate-y-1 shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-xl font-display tracking-tight">{it.name}</h3>
                      {it.star && <span className="text-xs uppercase tracking-widest bg-mustard text-ink px-2 py-0.5 rounded-sm font-semibold">Bestseller</span>}
                    </div>
                    {it.desc && <p className="text-sm text-cream/70 mt-1">{it.desc}</p>}
                  </div>
                  <span className="font-display text-xl text-mustard whitespace-nowrap">{it.price}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-[#161113]/90 text-cream border border-orange-500/30 p-8 md:p-12 grid md:grid-cols-[2fr_1fr] gap-6 items-center shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
        <div>
          <p className="font-script text-mustard text-2xl">psst — birthday people</p>
          <h3 className="text-3xl mt-1">Want the balloon wall treatment?</h3>
          <p className="text-cream/80 mt-3 text-sm leading-relaxed">We do budget birthday setups, group bookings, and post-exam blowouts. Tell us what you're celebrating.</p>
        </div>
        <Link to="/contact" className="rounded-full bg-mustard text-ink font-semibold px-6 py-3 text-center hover:bg-coral hover:text-cream transition-colors w-fit md:justify-self-end shadow-[0_0_18px_rgba(255,107,0,0.3)]">
          Plan it with us →
        </Link>
      </div>
    </div>
  );
}