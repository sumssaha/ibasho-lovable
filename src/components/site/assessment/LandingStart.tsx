import { ArrowRight } from "lucide-react";

export default function LandingStart({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col items-center gap-8 rounded-3xl border border-border/60 bg-card p-8 text-center shadow-xl sm:p-12 lg:flex-row lg:justify-between lg:text-left">
      <div className="max-w-2xl">
        <h3 className="text-2xl font-bold sm:text-3xl">
          Your parent&apos;s fall risk calculator
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Falls are preventable. This 2-minute assessment helps you identify
          risk factors and learn simple, meaningful steps to make your
          parent&apos;s home safer.
        </p>
        <p className="mt-4 text-sm italic text-accent-foreground">
          Takes less than 2 minutes. No personal data stored.
        </p>
      </div>

      <button
        type="button"
        onClick={onStart}
        className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-accent px-7 text-base font-semibold text-accent-foreground shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
      >
        Start assessment
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
