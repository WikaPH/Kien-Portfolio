/**
 * The contact form's rules, shared by the form and the function that sends it (api/contact.ts).
 * Keep this file free of "@/" imports: Vercel compiles the function on its own and does not know that alias.
 */
export type Inquiry = { subject: string; name: string; email: string; message: string; when: string };
export type InquiryField = "email" | "message";

const MAX = { subject: 150, name: 100, email: 200, message: 5000, when: 200 };

export const isEmail = (s: string) => s.length <= MAX.email && /^[^\s@<>"',;:()[\]\\]+@[^\s@<>"',;:()[\]\\]+\.[^\s@<>"',;:()[\]\\]{2,}$/.test(s);

/** Trimmed and capped. One-line fields lose their line breaks, so they can never add an email header. */
export const cleanInquiry = (raw: unknown): Inquiry => {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const text = (k: keyof typeof MAX) => (typeof r[k] === "string" ? (r[k] as string) : "").trim().slice(0, MAX[k]);
  const line = (k: keyof typeof MAX) => text(k).replace(/\s+/g, " ");
  return { subject: line("subject"), name: line("name"), email: text("email"), message: text("message"), when: line("when") };
};

/** The first field that needs fixing, or null when it can be sent. */
export const inquiryProblem = (i: Inquiry): InquiryField | null => (!i.message ? "message" : !isEmail(i.email) ? "email" : null);

export const inquiryMail = (i: Inquiry) => ({
  subject: i.subject || `New message from ${i.name || i.email || "your website"}`,
  text: `${i.message}\n\n${i.when ? `When: ${i.when}\n` : ""}From: ${[i.name, i.email].filter(Boolean).join(", ")}`,
});
