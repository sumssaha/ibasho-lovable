export default function YesNoInput({
  question,
  subtext,
  value,
  onChange,
}: {
  question: string;
  subtext: string;
  value: boolean | undefined;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-medium text-foreground">{question}</p>
      <p className="text-sm text-muted-foreground">{subtext}</p>
      <div className="mt-3 flex gap-3">
        <button
          type="button"
          onClick={() => onChange(true)}
          className={`flex-1 rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
            value === true
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-background hover:border-primary/40"
          }`}
        >
          Yes
        </button>
        <button
          type="button"
          onClick={() => onChange(false)}
          className={`flex-1 rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
            value === false
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-background hover:border-primary/40"
          }`}
        >
          No
        </button>
      </div>
    </div>
  );
}
