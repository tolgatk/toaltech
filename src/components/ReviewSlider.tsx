"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { reviews } from "@/lib/reviews";

/** Google müşteri yorumları: yatay kaydırmalı, klavye ve dokunmatik uyumlu slider. */
export default function ReviewSlider() {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-navy transition hover:border-brand-500 hover:text-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-300 disabled:hover:text-navy";

  return (
    <section aria-labelledby="yorumlar" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">Müşteri Yorumları</p>
            <h2 id="yorumlar" className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">
              Birlikte çalıştıklarımız ne diyor?
            </h2>
            <p className="mt-3 text-slate-600">
              Aşağıdaki yorumlar müşterilerimizin Google&apos;da kendi adlarıyla yazdığı değerlendirmelerdir.
            </p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => move(-1)} disabled={atStart} aria-label="Önceki yorumlar" className={arrow}>
              <ChevronLeft aria-hidden className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => move(1)} disabled={atEnd} aria-label="Sonraki yorumlar" className={arrow}>
              <ChevronRight aria-hidden className="h-5 w-5" />
            </button>
          </div>
        </div>

        <ul
          ref={track}
          onScroll={sync}
          tabIndex={0}
          aria-label="Müşteri yorumları, yatay kaydırılabilir liste"
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500 motion-reduce:scroll-auto"
        >
          {reviews.map((r) => (
            <li key={r.name} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.67rem)]">
              <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-0.5 text-amber-500" role="img" aria-label="5 üzerinden 5 yıldız">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} aria-hidden className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-slate-700">
                  <p>{r.text}</p>
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 font-bold text-brand-600">
                    {r.name.charAt(0).toLocaleUpperCase("tr")}
                  </span>
                  <span>
                    <span className="block font-semibold text-navy">{r.name}</span>
                    <span className="block text-sm text-slate-600">Google yorumu</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
