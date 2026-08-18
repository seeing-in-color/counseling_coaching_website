import type { Metadata } from "next";
import { site, services, fullName } from "@/lib/site";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow, Section, CheckItem, Icon } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: `About ${site.therapistName}, ${site.credentials}`,
  description: `Meet ${fullName}, a ${site.credentialsLong} in ${site.city}, ${site.state} specializing in men's work, religious trauma, couples counseling, business partner conflict, and assertiveness training.`,
  path: "/about",
  type: "profile",
});

export default function About() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <section className="bg-sand texture-grain">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-14 md:grid-cols-[1fr_0.8fr] md:items-center md:pt-20">
          <div>
            <Eyebrow>About</Eyebrow>
            <h1 className="h-display mt-5 text-4xl text-forest md:text-6xl">
              Hi, I&apos;m {site.therapistName.split(" ")[0]}.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-stone">
              I&apos;m {fullName}, a {site.credentialsLong} based in {site.city}, {site.state}. I work
              with men, couples, and people healing from religious harm — the folks who are used to
              being the strong one, the fixer, the good one, and who&apos;ve quietly run out of road.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-stone">
              My job isn&apos;t to hand you advice from on high. It&apos;s to be a steady, honest
              presence while you get clear on what&apos;s really going on and what you want to do
              about it.
            </p>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] bg-forest shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-forest-600 via-forest to-forest-600" />
            <div className="texture-grain absolute inset-0 opacity-30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center text-sand">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sand/10">
                <Icon name="leaf" className="h-8 w-8" />
              </span>
              <p className="font-display text-2xl">{fullName}</p>
              <p className="text-xs uppercase tracking-widest text-sand/50">Your photo goes here</p>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-14 md:grid-cols-[1.3fr_0.7fr]">
          <div className="prose-body space-y-5 text-lg leading-relaxed text-stone">
            <h2 className="h-display text-2xl text-forest md:text-3xl">Why I do this work</h2>
            <p>
              I kept meeting people — especially men and those leaving high-control faith — who were
              carrying enormous weight with nowhere to set it down. Strong on the outside, exhausted
              underneath, and convinced that needing help was a kind of failure. I became a therapist
              to be the person I wish more of them had: someone who takes them seriously, tells them
              the truth, and doesn&apos;t flinch.
            </p>
            <h2 className="h-display text-2xl text-forest md:text-3xl">How I work</h2>
            <p>
              I&apos;m warm, but I&apos;m not passive. Expect a real conversation — reflection and
              honesty, insight and skills. We&apos;ll connect the dots between what you&apos;re
              feeling and the patterns underneath, and we&apos;ll build practical tools you can use
              between sessions. I draw on evidence-based approaches and tailor them to you, not the
              other way around.
            </p>
            <p>
              Above all, I hold no agenda about how you should live, what you should believe, or who
              you should be. Your values lead. I&apos;m here to help you hear them clearly and act on
              them.
            </p>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-sand p-7 ring-1 ring-forest/8">
              <h3 className="font-display text-lg text-forest">Areas of focus</h3>
              <ul className="mt-4 space-y-3">
                {services.map((s) => (
                  <CheckItem key={s.slug}>{s.name}</CheckItem>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-forest p-7 text-sand">
              <h3 className="font-display text-lg">Practice details</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-sand/80">
                <li>{site.credentialsLong} ({site.credentials})</li>
                <li>{site.sessionLength} sessions{site.sessionRate && ` · ${site.sessionRate}`}</li>
                <li>{site.telehealth ? `Online across ${site.stateLong}` : `${site.city}, ${site.state}`}</li>
                <li>{site.acceptsInsurance ? "Insurance accepted" : "Private pay"}{site.superbills ? " · superbills provided" : ""}</li>
              </ul>
              <Button href="/contact" variant="secondary" className="mt-6 !bg-sand !text-forest ring-0 hover:!bg-sand/90">
                Book a consult
              </Button>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
