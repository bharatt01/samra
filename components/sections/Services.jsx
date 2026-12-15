import Image from "next/image";
import Link from "next/link";

const GOLD = "#F5B301";

const focusOnDark =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B301]";
const focusOnGold =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black";

/* ---------- Content (from the Samra portfolio) ---------- */

const rooms = [
  {
    title: "Drawing room",
    text: "Contemporary furniture and a layout that leaves a lasting impression on your guests.",
    image: "/images/room-drawing.jpg",
    alt: "Curved cream sofa and gold leaf wall mural in a drawing room",
  },
  {
    title: "Dining room",
    text: "Contemporary or ethnic styling, with furniture and décor that make every meal memorable.",
    image: "/images/room-dining.jpg",
    alt: "Dining room with a white table, chandelier and mosaic wall",
  },
  {
    title: "Bedroom",
    text: "Comfortable, relaxing bedrooms with modern furniture, curtains and finishes.",
    image: "/images/room-bedroom.jpg",
    alt: "Bedroom with a padded headboard and a wall mural",
  },
  {
    title: "Bathroom",
    text: "Practical bathrooms with a touch of luxury, from tiling to glass and fittings.",
    image: "/images/room-bathroom.jpg",
    alt: "Bathroom with black and white tiles and a glass shower",
  },
  {
    title: "Terrace and landscape",
    text: "Terraces and gardens designed as spaces you actually enjoy using.",
    image: "/images/room-terrace.jpg",
    alt: "Terrace corner with a stone wall and a lit water fountain",
  },
  {
    title: "Facade and exterior",
    text: "A facelift for your property's exterior, made to look good for years to come.",
    image: "/images/room-facade.jpg",
    alt: "Building facade with wood cladding and decorative balcony railings",
  },
];

const renovationPoints = [
  "Home renovation",
  "Office renovation",
  "Interior design alongside the renovation",
  "Coordination with architects, builders and contractors",
];

const architecturePoints = [
  "Space planning and structural design",
  "Build and installation",
  "Finishes, furnishing and fixtures",
  "Scheduling and design management",
  "Procurement and project turnover",
];

const collaborationSteps = [
  "Study the project",
  "Prepare the legal documents",
  "Plan and design every part of the property",
  "Get permissions from the authorities",
];

/* ---------- Small shared pieces ---------- */

function ServiceTitle({ title, tagline, onGold = false }) {
  return (
    <div className="flex items-start gap-4">
      <span
        aria-hidden="true"
        className={`mt-3 size-3 shrink-0 rounded-sm sm:mt-4 ${onGold ? "bg-black" : "bg-[#F5B301]"}`}
      />
      <div>
        <h3 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
          {title}
        </h3>
        <p className={`mt-1 text-sm ${onGold ? "text-black/65" : "text-white/55"}`}>
          {tagline}
        </p>
      </div>
    </div>
  );
}

function PointList({ points }) {
  return (
    <ul className="mt-6 space-y-2.5 text-[0.95rem] text-white/85">
      {points.map((point) => (
        <li
          key={point}
          className="flex items-baseline gap-3 before:size-1.5 before:shrink-0 before:rounded-full before:bg-[#F5B301]"
        >
          {point}
        </li>
      ))}
    </ul>
  );
}

