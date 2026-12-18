"use client";

// app/projects/page.jsx
// One self-contained page. Projects, categories and stats come from data/site.js.
// Optional: add `video: "/videos/project-1.mp4"` to any project in data/site.js.
// The card shows its image; clicking opens a viewer that plays the video.

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projectCategories, projects, heroStats } from "@/data/site";
import ProjectAssociations from "@/components/sections/ProjectAssociations";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B301]";

// Different picture shapes make the grid feel like a magazine rather than a table
const shapes = ["aspect-[4/5]", "aspect-square", "aspect-[4/3]", "aspect-[3/4]", "aspect-[5/4]", "aspect-[4/5]"];

const pin = (
  <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-none stroke-current stroke-2" aria-hidden="true">
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" strokeLinejoin="round" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const play = (
  <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
  </svg>
);

export default function ProjectsPage() {
  const [cat, setCat] = useState("All");
  const [openIdx, setOpenIdx] = useState(null);

  const list = cat === "All" ? projects : projects.filter((p) => p.category === cat);
  const featured = list[0];
  const rest = list.slice(1);
  const current = openIdx !== null ? list[openIdx] : null;
  const countFor = (c) => (c === "All" ? projects.length : projects.filter((p) => p.category === c).length);

  // Viewer: Esc closes, arrow keys move between projects, page scroll is locked
  useEffect(() => {
    if (openIdx === null) return;
    const n = list.length;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenIdx(null);
      else if (e.key === "ArrowRight") setOpenIdx((i) => (i + 1) % n);
      else if (e.key === "ArrowLeft") setOpenIdx((i) => (i - 1 + n) % n);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [openIdx, list.length]);

  // Picture (or video in the viewer) over a placeholder. If the image file is missing,
  // the dashed "Image or video" placeholder underneath shows instead of a broken icon.
  const media = (p, sizes, { viewer = false, priority = false } = {}) => (
    <>
      <div
        className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_70%_20%,rgba(245,179,1,.22),transparent_55%),linear-gradient(135deg,#1c1c1c,#0f0f0f)]"
        aria-hidden="true"
      >
        <span className="rounded-full border border-dashed border-[#F5B301]/50 px-3 py-1.5 text-xs text-[#F5B301]">
          Image or video
        </span>
      </div>
      {viewer && p.video ? (
        <video
          key={p.video}
          className="absolute inset-0 size-full object-cover"
          src={p.video}
          poster={p.image}
          controls
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        p.image && (
          <Image
            src={p.image}
            alt={`${p.title}, ${p.category.toLowerCase()} project in ${p.location}`}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )
      )}
    </>
  );

  return (
    <main className="bg-[#0B0B0B] text-white">
      {/* ---------- Header ---------- */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B301] to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-40 -top-32 size-[34rem] rounded-full bg-[#F5B301]/10 blur-3xl" aria-hidden="true" />
        <div className="container-x relative grid gap-8 pb-12 pt-36 sm:pt-40 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#F5B301]/40 px-4 py-1.5 text-sm text-[#F5B301]">
              <span className="size-1.5 rounded-full bg-[#F5B301]" aria-hidden="true" />
              Our work
            </p>
            <h1 className="mt-6 font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Spaces we have designed, renovated and built.
            </h1>
            <span className="mt-6 block h-1 w-24 rounded-full bg-[#F5B301]" aria-hidden="true" />
          </div>
          <p className="max-w-sm leading-relaxed text-white/65 lg:col-span-4 lg:justify-self-end">
            A look at recent homes, offices and buildings. Choose a category, then tap any project to see it larger.
          </p>
        </div>
      </section>
<ProjectAssociations />
      {/* ---------- Filter bar (stays under the navbar while you scroll) ---------- */}
      <div className="sticky top-[4.25rem] z-30 border-y border-[#F5B301]/15 bg-[#0B0B0B]/90 backdrop-blur-lg sm:top-[5.25rem]">
        <div className="container-x">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 py-3.5 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
          >
            {projectCategories.map((c) => {
              const active = cat === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCat(c);
                    setOpenIdx(null);
                  }}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "border-[#F5B301] bg-[#F5B301] text-black"
                      : "border-white/15 text-white/75 hover:border-[#F5B301]/60 hover:text-white"
                  } ${focus}`}
                >
                  {c}
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      active ? "bg-black/15 text-black" : "bg-white/10 text-white/60"
                    }`}
                  >
                    {countFor(c)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ---------- Featured project ---------- */}
      {featured && (
        <section className="container-x pt-12 sm:pt-16">
          <button
            type="button"
            onClick={() => setOpenIdx(0)}
            aria-label={`Open ${featured.title}`}
            className={`group relative block w-full overflow-hidden rounded-[2rem] text-left ring-1 ring-[#F5B301]/25 transition-shadow hover:ring-[#F5B301] ${focus}`}
          >
            <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none">
                {media(featured, "(min-width: 1280px) 1200px, 100vw", { priority: true })}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" aria-hidden="true" />

              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 sm:p-10 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#F5B301] px-3.5 py-1.5 text-xs font-semibold text-black">
                    Featured &middot; {featured.category}
                  </span>
                  <h2 className="mt-4 max-w-2xl font-display text-3xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-white/75">
                    {pin}
                    {featured.location}
                  </p>
                </div>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F5B301]/60 px-5 py-2.5 text-sm font-semibold text-[#F5B301] transition-colors group-hover:bg-[#F5B301] group-hover:text-black">
                  {featured.video && play}
                  View project
                </span>
              </div>
            </div>
          </button>
        </section>
      )}

      {/* ---------- Project grid ---------- */}
      {rest.length > 0 && (
        <section className="container-x pb-20 pt-5 sm:pb-28">
          <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {rest.map((p, i) => (
              <li key={p.id} className="mb-5 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setOpenIdx(i + 1)}
                  aria-label={`Open ${p.title}`}
                  className={`group relative block w-full overflow-hidden rounded-3xl text-left ring-1 ring-[#F5B301]/20 transition-all duration-300 hover:-translate-y-1 hover:ring-[#F5B301] hover:shadow-[0_24px_44px_-22px_rgba(245,179,1,.5)] motion-reduce:transition-none ${focus}`}
                >
                  <div className={`relative ${shapes[i % shapes.length]}`}>
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none">
                      {media(p, "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw")}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" aria-hidden="true" />

                    <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-[#F5B301] backdrop-blur-sm">
                      {p.category}
                    </span>
                    {p.video && (
                      <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-[#F5B301] text-black">
                        {play}
                      </span>
                    )}

                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="font-display text-2xl font-medium leading-tight">{p.title}</h3>
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-white/70">
                        {pin}
                        {p.location}
                      </p>
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- Numbers band ---------- */}
      <section className="bg-[#F5B301] text-black">
        <div className="container-x py-14 sm:py-16">
          <ul className="grid gap-10 sm:grid-cols-3">
            {heroStats.map((s, i) => (
              <li key={s.label} className={`text-center ${i > 0 ? "sm:border-l-2 sm:border-black/20" : ""}`}>
                <p className="font-display text-6xl font-medium leading-none tracking-tight sm:text-7xl">{s.value}</p>
                <p className="mt-3 text-base font-medium text-black/75">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Closing call to action ---------- */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-[#F5B301]/30 bg-[#141414] px-7 py-14 sm:px-14 sm:py-20">
            <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#F5B301]/15 blur-3xl" aria-hidden="true" />
            <h2 className="relative max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Have a space in mind? Let&rsquo;s plan it together.
            </h2>
            <div className="relative mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className={`inline-flex items-center justify-center rounded-full bg-[#F5B301] px-8 py-4 text-base font-semibold text-black transition-colors hover:bg-white ${focus}`}
              >
                Get a quote
              </Link>
              <Link
                href="/services"
                className={`inline-flex items-center justify-center rounded-full border-2 border-[#F5B301]/60 px-8 py-4 text-base font-semibold text-[#F5B301] transition-colors hover:bg-[#F5B301] hover:text-black ${focus}`}
              >
                See our services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Project viewer ---------- */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setOpenIdx(null)}
        >
          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#141414] ring-1 ring-[#F5B301]/30 sm:aspect-[16/10]">
              {media(current, "(min-width: 1024px) 64rem, 100vw", { viewer: true })}
              <button
                type="button"
                autoFocus
                onClick={() => setOpenIdx(null)}
                aria-label="Close"
                className={`absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-black/70 text-white backdrop-blur-sm transition-colors hover:bg-[#F5B301] hover:text-black ${focus}`}
              >
                <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-[#F5B301]">{current.category}</p>
                <h2 className="font-display text-2xl font-medium sm:text-3xl">{current.title}</h2>
                <p className="mt-1 inline-flex items-center gap-1.5 text-white/65">
                  {pin}
                  {current.location}
                </p>
              </div>
              {list.length > 1 && (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-white/55">
                    {openIdx + 1} / {list.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpenIdx((openIdx - 1 + list.length) % list.length)}
                    aria-label="Previous project"
                    className={`grid size-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-[#F5B301] hover:text-[#F5B301] ${focus}`}
                  >
                    <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2" aria-hidden="true">
                      <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenIdx((openIdx + 1) % list.length)}
                    aria-label="Next project"
                    className={`grid size-11 place-items-center rounded-full bg-[#F5B301] text-black transition-colors hover:bg-white ${focus}`}
                  >
                    <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}