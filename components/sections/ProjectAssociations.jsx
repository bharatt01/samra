"use client";

import { useState } from "react";
import Image from "next/image";

// EDIT: to show real logos, put the files in /public/images/partners/ and set `logo`,
// for example "/images/partners/ncc.png". Until then a text mark is shown.
// Only use logos you have permission to display.
const partners = [
  { short: "NCC", name: "NCC Limited", logo: null },
  { short: "NBCC", name: "NBCC (India) Limited", logo: null },
  { short: "L&T", name: "Larsen & Toubro (L&T)", logo: null },
];

export default function ProjectAssociations() {
  const [failed, setFailed] = useState({});

  return (
    <section className="relative overflow-hidden bg-[#0B0B0B] py-20 text-white sm:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B301] to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-1/2 size-[30rem] -translate-y-1/2 rounded-full bg-[#F5B301]/10 blur-3xl" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            Our projects are also associated with NCC, NBCC and L&amp;T.
          </h2>
          <span className="mt-6 block h-1 w-24 rounded-full bg-[#F5B301]" aria-hidden="true" />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
            Some of our projects are also associated with these leading names in
            Indian construction and infrastructure.
          </p>
        </div>

        <ul className="grid gap-4 lg:col-span-7">
          {partners.map((p) => {
            const showLogo = p.logo && !failed[p.short];
            return (
              <li
                key={p.short}
                className="group flex flex-col gap-5 rounded-3xl border border-[#F5B301]/20 bg-[#141414] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5B301]/70 hover:shadow-[0_20px_40px_-22px_rgba(245,179,1,.45)] motion-reduce:transition-none sm:flex-row sm:items-center sm:gap-6 sm:p-5"
              >
                <div className="relative grid h-24 w-full shrink-0 place-items-center overflow-hidden rounded-2xl bg-white sm:w-52">
                  {showLogo ? (
                    <Image
                      src={p.logo}
                      alt={p.name}
                      fill
                      sizes="(min-width: 640px) 13rem, 100vw"
                      className="object-contain p-4"
                      onError={() => setFailed((f) => ({ ...f, [p.short]: true }))}
                    />
                  ) : (
                    <span className="font-display text-4xl font-semibold tracking-tight text-black" aria-hidden="true">
                      {p.short}
                    </span>
                  )}
                </div>

                <div className="min-w-0">
                  <p className="text-sm text-[#F5B301]">Project association</p>
                  <h3 className="mt-1 font-display text-2xl font-medium leading-tight">{p.name}</h3>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}