const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

export function WhatsAppButton() {
  if (!whatsappNumber) return null;
  const clean = whatsappNumber.replace(/[^\d+]/g, "");
  const href = `https://wa.me/${clean}?text=${encodeURIComponent("Hi ANISA team, I need help with my order.")}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 inline-flex rounded-full bg-green-500 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-green-600"
      aria-label="Chat on WhatsApp"
    >
      WhatsApp Chat
    </a>
  );
}
