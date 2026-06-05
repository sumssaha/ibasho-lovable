export default function AssessmentResultChip({
  risk,
  score,
}: {
  risk: string | undefined;
  score: number;
}) {
  return (
    <div
      className={`inline-block space-y-2 rounded-2xl px-8 py-5 ${
        risk === "low"
          ? "bg-primary/15 text-primary-dark"
          : risk === "moderate"
            ? "bg-accent/20 text-accent-foreground"
            : "bg-destructive/15 text-destructive"
      }`}
    >
      <p className="text-sm font-normal text-foreground">
        Your parent&apos;s overall fall risk is
      </p>
      <p className="text-2xl font-bold md:text-4xl">{score}</p>
      <p className="text-center text-2xl font-bold md:text-4xl">
        {(risk ?? "").charAt(0).toUpperCase() + (risk ?? "").slice(1)}
      </p>
    </div>
  );
}
