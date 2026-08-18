import Link from "next/link";
import type { Metadata } from "next";
import { site, services, generalFaqs, fullName } from "@/lib/site";
import { pageMeta, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow, Section, Icon } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: `${site.practiceName} | Men's, Couples & Religious Trauma Therapy in ${site.city}, ${site.state}`,
  description: `${fullName}, ${site.credentialsLong} in ${site.city}, ${site.state}. Grounded therapy for men's issues, couples counseling, religious trauma, business partner conflict, and assertiveness training. In-person & online across ${site.stateLong}.`,
  path: "/",
  keywords: [
    "counseling",
    "therapist",
    `therapist ${site.city}`,
    ...services.map((s) => s.keyword),
    "men's work",
    "religious trauma therapy",
    "faith deconstruction",
  ],
});

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd(generalFaqs)} />

      {/* HERO ============================================================= */}
      <section className="relative overflow-hidden bg-sand texture-grain">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, #6b8f7f55, transparent 70%)" }}
          aria-hidden
        />
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.15fr_0.85fr] md:items-center md:py-28">
          <div>
            <div className="rise">
              <Eyebrow>Therapy that meets you honestly</Eyebrow>
            </div>
            <h1 className="rise rise-2 h-display mt-6 text-4xl text-forest sm:text-5xl md:text-6xl">
              Real change starts with an honest conversation.
            </h1>
            <p className="rise rise-3 mt-6 max-w-xl text-lg leading-relaxed text-stone">
              I&apos;m {fullName}, a {site.credentialsLong} in {site.city}, {site.state}. I help
              men, couples, and people healing from religious harm move from stuck and
              overwhelmed to grounded and clear — with therapy that&apos;s direct, warm, and
              actually useful.
            </p>
            <div className="rise rise-4 mt-9 flex flex-wrap items-center gap-4">
              <Button href="/contact">
                Book a free consult <Icon name="arrow" className="h-4 w-4" />
              </Button>
              <Button href="/services" variant="secondary">
                Explore how I help
              </Button>
            </div>
            <div className="rise rise-4 mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-stone">
              <span className="inline-flex items-center gap-2">
                <Icon name="check" className="h-4 w-4 text-forest" strokeWidth={2.5} /> Online across {site.stateLong}
              </span>
              <span className="inline-flex items-center gap-2">
                <Icon name="check" className="h-4 w-4 text-forest" strokeWidth={2.5} /> Free 15-min consult
              </span>
              <span className="inline-flex items-center gap-2">
                <Icon name="check" className="h-4 w-4 text-forest" strokeWidth={2.5} /> No judgment, no agenda
              </span>
            </div>
          </div>

          {/* Portrait / card stack */}
          <div className="rise rise-3 relative">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] bg-forest shadow-xl">
              {/* Replace with a real photo: drop /public/therapist.jpg and swap this block for <Image /> */}
              <div className="absolute inset-0 bg-gradient-to-br from-forest-600 via-forest to-forest-600" />
              <div className="texture-grain absolute inset-0 opacity-30" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center text-sand">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sand/10">
                  <Icon name="leaf" className="h-8 w-8" />
                </span>
                <p className="font-display text-2xl leading-tight">{fullName}</p>
                <p className="text-sm text-sand/70">{site.credentialsLong}</p>
                <p className="mt-2 text-xs uppercase tracking-widest text-sand/50">Your photo goes here</p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl bg-paper px-5 py-4 shadow-lg ring-1 ring-forest/10 sm:block">
              <p className="font-display text-2xl text-forest">1:1</p>
              <p className="text-xs text-stone">{site.sessionLength} sessions</p>
            </div>
          </div>
        </div>
      </section>

      {/* NICHE STRIP ====================================================== */}
      <div className="border-y border-forest/10 bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <p className="text-center text-sm text-stone">
            <span className="font-medium text-forest">Specialized support for:</span>{" "}
            Men&apos;s issues &amp; men&apos;s work · Religious trauma · Couples · Business partner conflict · Assertiveness
          </p>
        </div>
      </div>

      {/* SERVICES ========================================================= */}
      <Section id="services">
        <div className="max-w-2xl">
          <Eyebrow>How I can help</Eyebrow>
          <h2 className="h-display mt-5 text-3xl text-forest md:text-4xl">
            Focused specialties, not a little of everything.
          </h2>
          <p className="mt-5 text-lg text-stone">
            Depth beats breadth. These are the areas I&apos;ve built real expertise in — so you&apos;re
            working with someone who genuinely gets what you&apos;re carrying.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group relative flex flex-col rounded-2xl bg-sand p-7 ring-1 ring-forest/8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-forest/20"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest/8 text-forest transition-colors group-hover:bg-forest group-hover:text-sand">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl text-forest">{s.name}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone">{s.summary}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-clay-600">
                Learn more
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
          <div className="flex flex-col justify-center rounded-2xl bg-forest p-7 text-sand">
            <h3 className="font-display text-xl">Not sure where you fit?</h3>
            <p className="mt-2.5 text-sm text-sand/75">
              Most people don&apos;t arrive with a tidy label. Reach out and we&apos;ll figure out
              together whether I&apos;m the right person for what you&apos;re facing.
            </p>
            <Button href="/contact" variant="secondary" className="mt-5 self-start !bg-sand !text-forest ring-0 hover:!bg-sand/90">
              Start a conversation
            </Button>
          </div>
        </div>
      </Section>

      {/* APPROACH ========================================================= */}
      <div className="bg-forest text-sand">
        <Section>
          <div className="grid gap-14 md:grid-cols-2 md:items-center">
            <div>
              <Eyebrow>What working together feels like</Eyebrow>
              <h2 className="h-display mt-5 text-3xl md:text-4xl">
                Grounded, direct, and genuinely on your side.
              </h2>
              <p className="mt-5 text-lg text-sand/75">
                Good therapy isn&apos;t just venting into a void. I&apos;ll listen closely and then
                actually engage — reflecting patterns back, asking the real question, and helping
                you build skills that hold up outside the room.
              </p>
              <Button href="/approach" variant="secondary" className="mt-8 !text-sand ring-sand/30 hover:!bg-sand/10 hover:ring-sand/50">
                My approach in full
              </Button>
            </div>
            <ul className="grid gap-4">
              {[
                ["Direct, not fragile", "I won't tiptoe. I'll challenge you with respect and stay in your corner while I do."],
                ["Real-world focused", "We aim at what changes your week — conversations, boundaries, reactions — not just insight."],
                ["No agenda about your life", "Your values lead. I help you get clear on what you want and move toward it."],
                ["Skills you keep", "You leave with tools — for anger, conflict, boundaries — that outlast our work together."],
              ].map(([title, body]) => (
                <li key={title} className="rounded-2xl bg-sand/5 p-6 ring-1 ring-sand/10">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-sand/10 text-sand">
                      <Icon name="spark" className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-sand/70">{body}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </div>

      {/* ABOUT PREVIEW ==================================================== */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div className="relative order-2 md:order-1">
            <div className="aspect-square w-full max-w-md overflow-hidden rounded-[2rem] bg-sand ring-1 ring-forest/10">
              <div className="texture-grain flex h-full items-center justify-center p-10 text-center">
                <blockquote className="space-y-4">
                  <Icon name="quote" className="mx-auto h-8 w-8 text-clay" />
                  <p className="font-display text-2xl leading-snug text-forest">
                    &ldquo;You don&apos;t have to have it all figured out to start. You just
                    have to be willing to be honest.&rdquo;
                  </p>
                  <cite className="text-sm not-italic text-stone">— {fullName}</cite>
                </blockquote>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <Eyebrow>About me</Eyebrow>
            <h2 className="h-display mt-5 text-3xl text-forest md:text-4xl">
              A therapist who talks like a person.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-stone">
              I became a counselor because I got tired of watching good people — especially men,
              couples, and folks leaving high-control religion — suffer quietly because they never
              had a place to be fully honest. My style is warm but straight-shooting. You&apos;ll
              never feel analyzed from behind a clipboard.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-stone">
              Whatever brought you here, you don&apos;t have to carry it alone or have the perfect
              words. We&apos;ll start where you are.
            </p>
            <Button href="/about" variant="ghost" className="mt-6 px-0">
              More about me and how I work <Icon name="arrow" className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Section>

      {/* FAQ PREVIEW ====================================================== */}
      <div className="bg-sand texture-grain">
        <Section>
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow>Common questions</Eyebrow>
              <h2 className="h-display mt-5 text-3xl text-forest md:text-4xl">
                The practical stuff, answered.
              </h2>
              <p className="mt-5 text-stone">
                A few things people usually want to know before reaching out.
              </p>
              <Button href="/faq" variant="secondary" className="mt-7">
                See all FAQs
              </Button>
            </div>
            <div className="divide-y divide-forest/10">
              {generalFaqs.slice(0, 4).map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg text-forest">
                    {f.q}
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-forest/8 text-forest transition-transform group-open:rotate-45">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-stone">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Section>
      </div>

      {/* CTA ============================================================== */}
      <Section>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-forest px-8 py-16 text-center text-sand md:px-16 md:py-20">
          <div className="texture-grain absolute inset-0 opacity-20" aria-hidden />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="h-display text-3xl md:text-5xl">
              The first step is the hardest. Let&apos;s take it together.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-sand/75">
              Book a free 15-minute consultation. No pressure, no commitment — just a chance to see
              if we&apos;re a fit.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Button href="/contact" variant="secondary" className="!bg-sand !text-forest ring-0 hover:!bg-sand/90">
                Book your free consult <Icon name="arrow" className="h-4 w-4" />
              </Button>
              <a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`} className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-sand ring-1 ring-sand/30 transition-colors hover:bg-sand/10">
                <Icon name="phone" className="h-4 w-4" /> {site.phone}
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
