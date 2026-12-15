import { aboutStats } from "@/data/site";

// A solid gold band with the big numbers. Numbers come from aboutStats in data/site.js.
export default function AboutStats() {
  return (
    <section className="bg-[#F5B301] text-black">
      <div className="container-x py-14 sm:py-16">
        <ul className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {aboutStats.map((s, i) => (
            <li
              key={s.label}
              className={`px-4 text-center ${i > 0 ? "lg:border-l-2 lg:border-black/20" : ""} ${i % 2 === 1 ? "border-l-2 border-black/20" : ""}`}
            >
              <p className="font-display text-6xl font-medium leading-none tracking-tight sm:text-7xl">{s.value}</p>
              <p className="mt-3 text-base font-medium text-black/75">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}