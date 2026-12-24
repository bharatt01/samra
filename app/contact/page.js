"use client";

// app/contact/page.jsx
// One self-contained page. Phone, email, address and WhatsApp come from `company` in data/site.js,
// and the "what happens next" steps from `process`. The form posts to /api/contact.

import { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { company, process } from "@/data/site";
import VisitingCard from "@/components/sections/VisitingCard";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B301]";

const services = ["Interior designing", "Renovation", "Architecture", "Collaboration"];

const inputClass =
  "w-full rounded-xl border border-white/15 bg-[#0B0B0B] px-4 py-3 text-base text-white outline-none transition-shadow placeholder:text-white/35 focus:border-[#F5B301] focus:ring-4 focus:ring-[#F5B301]/20";

const empty = { service: services[0], name: "", phone: "", email: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [error, setError] = useState("");

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(form.phone.trim())) {
      setError("Enter a phone number with 10 to 15 digits.");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error("request failed");
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("We could not send your request. Please call us or message us on WhatsApp instead.");
    }
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`;
  const mapEmbed = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.64276688994!2d77.1027014!3d28.6704132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03887aaaaaab%3A0xfe36369ed06349c5!2sSamra%20Constructions!5e0!3m2!1sen!2sin!4v1798126391958!5m2!1sen!2sin`;

  const tiles = [
    { icon: Phone, label: "Call us", value: company.phone, href: company.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: company.whatsappHref, external: true },
    { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
    { icon: MapPin, label: "Visit us", value: company.address, href: mapsUrl, external: true },
  ];

  return (
    <main className="bg-[#0B0B0B] text-white">
      {/* ---------- Header ---------- */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B301] to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-40 -top-32 size-[34rem] rounded-full bg-[#F5B301]/10 blur-3xl" aria-hidden="true" />
        <div className="container-x relative pb-14 pt-36 sm:pt-40">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#F5B301]/40 px-4 py-1.5 text-sm text-[#F5B301]">
            <span className="size-1.5 rounded-full bg-[#F5B301]" aria-hidden="true" />
            Contact
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Tell us what you want to build.
          </h1>
          <span className="mt-6 block h-1 w-24 rounded-full bg-[#F5B301]" aria-hidden="true" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Call us, message us on WhatsApp, or send the form. We will get back to you to plan a site visit.
          </p>
        </div>
      </section>
<VisitingCard front="/images/front_576px.webp" back="/images/back.png" />
      {/* ---------- Details + form ---------- */}
      <section className="container-x grid gap-10 pb-20 lg:grid-cols-12 lg:gap-12 lg:pb-28">
        <ul className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {tiles.map((t) => {
            const Icon = t.icon;
            return (
              <li key={t.label}>
                <a
                  href={t.href}
                  {...(t.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`group flex h-full items-start gap-4 rounded-3xl border border-[#F5B301]/20 bg-[#141414] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5B301]/70 hover:shadow-[0_20px_40px_-22px_rgba(245,179,1,.45)] motion-reduce:transition-none ${focus}`}
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#F5B301] text-black">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-[#F5B301]">{t.label}</span>
                    <span className="mt-0.5 block break-words font-display text-lg font-medium leading-snug">{t.value}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="lg:col-span-7">
          <div className="relative rounded-[2rem] border border-[#F5B301]/25 bg-[#141414] p-6 shadow-[0_40px_70px_-40px_rgba(245,179,1,.35)] sm:p-10">
            {status === "sent" ? (
              <div role="status" className="py-8">
                <span className="mb-5 block h-1.5 w-12 rounded-full bg-[#F5B301]" aria-hidden="true" />
                <h2 className="font-display text-3xl font-medium leading-tight sm:text-4xl">
                  Thank you{form.name ? `, ${form.name}` : ""}.
                </h2>
                <p className="mt-4 max-w-md leading-relaxed text-white/70">
                  We have your request for {form.service.toLowerCase()} and will call you on {form.phone}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(empty);
                    setStatus("idle");
                  }}
                  className={`mt-8 text-sm font-semibold text-[#F5B301] underline decoration-[#F5B301]/50 decoration-2 underline-offset-[6px] hover:decoration-[#F5B301] ${focus}`}
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <h2 className="font-display text-2xl font-medium sm:text-3xl">Request a site visit</h2>

                <fieldset className="mt-6">
                  <legend className="text-sm font-medium">What do you need?</legend>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {services.map((s) => (
                      <label key={s} className="cursor-pointer">
                        <input
                          type="radio"
                          name="service"
                          value={s}
                          checked={form.service === s}
                          onChange={onChange}
                          className="peer sr-only"
                        />
                        <span className="block rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:border-[#F5B301]/70 peer-checked:border-[#F5B301] peer-checked:bg-[#F5B301] peer-checked:text-black peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[#F5B301]">
                          {s}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium">Your name</label>
                    <input id="name" name="name" required autoComplete="name" value={form.name} onChange={onChange} className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium">Phone number</label>
                    <input id="phone" name="phone" type="tel" required autoComplete="tel" value={form.phone} onChange={onChange} placeholder="+91" className={inputClass} />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">
                    Email <span className="font-normal text-white/45">(optional)</span>
                  </label>
                  <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} className={inputClass} />
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="mb-2 block text-sm font-medium">
                    About your project <span className="font-normal text-white/45">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={onChange}
                    placeholder="Where it is, how big it is, and when you want to start"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {error && (
                  <p role="alert" className="mt-5 rounded-xl border border-[#F5B301]/50 bg-[#F5B301]/10 px-4 py-3 text-sm text-[#FFE08A]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`mt-7 w-full rounded-full bg-[#F5B301] px-8 py-4 text-base font-semibold text-black transition-colors hover:bg-white disabled:opacity-60 sm:w-auto ${focus}`}
                >
                  {status === "sending" ? "Sending..." : "Send request"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Map ---------- */}
      <section className="container-x pb-20 sm:pb-28">
        <div className="relative overflow-hidden rounded-[2rem] ring-1 ring-[#F5B301]/25">
          <iframe
            title="Map showing our office"
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[22rem] w-full grayscale transition-[filter] duration-500 hover:grayscale-0 sm:h-[28rem]"
          />
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#F5B301] px-5 py-3 text-sm font-semibold text-black shadow-lg transition-colors hover:bg-white ${focus}`}
          >
            <MapPin size={16} aria-hidden="true" />
            Get directions
          </a>
        </div>
      </section>

      {/* ---------- What happens next ---------- */}
      <section className="bg-[#F5B301] text-black">
        <div className="container-x py-16 sm:py-20">
          <h2 className="max-w-2xl font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            What happens after you get in touch.
          </h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((s) => (
              <li key={s.step} className="border-t-2 border-black pt-4">
                <p className="font-display text-sm font-semibold text-black/60">{s.step}</p>
                <h3 className="mt-2 font-display text-2xl font-medium leading-tight">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-black/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Closing links ---------- */}
      <section className="py-16 sm:py-20">
        <div className="container-x flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg font-display text-2xl font-medium leading-snug sm:text-3xl">
            Not ready to talk yet? Have a look at what we have built.
          </p>
          <div className="flex gap-3">
            <Link
              href="/projects"
              className={`inline-flex rounded-full border-2 border-[#F5B301]/60 px-6 py-3 text-sm font-semibold text-[#F5B301] transition-colors hover:bg-[#F5B301] hover:text-black ${focus}`}
            >
              Projects
            </Link>
            <Link
              href="/gallery"
              className={`inline-flex rounded-full border-2 border-[#F5B301]/60 px-6 py-3 text-sm font-semibold text-[#F5B301] transition-colors hover:bg-[#F5B301] hover:text-black ${focus}`}
            >
              Gallery
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}