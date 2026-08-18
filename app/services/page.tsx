import Link from "next/link";
import type { Metadata } from "next";
import { services, site, fullName } from "@/lib/site";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow, Section, Icon } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Services & Specialties",
  description: `Counseling services with ${fullName}, ${site.credentialsLong} in ${site.city}, ${site.state}: men's counseling, religious trauma therapy, couples counseling, business partner conflict, and assertiveness training.`,
  path: "/services",
  keywords: services.map((s) => s.keyword),
});

export default function ServicesIndex() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <section className="bg-sand texture-grain">
        <div className="mx-auto max-w-4xl px-6 pb-16 pt-14 text-center md:pt-20">
          <Eyebrow>Specialties</Eyebrow>
          <h1 className="h-display mt-5 text-4xl text-forest md:text-6xl">
            Ways I can help you
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            I focus on a handful of areas where I can do genuinely deep work. If what&apos;s
            weighing on you is here, you&apos;re in the right place — and if you&apos;re not sure,
            reach out and we&apos;ll figure it out together.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex flex-col rounded-[1.5rem] bg-sand p-8 ring-1 ring-forest/8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-forest/20 md:flex-row md:gap-6"
            >
              <span className="flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-forest text-sand">
                <Icon name={s.icon} className="h-7 w-7" />
              </span>
              <div className="mt-5 md:mt-0">
                <h2 className="font-display text-2xl text-forest">{s.name}</h2>
                <p className="mt-2 leading-relaxed text-stone">{s.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-clay-600">
                  Read more
                  <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-14 rounded-[2rem] bg-forest px-8 py-14 text-center text-sand">
          <h2 className="h-display text-2xl md:text-3xl">Don&apos;t see your exact situation?</h2>
          <p className="mx-auto mt-4 max-w-xl text-sand/75">
            These specialties overlap and rarely come one at a time. If any of this resonates,
            let&apos;s talk it through.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/contact" variant="secondary" className="!bg-sand !text-forest ring-0 hover:!bg-sand/90">
              Book a free consult
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
