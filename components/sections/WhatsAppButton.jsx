import { company } from "@/data/site";

// A round WhatsApp button fixed to the bottom-right corner of every page.
// The number comes from company.whatsappHref in data/site.js (https://wa.me/91XXXXXXXXXX).

const MESSAGE = "Hello Samra Constructions, I would like to know more about your services."; // EDIT

const href = `${company.whatsappHref}${company.whatsappHref.includes("?") ? "&" : "?"}text=${encodeURIComponent(MESSAGE)}`;

export default function WhatsAppButton() {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="group fixed z-30 bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] flex items-center focus-visible:outline-none"
    >
      {/* Label: appears on hover or keyboard focus (desktop) */}
      <span
        className="pointer-events-none mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-black px-4 py-2 text-sm font-semibold text-white opacity-0 shadow-lg ring-1 ring-[#F5B301]/40 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none sm:block"
        aria-hidden="true"
      >
        Chat on WhatsApp
      </span>

      <span className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,.7)] transition-transform duration-200 group-hover:scale-110 group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-[#F5B301] motion-reduce:transition-none sm:size-16">
        {/* Soft pulse to draw the eye; switched off for reduced motion */}
        <span
          className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/50 motion-reduce:animate-none"
          aria-hidden="true"
        />
        <svg viewBox="0 0 24 24" className="size-8 fill-current sm:size-9" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.4-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.2Z"
          />
        </svg>
      </span>
    </a>
  );
}