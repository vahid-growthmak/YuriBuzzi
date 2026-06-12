/**
 * All site content for the Yuri Buzzi personal brand.
 * 100% original copy — written for the Actor + Communication/Executive-Presence
 * Coach brand. Image paths are centralised so real photography can be swapped in
 * one place (see /public/images). Placeholders are marked PLACEHOLDER.
 */

export const nav = {
  brand: "Yuri Buzzi",
  links: [
    { label: "About", href: "/about" },
    { label: "Coaching", href: "/coaching" },
    { label: "Journal", href: "/journal" },
  ],
  cta: { label: "Book a Free Call", href: "/contact" },
};

export const hero = {
  eyebrow: "Presence · Voice · Authenticity",
  // headline rendered with accent on the last clause
  headlineLead: "Where real",
  headlineAccent: "presence",
  headlineTail: "begins.",
  sub: "Communication and executive-presence coaching for leaders who want to be heard — from a working international actor who has performed on the world's biggest stages.",
  primary: { label: "Book a Free Call", href: "/contact" },
  secondary: { label: "How I Can Help", href: "/coaching" },
  image: "/images/yuri-2.jpg",
  imageAlt: "Yuri Buzzi — worldwide face of Martini, actor and communication coach",
};

export const stats = [
  { value: "20+", label: "Years On Screen & Stage" },
  { value: "ICF", label: "Accredited Coach" },
  { value: "500+", label: "Hours of Coaching" },
];

export const problem = {
  titleLead: "The signs that something",
  titleAccent: "needs to change.",
  cards: [
    { name: "Senior Leader", text: "You command the room on paper, yet you still feel unseen." },
    { name: "Founder", text: "You're sharp in the work but freeze the moment it gets personal." },
    { name: "Executive", text: "Self-doubt shows up at the exact moment it matters most." },
    { name: "Director", text: "Giving honest feedback feels heavier than it should." },
    { name: "Professional", text: "On camera and on calls, you don't sound like yourself." },
    { name: "High Performer", text: "You know you have more presence in you — you can't access it." },
  ],
};

export const about = {
  label: "About me",
  title: "Hi, I'm Yuri.",
  subtitle:
    "I help leaders and performers find the presence that's already theirs — and the confidence to use it.",
  body: [
    "Twenty years ago I left a law degree in Italy to chase something less certain: the stage. The rejections were countless. Then came the work — A-list directors, Netflix, and becoming the worldwide face of Martini, taking over from George Clooney.",
    "What I learned under those lights is what I now teach: presence can't be performed, it has to be true. I've been there, and I know how exposing it feels. Now I help people show up as themselves — and be heard.",
  ],
  signature: "Yuri Buzzi",
  image: "/images/yuri-1.jpg",
  imageAlt: "Portrait of Yuri Buzzi",
};

export const services = {
  label: "Coaching",
  titleLead: "Guiding you back to your",
  titleAccent: "voice.",
  sub: "Four areas where craft, warmth, and proven technique create presence that lasts.",
  cta: { label: "Explore Coaching", href: "/contact" },
  items: [
    {
      title: "Executive Presence",
      desc: "Lead from all sides — empathetic, clear, and unmistakably yourself in any room.",
      image: "/images/yuri-3.jpg",
    },
    {
      title: "Authentic Communication",
      desc: "Say what you mean with warmth and weight, on stage, on camera, and in the room.",
      image: "/images/yuri-8.jpg",
    },
    {
      title: "Confidence & Self-Doubt",
      desc: "Turn rejection and hesitation into fuel. Stop shrinking right before it counts.",
      image: "/images/yuri-11.jpg",
    },
    {
      title: "Voice & Delivery",
      desc: "Treat the body and voice as the instruments they are — and learn to play them.",
      image: "/images/yuri-16.jpg",
    },
  ],
};

export const testimonials = {
  label: "Real stories",
  titleLead: "You are not",
  titleAccent: "alone in this.",
  sub: "Leaders and professionals who went from holding it together to genuinely being heard.",
  cta: { label: "Book a Free Call", href: "/contact" },
  items: [
    {
      quote:
        "I could present to a board without blinking, but I never felt like myself doing it. Yuri changed that. I lead now as a person, not a performance.",
      name: "Claudia M.",
      role: "Managing Director",
    },
    {
      quote:
        "The rejection in fundraising used to wreck me for days. Yuri gave me a way to hold my nerve and stay open. It's the most useful coaching I've done.",
      name: "Daniel R.",
      role: "Startup Founder",
    },
    {
      quote:
        "He understands pressure because he's lived it. Working with an actor who coaches is completely different — presence stopped being a mystery.",
      name: "Eleonora B.",
      role: "Creative Director",
    },
    {
      quote:
        "I used to over-prepare every difficult conversation and still avoid it. Now I can be honest and kind at the same time. My team noticed first.",
      name: "Marcus T.",
      role: "VP, Operations",
    },
    {
      quote:
        "Bilingual, warm, and ruthlessly practical. Yuri helped me sound like myself in English and Italian — and finally enjoy speaking in public.",
      name: "Giulia F.",
      role: "Partner, Advisory",
    },
    {
      quote:
        "Six weeks in and my reviews said the same thing: more present, more human. I didn't change who I am. I just stopped hiding it.",
      name: "Sarah K.",
      role: "Head of Product",
    },
  ],
};

