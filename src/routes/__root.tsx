import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNav } from "../components/SiteNav";
import { SiteFooter } from "../components/SiteFooter";
import { FloatingWidgets } from "../components/FloatingWidgets";
import { getRestaurantDataFn, getSiteOriginFn } from "../lib/cms-actions";
import type { RestaurantData } from "../lib/restaurant-data";
import { defaultRestaurantData } from "../lib/restaurant-data";

// ─── CMS dashboard path — keep in sync with the route filename ────────────────
const CMS_PATH = "/dashboard-x7k2";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(
      error instanceof Error ? error : new Error(String(error)),
      { boundary: "tanstack_root_error_component" }
    );
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: async (): Promise<RestaurantData & { __origin?: string }> => {
    try {
      const [data, origin] = await Promise.all([
        getRestaurantDataFn(),
        getSiteOriginFn().catch(() => ""),
      ]);
      return { ...data, __origin: origin };
    } catch {
      // Fallback to seed data if server fn fails (e.g. during SSR cold start)
      return { ...defaultRestaurantData };
    }
  },
  head: ({ match }) => {
    const data = match.loaderData as (RestaurantData & { __origin?: string }) | undefined;
    const meta = data?.seoMeta?.home ?? defaultRestaurantData.seoMeta.home;
    const origin = data?.__origin || (typeof window !== "undefined" ? window.location.origin : "");
    const rawOgImage = meta.ogImage || "/photos/cafe-lounge-1.jpg";
    const ogImage = rawOgImage.startsWith("http")
      ? rawOgImage
      : `${origin}${rawOgImage.startsWith("/") ? "" : "/"}${rawOgImage}`;

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: data?.name ?? defaultRestaurantData.name,
      description: meta.description,
      ...(origin ? { url: origin } : {}),
      image: ogImage,
      telephone: data?.phone ?? defaultRestaurantData.phone,
      priceRange: data?.priceRange ?? defaultRestaurantData.priceRange,
      servesCuisine: ["Cafe", "North Indian", "Chinese", "Fast Food", "Mocktails"],
      address: {
        "@type": "PostalAddress",
        streetAddress: data?.address ?? defaultRestaurantData.address,
        addressLocality: "Hudson Lane, GTB Nagar",
        addressRegion: "Delhi",
        addressCountry: "IN",
      },
      openingHours: data?.hours ?? defaultRestaurantData.hours,
      sameAs: [data?.socialLinks?.instagram, data?.socialLinks?.maps].filter(Boolean),
    };

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: meta.title },
        { name: "description", content: meta.description },
        { name: "author", content: data?.name ?? defaultRestaurantData.name },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:type", content: "website" },
        ...(origin ? [{ property: "og:url", content: origin }] : []),
        { property: "og:image", content: ogImage },
        { property: "og:image:alt", content: meta.title },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: meta.title },
        { name: "twitter:description", content: meta.description },
        { name: "twitter:image", content: ogImage },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(structuredData),
        },
      ],
      links: [
        { rel: "icon", type: "image/png", href: data?.logoUrl || "/logo.png" },
        { rel: "preload", as: "image", href: "/photos/cafe-lounge-1.jpg", fetchPriority: "high" },
        {
          rel: "stylesheet",
          href: appCss,
        },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Bowlby+One&family=Caveat:wght@500;700&family=DM+Sans:wght@400;500;700&display=swap",
        },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function GlobalLoadingScreen({
  name,
  logoUrl,
  loadingSubtext,
}: {
  name: string;
  logoUrl: string;
  loadingSubtext?: string;
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1250);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] bg-[#0d0a0b] flex flex-col items-center justify-center overflow-hidden"
        >
          <img
            src="/photos/neon-bg.jpg"
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0d0a0b]/50 via-[#0d0a0b]/35 to-[#0d0a0b]/70" />

          <div className="relative z-10 flex flex-col items-center text-center px-4">
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="mb-6 drop-shadow-[0_0_28px_rgba(255,107,0,0.45)]"
            >
              <img src="/logo-gold.png" alt={name} className="h-36 sm:h-48 w-auto object-contain" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.45 }}
              className="mt-4 font-script text-3xl text-mustard flex items-center gap-3"
            >
              <span className="w-8 h-[2px] bg-mustard/60 rounded-full animate-pulse" />
              {loadingSubtext || "turning on the neon lights..."}
              <span className="w-8 h-[2px] bg-mustard/60 rounded-full animate-pulse" />
            </motion.div>

            <div className="mt-8 w-[240px] h-2 rounded-full bg-cream/10 overflow-hidden border border-orange-500/25">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.15, ease: "easeInOut" }}
                className="h-full rounded-full bg-gradient-to-r from-[#ff6b00] via-[#ffb347] to-[#39e664] shadow-[0_0_16px_rgba(255,107,0,0.65)]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const data = Route.useLoaderData() as RestaurantData;
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isCmsRoute = pathname.startsWith(CMS_PATH);

  // CMS route gets a clean shell — no cafe nav/footer/loading screen
  if (isCmsRoute) {
    return (
      <QueryClientProvider client={queryClient}>
        <Outlet />
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <GlobalLoadingScreen
        name={data.name}
        logoUrl={data.logoUrl}
        loadingSubtext={data.loadingSubtext}
      />
      <div className="relative flex min-h-screen flex-col bg-background text-foreground overflow-x-clip">
        {/* Permanent fixed neon lounge backdrop across the whole website (works on mobile & desktop) */}
        <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <img
            src="/photos/neon-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-80 sm:opacity-85"
          />
          {/* Center neon underglow so the middle of the screen never feels flat black on mobile */}
          <div
            className="absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 h-[52vh] w-[92vw] sm:w-[60vw] rounded-full blur-[70px] sm:blur-[110px] opacity-75 sm:opacity-55"
            style={{ background: "radial-gradient(circle, rgba(255,107,0,0.34) 0%, rgba(225,29,72,0.18) 45%, rgba(13,10,11,0) 75%)" }}
          />
          <div
            className="absolute left-1/2 bottom-[6%] -translate-x-1/2 h-[42vh] w-[95vw] sm:w-[65vw] rounded-full blur-[75px] sm:blur-[110px] opacity-70 sm:opacity-50"
            style={{ background: "radial-gradient(circle, rgba(255,140,36,0.30) 0%, rgba(57,230,100,0.14) 50%, rgba(13,10,11,0) 78%)" }}
          />
          {/* Dual-side neon green & warm orange ambient glows anchored inside viewport edges */}
          <div
            className="absolute -left-6 top-[14%] h-[48vh] w-[52vw] sm:w-[32vw] rounded-full blur-[65px] sm:blur-[100px] opacity-75 sm:opacity-50"
            style={{ background: "radial-gradient(circle, rgba(57,230,100,0.45) 0%, rgba(57,230,100,0) 72%)" }}
          />
          <div
            className="absolute -right-6 top-[20%] h-[48vh] w-[52vw] sm:w-[32vw] rounded-full blur-[65px] sm:blur-[100px] opacity-75 sm:opacity-50"
            style={{ background: "radial-gradient(circle, rgba(57,230,100,0.42) 0%, rgba(57,230,100,0) 72%)" }}
          />
          {/* Subtle vertical neon LED edge accents on mobile & tablet */}
          <div className="absolute left-0 top-[10%] bottom-[10%] w-[3px] bg-gradient-to-b from-transparent via-[#39e664]/60 to-transparent shadow-[0_0_20px_rgba(57,230,100,0.75)] md:hidden" />
          <div className="absolute right-0 top-[10%] bottom-[10%] w-[3px] bg-gradient-to-b from-transparent via-[#39e664]/60 to-transparent shadow-[0_0_20px_rgba(57,230,100,0.75)] md:hidden" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d0a0b]/20 via-transparent to-[#0d0a0b]/40" />
        </div>
        <SiteNav name={data.name} logoUrl={data.logoUrl} />
        <main className="relative flex-1 pt-20 sm:pt-24">
          <Outlet />
        </main>
        <SiteFooter
          name={data.name}
          logoUrl={data.logoUrl}
          footerTagline={data.footerTagline}
          footerBody={data.footerBody}
          addressShort={data.addressShort}
          address={data.address}
          hoursShort={data.hoursShort}
          hours={data.hours}
          phone={data.phone}
          whatsappNumber={data.whatsappNumber}
          socialLinks={data.socialLinks}
        />
      </div>
      <FloatingWidgets
        mapsLink={data.socialLinks.maps}
        whatsappNumber={data.whatsappNumber}
      />
    </QueryClientProvider>
  );
}
