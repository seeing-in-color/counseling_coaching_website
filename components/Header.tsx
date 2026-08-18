"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { site, services } from "@/lib/site";
import { Button } from "./ui";

const nav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Approach", href: "/approach" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/85 backdrop-blur-md shadow-[0_1px_0_rgba(31,61,52,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-2.5" aria-label={`${site.practiceName} home`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-paper">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 20h16L14 7l-3 5-2-2-5 10Z" />
            </svg>
          </span>
          <span className="font-display text-lg leading-none tracking-tight text-ink">
            {site.practiceName}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`link-underline text-sm font-medium transition-colors ${
                  active ? "text-forest" : "text-ink/70 hover:text-forest"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button href="/contact" variant="primary" className="px-5 py-2.5">
            Book a consult
          </Button>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg text-forest md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-forest/10 bg-paper md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid gap-1">
              <span className="px-3 pt-2 text-xs font-semibold uppercase tracking-wider text-stone">Services</span>
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-lg px-3 py-2 text-sm text-ink/70 hover:bg-forest/5 hover:text-forest">
                  {s.name}
                </Link>
              ))}
            </div>
            <Button href="/contact" variant="primary" className="mt-4">
              Book a consult
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
