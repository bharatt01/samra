"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { navLinks, company } from "@/data/site";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // "/" only matches the home page; other tabs also match their sub-pages (/services/interior)
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the page changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    const lock = open ? "hidden" : "";
    document.documentElement.style.overflow = lock;
    document.body.style.overflow = lock;
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape, or when the screen grows to desktop width
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-white/90 backdrop-blur-lg transition-shadow duration-300 ${
          scrolled || open ? "shadow-[0_10px_30px_-18px_rgba(0,0,0,.3)]" : ""
        }`}
      >
        <div className="h-1 bg-gold" aria-hidden="true" />
        <nav
          className="container-x flex h-16 items-center justify-between gap-4 sm:h-20"
          aria-label="Main"
        >
          <Link
            href="/"
            aria-label={`${company.name} home`}
            className={`shrink-0 rounded-md ${focus}`}
          >
            <Image
              src="/logo.png"
              alt={company.name}
              width={960}
              height={260}
              priority
              className="h-10 w-auto sm:h-12"
            />
          </Link>

          {/* Desktop tabs: each one is its own page */}
          <ul className="hidden items-center gap-1 rounded-full bg-ink/[0.05] p-1 lg:flex">
            {navLinks.map((link) => {
              const current = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    className={`block rounded-full px-4 py-2 text-sm font-medium transition-colors motion-reduce:transition-none ${focus} ${
                      current
                        ? "bg-gold text-ink shadow-sm"
                        : "text-ink/70 hover:bg-white hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={company.phoneHref}
              className={`hidden items-center gap-2.5 rounded-full py-1 pr-2 text-sm font-medium text-ink xl:flex ${focus}`}
            >
              <span className="grid size-9 place-items-center rounded-full bg-gold/20">
                <Phone size={16} aria-hidden="true" />
              </span>
              {company.phone}
            </a>

            <Link
              href="/contact"
              className={`hidden rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold hover:text-ink lg:inline-block ${focus}`}
            >
              Get a Quote
            </Link>

            {/* Mobile: quick call + hamburger */}
            <a
              href={company.phoneHref}
              aria-label={`Call ${company.name}`}
              className={`grid size-11 place-items-center rounded-full bg-gold text-ink lg:hidden ${focus}`}
            >
              <Phone size={20} aria-hidden="true" />
            </a>
            <button
              type="button"
              className={`grid size-11 place-items-center rounded-full border border-ink/20 bg-white text-ink transition-colors hover:border-gold lg:hidden ${focus}`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu sits outside the header: the header's backdrop-blur would trap a fixed child */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[4.25rem] z-40 overflow-y-auto overscroll-contain bg-white sm:top-[5.25rem] lg:hidden"
        >
          <ul
            className="container-x flex min-h-full flex-col py-4 pb-[max(2rem,env(safe-area-inset-bottom))]"
            onClick={() => setOpen(false)}
          >
            {navLinks.map((link) => {
              const current = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    className={`flex items-center justify-between border-b border-ink/10 py-5 font-display text-3xl font-medium tracking-tight ${
                      current ? "text-ink" : "text-ink/65"
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span
                        className={`h-8 w-1.5 rounded-full ${current ? "bg-gold" : "bg-transparent"}`}
                        aria-hidden="true"
                      />
                      {link.label}
                    </span>
                    <ArrowUpRight size={22} className="text-ink/35" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}

            <li className="mt-auto pt-8">
              <Link
                href="/contact"
                className="block rounded-full bg-gold px-6 py-4 text-center text-base font-semibold text-ink"
              >
                Get a Free Quote
              </Link>
              <a
                href={company.phoneHref}
                className="mt-4 flex items-center justify-center gap-2 py-2 text-ink/75"
              >
                <Phone size={18} aria-hidden="true" />
                {company.phone}
              </a>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}