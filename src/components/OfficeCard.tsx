import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { site } from "@/lib/site";

/** Ofis adresi, çalışma saatleri ve harita. Adres Google İşletme Profili'ndekiyle aynıdır. */
export default function OfficeCard({ title = "Beylikdüzü ofisimiz", className = "" }: { title?: string; className?: string }) {
  const a = site.address;
  return (
    <div className={`overflow-hidden rounded-3xl border border-slate-200 bg-white ${className}`}>
      <div className="p-6 sm:p-7">
        <h2 className="text-xl font-extrabold text-navy">{title}</h2>
        <address className="mt-4 space-y-3 not-italic text-slate-700">
          <p className="flex items-start gap-3">
            <MapPin aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
            <span>
              {a.street}
              <br />
              {a.postalCode} {a.district} / {a.city}
            </span>
          </p>
          <p className="flex items-start gap-3">
            <Clock aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
            <span>Hafta içi 09:00 – 19:00 · Randevuyla</span>
          </p>
          <p className="flex items-start gap-3">
            <Phone aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
            <a href={`tel:${site.phoneTel}`} className="font-semibold text-navy hover:text-brand-500">{site.phoneDisplay}</a>
          </p>
        </address>
        <a
          href={a.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 font-semibold text-white transition-colors duration-200 hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
        >
          <Navigation aria-hidden className="h-4 w-4" /> Yol tarifi al
        </a>
      </div>
      <iframe
        title={`ToalTech ofisinin haritadaki konumu: ${a.display}`}
        src={a.mapsEmbed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-64 w-full border-0"
      />
    </div>
  );
}
