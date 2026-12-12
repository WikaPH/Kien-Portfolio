/** What Kien offers, and the questions people ask before hiring. Used by /work-with-me and /faq. */

import { WIKA } from "@/data/profile";

/** Paste a booking page address here (Cal.com, Calendly…) and a "Book a call" button appears. */
export const BOOKING_URL = "";

export type Offer = { id: "scope" | "build" | "support"; name: string; blurb: string; gets: string[] };

export const OFFERS: Offer[] = [
  {
    id: "scope",
    name: "Scoping sprint",
    blurb: "The place to start. I learn how your team works today and turn it into a plan you can act on.",
    gets: ["A map of the workflow", "A build plan in phases", "A quote for each phase"],
  },
  {
    id: "build",
    name: "Build",
    blurb: "An AI product or custom software, built in phases, so you use real software early instead of waiting for the end.",
    gets: ["Acceptance checks for each phase", "Web, mobile and AI features", "Testing before every release"],
  },
  {
    id: "support",
    name: "Support",
    blurb: "Software needs care after launch. A monthly arrangement keeps it working and improving.",
    gets: ["Fixes and monitoring", "Checks on the AI’s answers", "Improvements from real use"],
  },
];

export const STEPS = [
  { title: "Tell me the problem", text: "Who does the work today, what slows them down, and when you need it solved." },
  { title: "Agree on the first phase", text: "You see the scope, the price and how we’ll know it’s done, in writing." },
  { title: "Build and check", text: "I build, you try it, and we fix what real use shows." },
  { title: "Launch and improve", text: "It goes live, and we decide together what comes next." },
];

export type Faq = {
  q: string;
  /** The answer on its own: this is what search engines and AI tools quote. */
  a: string;
  /** "How I can help": only on questions about hiring or inviting Kien. */
  help?: string;
  link?: { label: string; to: string };
};

export const HIRING_FAQS: Faq[] = [
  {
    q: "What do you build?",
    a: "AI products and custom software: assistants grounded in your own documents, internal tools that replace spreadsheets and paper, and web and mobile apps. I founded Wika PH, a language app on the App Store and Google Play, and led ATLAS, the operations platform for Equilife Medical.",
  },
  {
    q: "How much does a project cost?",
    a: "It depends on the scope, so I quote each project instead of publishing one price. A chatbot for one team and a system for a whole company are different jobs. The scoping sprint ends with a quote for each phase, so you know the cost before the build starts.",
  },
  {
    q: "Who does the work?",
    a: "I do. You talk to the person who designs the system and writes the code. If a project needs more people, we agree on that before it starts.",
  },
  {
    q: "What happens to my data?",
    a: "We agree in writing on which services can see your data before I build. When data can’t leave your own computers, some AI models can run on them directly.",
  },
  {
    q: "Do you work with clients outside the Philippines?",
    a: "Yes. I’m based in Quezon City and have built products for teams in Australia and the Philippines.",
  },
  {
    q: "Do you still take on small projects?",
    a: "Yes, when one clear problem is behind them. Tell me what you need and I’ll say honestly whether I’m the right person for it.",
  },
];

const WHO: Faq = {
  q: "Who is Kien Serapio?",
  a: "Kien Serapio is the Founder and CEO of Wika PH, an AI engineer and a software developer from Quezon City, Philippines. He is one of StellarPH’s PH100 Brightest Minds Under 30.",
};

