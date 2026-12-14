import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import type { RestaurantData } from "@/lib/restaurant-data";

const rootRoute = getRouteApi("__root__");

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | The Litup Cafe" },
      { name: "description", content: "Our story since 2018 — how The Litup Cafe became Hudson Lane's favorite neon lounge, BYOB hangout, and party spot." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const data = rootRoute.useLoaderData() as RestaurantData;
  const { milestones, stats, pressQuote, pressAttribution, seoMeta } = data;

  // Hero image automatically copied from Homepage Story Teaser photo
  const heroImage = data.storyTeaserPhoto || seoMeta?.about?.ogImage || "/photos/ai_interior.png";

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-12 grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7">
          <p className="font-script text-mustard text-3xl">
            {data.storyTeaserScriptLabel
              ? data.storyTeaserScriptLabel.replace(/→$/, "").trim()
              : "our whole deal"}
          </p>
          <h1 className="mt-2 text-5xl md:text-6xl lg:text-7xl leading-[1.08]">
            {data.storyTeaserPrefix ? (
              <>
                {data.storyTeaserPrefix}{" "}
                <span className="text-cream">{data.storyTeaserH2?.[0] || ""}</span>{" "}
                <span className="text-mustard marker-underline">{data.storyTeaserH2?.[1] || ""}</span>
              </>
            ) : (
              <>
                A tiny cafe<br />
                with a <span className="text-mustard">very big</span><br />
                <span className="marker-underline">crush</span> on DU.
              </>
            )}
          </h1>
          <p className="mt-7 text-lg text-cream/80 max-w-xl leading-relaxed">
            {data.storyTeaserBody ||
              `${data.name} has been the vibrant gathering place, celebration spot, and party venue of Hudson Lane. We bring great food and unforgettable vibes together.`}
          </p>
        </div>
        <div className="md:col-span-5 relative h-[380px] sm:h-[420px]">
          <div className="absolute inset-0 rounded-2xl overflow-hidden border-2 border-orange-500/75 shadow-[0_0_32px_rgba(255,107,0,0.22)] bg-[#161113]">
            <img
              src={heroImage}
              alt={`${data.name} story`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#130e10]/65 backdrop-blur-sm text-cream py-24 border-y border-orange-500/20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-mustard md:text-center">A short history.</h2>
          <div className="mt-14 relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 stripe-pillar -translate-x-1/2 rounded-full" />
            <div className="space-y-12">
              {milestones.map((m, i) => (
                <div key={m.year} className={`relative grid md:grid-cols-2 gap-6 items-start ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  <div className={`pl-12 md:pl-0 ${i % 2 ? "md:text-left md:pl-12" : "md:text-right md:pr-12"}`}>
                    <span className="font-display text-4xl md:text-5xl text-mustard">{m.year}</span>
                    <h3 className="text-2xl mt-2">{m.title}</h3>
                    <p className="text-cream/75 mt-2 text-sm leading-relaxed max-w-md md:inline-block">{m.body}</p>
                  </div>
                  <div />
                  <span className="absolute left-4 md:left-1/2 top-3 -translate-x-1/2 h-4 w-4 rounded-full bg-mustard border-4 border-[#130e10] shadow-[0_0_12px_#ff6b00]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Counters */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-24 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        {stats.map((s) => (
          <div key={s.l} className="rounded-2xl bg-[#161113]/90 border border-orange-500/25 p-8 hover:border-mustard transition-colors shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
            <div className="font-display text-4xl md:text-5xl text-mustard">{s.n}</div>
            <div className="mt-2 text-sm uppercase tracking-widest text-cream/75">{s.l}</div>
          </div>
        ))}
      </section>

      {/* Press */}
      <section className="bg-[#161113]/70 backdrop-blur-sm border-y border-orange-500/30 text-cream py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 text-center">
          <p className="font-script text-3xl text-mustard">said about us</p>
          <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl">"{pressQuote}"</h2>
          <p className="mt-4 text-cream/75" dangerouslySetInnerHTML={{ __html: pressAttribution }} />
        </div>
      </section>
    </div>
  );
}