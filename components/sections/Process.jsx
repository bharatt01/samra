// Steps are taken from the Samra portfolio: space planning first, then detailed
// design, then build and install to a planned schedule, then project turnover.

const BLACK = "#0B0B0B";
const GOLD = "#F5B301";

/* Line drawings, one per step. Gold linework on black, with soft gold fills. */

function PlanDrawing() {
  return (
    <svg viewBox="0 0 120 90" className="h-24 w-auto" aria-hidden="true">
      <rect x="62" y="12" width="42" height="36" fill={GOLD} opacity=".35" />
      <rect x="14" y="10" width="92" height="70" fill="none" stroke={GOLD} strokeWidth="2.5" />
      <path d="M60 10V50M60 50H106M14 50H30M50 50H60" fill="none" stroke={GOLD} strokeWidth="2" />
      <path d="M30 50V70" stroke={GOLD} strokeWidth="1.5" />
      <path d="M50 50A20 20 0 0 1 30 70" fill="none" stroke={GOLD} strokeWidth="1.5" />
    </svg>
  );
}

function DesignDrawing() {
  return (
    <svg viewBox="0 0 120 90" className="h-24 w-auto" aria-hidden="true">
      <path d="M18 74V14L84 74Z" fill={GOLD} fillOpacity=".35" stroke={GOLD} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M30 64V38L58 64Z" fill={BLACK} stroke={GOLD} strokeWidth="2" strokeLinejoin="round" />
      <path d="M18 84H84M18 80V88M84 80V88" stroke={GOLD} strokeWidth="1.5" />
      <polygon points="92,60 100,26 107,28 99,62" fill={BLACK} stroke={GOLD} strokeWidth="2" strokeLinejoin="round" />
      <polygon points="92,60 99,62 94,71" fill={GOLD} />
    </svg>
  );
}

function BuildDrawing() {
  return (
    <svg viewBox="0 0 120 90" className="h-24 w-auto" aria-hidden="true">
      <path d="M30 6H90M60 6V24" stroke={GOLD} strokeWidth="2" />
      <rect x="48" y="24" width="24" height="12" fill={GOLD} fillOpacity=".6" stroke={GOLD} strokeWidth="2" />
      <g fill={BLACK} stroke={GOLD} strokeWidth="1.8">
        <rect x="15" y="40" width="30" height="15" />
        <rect x="45" y="40" width="30" height="15" fill={GOLD} fillOpacity=".4" />
        <rect x="75" y="40" width="30" height="15" />
        <rect x="15" y="55" width="15" height="15" />
        <rect x="30" y="55" width="30" height="15" />
        <rect x="60" y="55" width="30" height="15" />
        <rect x="90" y="55" width="15" height="15" />
        <rect x="15" y="70" width="30" height="15" />
        <rect x="45" y="70" width="30" height="15" />
        <rect x="75" y="70" width="30" height="15" />
      </g>
    </svg>
  );
}

function HandoverDrawing() {
  return (
    <svg viewBox="0 0 120 90" className="h-24 w-auto" aria-hidden="true">
      <rect x="26" y="44" width="68" height="38" fill={BLACK} stroke={GOLD} strokeWidth="2.5" />
      <path d="M16 46L60 10L104 46" fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="32" y="52" width="14" height="14" fill={GOLD} fillOpacity=".5" stroke={GOLD} strokeWidth="2" />
      <rect x="74" y="52" width="14" height="14" fill={GOLD} fillOpacity=".5" stroke={GOLD} strokeWidth="2" />
      <rect x="52" y="56" width="16" height="26" fill={GOLD} />
      <circle cx="64" cy="70" r="1.6" fill={BLACK} />
    </svg>
  );
}

const steps = [
  {
    title: "Space planning",
    text: "We start with your space and your list of needs, and plan the layout before anything else.",
    Drawing: PlanDrawing,
  },
  {
    title: "Design",
    text: "We work out each part of the space in detail, taking in every requirement and concern you bring.",
    Drawing: DesignDrawing,
  },
  {
    title: "Build and install",
    text: "Our site supervisors run the work to a planned schedule, including finishes, furnishing and fixtures.",
    Drawing: BuildDrawing,
  },
  {
    title: "Handover",
    text: "The project is completed and turned over to you, ready to use.",
    Drawing: HandoverDrawing,
  },
];

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-[#0B0B0B] py-20 text-white sm:py-28">
      {/* Gold hairline on top and a soft gold glow for depth */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B301] to-transparent" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-[#F5B301]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              How a project runs, start to finish.
            </h2>
            <span className="mt-6 block h-1 w-24 rounded-full bg-[#F5B301]" aria-hidden="true" />
          </div>
          <p className="max-w-md leading-relaxed text-white/65 lg:col-span-5 lg:justify-self-end">
            Every project follows the same four steps, and we stay in touch with
            you through all of them.
          </p>
        </div>

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, text, Drawing }, i) => (
            <li
              key={title}
              className="group flex flex-col rounded-3xl border border-[#F5B301]/20 bg-[#141414] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#F5B301]/70 hover:shadow-[0_20px_40px_-20px_rgba(245,179,1,.45)] motion-reduce:transition-none"
            >
              <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-[#1D1A10]">
                <span
                  className="absolute -bottom-10 left-1/2 size-40 -translate-x-1/2 rounded-full bg-[#F5B301]/15 blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative">
                  <Drawing />
                </div>
                <span className="absolute left-4 top-4 grid size-9 place-items-center rounded-full bg-[#F5B301] font-display text-base font-semibold text-black">
                  {i + 1}
                </span>
              </div>
              <div className="px-3 pb-4 pt-5">
                <h3 className="font-display text-xl font-medium leading-tight text-white">
                  {title}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-white/65">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Closing line on a solid gold band */}
        <div className="mt-14 flex items-center gap-5 rounded-3xl bg-[#F5B301] px-6 py-8 sm:px-10 sm:py-10">
          <span className="hidden h-12 w-1.5 shrink-0 rounded-full bg-black sm:block" aria-hidden="true" />
          <p className="max-w-3xl font-display text-2xl font-medium leading-snug text-black sm:text-3xl">
            Recognizing the need is the primary condition for design.
          </p>
        </div>
      </div>
    </section>
  );
}