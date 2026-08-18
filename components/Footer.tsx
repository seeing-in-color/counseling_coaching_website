import Link from "next/link";
import { site, services, fullName } from "@/lib/site";
import { Icon } from "./Icon";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-forest text-sand">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sand/15">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 20h16L14 7l-3 5-2-2-5 10Z" />
                </svg>
              </span>
              <span className="font-display text-xl">{site.practiceName}</span>
            </div>
            <p className="mt-4 max-w-sm text-sand/70 leading-relaxed">
              {site.tagline}
            </p>
            <p className="mt-4 text-sm text-sand/60">
              {fullName} &middot; {site.credentialsLong}
            </p>
          </div>

          <nav aria-label="Services">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-sand/50">Services</h2>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-sand/80 transition-colors hover:text-sand">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-sand/50">Get in touch</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`} className="inline-flex items-center gap-2.5 text-sand/80 hover:text-sand">
                  <Icon name="phone" className="h-4 w-4 flex-none" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 text-sand/80 hover:text-sand">
                  <Icon name="mail" className="h-4 w-4 flex-none" /> {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sand/80">
                <Icon name="compass" className="mt-0.5 h-4 w-4 flex-none" />
                <span>
                  {site.telehealth && `Online therapy across ${site.stateLong}`}
                  {site.city && <><br />{site.city}, {site.state}</>}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-sand/15 pt-8 text-sm text-sand/55 md:flex-row md:items-center">
          <p>&copy; {year} {site.practiceName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/about" className="hover:text-sand">About</Link>
            <Link href="/faq" className="hover:text-sand">FAQ</Link>
            <Link href="/privacy" className="hover:text-sand">Privacy</Link>
            <Link href="/contact" className="hover:text-sand">Contact</Link>
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-sand/40">
          The content on this site is for general information and is not a substitute for professional mental
          health advice, diagnosis, or treatment. If you are in crisis or think you may harm yourself or others,
          call or text 988 (Suicide &amp; Crisis Lifeline) or dial 911.
        </p>
      </div>
    </footer>
  );
}
