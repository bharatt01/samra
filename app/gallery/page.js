"use client";

// app/gallery/page.jsx
// One self-contained page. Edit the `items` list below with your own photos and videos.
// Files go in /public. For a video item, `src` is its cover image and `video` is the file.

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { socials } from "@/data/site";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B301]";

// EDIT: replace paths and describe each photo in `alt` (it is read aloud by screen readers).
const items = [
  { id: 1, room: "Drawing room", src: "/images/gallery/drawing-1.jpg", alt: "Drawing room interior" },
  { id: 2, room: "Dining room", src: "/images/gallery/dining-1.jpg", alt: "Dining room interior" },
  { id: 3, room: "Bedroom", src: "/images/gallery/bedroom-1.jpg", video: "/videos/gallery/bedroom-1.mp4", alt: "Bedroom walkthrough" },
  { id: 4, room: "Facade", src: "/images/gallery/facade-1.jpg", alt: "Building facade and exterior" },
  { id: 5, room: "Bathroom", src: "/images/gallery/bathroom-1.jpg", alt: "Bathroom interior" },
  { id: 6, room: "Terrace", src: "/images/gallery/terrace-1.jpg", alt: "Terrace and landscape design" },
  { id: 7, room: "Drawing room", src: "/images/gallery/drawing-2.jpg", alt: "Drawing room seating area" },
  { id: 8, room: "Bedroom", src: "/images/gallery/bedroom-2.jpg", alt: "Bedroom with custom furniture" },
  { id: 9, room: "Dining room", src: "/images/gallery/dining-2.jpg", alt: "Dining table and lighting" },
  { id: 10, room: "Facade", src: "/images/gallery/facade-2.jpg", video: "/videos/gallery/facade-2.mp4", alt: "Facade walkthrough" },
  { id: 11, room: "Terrace", src: "/images/gallery/terrace-2.jpg", alt: "Terrace garden corner" },
  { id: 12, room: "Bathroom", src: "/images/gallery/bathroom-2.jpg", alt: "Bathroom tiling and fittings" },
];

const rooms = ["All", ...Array.from(new Set(items.map((i) => i.room)))];

// Different picture shapes make the wall feel like a collage
const shapes = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]", "aspect-[4/3]", "aspect-[4/5]", "aspect-[5/4]"];

const play = (
  <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
  </svg>
);

