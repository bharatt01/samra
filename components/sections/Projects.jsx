"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { projectFilters, projectPhotos } from "@/data/project";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8431D]";

// Colour blocks that sit behind photos, like the collages in the portfolio.
// Full class names are written out so Tailwind can find them.
const blocks = ["bg-[#FDB022]", "bg-[#C8431D]", ""];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null); // index inside `visible`, or null
  const dialogRef = useRef(null);

  const visible =
    filter === "All"
      ? projectPhotos
      : projectPhotos.filter((p) => p.category === filter);
  const current = open !== null ? visible[open] : null;

  const countFor = (name) =>
    name === "All"
      ? projectPhotos.length
      : projectPhotos.filter((p) => p.category === name).length;

  // Open / close the native modal dialog to match state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open !== null && !dialog.open) dialog.showModal();
    if (open === null && dialog.open) dialog.close();
  }, [open]);

  const step = (dir) =>
    setOpen((i) => (i + dir + visible.length) % visible.length);

  return (
    <section id="projects" className="bg-white text-ink">
      {/* Banner */}
      <div className="relative flex min-h-[22rem] items-end overflow-hidden bg-[#2a2111] sm:min-h-[26rem] lg:min-h-[30rem]">
        <Image
          src="/images/projects/living-mural.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-[#FDB022]" />

        <div className="container-x relative grid w-full gap-5 pb-12 pt-24 lg:grid-cols-12 lg:items-end lg:pb-16">
          <h2 className="font-display text-5xl font-medium leading-none tracking-tight text-white sm:text-6xl lg:col-span-7 lg:text-8xl">
            Recent work
          </h2>
          <p className="max-w-md leading-relaxed text-white/85 lg:col-span-5 lg:justify-self-end">
            Homes, offices and shops we have designed and built. Select a photo
            to see it larger.
          </p>
        </div>
      </div>

      <div className="container-x py-14 sm:py-20">
        {/* Filters */}
        <div
          className="flex flex-wrap gap-x-8 gap-y-3"
          role="group"
          aria-label="Filter photos by type"
        >
          {projectFilters.map((name) => {
            const active = filter === name;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(name)}
                className={`pb-1 text-base font-medium underline-offset-[8px] transition-colors ${focus} ${
                  active
                    ? "text-ink underline decoration-[#C8431D] decoration-[3px]"
                    : "text-ink/55 hover:text-ink"
                }`}
              >
                {name}
                <span className="ml-1.5 text-sm text-ink/40">{countFor(name)}</span>
              </button>
            );
          })}
        </div>

        {/* Photo wall */}
        <ul className="mt-12 columns-1 gap-x-8 sm:columns-2 lg:columns-3">
          {visible.map((photo, i) => (
            <li key={photo.src} className="relative mb-10 break-inside-avoid">
              {blocks[i % 3] && (
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-3 -right-3 h-2/3 w-2/3 ${blocks[i % 3]}`}
                />
              )}
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View larger: ${photo.alt}`}
                className={`group relative block w-full cursor-zoom-in overflow-hidden bg-[#E4E2DC] ${focus}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/85 to-transparent px-4 pb-4 pt-12 text-left text-sm font-medium text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                  {photo.category}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Viewer */}
      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto w-[min(94vw,1100px)] bg-transparent p-0 backdrop:bg-black/90"
      >
        {current && (
          <div className="flex flex-col items-center text-white">
            <Image
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="94vw"
              className="max-h-[76vh] w-auto object-contain"
            />
            <p className="mt-4 max-w-xl text-center text-sm text-white/80">
              {current.alt}
            </p>
            <div className="mt-4 flex items-center gap-8 text-sm font-medium">
              <button type="button" onClick={() => step(-1)} className={`py-2 hover:text-[#FDB022] ${focus}`}>
                Previous
              </button>
              <span className="text-white/60" aria-live="polite">
                {open + 1} of {visible.length}
              </span>
              <button type="button" onClick={() => step(1)} className={`py-2 hover:text-[#FDB022] ${focus}`}>
                Next
              </button>
              <button type="button" onClick={() => setOpen(null)} className={`py-2 hover:text-[#FDB022] ${focus}`}>
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}