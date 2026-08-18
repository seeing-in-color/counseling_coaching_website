import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, getService, site, fullName } from "@/lib/site";
import { pageMeta, serviceJsonLd, faqJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow, Section, CheckItem, Icon } from "@/components/ui";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({
    title: `${s.seoTitle} in ${site.city}, ${site.state}`,
    description: `${s.summary} ${fullName}, ${site.credentialsLong} — online across ${site.stateLong}.`,
    path: `/services/${s.slug}`,
    keywords: [s.keyword, `${s.keyword} ${site.city}`, `${s.keyword} near me`, s.name.toLowerCase()],
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(s.slug)!,
          faqJsonLd(s.faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: s.name, path: `/services/${s.slug}` },
          ]),
        ]}
      />

      {/* HERO */}
      <section className="bg-sand texture-grain">
        <div className="mx-auto max-w-4xl px-6 pb-14 pt-12 md:pt-16">
          <nav className="flex items-center gap-2 text-sm text-stone" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-forest">Home</Link>
            <span aria-hidden>/</span>
            <Link href="/services" className="hover:text-forest">Services</Link>
            <span aria-hidden>/</span>
            <span className="text-forest">{s.name}</span>
          </nav>
          <div className="mt-8 flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest text-sand">
              <Icon name={s.icon} className="h-7 w-7" />
            </span>
            <Eyebrow>{s.keyword}</Eyebrow>
          </div>
          <h1 className="h-display mt-6 text-4xl text-forest md:text-5xl">{s.seoTitle}</h1>
          {/* Quotable "for who" line — great for AI answer extraction */}
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-forest-600">
            <strong className="font-semibold">Who it&apos;s for:</strong> {s.forWho}
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone">{s.intro}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/contact">
              Book a free consult <Icon name="arrow" className="h-4 w-4" />
            </Button>
            <Button href="/services" variant="secondary">All services</Button>
          </div>
        </div>
      </section>

      {/* SIGNS + APPROACH */}
      <Section>
        <div className="grid gap-14 md:grid-cols-2">
          <div>
            <h2 className="h-display text-2xl text-forest md:text-3xl">You might be here if&hellip;</h2>
            <ul className="mt-7 space-y-4">
              {s.signs.map((sign) => (
                <CheckItem key={sign}>{sign}</CheckItem>
              ))}
            </ul>
            <p className="mt-7 rounded-2xl bg-sand p-5 text-stone ring-1 ring-forest/8">
              Recognize yourself in a few of these? That&apos;s reason enough to reach out. You
              don&apos;t need a diagnosis or a crisis to deserve support.
            </p>
          </div>
          <div>
            <h2 className="h-display text-2xl text-forest md:text-3xl">How we&apos;ll work on it</h2>
            <ul className="mt-7 space-y-5">
              {s.approach.map((a, i) => (
                <li key={a} className="flex gap-4">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-forest text-sm font-semibold text-sand">
                    {i + 1}
                  </span>
                  <p className="pt-1 leading-relaxed text-stone">{a}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* OUTCOMES */}
      <div className="bg-forest text-sand">
        <Section>
          <div className="max-w-2xl">
            <Eyebrow>Where this leads</Eyebrow>
            <h2 className="h-display mt-5 text-3xl md:text-4xl">What tends to shift</h2>
            <p className="mt-4 text-sand/70">
              Everyone&apos;s path is different, but over time clients doing this work often move toward:
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {s.outcomes.map((o) => (
              <div key={o} className="flex items-start gap-3 rounded-2xl bg-sand/5 p-5 ring-1 ring-sand/10">
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-sand/15">
                  <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <p className="leading-relaxed text-sand/85">{o}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* SERVICE FAQ */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="h-display mt-5 text-3xl text-forest md:text-4xl">
              About {s.name.toLowerCase()}
            </h2>
          </div>
          <div className="divide-y divide-forest/10">
            {s.faqs.map((f) => (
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
        </div>
      </Section>

      {/* RELATED */}
      <div className="bg-sand texture-grain">
        <Section>
          <h2 className="h-display text-2xl text-forest md:text-3xl">Related ways I help</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/services/${r.slug}`}
                className="group rounded-2xl bg-paper p-6 ring-1 ring-forest/8 transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest/8 text-forest">
                  <Icon name={r.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-lg text-forest">{r.name}</h3>
                <p className="mt-2 text-sm text-stone">{r.summary}</p>
              </Link>
            ))}
          </div>
        </Section>
      </div>

      {/* CTA */}
      <Section>
        <div className="rounded-[2rem] bg-forest px-8 py-14 text-center text-sand md:py-16">
          <h2 className="h-display text-3xl md:text-4xl">Ready when you are.</h2>
          <p className="mx-auto mt-4 max-w-xl text-sand/75">
            Reach out for a free consultation and let&apos;s talk about {s.name.toLowerCase()}.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/contact" variant="secondary" className="!bg-sand !text-forest ring-0 hover:!bg-sand/90">
              Book a free consult <Icon name="arrow" className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