function QuoteLink({ service, onGold = false }) {
  return (
    <Link
      href="#contact"
      className={`mt-8 inline-block text-sm font-semibold underline decoration-2 underline-offset-[6px] transition-all ${
        onGold
          ? `text-black decoration-black/50 hover:decoration-black ${focusOnGold}`
          : `text-[#F5B301] decoration-[#F5B301]/40 hover:decoration-[#F5B301] ${focusOnDark}`
      }`}
    >
      Get a quote for {service}
    </Link>
  );
}

/* ---------- Section ---------- */

export default function Services() {
  return (
    <section id="services" className="bg-[#0B0B0B] text-white">
      {/* Intro */}
      <div className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -left-40 -top-40 size-[30rem] rounded-full bg-[#F5B301]/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative pt-20 sm:pt-28">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                From a single room to a whole building.
              </h2>
              <span className="mt-6 block h-1 w-24 rounded-full bg-[#F5B301]" aria-hidden="true" />
            </div>
            <p className="max-w-md leading-relaxed text-white/65 lg:col-span-5 lg:justify-self-end">
              Our team handles coordination, site supervision, scheduling and
              installation, so you deal with one team from start to finish.
            </p>
          </div>
        </div>
      </div>

      {/* 1. Interior designing: photos lead */}
      <div className="container-x pb-20 pt-14 sm:pb-28 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <ServiceTitle title="Interior designing" tagline="Residential and commercial" />
              <p className="mt-6 max-w-sm leading-relaxed text-white/65">
                Every project starts with space planning and a clear list of
                what you need. From there we design interiors that suit the way
                you live or run your business.
              </p>
              <QuoteLink service="interior designing" />
            </div>
          </div>

          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-x-8 lg:col-span-8">
            {rooms.map((room, i) => (
              <li key={room.title} className={i % 2 === 1 ? "sm:mt-14" : ""}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#1A1A1A] ring-1 ring-[#F5B301]/20">
                  <Image
                    src={room.image}
                    alt={room.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <h4 className="mt-4 font-display text-xl font-medium">{room.title}</h4>
                <p className="mt-1 max-w-xs text-sm leading-relaxed text-white/60">
                  {room.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 2. Renovation */}
      <div className="bg-[#141414] py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ServiceTitle title="Renovation" tagline="Homes and offices" />
            <p className="mt-6 max-w-md leading-relaxed text-white/65">
              We work with architects, builders and contractors so every
              renovation is planned properly and finished to a high standard.
              Interior design is part of the job, which helps you avoid common
              mistakes and costly rework.
            </p>
            <PointList points={renovationPoints} />
            <QuoteLink service="renovation" />
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 h-2/3 w-2/3 rounded-3xl bg-[#F5B301] sm:-right-6 sm:-top-6"
            />
            <div className="relative ml-auto aspect-[4/3] w-4/5 overflow-hidden rounded-2xl">
              <Image
                src="/images/renovation.jpg"
                alt="Renovated terrace room with timber beams and yellow textured walls"
                fill
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="object-cover"
              />
            </div>
            <div className="relative -mt-12 aspect-[4/3] w-4/5 overflow-hidden rounded-2xl border-8 border-[#141414] sm:-mt-20">
              <Image
                src="/images/renovation-2.jpg"
                alt="Renovated living room with grey sofas and a chandelier"
                fill
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Architecture */}
      <div className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <div className="relative mx-4 sm:mx-6 lg:col-span-5 lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 h-3/4 w-3/4 rounded-3xl bg-[#F5B301] sm:-bottom-6 sm:-left-6"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/services/architecture.jpg"
                alt="Apartment building seen from below in black and white"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ServiceTitle title="Architecture" tagline="Design consultancy and developers" />
            <p className="mt-6 max-w-md leading-relaxed text-white/65">
              We design the structure and the interiors together as one
              package, so you deal with a single team from the first plan to
              project turnover.
            </p>
            <PointList points={architecturePoints} />
            <QuoteLink service="architecture" />
          </div>
        </div>
      </div>

      {/* 4. Collaboration: a real sequence, so the steps are numbered. Solid gold band. */}
      <div className="bg-[#F5B301] py-20 text-black sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ServiceTitle title="Collaboration" tagline="Joint development projects" onGold />
            <p className="mt-6 max-w-md leading-relaxed text-black/75">
              For partners who want to develop a property with us. We handle the
              project from the first study through to completion.
            </p>
            <QuoteLink service="a joint project" onGold />
          </div>

          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {collaborationSteps.map((step, i) => (
              <li key={step} className="border-t-2 border-black pt-4">
                <p className="font-display text-sm font-semibold text-black/65">
                  Step {i + 1}
                </p>
                <p className="mt-2 font-display text-xl font-medium leading-snug">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}