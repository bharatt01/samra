"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { navLinks, company } from "@/data/site";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-gold/15 bg-ink/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container-x flex h-20 items-center justify-between">
        <Link href="#home" aria-label={`${company.name} home`} onClick={() => setOpen(false)}>
          <Image
            src="/logo.png"
            alt={company.name}
            width={960}
            height={260}
            priority
            className="h-12 w-auto sm:h-14"
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-cream/80 transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={company.phoneHref}
            className="flex items-center gap-2 text-sm text-cream/80 hover:text-gold"
          >
            <Phone size={16} className="text-gold" />
            {company.phone}
          </a>
          <Button href="#contact" className="!py-2.5">
            Get a Quote
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="rounded-md p-2 text-gold lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="h-[calc(100vh-5rem)] overflow-y-auto bg-ink lg:hidden">
          <ul className="container-x flex flex-col gap-1 py-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-ink-line py-4 font-display text-xl text-cream hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-6">
              <Button href="#contact" onClick={() => setOpen(false)} className="w-full">
                Get a Free Quote
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
