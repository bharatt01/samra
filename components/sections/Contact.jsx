"use client";

import { useState } from "react";
import { Mail, MapPin, MessageCircle } from "lucide-react";

// Details are from the Samra portfolio. Edit them here.
const contact = {
  phones: [
    { label: "+91 73032 25762", href: "tel:+917303225762" },
    { label: "+91 98182 66693", href: "tel:+919818266693" },
  ],
  // Assumes the first number is on WhatsApp. Change if it is not.
  whatsapp: "https://wa.me/917303225762",
  email: "samraconstructions@gmail.com",
  address:
    "A-3/314, 2nd Floor, Paschim Vihar (Opp. Jwalaheri Petrol Pump), New Delhi - 110063",
};

const services = ["Interior designing", "Renovation", "Architecture", "Collaboration"];

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";

const inputClass =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-base text-ink outline-none transition-shadow placeholder:text-ink/35 focus:border-[#F5B301] focus:ring-4 focus:ring-[#F5B301]/25";

const empty = { service: services[0], name: "", phone: "", email: "", message: "" };

// [x, width, height] of simple building blocks for the skyline along the bottom
const skyline = [
  [0, 70, 60], [70, 50, 90], [120, 80, 50], [200, 60, 105], [260, 90, 70],
  [350, 50, 95], [400, 70, 55], [470, 60, 110], [530, 80, 75], [610, 50, 100],
  [660, 90, 60], [750, 60, 95], [810, 70, 115], [880, 80, 65], [960, 50, 90],
  [1010, 90, 55], [1100, 100, 80],
];

function IconBadge({ children }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#FFF1C2] text-ink">
      {children}
    </span>
  );
}

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [error, setError] = useState("");

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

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
      setError(
        "We could not send your request. Call us or message us on WhatsApp instead."
      );
    }
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    contact.address
  )}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#FAFAF8] pb-44 pt-20 text-ink sm:pb-52 sm:pt-28"
    >
      {/* A faint gold skyline along the bottom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 120"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-28 w-full fill-[#F5B301]/15 sm:h-36"
      >
        {skyline.map(([x, w, h]) => (
          <rect key={x} x={x} y={120 - h} width={w} height={h} rx="2" />
        ))}
      </svg>

      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-14">
        {/* Left: the call to action */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Tell us what you want to build.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">
            Call us, message us on WhatsApp, or send the form. We will get back
            to you to plan a site visit.
          </p>

          <div className="mt-10 space-y-1">
            {contact.phones.map((p) => (
              <a
                key={p.href}
                href={p.href}
                className={`block w-fit font-display text-4xl font-medium tracking-tight underline decoration-[#F5B301]/0 decoration-[3px] underline-offset-[10px] transition-all hover:decoration-[#F5B301] sm:text-5xl ${focus}`}
              >
                {p.label}
              </a>
            ))}
          </div>

          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-8 inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-sm transition-colors hover:border-[#F5B301] hover:bg-[#FFF8E1] ${focus}`}
          >
            <MessageCircle size={18} aria-hidden="true" />
            Message us on WhatsApp
          </a>

          <div className="mt-10 space-y-5 border-t border-ink/10 pt-8">
            <p className="flex items-start gap-4">
              <IconBadge>
                <Mail size={18} aria-hidden="true" />
              </IconBadge>
              <a
                href={`mailto:${contact.email}`}
                className={`mt-2 break-all underline decoration-ink/25 underline-offset-4 hover:decoration-[#F5B301] ${focus}`}
              >
                {contact.email}
              </a>
            </p>
            <p className="flex items-start gap-4">
              <IconBadge>
                <MapPin size={18} aria-hidden="true" />
              </IconBadge>
              <span className="mt-2 text-ink/75">
                {contact.address}
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-1 block w-fit font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-[#F5B301] ${focus}`}
                >
                  Get directions
                </a>
              </span>
            </p>
          </div>
        </div>

        {/* Right: the form card */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,.04),0_24px_48px_-24px_rgba(0,0,0,.2)] sm:p-9">
            {status === "sent" ? (
              <div role="status" className="py-6">
                <span className="mb-5 block h-1.5 w-12 rounded-full bg-[#F5B301]" aria-hidden="true" />
                <h3 className="font-display text-3xl font-medium leading-tight">
                  Thank you{form.name ? `, ${form.name}` : ""}.
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-ink/70">
                  We have your request for {form.service.toLowerCase()} and will
                  call you on {form.phone}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(empty);
                    setStatus("idle");
                  }}
                  className={`mt-8 text-sm font-medium underline decoration-[#F5B301] decoration-2 underline-offset-[6px] ${focus}`}
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <h3 className="font-display text-2xl font-medium">
                  Request a site visit
                </h3>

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
                        <span className="block rounded-full border border-ink/15 px-4 py-2 text-sm font-medium transition-colors hover:border-[#F5B301] peer-checked:border-[#F5B301] peer-checked:bg-[#FFF1C2] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ink">
                          {s}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium">
                      Your name
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={onChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                      Phone number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={form.phone}
                      onChange={onChange}
                      placeholder="+91"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">
                    Email <span className="font-normal text-ink/50">(optional)</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={onChange}
                    className={inputClass}
                  />
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="mb-2 block text-sm font-medium">
                    About your project <span className="font-normal text-ink/50">(optional)</span>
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
                  <p role="alert" className="mt-5 rounded-xl border border-[#F5B301]/50 bg-[#FFF8E1] px-4 py-3 text-sm">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`mt-7 w-full rounded-full bg-[#F5B301] px-8 py-4 text-base font-semibold text-ink transition-colors hover:bg-[#E5A600] disabled:opacity-60 sm:w-auto ${focus}`}
                >
                  {status === "sending" ? "Sending..." : "Send request"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}