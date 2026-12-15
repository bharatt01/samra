import Media from "./Media";
import { about } from "@/data/aboutData";

// Team grid with portrait slots. Add real names, roles and photos in aboutData.js.
export default function AboutTeam() {
  return (
    <section className="bg-[#0B0B0B] py-20 text-white sm:py-28">
      <div className="container-x">
        <h2 className="max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          {about.teamHeading}
        </h2>
        <span className="mt-6 block h-1 w-24 rounded-full bg-[#F5B301]" aria-hidden="true" />

        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {about.team.map((m, i) => (
            <li key={`${m.name}-${i}`} className={i % 2 === 1 ? "sm:mt-10" : ""}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#1A1A1A] ring-1 ring-[#F5B301]/20">
                <Media media={m.media} label="Photo" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
              <p className="mt-4 font-display text-xl font-medium">{m.name}</p>
              <p className="mt-0.5 text-sm text-[#F5B301]">{m.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}