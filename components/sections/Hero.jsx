import Link from "next/link";
import HeroPlan from "./HeroPlan";
import { company } from "@/data/site";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[100svh] items-center bg-black pb-16 pt-28 lg:pb-20"
    >
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h1 className="font-display text-[2.75rem] font-medium leading-[1.04] tracking-tight text-cream sm:text-6xl lg:text-[4.25rem]">
            Interiors, renovation and architecture from one team.
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream/70">
            We plan, design and build homes and offices, and we stay on site
            until the day we hand over the keys.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="#contact"
              className={`rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-gold-light ${focus}`}
            >
              Book a site visit
            </Link>
            <Link
              href="#projects"
              className={`text-sm font-medium text-cream underline decoration-gold/60 underline-offset-[6px] transition-colors hover:decoration-gold ${focus}`}
            >
              See our projects
            </Link>
          </div>

          <p className="mt-8 text-sm text-cream/55">
            Prefer to talk? Call{" "}
            <a
              href={company.phoneHref}
              className={`text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-gold ${focus}`}
            >
              {company.phone}
            </a>
          </p>
        </div>

        <div className="lg:col-span-6">
          <HeroPlan />
        </div>
      </div>
    </section>
  );
}
