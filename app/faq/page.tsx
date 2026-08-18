import type { Metadata } from "next";
import { generalFaqs, services, site } from "@/lib/site";
import { pageMeta, faqJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow, Section, Icon } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Frequently Asked Questions",
  description: `Answers about counseling with ${site.practiceName}: fees, insurance, online therapy across ${site.stateLong}, what to expect, confidentiality, and how to get started.`,
  path: "/faq",
});

// Combine general + all service FAQs for a complete FAQPage entity.
const serviceFaqs = services.flatMap((s) =>
  s.faqs.map((f) => ({ ...f, group: s.name })),
);
const allFaqs = [...generalFaqs, ...serviceFaqs.map(({ q, a }) => ({ q, a }))];

export default function FAQ() {
  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(allFaqs),
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }]),
        ]}
      />
      <section className="bg-sand texture-grain">
        <div className="mx-auto max-w-4xl px-6 pb-16 pt-14 text-center md:pt-20">
          <Eyebrow>FAQ</Eyebrow>
          <h1 className="h-display mt-5 text-4xl text-forest md:text-6xl">Questions, answered</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-stone">
            Everything you might want to know before reaching out. Don&apos;t see your question?{" "}
            <a href="/contact" className="font-medium text-clay-600 underline underline-offset-4">Just ask.</a>
          </p>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className="h-display text-2xl text-forest md:text-3xl">The essentials</h2>
          <div className="mt-6 divide-y divide-forest/10">
            {generalFaqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg text-forest">
                  {f.q}
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-forest/8 transition-transform group-open:rotate-45">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-stone">{f.a}</p>
              </details>
            ))}
          </div>

          <h2 className="h-display mt-16 text-2xl text-forest md:text-3xl">By specialty</h2>
          <div className="mt-6 divide-y divide-forest/10">
            {serviceFaqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <span>
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-clay-600">{f.group}</span>
                    <span className="font-display text-lg text-forest">{f.q}</span>
                  </span>
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-forest/8 transition-transform group-open:rotate-45">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-stone">{f.a}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-3xl rounded-[2rem] bg-forest px-8 py-12 text-center text-sand">
          <h2 className="h-display text-2xl md:text-3xl">Still have a question?</h2>
          <p className="mx-auto mt-3 max-w-lg text-sand/75">I&apos;m happy to answer anything before you decide. No pressure.</p>
          <div className="mt-7 flex justify-center">
            <Button href="/contact" variant="secondary" className="!bg-sand !text-forest ring-0 hover:!bg-sand/90">
              Get in touch <Icon name="arrow" className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
