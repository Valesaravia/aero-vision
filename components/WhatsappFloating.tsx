export default function WhatsappFloating() {
  const phone = "5493513480584"; // sin +, sin espacios
  const text = encodeURIComponent(
    "Hola! Quiero cotizar foto y video con drone. ¿Me pasás info?"
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${text}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-white font-semibold shadow-lg transition hover:bg-green-600"
      aria-label="WhatsApp"
    >
      <span className="text-lg">🟢</span>
      WhatsApp
    </a>
  );
}

