import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/919897777671?text=Hi%2C%20I%20came%20from%20your%20website%20and%20would%20like%20to%20book%20an%20appointment%20at%20Dr.%20Gupta%20Superspecialized%20Dentistry.%20Please%20let%20me%20know%20the%20available%20slots."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-3 pl-4 pr-5 py-3.5 rounded-full bg-[#25D366] text-white shadow-[0_8px_32px_rgba(37,211,102,0.35)] hover:shadow-[0_12px_40px_rgba(37,211,102,0.45)] hover:scale-105 active:scale-[0.98] transition-all duration-300"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-5 h-5 shrink-0 fill-white stroke-none" />
      <span className="text-sm font-semibold hidden sm:block">Book via WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
