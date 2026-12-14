import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import { useState } from "react";
import { type RestaurantData, getGoogleMapsEmbedUrl } from "@/lib/restaurant-data";

const rootRoute = getRouteApi("__root__");

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Table Booking | The Litup Cafe" },
      { name: "description", content: "Visit The Litup Cafe in Hudson Lane, GTB Nagar or book a table via WhatsApp or phone." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const data = rootRoute.useLoaderData() as RestaurantData;
  const { address, hours, phone, whatsappNumber, socialLinks, mapsEmbedQuery, name } = data;
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
      <div className="max-w-3xl">
        <p className="font-script text-mustard text-3xl">say hi</p>
        <h1 className="mt-2 text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1]">
          Drop in. Or <span className="marker-underline sm:whitespace-nowrap">drop us a line.</span>
        </h1>
      </div>

      <div className="mt-12 grid lg:grid-cols-12 gap-8">
        {/* Map + info */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl overflow-hidden border-2 border-orange-500/40 shadow-2xl bg-[#161113]">
            <iframe
              title={`${name} on Google Maps`}
              src={getGoogleMapsEmbedUrl(mapsEmbedQuery)}
              loading="lazy"
              className="w-full h-[420px]"
              style={{ filter: "invert(90%) hue-rotate(180deg) contrast(0.95)" }}
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#161113]/90 border border-orange-500/25 p-5">
              <p className="text-xs uppercase tracking-widest text-mustard font-bold">Address</p>
              <p className="mt-2 text-cream">{address}</p>
            </div>
            <div className="rounded-2xl bg-[#161113]/90 border border-orange-500/25 p-5">
              <p className="text-xs uppercase tracking-widest text-mustard font-bold">Hours</p>
              <p className="mt-2 text-cream">{hours}</p>
            </div>
            <div className="rounded-2xl bg-[#161113]/90 border border-orange-500/25 p-5">
              <p className="text-xs uppercase tracking-widest text-mustard font-bold">Phone</p>
              <a href={`tel:${phone.replace(/[^+0-9]/g, "")}`} className="mt-2 block font-display text-2xl hover:text-mustard">
                {phone}
              </a>
            </div>
            <div className="rounded-2xl bg-[#161113]/90 border border-orange-500/25 p-5">
              <p className="text-xs uppercase tracking-widest text-mustard font-bold">Follow</p>
              <div className="mt-2 flex flex-wrap gap-3">
                <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-mustard">Instagram</a>
                <a href={socialLinks.maps} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-mustard">Google Maps</a>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl bg-[#161113]/95 text-cream border border-orange-500/30 p-7 pt-9 shadow-2xl">
            <div className="absolute top-0 inset-x-0 h-2 stripe-pillar" />
            <h2 className="text-3xl">Reserve a table</h2>
            <p className="text-cream/70 text-sm mt-2">Tell us what's up — birthday, BYOB night, casual hang. We'll text you back.</p>

            {sent ? (
              <div className="mt-8 rounded-md bg-mustard text-ink p-5 font-script text-xl">
                Got it! Sending your request to WhatsApp...
              </div>
            ) : (
              <form
                className="mt-6 grid gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const guestName = formData.get('name');
                  const guestPhone = formData.get('phone');
                  const when = formData.get('when');
                  const guests = formData.get('guests');
                  const message = formData.get('message');

                  const dateStr = new Date(when as string).toLocaleString('en-IN', {
                    weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'
                  });

                  const text = `Hi ${name}! 👋\n\nI would like to request a table reservation.\n\n*Name:* ${guestName}\n*Phone:* ${guestPhone}\n*Date & Time:* ${dateStr}\n*Guests:* ${guests}\n*Occasion/Message:* ${message ? message : 'N/A'}\n\nPlease confirm if this is available. Thanks!`;

                  const cleanWhatsapp = whatsappNumber.replace(/[^0-9]/g, "");
                  const encodedText = encodeURIComponent(text);
                  window.open(`https://wa.me/${cleanWhatsapp}?text=${encodedText}`, '_blank');

                  setSent(true);
                }}
              >
                {[
                  { label: "Your name", type: "text", name: "name", placeholder: "Your full name", autoComplete: "name" },
                  { label: "Phone", type: "tel", name: "phone", placeholder: "+91 98XXX XXXXX", autoComplete: "tel" },
                ].map((f) => (
                  <label key={f.name} className="block">
                    <span className="text-xs uppercase tracking-widest text-mustard">{f.label}</span>
                    <input
                      required
                      type={f.type}
                      name={f.name}
                      placeholder={f.placeholder}
                      autoComplete={f.autoComplete}
                      className="mt-1 w-full bg-transparent border-b-2 border-cream/30 focus:border-mustard outline-none py-2 text-cream placeholder:text-cream/40"
                    />
                  </label>
                ))}
                <div className="grid grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs uppercase tracking-widest text-mustard">Date & time</span>
                    <input required type="datetime-local" name="when" className="mt-1 w-full bg-transparent border-b-2 border-cream/30 focus:border-mustard outline-none py-2 text-cream [color-scheme:dark]" />
                  </label>
                  <label className="block">
                    <span className="text-xs uppercase tracking-widest text-mustard">Guests</span>
                    <input required type="number" min={1} max={40} defaultValue={4} name="guests" className="mt-1 w-full bg-transparent border-b-2 border-cream/30 focus:border-mustard outline-none py-2 text-cream [color-scheme:dark]" />
                  </label>
                </div>
                <label className="block">
                  <span className="text-xs uppercase tracking-widest text-mustard">What's the occasion?</span>
                  <textarea name="message" rows={3} className="mt-1 w-full bg-transparent border-b-2 border-cream/30 focus:border-mustard outline-none py-2 text-cream placeholder:text-cream/30" placeholder="Birthday? BYOB table? Surprise? Just hungry?" />
                </label>
                <button type="submit" className="mt-3 rounded-full bg-mustard text-ink px-6 py-3 font-medium hover:bg-coral hover:text-cream transition-colors">
                  Send it →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}