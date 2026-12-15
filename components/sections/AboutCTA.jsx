import Link from "next/link";
import { about } from "@/data/aboutData";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black";

// Closing call to action on a gold panel.
export default function AboutCTA() {
  return (
    <section className="bg-[#0B0B0B] pb-20 sm:pb-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#F5B301] px-7 py-14 text-black sm:px-14 sm:py-20">
          <svg
            viewBox="0 0 400 400"
            className="pointer-events-none absolute -right-24 top-1/2 size-[26rem] -translate-y-1/2 text-black/10"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <circle cx="200" cy="200" r="190" strokeWidth="2" />
            <circle cx="200" cy="200" r="140" strokeWidth="2" />
            <circle cx="200" cy="200" r="90" strokeWidth="2" />
            <path d="M0 200H400M200 0V400" strokeWidth="1" />
          </svg>

          <h2 className="relative max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {about.ctaHeading}
          </h2>
          <div className="relative mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className={`inline-flex items-center justify-center rounded-full bg-black px-8 py-4 text-base font-semibold text-[#F5B301] transition-colors hover:bg-white hover:text-black ${focus}`}
            >
              Get a quote
            </Link>
            <Link
              href="/projects"
              className={`inline-flex items-center justify-center rounded-full border-2 border-black px-8 py-4 text-base font-semibold transition-colors hover:bg-black hover:text-[#F5B301] ${focus}`}
            >
              See our projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}