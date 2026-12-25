
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { company, footerLinks, socials } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/20 bg-black">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Image
            src="/logo.png"
            alt={company.name}
            width={960}
            height={260}
            className="h-14 w-auto"
          />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
            Designing, renovating and building spaces that feel as good as they
            look.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-cream/70 transition-colors hover:text-gold"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-display text-lg text-gold">Services</h3>
          <ul className="mt-5 space-y-3">
            {footerLinks.services.map((item) => (
              <li key={item}>
                <Link
                  href="#services"
                  className="text-sm text-cream/60 transition-colors hover:text-gold"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-display text-lg text-gold">Company</h3>
          <ul className="mt-5 space-y-3">
            {footerLinks.company.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-cream/60 transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display text-lg text-gold">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm text-cream/60">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
              <span>{company.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="shrink-0 text-gold" />
              <a href={company.phoneHref} className="hover:text-gold">
                {company.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="shrink-0 text-gold" />
              <a href={`mailto:${company.email}`} className="hover:text-gold">
                {company.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ink-line">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 sm:flex-row">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>

          <p>{company.tagline}</p>

          <p>
            Designed & Developed by{" "}
            <a
              href="https://abhasys.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gold transition-colors hover:text-cream"
            >
              Abhasys
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
