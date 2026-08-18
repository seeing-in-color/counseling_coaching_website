/**
 * ============================================================================
 *  SITE CONFIG — EDIT THIS FILE TO MAKE THE SITE YOURS
 * ============================================================================
 *  Every placeholder below is marked with  // EDIT
 *  Swap in your real practice name, your name + credentials, city/state,
 *  phone, email, and booking link. Everything else (pages, SEO metadata,
 *  JSON-LD structured data, sitemap) updates automatically.
 * ============================================================================
 */

export const site = {
  // --- Core identity -------------------------------------------------------
  practiceName: "Bedrock Counseling", // EDIT  your practice / brand name
  therapistName: "Jordan Rivers", // EDIT  your full name
  credentials: "LPC", // EDIT  e.g. "LPC", "LPC, NCC"
  credentialsLong: "Licensed Professional Counselor", // EDIT
  pronouns: "he/him", // EDIT or set to ""
  tagline: "Grounded therapy for men, couples, and people rebuilding after religious harm.",

  // --- Contact & location --------------------------------------------------
  // Location powers local SEO. Use your real city/state even if you see
  // clients online; "areaServed" lists regions you're licensed to serve.
  city: "Austin", // EDIT
  state: "TX", // EDIT  two-letter abbreviation
  stateLong: "Texas", // EDIT
  // Leave street blank if you don't publish an office address.
  streetAddress: "", // EDIT (optional)
  postalCode: "78701", // EDIT (optional)
  areaServed: ["Texas"], // EDIT  states/regions you serve (telehealth included)
  telehealth: true,

  phone: "(512) 555-0142", // EDIT
  email: "hello@bedrockcounseling.com", // EDIT
  bookingUrl: "https://your-scheduler.example.com", // EDIT  Simple Practice, Calendly, etc.

  // --- Domain (used for canonical URLs, sitemap, structured data) ----------
  // Set this to your real Vercel/custom domain once deployed.
  url: "https://bedrockcounseling.com", // EDIT

  // --- Session logistics (shown in FAQ / contact) --------------------------
  sessionRate: "$160", // EDIT  or "" to hide
  sessionLength: "50 minutes",
  acceptsInsurance: false, // EDIT
  superbills: true, // out-of-network superbills

  // --- Social / directory profiles (optional) ------------------------------
  socials: {
    psychologyToday: "", // EDIT full URL or ""
    instagram: "",
    linkedin: "",
  },
} as const;

export type ServiceSlug =
  | "mens-counseling"
  | "religious-trauma-therapy"
  | "couples-counseling"
  | "business-partner-conflict"
  | "assertiveness-training";

