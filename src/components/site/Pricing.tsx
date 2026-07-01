import {
  Check,
  Sparkles,
  ClipboardList,
  Package,
  Wrench,
  BookOpen,
  CalendarCheck,
  ShieldCheck,
} from "lucide-react";

const features: {
  text: string;
  highlights: { word: string; tone: "primary" | "accent" | "destructive" }[];
}[] = [
  {
    text: "Bathroom safety: grab bars, floor coating, toilet support, hazard removal",
    highlights: [
      { word: "Bathroom safety", tone: "primary" },
      { word: "grab bars", tone: "accent" },
      { word: "floor coating", tone: "accent" },
    ],
  },
  {
    text: "Improved lighting throughout",
    highlights: [{ word: "Improved lighting", tone: "primary" }],
  },
  {
    text: "Bedroom & hallway safety: easy lights, bed support, hazard removal",
    highlights: [
      { word: "Bedroom & hallway safety", tone: "primary" },
      { word: "bed support", tone: "accent" },
    ],
  },
  {
    text: "Safety essentials: hazard removal, safety rugs, safety slippers",
    highlights: [
      { word: "Safety essentials", tone: "primary" },
      { word: "safety rugs", tone: "accent" },
      { word: "safety slippers", tone: "accent" },
    ],
  },
];

const included = [
  {
    icon: ClipboardList,
    text: "Professional safety assessment (worth ₹15,000)",
  },
  { icon: Package, text: "All products & materials" },
  { icon: Wrench, text: "Installation as per global safety guidelines" },
  { icon: BookOpen, text: "Comfort Living Guide — Ibasho's special guide" },
  { icon: CalendarCheck, text: "1 follow-up visit" },
  { icon: ShieldCheck, text: "5 years warranty" },
];

function toneClass(tone: "primary" | "accent" | "destructive") {
  if (tone === "primary") return "text-primary";
  if (tone === "accent")
    return "text-accent-foreground bg-accent/30 px-1 rounded";
  return "text-destructive";
}

function renderHighlighted(
  text: string,
  highlights: { word: string; tone: "primary" | "accent" | "destructive" }[],
) {
  if (highlights.length === 0) return text;
  // Build regex matching any highlight word
  const pattern = new RegExp(
    "(" +
      highlights
        .map((h) => h.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|") +
      ")",
    "g",
  );
  const parts = text.split(pattern);
  return parts.map((p, i) => {
    const match = highlights.find((h) => h.word === p);
    if (match) {
      return (
        <strong key={i} className={`font-bold ${toneClass(match.tone)}`}>
          {p}
        </strong>
      );
    }
    return <span key={i}>{p}</span>;
  });
}

export function Pricing() {
  return (
    <section id="plans" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Pricing
        </p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
          How much does it cost?
        </h2>
      </div>

      <div className="mt-10 grid gap-8 rounded-3xl border border-border/70 bg-card p-8 shadow-xl sm:p-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent">
            <Sparkles className="h-3.5 w-3.5" /> Most popular
          </span>
          <p className="mt-6 text-sm text-muted-foreground">Starting from</p>
          <p className="mt-1 font-display text-5xl font-bold text-deep">
            ₹50,000
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Best for: parents over 70, preventive measures, comfortable living.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary-dark sm:w-auto"
          >
            Get a personalised quote
          </a>
        </div>

        <div className="lg:col-span-3">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-deep">
              What you get
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {features.map((f) => (
                <li key={f.text} className="flex gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{renderHighlighted(f.text, f.highlights)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 border-t border-border pt-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-deep">
              Inclusive of
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {included.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
