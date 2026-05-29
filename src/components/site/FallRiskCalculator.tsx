import { useState } from "react";
import { ClipboardCheck, RotateCcw, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

type Question = {
  id: string;
  text: string;
  // each option carries a weighted score (0 low, 1 mid, 2 high)
  options: { label: string; score: number }[];
};

const questions: Question[] = [
  {
    id: "age",
    text: "How old is your parent?",
    options: [
      { label: "Below 60", score: 0 },
      { label: "60 – 70", score: 1 },
      { label: "71 – 80", score: 2 },
      { label: "Above 80", score: 3 },
    ],
  },
  {
    id: "history",
    text: "Have they had a fall in the last 12 months?",
    options: [
      { label: "No", score: 0 },
      { label: "Once — minor", score: 2 },
      { label: "More than once / required care", score: 3 },
    ],
  },
  {
    id: "balance",
    text: "How is their balance and walking?",
    options: [
      { label: "Steady, no help needed", score: 0 },
      { label: "Slightly unsteady on stairs / wet floors", score: 1 },
      { label: "Uses a stick / walker / holds walls", score: 2 },
    ],
  },
  {
    id: "vision",
    text: "Vision and lighting at home?",
    options: [
      { label: "Good vision, well-lit home", score: 0 },
      { label: "Reduced vision OR dim hallways/nights", score: 1 },
      { label: "Both reduced vision AND poor lighting", score: 2 },
    ],
  },
  {
    id: "bathroom",
    text: "Bathroom setup",
    options: [
      { label: "Anti-skid floor + grab bars installed", score: 0 },
      { label: "Some safety features, not all", score: 1 },
      { label: "Standard Indian bathroom, no modifications", score: 2 },
    ],
  },
  {
    id: "health",
    text: "Health conditions",
    options: [
      { label: "None significant", score: 0 },
      { label: "Diabetes / blood pressure / arthritis", score: 1 },
      { label: "Parkinson\u2019s, dementia, or post-stroke", score: 3 },
    ],
  },
];

function bucket(score: number, max: number) {
  const pct = (score / max) * 100;
  if (pct < 30)
    return {
      level: "Low risk",
      tone: "primary" as const,
      message:
        "Good news — your parent&apos;s fall risk looks low today. A preventive audit can keep it that way as they age.",
    };
  if (pct < 60)
    return {
      level: "Moderate risk",
      tone: "accent" as const,
      message:
        "Several risk factors are present. Small, targeted home modifications could significantly reduce the chance of a fall.",
    };
  return {
    level: "High risk",
    tone: "destructive" as const,
    message:
      "Multiple high-risk factors detected. We strongly recommend a professional home safety audit at the earliest.",
  };
}

export function FallRiskCalculator() {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number | undefined>>({});
  const [submitted, setSubmitted] = useState(false);

  const max = questions.reduce(
    (sum, q) => sum + Math.max(...q.options.map((o) => o.score)),
    0
  );
  const total = Object.values(answers).reduce<number>(
    (sum, v) => sum + (v ?? 0),
    0
  );
  const answeredCount = Object.values(answers).filter((v) => v !== undefined)
    .length;
  const allAnswered = answeredCount === questions.length;

  const result = submitted ? bucket(total, max) : null;

  return (
    <section
      id="risk-calculator"
      className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <ClipboardCheck className="h-3.5 w-3.5" />
            Free fall risk calculator
          </span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            How safe is your parent&apos;s home today?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Answer 6 quick questions to get your parent&apos;s personalised fall
            risk score and recommended next steps.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-border/60 bg-card p-6 shadow-xl sm:p-10">
          {!started ? (
            <div className="flex flex-col items-center text-center">
              <p className="max-w-lg text-base text-muted-foreground">
                Takes about 60 seconds. Six quick questions, one personalised
                fall risk score and next steps.
              </p>
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 text-base font-semibold text-accent-foreground shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                Start the fall risk quiz
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : !submitted ? (
            <>
              <div className="mb-6 flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  {answeredCount} of {questions.length} answered
                </span>
                <div className="h-1.5 w-40 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{
                      width: `${(answeredCount / questions.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <ol className="space-y-8">
                {questions.map((q, i) => (
                  <li key={q.id}>
                    <p className="font-semibold">
                      <span className="mr-2 text-primary">{i + 1}.</span>
                      {q.text}
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt) => {
                        const selected = answers[q.id] === opt.score;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() =>
                              setAnswers((a) => ({ ...a, [q.id]: opt.score }))
                            }
                            className={`rounded-xl border p-3 text-left text-sm transition-colors ${
                              selected
                                ? "border-primary bg-primary/10 text-foreground"
                                : "border-border hover:border-primary/40"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </li>
                ))}
              </ol>

              <button
                type="button"
                disabled={!allAnswered}
                onClick={() => setSubmitted(true)}
                className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent text-base font-semibold text-accent-foreground shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                Get my parent&apos;s fall risk score
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          ) : result && (
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Your result
              </p>
              <div
                className={`mx-auto mt-4 inline-flex flex-col items-center rounded-3xl border-2 px-8 py-6 ${
                  result.tone === "primary"
                    ? "border-primary/30 bg-primary/5"
                    : result.tone === "accent"
                      ? "border-accent/40 bg-accent/5"
                      : "border-destructive/40 bg-destructive/5"
                }`}
              >
                <p className="text-5xl font-bold">
                  {total}
                  <span className="text-2xl text-muted-foreground">
                    {" "}
                    / {max}
                  </span>
                </p>
                <p
                  className={`mt-2 text-lg font-semibold ${
                    result.tone === "primary"
                      ? "text-primary"
                      : result.tone === "accent"
                        ? "text-accent-foreground"
                        : "text-destructive"
                  }`}
                >
                  {result.level}
                </p>
              </div>
              <p
                className="mx-auto mt-6 max-w-xl text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: result.message }}
              />

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-md hover:bg-primary-dark"
                >
                  Book a free consultation
                  <ArrowRight className="h-4 w-4" />
                </a>
                {result.tone === "destructive" && (
                  <Link
                    to="/urgency"
                    className="inline-flex h-12 items-center rounded-full border border-destructive bg-destructive/5 px-6 text-sm font-semibold text-destructive hover:bg-destructive/10"
                  >
                    Urgent — start now
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                    setStarted(false);
                  }}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Start over
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
