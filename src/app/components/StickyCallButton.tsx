import { Phone } from "lucide-react";

export function StickyCallButton() {
  const phoneNumber = "+919876543210";

  return (
    <a
      href={`tel:${phoneNumber}`}
      className="md:hidden fixed bottom-6 left-6 z-50 w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition-all hover:scale-110 animate-pulse"
      aria-label="Call Now"
    >
      <Phone className="w-6 h-6 text-white" />
    </a>
  );
}
