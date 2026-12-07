import Image from "next/image";
import Link from "next/link";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8431D]";

const duties = ["Coordination", "Site supervision", "Scheduling", "Installation"];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 text-ink sm:py-28">
      <div className="container-x">
        <h2 className="max-w-4xl font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          Your space should not only fit your lifestyle. It should inspire you
          every day.
        </h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Photos */}
          <div className="grid gap-4 sm:grid-cols-12 lg:col-span-7">
            <div className="relative aspect-[4/3] sm:col-span-8">
              <Image
                src="/images/about/about-facade.jpg"
                alt="Three-storey house facade with wood cladding, lit at dusk"
                fill
                sizes="(min-width: 1024px) 38vw, (min-width: 640px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] sm:col-span-4 sm:self-end">
              <Image
                src="/images/about/about-salon.jpg"
                alt="Salon interior with a chandelier, gold wall panels and round mirrors"
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-5">
            <div className="max-w-md space-y-5 leading-relaxed text-ink/75">
              <p>
                We are a full-service interior design firm. We listen closely to
                what you want from your space, then design it around your life
                and your values.
              </p>
              <p>
                A good design also needs the practical work behind it. Our own
                architects, interior designers and site supervisors handle that
                work, so the process stays calm and you can enjoy watching your
                space come together.
              </p>
            </div>

            <p className="mt-10 font-display text-lg font-medium">
              What our team takes care of
            </p>
            <ul className="mt-3 max-w-md border-t border-ink/20">
              {duties.map((duty) => (
                <li
                  key={duty}
                  className="flex items-center gap-4 border-b border-ink/20 py-3.5"
                >
                  <span aria-hidden="true" className="size-2 shrink-0 bg-[#FDB022]" />
                  {duty}
                </li>
              ))}
            </ul>

            <Link
              href="#contact"
              className={`mt-9 inline-block text-sm font-medium text-ink underline decoration-[#C8431D]/60 underline-offset-[6px] transition-colors hover:decoration-[#C8431D] ${focus}`}
            >
              Talk to our team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}