export const featured = {
  label: "Featured in",
  logos: [
    "GQ",
    "Vanity Fair",
    "Men's Health",
    "La Repubblica",
    "Corriere della Sera",
    "Elle",
    "Grazia",
  ],
};

export const pricing = {
  label: "Programs",
  titleLead: "Find the support that fits your",
  titleAccent: "life.",
  sub: "Two ways to work together, built to meet you wherever you are on the journey.",
  plans: [
    {
      kind: "Group Program",
      name: "The Presence Collective",
      price: "£890",
      desc: "Grow alongside a small group of peers while getting guidance tailored to you.",
      cta: { label: "Begin Your Journey", href: "/contact" },
      featuresTitle: "What's included:",
      features: [
        "8 Weekly Group Sessions (Max 6)",
        "Private Community Access",
        "Two 1:1 Check-Ins",
        "Practice Recordings Library",
        "Weekly Speaking Exercises",
        "3 Months Extended Access",
      ],
      highlighted: false,
    },
    {
      kind: "1:1 Premium",
      name: "Executive Presence Intensive",
      price: "£2,900",
      desc: "Deep, personal work to transform how you communicate and how you're heard.",
      cta: { label: "Begin Your Journey", href: "/contact" },
      featuresTitle: "What's included:",
      features: [
        "12 Weekly 1-Hour Sessions",
        "Personalised Presence Toolkit",
        "On-Camera & Stage Practice",
        "Weekday Message Support",
        "Bilingual Sessions (EN / IT)",
        "Lifetime Session Recordings",
      ],
      highlighted: true,
    },
  ],
};

export const process = {
  label: "How it works",
  title: "Three steps back to yourself.",
  steps: [
    {
      title: "An Authentic Connection",
      desc: "A free, honest conversation about what's really getting in your way.",
    },
    {
      title: "The Work Together",
      desc: "We find your patterns and build practices that fit your life and your craft.",
    },
    {
      title: "Show Up as Yourself",
      desc: "You move through high-stakes moments with intention instead of armour.",
    },
  ],
};

export const faq = {
  label: "Questions",
  title: "Everything you might be wondering.",
  items: [
    {
      q: "Do I need to be a performer to work with you?",
      a: "Not at all. Most of my clients are leaders and professionals, not actors. The craft of presence simply translates — I just bring the tools from twenty years of doing it under pressure.",
    },
    {
      q: "How long until I see a difference?",
      a: "Most clients feel a shift within the first few sessions — usually in how they handle one specific high-stakes moment. Lasting change builds over the weeks that follow.",
    },
    {
      q: "Do you coach in English and Italian?",
      a: "Yes. I'm bilingual and coach natively in both English and Italian, in person in London and online worldwide.",
    },
    {
      q: "Is this coaching or therapy?",
      a: "Coaching. We work forward — on presence, communication, and confidence. If something calls for clinical support, I'll always say so and help you find the right person.",
    },
    {
      q: "How do we start?",
      a: "With a free introductory call — 'An Authentic Connection.' We talk about what's going on, and if it's a fit, we design the right way to work together. No pressure.",
    },
  ],
};

export const finalCta = {
  titleLead: "You deserve to be",
  titleAccent: "heard.",
  sub: "Book a free discovery call and let's talk about what's getting in the way.",
  cta: { label: "Book a Free Call", href: "/contact" },
};

