/** The companies on /contact and what Kien built for each. Every fact here is also in ./projects.ts or ./profile.ts. */

export type Result = { value: number; suffix?: string; label: string; company: string; logo: string };

export const RESULTS: Result[] = [
  { value: 88, suffix: "%", label: "less time spent on routine operational tasks.", company: "Equilife Medical", logo: "/logos/equilife.webp" },
  { value: 207614, label: "records moved out of 62 spreadsheets and into one system.", company: "Equilife Medical", logo: "/logos/equilife.webp" },
  { value: 40, suffix: "%", label: "faster from design to prototype, with an AI workflow.", company: "DEVCON Philippines", logo: "/logos/devcon.jpg" },
  { value: 5000, suffix: "+", label: "monthly commuters on the bus company websites I published and maintained.", company: "Easybus PH", logo: "/logos/easybus.png" },
];

/** Project slugs, in display order. Name, image and status come from ./projects.ts. */
export const CLIENT_WORK: { slug: string; built: string }[] = [
  { slug: "kpve", built: "An Australian venture studio’s website, with the CRM, invoices and client portal behind it." },
  { slug: "kap-group", built: "A website, staff admin and iOS investor app for an Australian property investment firm." },
  { slug: "doc-on-call", built: "A patient app, clinic dashboard and AI receptionist for an Australian health group." },
  { slug: "sda-rentals", built: "Disability housing rentals in Australia, from application to signature, in one app." },
  { slug: "rare-gem", built: "A gemstone marketplace: landing site, backend and mobile app." },
  { slug: "bytheway", built: "A marketplace of AI personas you can chat with and hear." },
];

export const TEAMS: { company: string; logo: string; built: string }[] = [
  { company: "DEVCON Philippines", logo: "/logos/devcon.jpg", built: "The design system, Missions and Jobs Board for DEVCON+, the hub for 11 chapters and 60,000+ members." },
  { company: "NMBLR AI Foundry", logo: "/logos/nmblr-mark.jpg", built: "Testing for Forge, its core AI technology, and a rewards system built for large consumer brands." },
  { company: "Easybus PH", logo: "/logos/easybus.png", built: "Booking flows and websites for Ohayami Trans, DLTB Co. and Raymond." },
  { company: "Globe Telecom", logo: "/logos/globe.png", built: "Social cards and key visuals for GlobeICON and Globe of Good, seen by 300,000+ followers." },
];

/** In progress, so it has no case study yet. */
export const BUILDING_NOW = {
  name: "Vignette",
  text: "A writing desk for novelists, with an AI that reads your story and keeps track of its characters, places and scenes. It never changes your words.",
  url: "https://vignette-ai-writing.vercel.app",
  image: { src: "/work/vignette/home.webp", w: 1800, h: 1125, alt: "Vignette’s home screen, asking the writer to describe a story idea" },
};
