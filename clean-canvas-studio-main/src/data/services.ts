/** What Kien offers, and the questions people ask before hiring. Used by /work-with-me and /faq. */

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

export type Faq = { q: string; a: string };

export const HIRING_FAQS: Faq[] = [
  {
    q: "What do you build?",
    a: "AI products and custom software: assistants grounded in your own documents, internal tools that replace spreadsheets and paper, and web and mobile apps. I founded Wika PH, a language app on the App Store and Google Play, and built Dialecto, a tutor that runs without internet.",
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
    q: "How do you keep the AI from making things up?",
    a: "I make it answer from sources you trust, show where the answer came from, and test it on real questions before launch. In Dialecto, every answer is grounded in 89,050 dictionary entries and 24,963 example sentences.",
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

export const ABOUT_FAQS: Faq[] = [
  {
    q: "Who is Kien Serapio?",
    a: "Kien Serapio is the Founder and CEO of Wika PH, an AI engineer and a software developer from Quezon City, Philippines. He is one of StellarPH’s PH100 Brightest Minds Under 30.",
  },
  {
    q: "Who founded Wika PH?",
    a: "Kien Serapio founded Wika PH in 2026. The app teaches Tagalog, Cebuano, Ilocano, Hiligaynon and Asi through short lessons, quizzes and daily streaks.",
  },
  {
    q: "Can I invite Kien to speak?",
    a: "Yes. He speaks to schools, communities and companies about building with AI, AI ethics, and starting a company as a student. Send the date, the audience and the topic.",
  },
];