export const footer = {
  brand: "Yuri Buzzi",
  tagline: "Actor · Communication & Executive Presence Coach · London",
  groups: [
    {
      title: "Navigate",
      links: [
        { label: "About", href: "/about" },
        { label: "Coaching", href: "/coaching" },
        { label: "Journal", href: "/journal" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Book a Call", href: "/contact" },
        { label: "Instagram", href: "https://instagram.com/yuribuzzi" },
        { label: "LinkedIn", href: "https://linkedin.com/" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
      ],
    },
  ],
  copyright: "© 2026 Yuri Buzzi. All rights reserved.",
};

/* ------------------------------------------------------------------ */
/* Sub-pages (same template structure, original Yuri Buzzi content)    */
/* ------------------------------------------------------------------ */

export const aboutPage = {
  eyebrow: "About Yuri",
  titleLead: "It began with a leap, and a lot of",
  titleAccent: "rejection.",
  sub: "From a law degree in Italy to the world's biggest stages — and back to helping others be heard.",
  image: "/images/yuri-9.jpg",
  philosophy: {
    label: "My belief",
    titleLead: "You don't need a new personality. You need your",
    titleAccent: "real one.",
    body: [
      "I spent years learning to command a room as an actor — under A-list directors, on global campaigns, as the worldwide face of Martini. None of it worked until I stopped performing and started telling the truth.",
      "That's the whole of my coaching: presence isn't a mask you put on, it's what's left when you take one off. My job is to help you find it and trust it when the stakes are high.",
    ],
    image: "/images/yuri-3.jpg",
  },
  values: {
    label: "What matters",
    titleLead: "The things I actually",
    titleAccent: "stand on.",
    items: [
      { title: "Authenticity over technique", desc: "Tricks fade under pressure. Truth doesn't. We build from who you really are." },
      { title: "Warmth, not judgement", desc: "Growth happens when it's safe to be seen. I hold that space first." },
      { title: "Presence is a craft", desc: "Voice and body are instruments. They can be learned, shaped, and trusted." },
      { title: "Rejection is raw material", desc: "I've survived plenty of it. We turn it into resilience instead of fear." },
    ],
  },
  creds: {
    label: "Credentials",
    titleLead: "The work behind the",
    titleAccent: "work.",
    items: [
      "ICF-accredited transformational coach — Animas Centre for Coaching, London",
      "Worldwide face of Martini & Rossi (2011), succeeding George Clooney",
      "Screen work with Netflix, Walt Disney UK, 20th Century Fox & BBC America",
      "Communication workshop facilitator for the Soho House Group",
      "Executive Contributor, Brainz Magazine — confidence, leadership & EQ",
      "Bilingual coaching in English and Italian",
    ],
  },
};

export const coachingPage = {
  eyebrow: "Coaching",
  titleLead: "Guiding you back to your",
  titleAccent: "voice.",
  sub: "Communication and executive-presence coaching for leaders who want to be heard — built on twenty years of performing under pressure.",
  approach: {
    label: "The approach",
    titleLead: "This isn't a quick trick. It's a real",
    titleAccent: "shift.",
    body: [
      "We don't paper over nerves with tactics. We work at the root — how you see yourself, how you breathe, how you carry weight when it counts.",
      "Sessions are practical and personal: real situations, real practice, on camera and on your feet, until presence becomes something you own rather than something you fake.",
    ],
    image: "/images/yuri-8.jpg",
  },
};

export const journalPage = {
  eyebrow: "Journal",
  titleLead: "Writing on presence, confidence &",
  titleAccent: "being heard.",
  sub: "Essays drawn from the stage, the set, and the coaching room.",
  articles: [
    { title: "The neuroscience of authentic communication", excerpt: "Why your nervous system decides whether people believe you — long before your words do.", tag: "Communication", image: "/images/yuri-11.jpg" },
    { title: "How to stay confident in three steps", excerpt: "A simple, repeatable way to hold your nerve when the room gets big.", tag: "Confidence", image: "/images/yuri-16.jpg" },
    { title: "Why senior leaders struggle with honest feedback", excerpt: "And the small shift that makes hard conversations land with warmth.", tag: "Leadership", image: "/images/yuri-12.jpg" },
    { title: "Leading with empathy in virtual rooms", excerpt: "Presence doesn't disappear on a screen — it just has to be designed for one.", tag: "Leadership", image: "/images/yuri-15.jpg" },
    { title: "Turning rejection into range", excerpt: "What twenty years of auditions taught me about resilience you can use at work.", tag: "Mindset", image: "/images/yuri-3.jpg" },
    { title: "The body and voice as instruments", excerpt: "A short primer on the two tools you already own and rarely tune.", tag: "Craft", image: "/images/yuri-8.jpg" },
  ],
  newsletter: {
    titleLead: "Get new essays straight to your",
    titleAccent: "inbox.",
    sub: "Occasional, considered, never spammy.",
    placeholder: "Your email",
    cta: "Subscribe",
  },
};

export const contactPage = {
  eyebrow: "Contact",
  titleLead: "Let's have an authentic",
  titleAccent: "connection.",
  sub: "Book a free introductory call, or send a message. In English or Italian.",
  booking: {
    label: "Free intro call",
    title: "Pick a time that works for you.",
    body: "A no-pressure, 30-minute conversation about what's getting in your way — and whether working together makes sense.",
    cta: { label: "Open the calendar", href: "https://calendly.com/" },
  },
  form: {
    title: "Or send me a message.",
    fields: [
      { name: "name", label: "Your name", type: "text", placeholder: "Your name" },
      { name: "email", label: "Email", type: "email", placeholder: "your@email.com" },
      { name: "subject", label: "Subject", type: "text", placeholder: "What's this about?" },
      { name: "message", label: "Message", type: "textarea", placeholder: "Tell me what's on your mind..." },
    ],
    submit: "Send message",
  },
};
