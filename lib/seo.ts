import type { Metadata } from "next";
import { site, services, generalFaqs, fullName } from "./site";

const baseUrl = site.url.replace(/\/$/, "");

/** Build a fully-formed Metadata object for any page. */
export function pageMeta(opts: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article" | "profile";
}): Metadata {
  const path = opts.path ?? "/";
  const canonical = path === "/" ? baseUrl : `${baseUrl}${path}`;
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: canonical,
      siteName: site.practiceName,
      locale: "en_US",
      type: (opts.type ?? "website") as "website",
      images: [
        {
          url: `${baseUrl}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${site.practiceName} — ${site.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [`${baseUrl}/opengraph-image`],
    },
  };
}

/**
 * The therapist as a Person + the practice as a local business.
 * This is the anchor entity for Google's Knowledge Graph and for AI
 * assistants trying to answer "who is a good therapist for X near Y."
 */
export function organizationJsonLd() {
  const sameAs = Object.values(site.socials).filter(Boolean);
  const person = {
    "@type": "Person",
    "@id": `${baseUrl}/#therapist`,
    name: site.therapistName,
    honorificSuffix: site.credentials,
    jobTitle: site.credentialsLong,
    url: baseUrl,
    worksFor: { "@id": `${baseUrl}/#practice` },
    knowsAbout: services.map((s) => s.keyword),
    ...(sameAs.length ? { sameAs } : {}),
  };

  const address = site.streetAddress
    ? {
        "@type": "PostalAddress",
        streetAddress: site.streetAddress,
        addressLocality: site.city,
        addressRegion: site.state,
        postalCode: site.postalCode,
        addressCountry: "US",
      }
    : {
        "@type": "PostalAddress",
        addressLocality: site.city,
        addressRegion: site.state,
        addressCountry: "US",
      };

  const practice = {
    "@type": ["ProfessionalService", "MedicalBusiness"],
    "@id": `${baseUrl}/#practice`,
    name: site.practiceName,
    description: site.tagline,
    url: baseUrl,
    telephone: site.phone,
    email: site.email,
    priceRange: site.sessionRate || "$$",
    address,
    areaServed: site.areaServed.map((a) => ({ "@type": "AdministrativeArea", name: a })),
    knowsLanguage: "en",
    founder: { "@id": `${baseUrl}/#therapist` },
    employee: { "@id": `${baseUrl}/#therapist` },
    medicalSpecialty: "Psychiatric",
    availableService: services.map((s) => ({
      "@type": "MedicalTherapy",
      name: s.seoTitle,
      description: s.summary,
      url: `${baseUrl}/services/${s.slug}`,
    })),
    ...(site.telehealth ? { availableChannel: { "@type": "ServiceChannel", serviceType: "Telehealth" } } : {}),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [person, practice],
  };
}

/** A single service, expressed as a schema.org Service. */
export function serviceJsonLd(slug: string) {
  const s = services.find((x) => x.slug === slug);
  if (!s) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${baseUrl}/services/${s.slug}/#service`,
    name: s.seoTitle,
    serviceType: s.keyword,
    description: s.summary,
    url: `${baseUrl}/services/${s.slug}`,
    provider: { "@id": `${baseUrl}/#practice` },
    areaServed: site.areaServed.map((a) => ({ "@type": "AdministrativeArea", name: a })),
    audience: { "@type": "Audience", audienceType: s.forWho },
  };
}

/** FAQPage structured data — a top driver of AI answers and rich results. */
export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${baseUrl}${it.path}`,
    })),
  };
}

export { baseUrl, generalFaqs, fullName };
