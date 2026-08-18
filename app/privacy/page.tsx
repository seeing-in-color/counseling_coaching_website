import type { Metadata } from "next";
import { site, fullName } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { Section, Eyebrow } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: `Privacy policy for ${site.practiceName}.`,
  path: "/privacy",
});

export default function Privacy() {
  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="h-display mt-5 text-4xl text-forest md:text-5xl">Privacy Policy</h1>
        <div className="prose-body mt-8 space-y-5 leading-relaxed text-stone">
          <p className="text-sm text-stone/70">Last updated: {new Date().getFullYear()}</p>
          <p>
            {site.practiceName} (&ldquo;we,&rdquo; &ldquo;us&rdquo;) respects your privacy. This
            policy explains what information this website collects and how it is used. It is a general
            template — please review it with a qualified professional and adapt it to your practice
            and jurisdiction before relying on it.
          </p>
          <h2 className="h-display text-xl text-forest">Information we collect</h2>
          <p>
            If you contact us through this site, we collect the information you provide — such as your
            name, email, phone number, and message — solely to respond to your inquiry and schedule
            services. We do not sell your information.
          </p>
          <h2 className="h-display text-xl text-forest">Website analytics</h2>
          <p>
            This site may use privacy-respecting analytics to understand aggregate traffic. Any such
            data is used only to improve the site and is not used to identify individual visitors.
          </p>
          <h2 className="h-display text-xl text-forest">Not for clinical or emergency use</h2>
          <p>
            Communications sent through this website are not a substitute for treatment and are not
            guaranteed to be confidential in the way that protected health information is during
            active treatment. Please do not send sensitive clinical details or emergencies through
            this site. If you are in crisis, call or text 988 or dial 911.
          </p>
          <h2 className="h-display text-xl text-forest">Contact</h2>
          <p>
            Questions about this policy can be directed to {fullName} at{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </div>
    </Section>
  );
}
