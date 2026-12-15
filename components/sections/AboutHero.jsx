import { company } from "@/data/site";
import Media from "./Media";
import { about } from "@/data/aboutData";

// Page title with a picture or video behind it. Starts below the fixed navbar.
export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0B0B0B] text-white">
      <div className="absolute inset-0 -z-10">
        <Media media={about.heroMedia} compact tagPosition="right-5 top-28" label="Hero image or video" sizes="100vw" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/60 to-[#0B0B0B]/25" aria-hidden="true" />

      <div className="container-x flex min-h-[28rem] flex-col justify-end pb-14 pt-36 sm:min-h-[34rem] sm:pb-20 lg:min-h-[38rem]">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F5B301]/40 bg-black/30 px-4 py-1.5 text-sm text-[#F5B301] backdrop-blur-sm">
          <span className="size-1.5 rounded-full bg-[#F5B301]" aria-hidden="true" />
          {company.tagline}
        </p>
        <h1 className="mt-6 max-w-4xl font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          About {company.name}
        </h1>
        <span className="mt-6 block h-1 w-24 rounded-full bg-[#F5B301]" aria-hidden="true" />
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{about.heroText}</p>
      </div>
    </section>
  );
}