/** Everything on /faq, in page order. */
export const FAQ_GROUPS: { id: string; title: string; items: Faq[] }[] = [
  { id: "hiring", title: "Working with me", items: HIRING_FAQS },
  {
    id: "ai",
    title: "AI for your business",
    items: [
      {
        q: "What does an AI engineer do?",
        a: "An AI engineer turns AI models into products people can rely on. That means connecting the AI to the right data, setting its limits, testing its answers and building the software around it. A good demo is easy. Making it work every day for real users is the hard part.",
      },
      {
        q: "What is the difference between an AI engineer and a software developer?",
        a: "A software developer builds systems that follow exact rules. An AI engineer also works with models that can answer differently each time, so testing and backup plans matter more. Most AI products need both skills.",
      },
      {
        q: "What is RAG in AI, and why do businesses use it?",
        a: "RAG, or retrieval-augmented generation, makes AI look things up in your documents before it answers. Businesses use it because answers come from their own information and can be traced to a source. In ATLAS, the platform I led for Equilife Medical, it searches engineering manuals to help diagnose faulty equipment.",
        link: { label: "See how ATLAS works", to: "/work/atlas" },
      },
      {
        q: "Can AI read and search my company’s documents?",
        a: "Yes. AI can read receipts, invoices, manuals and policies, then file them or make them searchable. Equilife’s ATLAS reads receipts and invoices and files them automatically. Results depend on your documents, so outdated or conflicting files need fixing first.",
      },
      {
        q: "What is an AI agent, and does my business need one?",
        a: "An AI agent takes steps for you, like checking a record, filling in a form or updating a system. You need one when a task has several steps that change each time. If the steps never change, simple automation is cheaper and safer.",
      },
      {
        q: "How do you make sure AI gives accurate answers?",
        a: "Ground it in trusted sources, test it on real questions and keep a person in charge of important decisions. Equilife’s ATLAS searches actual engineering manuals instead of guessing, and it routes approvals to the right department. No AI is right every time, so the system has to plan for mistakes.",
        help: "Before we build, we’ll agree on what a good answer looks like and what the AI should never decide alone.",
      },
      {
        q: "Can AI understand Filipino and other Philippine languages?",
        a: "Yes, but not equally well. AI handles Tagalog far better than most regional languages. At Wika PH, learners practice speaking with an AI tutor, and we don’t leave the language to AI alone. For Asi, we validate our content with the Romblon Provincial Office.",
      },
      {
        q: "Will AI replace my employees?",
        a: "AI is better at replacing repetitive work than replacing people. With Equilife’s ATLAS, routine tasks that took about two hours now take under 10 minutes, while the team still runs the operation. AI can produce output, but it can’t understand why your customers need something.",
      },
    ],
  },
  {
    id: "software",
    title: "Custom software",
    items: [
      {
        q: "When should a business replace spreadsheets with custom software?",
        a: "Replace them when your team spends more time fixing the spreadsheet than doing the work. The signs are duplicate files, numbers that don’t match, and one person who knows how it all works. For Equilife Medical, we moved 207,614 records from 62 spreadsheets into one platform.",
      },
      {
        q: "Should I buy software or build a custom system?",
        a: "Build a custom system when nothing you can buy truly solves your problem. If you pay for several tools and still fill the gaps with spreadsheets, or change how you work to suit the software, you’ve outgrown buying. If one product already does the job well, buy it. If you’ve looked and nothing fits, I’d love to build it for you, starting with the part that hurts most.",
      },
      {
        q: "Can business software work without internet?",
        a: "Yes. An offline-first app saves work on the device, then syncs when the signal returns. I led ATLAS this way so Equilife’s drivers and engineers could keep working when the connection drops. It should be planned from day one, because adding it later often means a rebuild.",
      },
      {
        q: "What technologies do you use to build apps?",
        a: "I mostly use React, Next.js, React Native and TypeScript, with PostgreSQL for data and Python for AI services. They’re widely used, so you’re not stuck with one developer forever.",
        help: "You don’t need to know any of these. Tell me what you want people to do, and I’ll choose the tools and explain why in plain words.",
      },
      {
        q: "Can you fix or improve an existing app?",
        a: "Yes. An existing app can often be improved without starting over. The first step is finding out what works, what breaks and what’s risky to change. A full rebuild only makes sense when the foundation can’t support what you need next.",
        help: "Send me the app and your biggest complaint about it. I’ll tell you what I’d keep, fix and replace.",
      },
    ],
  },
  {
    id: "design",
    title: "Design",
    items: [
      {
        q: "What is a design engineer?",
        a: "A design engineer designs a product and builds it in code. Less gets lost between the design and the finished app, because one person understands both. Code is the engine and design is the steering wheel. You need both to get anywhere.",
      },
      {
        q: "Do you design apps as well as build them?",
        a: "Yes. I design and build apps, from the first user flow to the version in people’s hands. Wika PH is the best example. I founded it and lead a team of six, and we designed its lessons, streaks and leagues around Filipino culture instead of a generic template.",
        help: "You can come to me with a rough idea. You don’t need a finished design first.",
      },
      {
        q: "What is a design system, and do I need one?",
        a: "A design system is a shared set of colors, text styles and components that keeps a product consistent. You need one when several people build many screens. A small website only needs a few clear rules. I worked on one for DEVCON+, the hub for 11 chapters.",
      },
      {
        q: "Can you turn a Figma design into a working website or app?",
        a: "Yes. A Figma design can become a working website or app, but most files leave things out, like small phones, loading, errors and empty screens. Those gaps need answers before the build, not after launch.",
        help: "Send me your Figma file. I’ll point out what’s missing, then build it in reusable parts so it’s easier to update later.",
      },
      {
        q: "How is AI changing product design?",
        a: "AI makes the first version much faster. At DEVCON, an AI workflow sped up our design-to-prototype work by 40%. But AI can’t feel the frustration of someone lost on a screen, so people still have to decide what’s clear and what’s worth building.",
      },
    ],
  },
  {
    id: "founder",
    title: "Kien and Wika PH",
    items: [
      WHO,
      {
        q: "What is Wika PH?",
        a: "Wika PH is a language-learning app for the languages of the Philippines. It teaches Tagalog, Cebuano, Ilocano, Hiligaynon and Asi through short lessons, quizzes and daily streaks. Kien Serapio founded it in 2026, and it’s on the App Store and Google Play.",
        link: { label: "Read the Wika PH story", to: "/work/wika-ph" },
      },
      {
        q: "Why did you start Wika PH?",
        a: "I started Wika PH because the Philippines has more than 180 languages, yet most learning tools only teach Tagalog. Filipinos abroad lose their grandparents’ language, and kids at home grow up unable to speak their region’s own. About 36% of our new learners study to connect with family.",
      },
      {
        q: "How many downloads does Wika PH have?",
        a: `Wika PH has ${WIKA.headline.value.toLocaleString("en-US")} downloads across the App Store and Google Play since its September 2026 launch. Learners have completed over 41,500 lessons, and half of new learners live outside the Philippines.`,
      },
      {
        q: "What awards has Kien Serapio won?",
        a: "Kien Serapio is one of StellarPH’s PH100 Brightest Minds Under 30 for 2026. He was Champion at the Aral Arcade Game Jam in 2025, and his team’s game, Eclipse, won Most Fun Game at Global Game Jam 2026 in CIIT. With Wika PH, he won 1st Place at Founders Live Manila, 1st Runner-Up at Developer Camp Manila and Silver at StartUp QC.",
        link: { label: "See all awards", to: "/awards" },
      },
      {
        q: "What should a first-time founder build first?",
        a: "Build the smallest thing that solves one real problem for one kind of person. Before you code, write down who it’s for, what it must do and what you’re leaving out. Wika PH’s beta had 48 active learners before thousands of people downloaded it.",
        link: { label: "How long an MVP takes", to: "/mvp-development-philippines" },
      },
    ],
  },
  {
    id: "students",
    title: "Students and events",
    items: [
      {
        q: "How do I start learning AI engineering as a student?",
        a: "Learn basic programming, then build one small app that uses AI. Pick a problem you actually have, like searching your own class notes. Test it, see where it fails and fix it. You’ll learn more from that than from collecting courses. I was once a computer science student staring at a blank code editor, completely lost. You don’t have to feel ready to start.",
      },
      {
        q: "What should I put in my first tech portfolio?",
        a: "Start with one project you can explain without opening the code. Say who it helps, what problem it solves, what you built and what you’d do differently. Add a demo people can try. One honest project beats five copied tutorials.",
        link: { label: "See how I show my projects", to: "/work" },
      },
      {
        q: "What topics do you speak about?",
        a: "I speak about building AI tools people can trust, AI ethics, designing with AI, career readiness and starting a company young. I’ve spoken for DEVCON Manila, Batangas State University, José Rizal University and SK Pembo in Taguig.",
        help: "Tell me who’s in the room and what they’re worried about. I’ll shape the talk around them.",
      },
      {
        q: "Do you run AI workshops for schools and companies?",
        a: "Yes. I run hands-on AI workshops in the Philippines for students, communities and teams. In March 2026, I led a Google Study Jam where 70 builders went from an idea to a design and a working front end.",
        help: "Tell me who’s coming, what they already know and what they should be able to do by the end. I’ll build the session around that.",
        link: { label: "More about talks and workshops", to: "/ai-workshops-philippines" },
      },
    ],
  },
];

export const ALL_FAQS: Faq[] = FAQ_GROUPS.flatMap((g) => g.items);
