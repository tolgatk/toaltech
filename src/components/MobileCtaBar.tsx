import { Phone } from "lucide-react";
import { WhatsAppIcon } from "./Icons";
import { site } from "@/lib/site";

const btn =
  "flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-2 text-[15px] font-bold text-white sm:text-base transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500";

/**
 * Telefonda ekranın altında sabit duran arama ve WhatsApp çubuğu. Reklamdan gelen
 * ziyaretçi sayfanın neresinde olursa olsun tek dokunuşla ulaşabilsin diye var.
 * Üstündeki boşluk, sayfa sonunun çubuğun altında kalmaması için.
 */
export default function MobileCtaBar({ message }: { message: string }) {
  const whatsapp = `https://wa.me/${site.phoneTel.replace("+", "")}?text=${encodeURIComponent(message)}`;
  return (
    <>
      <div aria-hidden className="h-20 lg:hidden" />
      <nav
        aria-label="Hızlı iletişim"
        className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-slate-200 bg-white/95 px-3 pt-2 shadow-[0_-8px_24px_rgba(15,23,42,0.12)] backdrop-blur pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden"
      >
        <a href={`tel:${site.phoneTel}`} className={`${btn} bg-brand-500 hover:bg-brand-600`}>
          <Phone aria-hidden className="h-5 w-5" /> Hemen Ara
        </a>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#128C7E] hover:bg-[#0f766b]`}>
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp
        </a>
      </nav>
    </>
  );
}
