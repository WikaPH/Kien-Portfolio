import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { CheckIcon, CopyIcon, PaperPlaneTiltIcon } from "@phosphor-icons/react";
import Cta from "@/components/kit/Cta";
import { EMAIL } from "@/data/profile";
import { sfx } from "@/lib/sound";
import { cn } from "@/lib/utils";

const NEEDS = [
  { id: "ai", label: "AI product" },
  { id: "software", label: "Custom software" },
  { id: "plan", label: "Help with the plan" },
  { id: "talk", label: "Talk or workshop" },
] as const;

const FIELD =
  "w-full rounded-xl border border-ink/20 bg-white/80 px-4 py-3 text-base text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-ink/45 focus:border-ink focus:ring-2 focus:ring-ink/15 aria-[invalid=true]:border-ink";

/**
 * The site has no server, so this writes the email and opens it in the visitor's own mail app. They press send
 * themselves. Without a mail app, Copy message does the same job.
 */
const InquiryForm = ({ need: initial }: { need?: string | null }) => {
  const [need, setNeed] = useState<string>(NEEDS.find((n) => n.id === initial)?.id ?? "ai");
  const [name, setName] = useState("");
  const [problem, setProblem] = useState("");
  const [when, setWhen] = useState("");
  const [missing, setMissing] = useState(false);
  const [state, setState] = useState<"idle" | "opened" | "copied" | "failed">("idle");

  const label = NEEDS.find((n) => n.id === need)!.label;
  const subject = `${label}: ${name.trim() || "new inquiry"}`;
  const body = `Hi Kien,\n\n${problem.trim()}\n${when.trim() ? `\nWhen: ${when.trim()}\n` : ""}\n${name.trim()}`;

  const ready = () => {
    const ok = problem.trim() !== "";
    setMissing(!ok);
    if (!ok) document.getElementById("inquiry-problem")?.focus();
    return ok;
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!ready()) return;
    setState("opened");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copy = async () => {
    if (!ready()) return;
    try {
      await navigator.clipboard.writeText(`To: ${EMAIL}\nSubject: ${subject}\n\n${body}`);
      sfx("success");
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <form onSubmit={submit} noValidate className="liquid-glass flex flex-col gap-6 rounded-[1.5rem] p-5 sm:p-8">
      <fieldset>
        <legend className="text-sm font-medium text-ink">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {NEEDS.map((n) => (
            <label
              key={n.id}
              className={cn(
                "relative flex min-h-11 cursor-pointer select-none items-center rounded-full border px-4 text-sm transition-[color,border-color,transform] duration-200 active:scale-[0.97] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink/60 has-[:focus-visible]:ring-offset-2",
                need === n.id ? "border-transparent text-white" : "border-ink/20 bg-white/70 text-ink hover:border-ink/50",
              )}
            >
              <input type="radio" name="need" value={n.id} checked={need === n.id} onChange={() => setNeed(n.id)} className="sr-only" data-sfx="tap" />
              {need === n.id && (
                <motion.span layoutId="need-pill" className="absolute -inset-px rounded-full bg-ink" transition={{ type: "spring", bounce: 0.2, visualDuration: 0.35 }} />
              )}
              <span className="relative font-medium">{n.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="inquiry-problem" className="text-sm font-medium text-ink">
          {need === "talk" ? "Tell me about the event" : "What problem should it solve?"}
        </label>
        <textarea
          id="inquiry-problem"
          rows={4}
          required
          value={problem}
          aria-invalid={missing}
          aria-describedby={missing ? "inquiry-error" : undefined}
          onChange={(e) => {
            setProblem(e.target.value);
            setMissing(false);
            setState("idle");
          }}
          placeholder={need === "talk" ? "The audience, the topic and the place" : "Who does the work today, and what slows them down"}
          className={cn(FIELD, "mt-2 resize-y leading-relaxed")}
        />
        {missing && (
          <p id="inquiry-error" role="alert" className="mt-2 text-sm font-medium text-ink">
            Write a line or two here first.
          </p>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className="text-sm font-medium text-ink">
            Your name
          </label>
          <input id="inquiry-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={cn(FIELD, "mt-2")} />
        </div>
        <div>
          <label htmlFor="inquiry-when" className="text-sm font-medium text-ink">
            When do you need it?
          </label>
          <input id="inquiry-when" value={when} onChange={(e) => setWhen(e.target.value)} placeholder="Optional" className={cn(FIELD, "mt-2")} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          data-sfx="press"
          className="no-scale inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-white outline-none transition-transform duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ink/60 focus-visible:ring-offset-2 active:scale-[0.97]"
        >
          <PaperPlaneTiltIcon size={17} aria-hidden /> Open In My Email
        </button>
        <Cta onClick={copy} variant="secondary">
          Copy Message
        </Cta>
      </div>
      <p role="status" className="flex min-h-5 items-center gap-2 text-sm text-ink/65">
        {state === "opened" && "Your email app should be open. Press send there and it reaches me."}
        {state === "copied" && (
          <>
            <CheckIcon size={16} aria-hidden /> Copied. Paste it into an email to {EMAIL}.
          </>
        )}
        {state === "failed" && (
          <>
            <CopyIcon size={16} aria-hidden /> Your browser blocked copying. Write to {EMAIL}.
          </>
        )}
        {state === "idle" && "Nothing is sent or stored by this site."}
      </p>
    </form>
  );
};

export default InquiryForm;
