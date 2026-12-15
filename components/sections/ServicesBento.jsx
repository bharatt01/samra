import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/servicesData";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B301]";
const focusBlack =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black";

const PictureIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-none stroke-current stroke-[1.6]" aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="3" />
    <path d="M3 16l5-5 4 4 3-3 6 6" />
    <circle cx="9" cy="9" r="1.4" />
  </svg>
);

/* Picture, video, or a placeholder when no media is set yet.
   The parent must be `relative` and have a size.
   compact = small corner tag (for tiles with text on top); otherwise a centred box. */
function Media({ media, sizes, compact = false, onGold = false }) {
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
    return <Image src={media.src} alt={media.alt ?? ""} fill sizes={sizes} className="object-cover" />;
  }
  if (compact) {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(245,179,1,.22),transparent_55%),linear-gradient(135deg,#1c1c1c,#0f0f0f)]">
        <span className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-dashed border-[#F5B301]/50 px-3 py-1.5 text-xs text-[#F5B301]">
          <PictureIcon />
          Image or video
        </span>
      </div>
    );
  }
  return (
    <div className={`absolute inset-0 grid place-items-center ${onGold ? "bg-black/10" : "bg-[#161616]"}`}>
      <span
        className={`inline-flex items-center gap-2 rounded-full border border-dashed px-4 py-2 text-sm ${
          onGold ? "border-black/40 text-black/70" : "border-[#F5B301]/50 text-[#F5B301]"
        }`}
      >
        <PictureIcon />
        Image or video goes here
      </span>
    </div>
  );
}

/* Photo tile: media fills the card, text sits on a dark fade at the bottom */
function Tile({ s, index, big = false, className = "" }) {
  return (
    <article
      className={`group relative isolate flex overflow-hidden rounded-[2rem] bg-[#141414] ring-1 ring-[#F5B301]/20 ${className}`}
    >
      <div className="absolute inset-0 -z-10 transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none">
        <Media
          media={s.media}
          compact
          sizes={big ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 42vw, 100vw"}
        />
      </div>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
        aria-hidden="true"
      />

      <span className="absolute left-6 top-6 grid size-10 place-items-center rounded-full bg-[#F5B301] font-display text-base font-semibold text-black sm:left-8 sm:top-8">
        {index + 1}
      </span>

      <div className="mt-auto w-full p-6 pt-28 sm:p-8 sm:pt-32">
        <p className="text-sm text-[#F5B301]">{s.tagline}</p>
        <h3
          className={`mt-1 font-display font-medium leading-[1.05] tracking-tight ${
            big ? "text-4xl sm:text-5xl" : "text-3xl"
          }`}
        >
          {s.title}
        </h3>
        <p className={`mt-3 max-w-md leading-relaxed text-white/75 ${big ? "text-base" : "text-[0.95rem]"}`}>
          {s.text}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {s.points.slice(0, big ? 6 : 3).map((p) => (
            <li
              key={p}
              className="rounded-full border border-[#F5B301]/40 bg-black/30 px-3 py-1 text-xs text-white/85 backdrop-blur-sm"
            >
              {p}
            </li>
          ))}
        </ul>

        <Link
          href="#contact"
          className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#F5B301] ${focus}`}
        >
          Get a quote for {s.quote}
          <svg
            viewBox="0 0 24 24"
            className="size-4 fill-none stroke-current stroke-2 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </article>
  );
}

/* Wide gold tile: text on the left, media on the right */
function GoldTile({ s, index, className = "" }) {
  return (
    <article className={`grid overflow-hidden rounded-[2rem] bg-[#F5B301] text-black lg:grid-cols-12 ${className}`}>
      <div className="p-6 sm:p-10 lg:col-span-6 lg:p-12">
        <span className="grid size-10 place-items-center rounded-full bg-black font-display text-base font-semibold text-[#F5B301]">
          {index + 1}
        </span>
        <p className="mt-6 text-sm text-black/65">{s.tagline}</p>
        <h3 className="mt-1 font-display text-3xl font-medium leading-[1.05] tracking-tight sm:text-5xl">{s.title}</h3>
        <p className="mt-4 max-w-md leading-relaxed text-black/75">{s.text}</p>

        <ol className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
          {s.points.map((p, i) => (
            <li key={p} className="border-t-2 border-black pt-3 text-[0.95rem] leading-snug">
              <span className="block font-display text-sm font-semibold text-black/60">Step {i + 1}</span>
              {p}
            </li>
          ))}
        </ol>

        <Link
          href="#contact"
          className={`mt-8 inline-flex items-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-[#F5B301] transition-colors hover:bg-white hover:text-black ${focusBlack}`}
        >
          Get a quote for {s.quote}
        </Link>
      </div>

      <div className="relative min-h-[16rem] lg:col-span-6 lg:min-h-full">
        <Media media={s.media} onGold sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
    </article>
  );
}

export default function ServicesBento() {
  const [interior, renovation, architecture, collaboration] = services;

  return (
    <section id="services" className="relative overflow-hidden bg-[#0B0B0B] py-20 text-white sm:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B301] to-transparent" aria-hidden="true" />

      <div className="container-x relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Everything your space needs, in one team.
            </h2>
            <span className="mt-6 block h-1 w-24 rounded-full bg-[#F5B301]" aria-hidden="true" />
          </div>
          <p className="max-w-md leading-relaxed text-white/65 lg:col-span-5 lg:justify-self-end">
            Our team handles coordination, site supervision, scheduling and
            installation, so you deal with one team from start to finish.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:auto-rows-[minmax(17rem,auto)] lg:grid-cols-12">
          <Tile s={interior} index={0} big className="min-h-[28rem] lg:col-span-7 lg:row-span-2" />
          <Tile s={renovation} index={1} className="min-h-[22rem] lg:col-span-5" />
          <Tile s={architecture} index={2} className="min-h-[22rem] lg:col-span-5" />
          <GoldTile s={collaboration} index={3} className="lg:col-span-12" />
        </div>
      </div>
    </section>
  );
}