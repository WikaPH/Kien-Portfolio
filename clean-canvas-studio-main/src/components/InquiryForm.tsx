import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { CheckIcon, CircleNotchIcon, PaperPlaneTiltIcon, WarningCircleIcon } from "@phosphor-icons/react";
import Cta from "@/components/kit/Cta";
import { EMAIL } from "@/data/profile";
import { NEEDS, cleanInquiry, inquiryMail, inquiryProblem, type InquiryField } from "@/lib/inquiry";
import { scrollToId } from "@/lib/lenis";
import { sfx } from "@/lib/sound";
import { cn } from "@/lib/utils";

const FIELD =
  "mt-2 w-full rounded-xl border border-ink/20 bg-white/80 px-4 py-3 text-base text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-ink/55 focus:border-ink focus:ring-2 focus:ring-ink/15 aria-[invalid=true]:border-ink";
const LABEL = "text-sm font-medium text-ink";

const ERROR: Record<InquiryField, string> = {
  problem: "Write a line or two here first.",
  email: "Enter an email I can reply to.",
};

/** Sends to api/contact.ts, which emails Kien. If that fails, the same message is ready to send by hand. */
const InquiryForm = ({ need: initial }: { need?: string | null }) => {
  const [form, setForm] = useState({ need: NEEDS.find((n) => n.id === initial)?.id ?? "ai", name: "", email: "", problem: "", when: "", leave_blank: "" });
  const [bad, setBad] = useState<InquiryField | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const done = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (state !== "sent") return;
    done.current?.focus({ preventScroll: true });
    // The form was taller than this message, so on a phone the message can land above the screen.
    scrollToId("inquiry-sent", 0);
  }, [state]);

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (key === bad) setBad(null);
    if (state === "failed") setState("idle");
  };

  const point = (field: InquiryField) => {
    setBad(field);
    document.getElementById(`inquiry-${field}`)?.focus();
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    const field = inquiryProblem(cleanInquiry(form));
    if (field) return point(field);
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
        signal: AbortSignal.timeout(25_000),
      });
      if (!res.ok || !(await res.json()).ok) throw new Error();
      sfx("success");
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  if (state === "sent")
    return (
      <div id="inquiry-sent" className="liquid-glass scroll-mt-24 rounded-[1.5rem] p-6 sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-white">
          <CheckIcon size={24} aria-hidden />
        </span>
        <h2 ref={done} tabIndex={-1} className="mt-6 font-hn text-2xl font-medium tracking-[-0.03em] text-ink outline-none">
          Your message is in my inbox.
        </h2>
        <p className="mt-2 max-w-[44ch] leading-relaxed text-ink/70">I’ll reply to {form.email.trim()}.</p>
        <Cta
          className="mt-6"
          variant="secondary"
          onClick={() => {
            setForm((f) => ({ ...f, problem: "", when: "" }));
            setState("idle");
          }}
        >
          Send Another
        </Cta>
      </div>
    );

  const mail = inquiryMail(cleanInquiry(form));
  const error = (field: InquiryField) =>
    bad === field && (
      <p id={`inquiry-${field}-error`} role="alert" className="mt-2 text-sm font-medium text-ink">
        {ERROR[field]}
      </p>
    );
  const invalid = (field: InquiryField) => ({ "aria-invalid": bad === field, "aria-describedby": bad === field ? `inquiry-${field}-error` : undefined });

  return (
    <form onSubmit={submit} noValidate aria-label="Contact Kien" className="liquid-glass flex flex-col gap-6 rounded-[1.5rem] p-5 sm:p-8">
      <fieldset>
        <legend className={LABEL}>What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {NEEDS.map((n) => (
            <label
              key={n.id}
              className={cn(
                "relative flex min-h-11 cursor-pointer select-none items-center rounded-full border px-4 text-sm transition-[color,border-color,transform] duration-200 active:scale-[0.97] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink/60 has-[:focus-visible]:ring-offset-2",
                form.need === n.id ? "border-transparent text-white" : "border-ink/20 bg-white/70 text-ink hover:border-ink/50",
              )}
            >
              <input type="radio" name="need" value={n.id} checked={form.need === n.id} onChange={set("need")} className="sr-only" data-sfx="tap" />
              {form.need === n.id && (
                <motion.span layoutId="need-pill" className="absolute -inset-px rounded-full bg-ink" transition={{ type: "spring", bounce: 0.2, visualDuration: 0.35 }} />
              )}
              <span className="relative font-medium">{n.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="inquiry-problem" className={LABEL}>
          {form.need === "talk" ? "Tell me about the event" : "What problem should it solve?"}
        </label>
        <textarea
          id="inquiry-problem"
          rows={4}
          required
          maxLength={5000}
          value={form.problem}
          {...invalid("problem")}
          onChange={set("problem")}
          placeholder={form.need === "talk" ? "The audience, the topic and the place" : "Who does the work today, and what slows them down"}
          className={cn(FIELD, "resize-y leading-relaxed")}
        />
        {error("problem")}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className={LABEL}>
            Your name
          </label>
          <input id="inquiry-name" autoComplete="name" maxLength={100} value={form.name} onChange={set("name")} className={FIELD} />
        </div>
        <div>
          <label htmlFor="inquiry-email" className={LABEL}>
            Your email
          </label>
          <input id="inquiry-email" type="email" inputMode="email" autoComplete="email" required maxLength={200} value={form.email} {...invalid("email")} onChange={set("email")} className={FIELD} />
          {error("email")}
        </div>
      </div>

      <div>
        <label htmlFor="inquiry-when" className={LABEL}>
          When do you need it?
        </label>
        <input id="inquiry-when" maxLength={200} value={form.when} onChange={set("when")} placeholder="Optional" className={FIELD} />
      </div>

      {/* Bots fill this in, people never see it. */}
      <input name="leave_blank" value={form.leave_blank} onChange={set("leave_blank")} tabIndex={-1} autoComplete="off" aria-hidden className="absolute h-px w-px opacity-0" />

      <div>
        <button
          type="submit"
          aria-disabled={state === "sending"}
          data-sfx="press"
          className="no-scale inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-white outline-none transition-[transform,opacity] duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ink/60 focus-visible:ring-offset-2 active:scale-[0.97] aria-disabled:opacity-70"
        >
          {state === "sending" ? <CircleNotchIcon size={17} aria-hidden className="animate-spin" /> : <PaperPlaneTiltIcon size={17} aria-hidden />}
          {state === "sending" ? "Sending" : "Send Message"}
        </button>
        <div role="status" className="mt-4 text-sm leading-relaxed text-ink/70">
          {state === "failed" ? (
            <p className="flex items-start gap-2 text-ink">
              <WarningCircleIcon size={18} aria-hidden className="mt-0.5 shrink-0" />
              <span>
                It didn’t send, and your message is still here.{" "}
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.text)}`} className="font-medium underline underline-offset-4">
                  Send it from your own email
                </a>{" "}
                instead.
              </span>
            </p>
          ) : (
            "It goes straight to my email. This site doesn’t store it."
          )}
        </div>
      </div>
    </form>
  );
};

export default InquiryForm;
