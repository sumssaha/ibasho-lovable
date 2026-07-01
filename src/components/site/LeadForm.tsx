import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

type Situation = "recent" | "near-miss" | "preventive";

const situations: { value: Situation; label: string }[] = [
  { value: "recent", label: "My parent had a recent fall" },
  {
    value: "near-miss",
    label:
      "My parent had a near miss / doctor suggested home safety modifications",
  },
  { value: "preventive", label: "I am taking preventive measures" },
];

const messages: Record<Situation, string> = {
  recent:
    "Sorry to hear that your parent had a fall. We hope they're recovering well. Be assured — we'll get in touch with you within 2 hours.",
  "near-miss":
    "We understand your concern for your parents. Preventing a fall is very important to us too. We're committed to a smooth experience and will contact you at the earliest.",
  preventive:
    "Thank you for being proactive. Preventing your parent's fall is very important to us too. We're committed to a smooth experience and will contact you at the earliest.",
};

export function LeadForm() {
  const [submitted, setSubmitted] = useState<Situation | null>(null);
  const [situation, setSituation] = useState<Situation>("preventive");

  if (submitted) {
    return (
      <section id="contact" className="bg-primary/5 py-20">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <CheckCircle2 className="mx-auto h-14 w-14 text-primary" />
          <h2 className="mt-6 text-3xl font-bold">Thank you.</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {messages[submitted]}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="bg-primary/5 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-2 text-center lg:text-left">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Tell us about your parent.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Share a few details and we&apos;ll get back to you with next steps.
            For recent falls, expect a response within 2 hours.
          </p>
        </div>

        <form
          className="rounded-3xl border border-border/60 bg-card p-6 shadow-xl sm:p-8 lg:col-span-3"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(situation);
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium">Your name</span>
              <input
                required
                type="text"
                className="h-11 rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium">
                WhatsApp no. (with country code)
              </span>
              <input
                required
                type="tel"
                placeholder="+91 98xxxxxxxx"
                className="h-11 rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium">
                Email{" "}
                <span className="text-muted-foreground font-normal">
                  (optional)
                </span>
              </span>
              <input
                type="email"
                className="h-11 rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium">
                Parent&apos;s city in India
              </span>
              <input
                required
                type="text"
                className="h-11 rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
          </div>

          <fieldset className="mt-6">
            <legend className="text-sm font-medium">
              What is your current situation?
            </legend>
            <div className="mt-3 space-y-2">
              {situations.map((s) => (
                <label
                  key={s.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                    situation === s.value
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="situation"
                    value={s.value}
                    checked={situation === s.value}
                    onChange={() => setSituation(s.value)}
                    className="mt-1 h-4 w-4 accent-primary"
                  />
                  <span className="text-sm">{s.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="submit"
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-accent text-base font-semibold text-accent-foreground shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            Request free consultation
          </button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            We respect your privacy. No spam — only what you need.
          </p>
        </form>
      </div>
    </section>
  );
}
