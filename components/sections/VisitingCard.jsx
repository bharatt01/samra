"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/site";

/*
  Shows the visiting card front and back, with a flip.

  Usage:  <VisitingCard front="/images/card-front.jpg" back="/images/card-back.jpg" />

  Put your two card images in /public/images. A standard card is 3.5 x 2 inches (7:4),
  so export each side at that ratio, for example 1750 x 1000 px. Without images, a card
  built from your company details in data/site.js is shown instead.
*/

const phones = company.phones?.length
  ? company.phones
  : [{ label: company.phone, href: company.phoneHref }];

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B301]";

const faceStyle = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };

export default function VisitingCard({ front = null, back = null }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#0B0B0B] py-20 text-white sm:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B301] to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 top-1/2 size-[32rem] -translate-y-1/2 rounded-full bg-[#F5B301]/10 blur-3xl" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            Keep us in your contacts.
          </h2>
          <span className="mt-6 block h-1 w-24 rounded-full bg-[#F5B301]" aria-hidden="true" />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
            Here is our visiting card, front and back. Tap the card to flip it.
          </p>

          <div
            role="group"
            aria-label="Card side"
            className="mt-8 inline-flex rounded-full border border-[#F5B301]/30 bg-white/5 p-1"
          >
            {[
              { label: "Front", value: false },
              { label: "Back", value: true },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                aria-pressed={flipped === o.value}
                onClick={() => setFlipped(o.value)}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                  flipped === o.value ? "bg-[#F5B301] text-black" : "text-white/70 hover:text-white"
                } ${focus}`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        {/* The card, with two cards peeking out behind it */}
        <div className="lg:col-span-7">
          <div className="relative mx-auto w-full max-w-xl px-3 py-4">
            <div className="absolute inset-x-3 inset-y-4 -rotate-[4deg] rounded-2xl border border-[#F5B301]/25 bg-[#141414]" aria-hidden="true" />
            <div className="absolute inset-x-3 inset-y-4 rotate-[3deg] rounded-2xl border border-[#F5B301]/40 bg-[#1A1A1A]" aria-hidden="true" />

            <div className="relative [perspective:1400px]">
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                aria-label={flipped ? "Showing the back of the card. Flip to the front." : "Showing the front of the card. Flip to the back."}
                className={`relative block aspect-[1203/496] w-full rounded-2xl text-left shadow-[0_30px_60px_-25px_rgba(245,179,1,.45)] transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none ${focus}`}
                style={{ transform: flipped ? "rotateY(180deg)" : "none" }}
              >
                {/* Front */}
                <div
                  aria-hidden={flipped}
                  className="absolute inset-0 overflow-hidden rounded-2xl ring-1 ring-[#F5B301]/40"
                  style={faceStyle}
                >
               {front ? (
  <Image
    src={front}
    alt="Samra Constructions Business Card"
    fill
    sizes="(min-width: 1024px) 36rem, 100vw"
    className="object-contain"
    priority
  />
) : (
                    <div className="flex h-full flex-col items-center justify-center bg-black p-6 text-center">
                      <Image
                        src="/logo.png"
                        alt=""
                        width={960}
                        height={260}
                        className="h-12 w-auto max-w-full sm:h-20"
                      />
                      <span className="mt-4 block h-px w-16 bg-[#F5B301]" aria-hidden="true" />
                      <p className="mt-4 text-[11px] text-[#F5B301] sm:text-sm">{company.tagline}</p>
                    </div>
                  )}
                </div>

                {/* Back */}
                <div
                  aria-hidden={!flipped}
                  className="absolute inset-0 overflow-hidden rounded-2xl ring-1 ring-[#F5B301]/40"
                  style={{ ...faceStyle, transform: "rotateY(180deg)" }}
                >
                  {back ? (
                    <Image
                      src={back}
                      alt={`Back of the ${company.name} visiting card`}
                      fill
                      sizes="(min-width: 1024px) 36rem, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full flex-col justify-between bg-[#F5B301] p-4 text-black sm:p-7">
                      <p className="font-display text-lg font-semibold leading-tight sm:text-2xl">{company.name}</p>
                      <ul className="space-y-1.5 text-[11px] leading-snug sm:space-y-2 sm:text-sm">
                        {phones.map((p) => (
                          <li key={p.href} className="flex items-center gap-2">
                            <Phone size={14} className="shrink-0" aria-hidden="true" />
                            {p.label}
                          </li>
                        ))}
                        <li className="flex items-center gap-2">
                          <Mail size={14} className="shrink-0" aria-hidden="true" />
                          <span className="break-all">{company.email}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                          <span className="line-clamp-3">{company.address}</span>
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              </button>
            </div>
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-white/50" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2">
              <path d="M4 12a8 8 0 0 1 14-5.3M20 4v4h-4M20 12a8 8 0 0 1-14 5.3M4 20v-4h4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Tap the card to flip it
          </p>
        </div>
      </div>
    </section>
  );
}