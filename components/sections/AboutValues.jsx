import { about } from "@/data/aboutData";

// Four principles as dark cards with big outlined numerals.
export default function AboutValues() {
  return (
    <section className="relative overflow-hidden bg-[#141414] py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute -right-40 top-0 size-[30rem] rounded-full bg-[#F5B301]/10 blur-3xl" aria-hidden="true" />
      <div className="container-x relative">
        <h2 className="max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          {about.principlesHeading}
        </h2>
        <span className="mt-6 block h-1 w-24 rounded-full bg-[#F5B301]" aria-hidden="true" />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2">
          {about.principles.map((p, i) => (
            <li
              key={p.title}
              className="group relative overflow-hidden rounded-3xl border border-[#F5B301]/20 bg-[#0B0B0B] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#F5B301]/70 hover:shadow-[0_20px_40px_-20px_rgba(245,179,1,.45)] motion-reduce:transition-none sm:p-9"
            >
              <span
                className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[9rem] font-semibold leading-none text-transparent"
                style={{ WebkitTextStroke: "2px rgba(245,179,1,0.35)" }}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="relative block h-1.5 w-10 rounded-full bg-[#F5B301]" aria-hidden="true" />
              <h3 className="relative mt-6 font-display text-2xl font-medium leading-tight sm:text-3xl">{p.title}</h3>
              <p className="relative mt-3 max-w-md leading-relaxed text-white/65">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}