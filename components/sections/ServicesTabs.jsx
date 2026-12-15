"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/servicesData";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B301]";

/* Picture, video, or a placeholder when no media is set yet.
   The parent must be `relative` and have a size. */
function Media({ media, sizes }) {
  if (media?.src && media.type === "video") {
    return (
      <video
        key={media.src}
        className="absolute inset-0 size-full object-cover"
        src={media.src}
        poster={media.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={media.alt}
      />
    );
  }
  if (media?.src) {
    return (
      <Image src={media.src} alt={media.alt ?? ""} fill sizes={sizes} className="object-cover" />
    );
  }
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(245,179,1,.18),transparent_55%),linear-gradient(135deg,#1c1c1c,#0f0f0f)]">
      <span className="m-6 inline-flex flex-col items-center gap-3 rounded-2xl border border-dashed border-[#F5B301]/45 px-8 py-7 text-center text-sm text-[#F5B301]">
        <svg viewBox="0 0 24 24" className="size-8 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M3 16l5-5 4 4 3-3 6 6" />
          <circle cx="9" cy="9" r="1.4" />
        </svg>
        Image or video goes here
      </span>
    </div>
  );
}

export default function ServicesTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const s = services[active];

  const onKeyDown = (e) => {
    const n = services.length;
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % n;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="services" className="relative overflow-hidden bg-[#0B0B0B] py-20 text-white sm:py-28">
      <style>{`
        @keyframes svc-fade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .svc-fade { animation: svc-fade .35s ease both; }
        @media (prefers-reduced-motion: reduce) { .svc-fade { animation: none; } }
      `}</style>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B301] to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 size-[32rem] rounded-full bg-[#F5B301]/10 blur-3xl" aria-hidden="true" />

      <div className="container-x relative">
        <h2 className="max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          From a single room to a whole building.
        </h2>
        <span className="mt-6 block h-1 w-24 rounded-full bg-[#F5B301]" aria-hidden="true" />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Tabs: a scrolling row on phones, a vertical list on desktop */}
          <div
            role="tablist"
            aria-label="Our services"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {services.map((t, i) => {
              const isActive = i === active;
              return (
                <button
                  key={t.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`svc-tab-${t.id}`}
                  aria-selected={isActive}
                  aria-controls="svc-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`flex min-w-[16rem] shrink-0 snap-start items-center gap-4 rounded-2xl border p-4 text-left transition-colors lg:min-w-0 ${
                    isActive
                      ? "border-[#F5B301] bg-[#F5B301] text-black"
                      : "border-[#F5B301]/20 bg-[#141414] text-white hover:border-[#F5B301]/60"
                  } ${focus}`}
                >
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-full font-display text-lg font-semibold ${
                      isActive ? "bg-black text-[#F5B301]" : "bg-[#F5B301]/15 text-[#F5B301]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-display text-xl font-medium leading-tight">{t.title}</span>
                    <span className={`mt-0.5 block text-sm ${isActive ? "text-black/65" : "text-white/55"}`}>
                      {t.tagline}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div
            role="tabpanel"
            id="svc-panel"
            aria-labelledby={`svc-tab-${s.id}`}
            className="lg:col-span-8"
          >
            <div key={s.id} className="svc-fade">
              <div className="relative">
                <div
                  className="absolute -bottom-4 -right-3 h-2/3 w-2/3 rounded-3xl bg-[#F5B301] sm:-bottom-5 sm:-right-5"
                  aria-hidden="true"
                />
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-[#1A1A1A] ring-1 ring-[#F5B301]/25">
                  <Media media={s.media} sizes="(min-width: 1024px) 60vw, 100vw" />
                </div>
              </div>

              <div className="mt-12 grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">{s.title}</h3>
                  <p className="mt-4 leading-relaxed text-white/65">{s.text}</p>
                  <Link
                    href="#contact"
                    className={`mt-6 inline-block text-sm font-semibold text-[#F5B301] underline decoration-[#F5B301]/40 decoration-2 underline-offset-[6px] transition-colors hover:decoration-[#F5B301] ${focus}`}
                  >
                    Get a quote for {s.quote}
                  </Link>
                </div>

                <ul className="space-y-3 text-[0.95rem] text-white/85">
                  {s.points.map((p, i) => (
                    <li key={p} className="flex items-baseline gap-3 border-b border-white/10 pb-3">
                      {s.numbered ? (
                        <span className="w-5 shrink-0 font-display text-sm font-semibold text-[#F5B301]">{i + 1}</span>
                      ) : (
                        <span className="size-1.5 shrink-0 rounded-full bg-[#F5B301]" aria-hidden="true" />
                      )}
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}