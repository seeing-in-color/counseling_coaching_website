import type { Metadata } from "next";
import { site, fullName } from "@/lib/site";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ContactForm } from "@/components/ContactForm";
import { Eyebrow, Section, Icon, Button } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Contact & Book a Consultation",
  description: `Reach ${fullName}, ${site.credentialsLong} in ${site.city}, ${site.state}. Book a free 15-minute consultation for men's counseling, couples therapy, religious trauma, and more. Online across ${site.stateLong}.`,
  path: "/contact",
});

export default function Contact() {
  const tel = site.phone.replace(/[^0-9+]/g, "");
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <section className="bg-sand texture-grain">
        <div className="mx-auto max-w-4xl px-6 pb-14 pt-14 text-center md:pt-20">
          <Eyebrow>Get in touch</Eyebrow>
          <h1 className="h-display mt-5 text-4xl text-forest md:text-6xl">Let&apos;s talk</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            Reaching out is often the hardest part. Send a note below or book a free 15-minute
            consultation — we&apos;ll see if we&apos;re a fit, no pressure at all.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 md:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[2rem] bg-sand p-8 ring-1 ring-forest/8 md:p-10">
            <h2 className="h-display text-2xl text-forest">Send a message</h2>
            <p className="mt-2 text-stone">I typically respond within one to two business days.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside className="space-y-6">
            {site.bookingUrl && site.bookingUrl.startsWith("http") && (
              <div className="rounded-2xl bg-forest p-7 text-sand">
                <h3 className="font-display text-xl">Prefer to book directly?</h3>
                <p className="mt-2 text-sm text-sand/75">Grab a free consultation time that works for you.</p>
                <Button href={site.bookingUrl} external variant="secondary" className="mt-5 !bg-sand !text-forest ring-0 hover:!bg-sand/90">
                  Open scheduler <Icon name="arrow" className="h-4 w-4" />
                </Button>
              </div>
            )}

            <div className="rounded-2xl bg-paper p-7 ring-1 ring-forest/10">
              <h3 className="font-display text-xl text-forest">Reach me directly</h3>
              <ul className="mt-4 space-y-4 text-sm">
                <li>
                  <a href={`tel:${tel}`} className="group flex items-center gap-3 text-ink hover:text-forest">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/8 text-forest"><Icon name="phone" className="h-5 w-5" /></span>
                    <span><span className="block text-xs text-stone">Call or text</span>{site.phone}</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="group flex items-center gap-3 text-ink hover:text-forest">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/8 text-forest"><Icon name="mail" className="h-5 w-5" /></span>
                    <span><span className="block text-xs text-stone">Email</span>{site.email}</span>
                  </a>
                </li>
                <li className="flex items-center gap-3 text-ink">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/8 text-forest"><Icon name="compass" className="h-5 w-5" /></span>
                  <span><span className="block text-xs text-stone">Sessions</span>{site.telehealth ? `Online across ${site.stateLong}` : `${site.city}, ${site.state}`}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-clay/10 p-7 ring-1 ring-clay/20">
              <h3 className="font-display text-lg text-clay-600">In crisis?</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                If you&apos;re in immediate danger or thinking about harming yourself, please call or
                text <strong>988</strong> (Suicide &amp; Crisis Lifeline) or dial <strong>911</strong>.
                This site isn&apos;t monitored for emergencies.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
