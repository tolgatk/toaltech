"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import { site } from "@/lib/site";

const TYPES = ["Emlak / villa", "İnşaat / şantiye", "Otel / mekân", "Fabrika / tesis", "Düğün / etkinlik", "Diğer"];

/**
 * Drone sayfasında hero'nun hemen altındaki hızlı teklif kartı. Ziyaretçi çekim türünü
 * seçer, isterse ilçeyi yazar; WhatsApp hazır mesajla açılır. Sunucuya veri gitmez.
 */
export default function DroneQuickQuote() {
  const [type, setType] = useState(TYPES[0]);
  const [place, setPlace] = useState("");

  const where = place.trim();
  const message = `Merhaba, drone çekimi için teklif almak istiyorum. Çekim türü: ${type}.${where ? ` Çekim yeri: ${where}.` : ""}`;
  const whatsapp = `https://wa.me/${site.phoneTel.replace("+", "")}?text=${encodeURIComponent(message)}`;

  return (
    <section aria-labelledby="hizli-teklif" className="bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl border border-brand-100 bg-brand-50/60 p-5 shadow-sm sm:p-8">
          <h2 id="hizli-teklif" className="text-xl font-extrabold text-navy sm:text-2xl">Hızlı teklif isteyin</h2>
          <p className="mt-1 text-slate-600">Çekim türünü seçin, WhatsApp&apos;ta mesajınız hazır açılsın. Aynı gün kapsam ve fiyatla dönüyoruz.</p>

          <fieldset className="mt-5">
            <legend className="text-sm font-semibold text-slate-700">Ne çekilecek?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {TYPES.map((t) => (
                <label
                  key={t}
                  className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-500 ${
                    type === t ? "border-brand-500 bg-brand-500 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-brand-500"
                  }`}
                >
                  <input type="radio" name="cekim-turu" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-end">
            <div className="lg:w-72">
              <label htmlFor="cekim-yeri" className="text-sm font-semibold text-slate-700">
                Çekim yeri <span className="font-normal text-slate-500">(isteğe bağlı)</span>
              </label>
              <input
                id="cekim-yeri"
                type="text"
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                maxLength={60}
                autoComplete="address-level2"
                placeholder="Örn. Beylikdüzü"
                className="mt-2 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline focus:outline-2 focus:outline-brand-500"
              />
            </div>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-6 py-3.5 font-bold text-white shadow-lg shadow-emerald-600/20 transition-colors duration-200 hover:bg-[#0f766b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            >
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp&apos;tan Teklif İste
            </a>
            <a
              href={`tel:${site.phoneTel}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-3.5 font-semibold text-navy transition-colors duration-200 hover:border-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            >
              <Phone aria-hidden className="h-5 w-5" /> Aramayı tercih ederim
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
