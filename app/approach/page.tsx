import type { Metadata } from "next";
import { site, fullName } from "@/lib/site";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow, Section, Icon } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "My Approach to Therapy",
  description: `How ${fullName} works: direct, warm, evidence-based counseling for men, couples, and people healing from religious trauma. What to expect and how to begin.`,
  path: "/approach",
});

const steps = [
  { n: "01", t: "Reach out", d: "You send a message or book a free 15-minute consult. We talk briefly about what's going on and whether I'm the right fit — no pressure either way." },
  { n: "02", t: "First session", d: "We slow down and get the full picture: your story, what's hurting, and what you want to be different. You bring what's on your mind; I help make sense of it." },
  { n: "03", t: "The work", d: "We meet regularly, connecting patterns to their roots and building real skills. I reflect, challenge, and stay in your corner. You do the brave part." },
  { n: "04", t: "Moving forward", d: "As things shift, we adjust. Therapy isn't forever — the goal is for you to walk out with tools and clarity you keep long after we finish." },
];

const values = [
  { icon: "spark", t: "Direct honesty", d: "I'll tell you the truth as I see it and invite you to do the same. Growth lives in the honest conversations we usually avoid." },
  { icon: "compass", t: "Your values lead", d: "No agenda about your faith, your relationships, or how you 'should' live. I help you get clear on what matters to you and move toward it." },
  { icon: "leaf", t: "Warmth without fragility", d: "Being challenged and being cared for aren't opposites. You'll feel supported and taken seriously at the same time." },
  { icon: "check", t: "Practical and skills-based", d: "Insight is only half of it. We build concrete tools for anger, conflict, boundaries, and connection that work in real life." },
];

export default function Approach() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Approach", path: "/approach" }])} />
      <section className="bg-sand texture-grain">
        <div className="mx-auto max-w-4xl px-6 pb-16 pt-14 text-center md:pt-20">
          <Eyebrow>My approach</Eyebrow>
          <h1 className="h-display mt-5 text-4xl text-forest md:text-6xl">
            Honest, grounded, and built around you.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            Therapy with me is a real relationship and a real process — not a passive one. Here&apos;s
            what I believe about this work and what it looks like to do it together.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-5 sm:grid-cols-2">
          {values.map((v) => (
            <div key={v.t} className="rounded-2xl bg-sand p-8 ring-1 ring-forest/8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-sand">
                <Icon name={v.icon} className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-xl text-forest">{v.t}</h2>
              <p className="mt-2 leading-relaxed text-stone">{v.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <div className="bg-forest text-sand">
        <Section>
          <div className="max-w-2xl">
            <Eyebrow>What to expect</Eyebrow>
            <h2 className="h-display mt-5 text-3xl md:text-4xl">From first message to lasting change</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {steps.map((s) => (
              <div key={s.n} className="flex gap-5 rounded-2xl bg-sand/5 p-7 ring-1 ring-sand/10">
                <span className="font-display text-3xl text-gold">{s.n}</span>
                <div>
                  <h3 className="font-display text-xl">{s.t}</h3>
                  <p className="mt-2 leading-relaxed text-sand/75">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <Section>
        <div className="rounded-[2rem] bg-sand px-8 py-14 text-center ring-1 ring-forest/8 md:py-16">
          <h2 className="h-display text-3xl text-forest md:text-4xl">Curious if we&apos;d work well together?</h2>
          <p className="mx-auto mt-4 max-w-xl text-stone">
            The best way to know is a quick conversation. Book a free consult and let&apos;s find out.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/contact">Book a free consult <Icon name="arrow" className="h-4 w-4" /></Button>
          </div>
        </div>
      </Section>
    </>
  );
}
