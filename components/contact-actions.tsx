function normalizePhone(value: string) {
  return value.replace(/[^+\d]/g, "");
}

export function ContactActions({ className = "" }: { className?: string }) {
  const phone = normalizePhone(process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "");
  const whatsapp = normalizePhone(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/^\+/, "");

  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <a href={whatsapp ? `https://wa.me/${whatsapp}` : "/contact"} className="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-600 px-6 font-semibold text-white transition hover:bg-emerald-700">WhatsApp</a>
      <a href={phone ? `tel:${phone}` : "/contact"} className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-6 font-semibold text-slate-900 transition hover:border-teal-700 hover:text-teal-700">Appeler</a>
    </div>
  );
}
