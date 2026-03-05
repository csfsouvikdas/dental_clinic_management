import { MessageCircle } from "lucide-react";
import { useState } from "react";

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = "919876543210"; // WhatsApp number with country code (no + or spaces)
  const message = "Hello! I would like to book an appointment at Smile Dental Clinic.";

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="mb-4 bg-white rounded-lg shadow-xl p-4 w-64 animate-in slide-in-from-bottom">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-semibold">Smile Dental Clinic</div>
              <div className="text-xs text-gray-500">Typically replies instantly</div>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Hi there! 👋<br />
            How can we help you today?
          </p>
          <button
            onClick={handleWhatsAppClick}
            className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors text-sm font-medium"
          >
            Start Chat
          </button>
        </div>
      )}
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all hover:scale-110"
        aria-label="WhatsApp Chat"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </button>
    </div>
  );
}