export default function GalleryPage() {
  const [room, setRoom] = useState("All");
  const [openIdx, setOpenIdx] = useState(null);

  const list = room === "All" ? items : items.filter((i) => i.room === room);
  const current = openIdx !== null ? list[openIdx] : null;

  // Viewer: Esc closes, arrow keys move, page scroll is locked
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

  // Picture (or video in the viewer) over a dashed placeholder, which shows if the file is missing
  const media = (it, sizes, { viewer = false } = {}) => (
    <>
      <div
        className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_70%_20%,rgba(245,179,1,.22),transparent_55%),linear-gradient(135deg,#1c1c1c,#0f0f0f)]"
        aria-hidden="true"
      >
        <span className="rounded-full border border-dashed border-[#F5B301]/50 px-3 py-1.5 text-xs text-[#F5B301]">
          Image or video
        </span>
      </div>
      {viewer && it.video ? (
        <video
          key={it.video}
          className="absolute inset-0 size-full object-contain"
          src={it.video}
          poster={it.src}
          controls
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <Image
          src={it.src}
          alt={it.alt}
          fill
          sizes={sizes}
          className={viewer ? "object-contain" : "object-cover"}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      )}
    </>
  );

  return (
    <main className="bg-[#0B0B0B] text-white">
      {/* ---------- Header: a giant outlined title ---------- */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 top-10 size-[36rem] -translate-x-1/2 rounded-full bg-[#F5B301]/10 blur-3xl" aria-hidden="true" />
        <div className="container-x relative pb-12 pt-36 text-center sm:pt-40">
          <h1
            className="font-display text-[clamp(5rem,20vw,14rem)] font-semibold leading-[0.9] tracking-tight text-transparent"
            style={{ WebkitTextStroke: "2px #F5B301" }}
          >
            Gallery
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Rooms, terraces and facades from our projects. Pick a room type, then tap any picture to see it full size.
          </p>
        </div>
      </section>

      {/* ---------- Room filter (stays under the navbar) ---------- */}
      <div className="sticky top-[4.25rem] z-30 border-y border-white/10 bg-[#0B0B0B]/90 backdrop-blur-lg sm:top-[5.25rem]">
        <div className="container-x">
          <div
            role="group"
            aria-label="Filter gallery by room"
            className="-mx-4 flex overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:justify-center lg:px-0"
          >
            {rooms.map((r) => {
              const active = room === r;
              return (
                <button
                  key={r}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setRoom(r);
                    setOpenIdx(null);
                  }}
                  className={`relative shrink-0 px-4 py-4 text-sm font-medium transition-colors sm:px-5 ${
                    active ? "text-[#F5B301]" : "text-white/60 hover:text-white"
                  } ${focus}`}
                >
                  {r}
                  <span
                    className={`absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[#F5B301] ${active ? "" : "hidden"}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ---------- Picture wall ---------- */}
      <section className="container-x py-10 sm:py-14">
        <p className="mb-6 text-sm text-white/50" aria-live="polite">
          Showing {list.length} {list.length === 1 ? "item" : "items"}
        </p>
        <ul className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
          {list.map((it, i) => (
            <li key={it.id} className="mb-3 break-inside-avoid md:mb-4">
              <button
                type="button"
                onClick={() => setOpenIdx(i)}
                aria-label={`Open: ${it.alt}`}
                className={`group relative block w-full overflow-hidden rounded-2xl ring-1 ring-white/10 transition-all duration-300 hover:ring-[#F5B301] hover:shadow-[0_20px_40px_-22px_rgba(245,179,1,.5)] motion-reduce:transition-none ${focus}`}
              >
                <div className={`relative ${shapes[i % shapes.length]}`}>
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none">
                    {media(it, "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw")}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" aria-hidden="true" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-[#F5B301] backdrop-blur-sm">
                    {it.room}
                  </span>
                  {it.video && (
                    <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-[#F5B301] text-black">
                      {play}
                    </span>
                  )}
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Follow band ---------- */}
      <section className="bg-[#F5B301] text-black">
        <div className="container-x flex flex-col gap-8 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="max-w-xl font-display text-3xl font-medium leading-[1.1] tracking-tight sm:text-5xl">
            See more of our work, as it happens.
          </h2>
          <ul className="flex flex-wrap gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full bg-black px-6 py-3 text-sm font-semibold text-[#F5B301] transition-colors hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Closing call to action ---------- */}
      <section className="py-20 sm:py-28">
        <div className="container-x text-center">
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Like what you see? Let&rsquo;s plan your space.
          </h2>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className={`inline-flex items-center justify-center rounded-full bg-[#F5B301] px-8 py-4 text-base font-semibold text-black transition-colors hover:bg-white ${focus}`}
            >
              Get a quote
            </Link>
            <Link
              href="/projects"
              className={`inline-flex items-center justify-center rounded-full border-2 border-[#F5B301]/60 px-8 py-4 text-base font-semibold text-[#F5B301] transition-colors hover:bg-[#F5B301] hover:text-black ${focus}`}
            >
              See our projects
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Full-size viewer with thumbnails ---------- */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-[60] flex flex-col bg-black/95 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setOpenIdx(null)}
        >
          <div className="flex items-center justify-between pb-3" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm text-white/65">
              <span className="text-[#F5B301]">{current.room}</span> &middot; {openIdx + 1} / {list.length}
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => setOpenIdx(null)}
              aria-label="Close"
              className={`grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-[#F5B301] hover:text-black ${focus}`}
            >
              <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="relative min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
            {media(current, "100vw", { viewer: true })}
            {list.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setOpenIdx((openIdx - 1 + list.length) % list.length)}
                  aria-label="Previous"
                  className={`absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/60 backdrop-blur-sm transition-colors hover:bg-[#F5B301] hover:text-black ${focus}`}
                >
                  <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2" aria-hidden="true">
                    <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setOpenIdx((openIdx + 1) % list.length)}
                  aria-label="Next"
                  className={`absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-[#F5B301] text-black transition-colors hover:bg-white ${focus}`}
                >
                  <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </>
            )}
          </div>

          <ul className="mt-3 flex gap-2 overflow-x-auto pb-1" onClick={(e) => e.stopPropagation()}>
            {list.map((t, i) => (
              <li key={t.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setOpenIdx(i)}
                  aria-label={`Show: ${t.alt}`}
                  aria-current={i === openIdx}
                  className={`relative block h-16 w-20 overflow-hidden rounded-lg bg-[#1A1A1A] ring-2 transition-opacity ${
                    i === openIdx ? "ring-[#F5B301]" : "opacity-55 ring-transparent hover:opacity-100"
                  } ${focus}`}
                >
                  <Image
                    src={t.src}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </main>
  );
}