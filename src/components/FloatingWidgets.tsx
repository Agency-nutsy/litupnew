import { MessageCircle, MapPin } from "lucide-react";

type FloatingWidgetsProps = {
  mapsLink: string;
  whatsappNumber: string;
};

export function FloatingWidgets({ mapsLink, whatsappNumber }: FloatingWidgetsProps) {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[90] flex flex-col gap-2.5 sm:gap-3">
      <a
        href={mapsLink}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 bg-[#161113]/95 backdrop-blur-sm border-2 border-orange-500/60 text-cream rounded-full shadow-lg hover:scale-110 transition-transform hover:bg-mustard hover:text-ink"
        aria-label="Get Directions"
        title="Get Directions"
      >
        <MapPin className="w-5 h-5 sm:w-7 sm:h-7" />
      </a>
      <a
        href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}`}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 transition-transform hover:bg-[#1ebe5d]"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 sm:w-7 sm:h-7" />
      </a>
    </div>
  );
}
