"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { navLinks, company } from "@/data/site";

// Uses company.phones (two numbers) from data/site.js; falls back to the single number.
const phones = company.phones?.length
  ? company.phones
  : [{ label: company.phone, href: company.phoneHref }];

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B301]";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [headerH, setHeaderH] = useState(0);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  // "/" only matches the home page; other tabs also match their sub-pages (/services/interior)
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Measure the real header height so the mobile menu always starts exactly below it,
  // on every screen size, instead of relying on fixed numbers.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const update = () => setHeaderH(el.getBoundingClientRect().height);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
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

  // Escape closes (and returns focus to the menu button); also close if the screen grows to desktop width
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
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
      <style>{`
        @keyframes nav-menu-in { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }
        .nav-menu-in { animation: nav-menu-in .2s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .nav-menu-in { animation: none; } }
      `}</style>

      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 border-b border-[#F5B301]/20 bg-black/95 backdrop-blur-lg transition-shadow duration-300 ${
          scrolled || open ? "shadow-[0_10px_30px_-18px_rgba(0,0,0,.9)]" : ""
        }`}
      >
        <div className="h-1 bg-[#F5B301]" aria-hidden="true" />
        <nav
          className="container-x flex h-16 items-center justify-between gap-3 sm:h-20 sm:gap-4"
          aria-label="Main"
        >
          <Link
            href="/"
            aria-label={`${company.name} home`}
            className={`min-w-0 shrink rounded-md ${focus}`}
          >
            <Image
              src="/logo.png"
              alt={company.name}
              width={960}
              height={260}
              priority
              className="h-9 w-auto max-w-full sm:h-12"
            />
          </Link>

          {/* Desktop tabs: each one is its own page */}
          <ul className="hidden items-center gap-1 rounded-full bg-white/10 p-1 lg:flex">
            {navLinks.map((link) => {
              const current = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    className={`block rounded-full px-3 py-2 text-sm font-medium transition-colors motion-reduce:transition-none xl:px-4 ${focus} ${
                      current
                        ? "bg-[#F5B301] text-black shadow-sm"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-3 xl:flex">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F5B301]/20 text-[#F5B301]">
                <Phone size={16} aria-hidden="true" />
              </span>
              <ul className="text-sm font-medium leading-tight text-white">
                {phones.map((p) => (
                  <li key={p.href}>
                    <a
                      href={p.href}
                      className={`block whitespace-nowrap rounded py-0.5 transition-colors hover:text-[#F5B301] ${focus}`}
                    >
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/contact"
              className={`hidden rounded-full bg-[#F5B301] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-white lg:inline-block ${focus}`}
            >
              Get a Quote
            </Link>

            {/* Mobile and tablet: quick call + hamburger (44px touch targets) */}
            <a
              href={phones[0].href}
              aria-label={`Call ${phones[0].label}`}
              className={`grid size-11 touch-manipulation place-items-center rounded-full bg-[#F5B301] text-black active:scale-95 lg:hidden ${focus}`}
            >
              <Phone size={20} aria-hidden="true" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className={`grid size-11 touch-manipulation place-items-center rounded-full border border-[#F5B301]/60 bg-black text-[#F5B301] transition-colors hover:bg-[#F5B301] hover:text-black active:scale-95 lg:hidden ${focus}`}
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

      {/* Mobile menu sits outside the header: the header's backdrop-blur would trap a fixed child.
          Its top edge is the measured header height; the rem values are only the first-paint fallback. */}
      {open && (
        <div
          id="mobile-menu"
          style={headerH ? { top: headerH } : undefined}
          className="nav-menu-in fixed inset-x-0 bottom-0 top-[4.25rem] z-40 overflow-y-auto overscroll-contain bg-black sm:top-[5.25rem] lg:hidden"
        >
          <div className="container-x min-h-full">
            <ul
              className="mx-auto flex min-h-full w-full max-w-xl flex-col py-3 pb-[max(2rem,env(safe-area-inset-bottom))] sm:py-6"
              onClick={() => setOpen(false)}
            >
              {navLinks.map((link) => {
                const current = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={current ? "page" : undefined}
                      className={`flex touch-manipulation items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-medium tracking-tight transition-colors active:bg-[#F5B301]/10 min-[400px]:py-5 min-[400px]:text-3xl ${
                        current ? "text-white" : "text-white/65"
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span
                          className={`h-7 w-1.5 rounded-full ${current ? "bg-[#F5B301]" : "bg-transparent"}`}
                          aria-hidden="true"
                        />
                        {link.label}
                      </span>
                      <ArrowUpRight size={22} className="shrink-0 text-white/35" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}

              <li className="mt-auto pt-8">
                <Link
                  href="/contact"
                  className="block touch-manipulation rounded-full bg-[#F5B301] px-6 py-4 text-center text-base font-semibold text-black active:scale-[0.99]"
                >
                  Get a Free Quote
                </Link>
                <div className="mt-4 grid gap-3">
                  {phones.map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      className="flex touch-manipulation items-center justify-center gap-2 rounded-full border border-[#F5B301]/40 px-6 py-3.5 text-white/90 transition-colors active:bg-[#F5B301]/10"
                    >
                      <Phone size={18} className="text-[#F5B301]" aria-hidden="true" />
                      {p.label}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
}