import { MessageCircle, MapPin } from "lucide-react";

type FloatingWidgetsProps = {
  mapsLink: string;
  whatsappNumber: string;
};

export function FloatingWidgets({ mapsLink, whatsappNumber }: FloatingWidgetsProps) {
  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col gap-3">
      <a
        href={mapsLink}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-[#161113] border-2 border-orange-500/60 text-cream rounded-full shadow-lg hover:scale-110 transition-transform hover:bg-mustard hover:text-ink"
        aria-label="Get Directions"
        title="Get Directions"
      >
        <MapPin size={28} />
      </a>
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 transition-transform hover:bg-[#1ebe5d]"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
