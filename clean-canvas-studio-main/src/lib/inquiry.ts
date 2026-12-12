/**
 * The contact form's rules, shared by the form and the function that sends it (api/contact.ts).
 * Keep this file free of "@/" imports: Vercel compiles the function on its own and does not know that alias.
 */
export const NEEDS = [
  { id: "ai", label: "AI product" },
  { id: "software", label: "Custom software" },
  { id: "plan", label: "Help with the plan" },
  { id: "talk", label: "Talk or workshop" },
] as const;

export type Inquiry = { need: string; name: string; email: string; problem: string; when: string };
export type InquiryField = "email" | "problem";

const MAX = { name: 100, email: 200, problem: 5000, when: 200 };

export const isEmail = (s: string) => s.length <= MAX.email && /^[^\s@<>"',;:()[\]\\]+@[^\s@<>"',;:()[\]\\]+\.[^\s@<>"',;:()[\]\\]{2,}$/.test(s);

/** Trimmed and capped. One-line fields lose their line breaks, so they can never add an email header. */
export const cleanInquiry = (raw: unknown): Inquiry => {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const text = (k: keyof typeof MAX) => (typeof r[k] === "string" ? (r[k] as string) : "").trim().slice(0, MAX[k]);
  const line = (k: keyof typeof MAX) => text(k).replace(/\s+/g, " ");
  return { need: NEEDS.find((n) => n.id === r.need)?.id ?? "ai", name: line("name"), email: text("email"), problem: text("problem"), when: line("when") };
};

/** The first field that needs fixing, or null when it can be sent. */
export const inquiryProblem = (i: Inquiry): InquiryField | null => (!i.problem ? "problem" : !isEmail(i.email) ? "email" : null);

export const inquiryMail = (i: Inquiry) => {
  const label = NEEDS.find((n) => n.id === i.need)!.label;
  return {
    subject: `${label}: ${i.name || i.email || "new inquiry"}`,
    text: `${i.problem}\n\n${i.when ? `When: ${i.when}\n` : ""}From: ${[i.name, i.email].filter(Boolean).join(", ")}`,
  };
};