export interface Service {
  slug: ServiceSlug;
  /** Short label for nav/cards */
  name: string;
  /** SEO <title> and H1 friendly phrase */
  seoTitle: string;
  /** Primary keyword people actually search */
  keyword: string;
  /** One-line summary for cards & meta description */
  summary: string;
  /** Icon key (see components/Icon.tsx) */
  icon: string;
  /** For AI/search: a direct, quotable definition of who this is for */
  forWho: string;
  /** Longer hero paragraph */
  intro: string;
  /** "You might be here if…" bullets */
  signs: string[];
  /** What the work looks like */
  approach: string[];
  /** Outcomes clients tend to move toward */
  outcomes: string[];
  /** Service-specific FAQ (also feeds FAQPage JSON-LD) */
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: "mens-counseling",
    name: "Men's Counseling",
    seoTitle: "Men's Counseling & Men's Work",
    keyword: "men's counseling",
    summary:
      "Therapy and men's work for the pressure, anger, numbness, and isolation that men are rarely given room to name.",
    icon: "mountain",
    forWho:
      "Men who feel stretched thin, shut down, or stuck — and want a place to be honest without being managed or judged.",
    intro:
      "A lot of men arrive saying some version of the same thing: things look fine on paper, but underneath there's pressure, irritation, or a flatness they can't shake. You may have learned early that feelings were a liability and that the job was to handle it. That works — until it doesn't. Men's counseling is a direct, unguarded space to figure out what's actually going on and what you want to do about it.",
    signs: [
      "You default to anger or shutdown when what's underneath is hurt, fear, or grief.",
      "You're providing and performing for everyone, and quietly running on empty.",
      "Your relationships feel more distant than you'd admit out loud.",
      "You numb out — work, screens, drinking, scrolling — more than you want to.",
      "You've never really had a place to be honest without managing how it lands.",
    ],
    approach: [
      "Straight talk, not fragile handling — I'll challenge you and stay in your corner.",
      "We connect the patterns (anger, avoidance, numbing) to what they're protecting.",
      "We build a real emotional vocabulary so feelings become information, not threats.",
      "We work on the relationships and roles — partner, father, colleague, son — that matter to you.",
    ],
    outcomes: [
      "Anger that informs you instead of running you.",
      "The ability to stay present in hard conversations.",
      "Relationships with more honesty and less distance.",
      "A clearer sense of what you actually want your life to be about.",
    ],
    faqs: [
      {
        q: "Is this the same as men's work or a men's group?",
        a: "This is individual men's counseling — one-on-one therapy. It draws on the same ideas that drive good men's work (emotional honesty, accountability, brotherhood) but it's private, tailored to you, and confidential.",
      },
      {
        q: "I've never done therapy. Will it feel touchy-feely?",
        a: "No. Expect a direct, grounded conversation with someone who takes you seriously. We move at a pace that respects that this may be new, and we focus on things that actually change day to day.",
      },
    ],
  },
  {
    slug: "religious-trauma-therapy",
    name: "Religious Trauma",
    seoTitle: "Religious Trauma Therapy & Faith Deconstruction Support",
    keyword: "religious trauma therapy",
    summary:
      "Support for people untangling fear, shame, and control from high-control religion — whether you're leaving, staying, or rebuilding your faith.",
    icon: "sunrise",
    forWho:
      "People carrying anxiety, shame, or grief from high-control religious environments — deconstructing, deconverting, or simply trying to breathe again.",
    intro:
      "Religious trauma is what's left when a belief system used fear, shame, or control to shape you — and your nervous system learned to comply. You might be deconstructing, you might be quietly staying, you might be years out and still flinching. Wherever you are, you don't have to sort your whole theology out to get help with the anxiety, guilt, and grief it left behind. This is a space with no agenda about what you should believe.",
    signs: [
      "Guilt or dread shows up automatically, even about ordinary choices.",
      "You left (or want to) and feel unmoored, grieving, or afraid of being 'lost.'",
      "Your body still braces around religion, authority, or the people you left.",
      "You struggle to trust your own judgment after being taught not to.",
      "Sexuality, boundaries, or anger feel tangled up with old shame.",
    ],
    approach: [
      "A no-agenda space — I'm not here to talk you into or out of any belief.",
      "We separate genuine values from fear-based conditioning you never chose.",
      "Nervous-system-aware work for the anxiety and shame responses that got wired in.",
      "Room to grieve what you lost — community, certainty, relationships — without rushing.",
    ],
    outcomes: [
      "Decisions driven by your values instead of inherited fear.",
      "Less automatic shame and self-doubt.",
      "A steadier sense of self that isn't borrowed from an institution.",
      "Space to rebuild meaning, spirituality, or community on your own terms.",
    ],
    faqs: [
      {
        q: "Do I have to leave my faith to work on religious trauma?",
        a: "No. Some clients are deconstructing or deconverting; others want to stay and heal the harm within a faith they still value. My job isn't to move you toward any belief — it's to help you get the fear and shame out of the driver's seat.",
      },
      {
        q: "Is religious trauma a real diagnosis?",
        a: "It isn't a standalone DSM diagnosis, but the anxiety, depression, PTSD-type symptoms, and complicated grief that come from high-control religion are very real and very treatable. We work with what you're actually experiencing.",
      },
    ],
  },
  {
    slug: "couples-counseling",
    name: "Couples Counseling",
    seoTitle: "Couples Counseling & Relationship Therapy",
    keyword: "couples counseling",
    summary:
      "Help for couples caught in the same fight, drifting apart, or rebuilding trust — turning gridlock into understanding.",
    icon: "hearts",
    forWho:
      "Couples who keep having the same argument, feel more like roommates than partners, or are trying to recover after a breach of trust.",
    intro:
      "Most couples don't come in because they've stopped caring — they come in because they care and can't get through to each other. You have the same fight in different outfits, or you've gone quiet and efficient and lost the warmth. Couples counseling slows the cycle down enough to see what's really happening underneath the content, so you can actually reach each other again.",
    signs: [
      "You have the same argument on repeat and never resolve it.",
      "Conversations turn into criticism, defensiveness, stonewalling, or contempt.",
      "You feel more like co-managers of a household than partners.",
      "Trust took a hit — an affair, a betrayal, years of small letdowns.",
      "One or both of you is thinking about leaving but isn't sure.",
    ],
    approach: [
      "We map your cycle so the pattern becomes the problem — not each other.",
      "Both people get heard; I don't take sides or keep score.",
      "We build repair skills: how to de-escalate, own impact, and reconnect.",
      "For betrayal, we work through it in stages — safety, understanding, rebuilding.",
    ],
    outcomes: [
      "Conflict that resolves instead of recycling.",
      "Feeling like a team again instead of opponents.",
      "Honest conversations about the things you've been avoiding.",
      "A clear read on what you both want — and a path toward it.",
    ],
    faqs: [
      {
        q: "What if my partner won't come in?",
        a: "We can still work on the relationship through individual sessions focused on your side of the dynamic — often that shifts things enough that a reluctant partner becomes more willing.",
      },
      {
        q: "Can couples counseling help after an affair?",
        a: "Yes. Recovering from infidelity is difficult but very possible with structure. We move through it in stages — stabilizing, understanding how it happened, and deciding together whether and how to rebuild.",
      },
    ],
  },
  {
    slug: "business-partner-conflict",
    name: "Business Partner Conflict",
    seoTitle: "Business Partner Conflict & Co-Founder Mediation",
    keyword: "business partner conflict",
    summary:
      "Structured help for co-founders and business partners whose working relationship is straining under money, power, and misaligned expectations.",
    icon: "handshake",
    forWho:
      "Co-founders and business partners stuck in tension over roles, money, direction, or trust — who'd rather fix the relationship than blow up the company.",
    intro:
      "A business partnership is a relationship with a P&L attached. When it strains — over who does what, who decides, how money moves, or a slow erosion of trust — it puts both the company and your peace of mind at risk. This is facilitated work for partners who want to have the hard conversations well, get realigned, and protect what you've built together (or part ways cleanly if that's the honest answer).",
    signs: [
      "Resentment over unequal effort, pay, or ownership is building.",
      "Decisions stall because you can't get aligned — or one of you just overrides.",
      "Conversations about money or direction turn cold or explosive.",
      "Trust has eroded and you're managing around each other.",
      "You're privately wondering whether the partnership can survive.",
    ],
    approach: [
      "A neutral, structured space where both partners are actually heard.",
      "We surface the real issues under the surface conflict — power, value, fairness, fear.",
      "We clarify roles, decision rights, and expectations you never made explicit.",
      "We build a way to disagree productively — or, if needed, separate with dignity.",
    ],
    outcomes: [
      "Clear, spoken agreements about roles and decisions.",
      "Conflict that gets worked instead of avoided or exploded.",
      "A rebuilt baseline of trust — or a clean, respectful exit.",
      "Protection for both the business and the relationship behind it.",
    ],
    faqs: [
      {
        q: "Is this the same as legal mediation?",
        a: "No. I'm not an attorney and this isn't legal mediation or arbitration — it's relational and communication work for the human side of the partnership. It pairs well with your legal and financial advisors; it doesn't replace them.",
      },
      {
        q: "Can this cover a family business?",
        a: "Yes. Family businesses carry both the partnership dynamic and the family history, and that combination is exactly what this work is built to hold.",
      },
    ],
  },
  {
    slug: "assertiveness-training",
    name: "Assertiveness Training",
    seoTitle: "Assertiveness Training & Boundary-Setting Therapy",
    keyword: "assertiveness training",
    summary:
      "Practical, skills-based work for people-pleasers and conflict-avoiders who want to say what they mean and set boundaries without guilt.",
    icon: "compass",
    forWho:
      "People who over-apologize, avoid conflict, and put everyone else first — and want to speak up, set boundaries, and stop feeling guilty for having needs.",
    intro:
      "If you tend to go along, smooth things over, and only realize later what you actually wanted, you're not broken — you learned that keeping the peace was safer than having needs. Assertiveness training is concrete, practice-based work: how to say what you mean, ask for what you want, and hold a boundary without collapsing into guilt or overshooting into aggression.",
    signs: [
      "You say yes when you mean no, then resent it.",
      "You over-explain, over-apologize, and shrink to keep others comfortable.",
      "Conflict makes you freeze, fold, or avoid entirely.",
      "You only know what you wanted after the moment has passed.",
      "You swing between silence and blowing up, with little in between.",
    ],
    approach: [
      "We find where passivity or people-pleasing got wired in — and why.",
      "You learn and rehearse specific scripts and skills for real situations.",
      "We practice boundaries out loud so they're available when you need them.",
      "We separate assertiveness from aggression so you can be direct and kind.",
    ],
    outcomes: [
      "Saying no without a spiral of guilt.",
      "Asking for what you need directly and early.",
      "Boundaries that hold — at work, at home, with family.",
      "Steadier self-respect and far less quiet resentment.",
    ],
    faqs: [
      {
        q: "Is assertiveness training therapy or coaching?",
        a: "It's clinical therapy with a very practical, skills-based focus. We work on the concrete skills and rehearse them, and we also address the anxiety, history, or self-worth patterns that make speaking up feel unsafe.",
      },
      {
        q: "Will being more assertive make me a jerk?",
        a: "That fear is common and tells me you're unlikely to overshoot. Assertiveness is the middle path between passive and aggressive — clear and direct while still respecting the other person. That's exactly what we practice.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** General practice-level FAQs (feed the FAQ page + FAQPage JSON-LD). */
export const generalFaqs: { q: string; a: string }[] = [
  {
    q: "Do you offer online / telehealth therapy?",
    a: `Yes. Sessions are available by secure video for anyone located in ${site.stateLong}, so you can meet from home, the office, or anywhere private. In-person availability depends on scheduling — reach out and we'll sort out what works.`,
  },
  {
    q: "How much are sessions, and do you take insurance?",
    a: `Individual sessions are ${site.sessionRate} for a ${site.sessionLength} session.${
      site.acceptsInsurance
        ? " I'm in-network with select insurance plans — ask and I'll confirm yours."
        : " I don't bill insurance directly, which keeps your care private and flexible."
    }${site.superbills ? " I can provide monthly superbills you can submit to your insurer for possible out-of-network reimbursement." : ""}`,
  },
  {
    q: "How do I get started?",
    a: "Reach out through the contact page or book a free consultation call. We'll talk about what's bringing you in, whether we're a good fit, and the practical details — then get your first session on the calendar.",
  },
  {
    q: "What happens in a first session?",
    a: "The first session is about understanding your story and what you want to be different. There's no pressure to have it all figured out — you bring what's on your mind, and we start making sense of it together.",
  },
  {
    q: "Is what I share confidential?",
    a: "Yes. Therapy is confidential and protected by law, with narrow exceptions required to keep people safe (like imminent danger or abuse). I'll walk you through exactly how confidentiality works at the start.",
  },
];

/** Convenience: full display name with credentials. */
export const fullName = `${site.therapistName}, ${site.credentials}`;
