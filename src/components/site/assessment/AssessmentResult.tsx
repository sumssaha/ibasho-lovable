import { Download } from "lucide-react";
import { toast } from "sonner";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

import { api, type HealthRisk } from "./api";

// Colour band for a score on the 0–15 health scale.
function scoreColor(score: number) {
  if (score <= 4) return "text-primary";
  if (score <= 10) return "text-accent-foreground";
  return "text-destructive";
}

function progressColor(score: number) {
  if (score <= 4) return "[&>div]:bg-primary";
  if (score <= 10) return "[&>div]:bg-accent";
  return "[&>div]:bg-destructive";
}

export default function AssessmentResult({
  healthRisk,
  userId,
  setShowHomeAssessmentForm,
}: {
  healthRisk: HealthRisk | null;
  userId: number;
  setShowHomeAssessmentForm: () => void;
}) {
  const score = healthRisk?.score ?? 0;

  const requestPdfDownload = () => {
    toast.info("Please wait...", { position: "top-center", richColors: true });
    api
      .post("/users/generateReport", { userId }, { responseType: "blob" })
      .then((response) => {
        const blob = new Blob([response.data], { type: "application/pdf" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "assessment-report.pdf";
        a.click();
        toast.success("Downloading...", {
          position: "top-center",
          richColors: true,
        });
        window.URL.revokeObjectURL(url);
      })
      .catch((error) => {
        toast.error("Unable to download PDF Report. Please contact support", {
          position: "top-center",
          richColors: true,
        });
        console.error("Unable to download PDF Report", error);
      });
  };

  return (
    <Card className="mx-auto flex max-w-3xl rounded-3xl border-border/60 bg-card px-2 py-8 shadow-xl">
      <CardContent className="space-y-6 px-4 text-center sm:px-8 w-full">
        <p className="text-xl font-medium text-foreground md:text-2xl">
          Your parent&apos;s fall risk score is
        </p>
        <div
          className={`space-y-2 font-semibold ${scoreColor(score)} text-4xl md:text-5xl`}
        >
          <p>{score}</p>
          <p className="text-2xl md:text-3xl">
            {(healthRisk?.level ?? "").slice(0, 1).toUpperCase() +
              (healthRisk?.level ?? "").slice(1).toLowerCase()}
          </p>
        </div>

        <Progress
          value={(score / 15) * 100}
          className={`mx-auto h-2 max-w-2xl ${progressColor(score)}`}
        />

        <div className="space-y-2">
          <p className="text-lg md:text-xl">
            What is your parent&apos;s safety rating?
          </p>
          <button
            type="button"
            className="text-base text-foreground underline underline-offset-4 transition-colors hover:text-accent-foreground md:text-lg"
            onClick={setShowHomeAssessmentForm}
          >
            Continue to assess if your home is safe for your parent ⟶
          </button>
        </div>

        {healthRisk?.details && (
          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
            {healthRisk.details}
          </p>
        )}

        <Card className="mx-auto max-w-2xl rounded-2xl py-8">
          <CardHeader className="text-left text-xl font-semibold text-foreground md:text-2xl">
            Risk Breakdown
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center justify-between text-sm md:text-base">
              <p>Health Factors</p>
              <p className="font-semibold">{score} points</p>
            </div>
            <hr />
            <div className="flex items-center justify-between text-sm md:text-base">
              <p>Home Environment</p>
              <button
                type="button"
                className="underline underline-offset-2 hover:text-accent-foreground"
                onClick={setShowHomeAssessmentForm}
              >
                Assess now
              </button>
            </div>
            <hr />
            <div className="flex items-center justify-between text-sm md:text-base">
              <p className="text-left font-semibold">Total Risk Score</p>
              <p className="text-right text-muted-foreground">
                Waiting for Home Assessment
              </p>
            </div>
          </CardContent>
        </Card>

        {/* <button
          type="button"
          onClick={requestPdfDownload}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <Download className="h-4 w-4" />
          Download PDF report
        </button> */}
      </CardContent>
    </Card>
  );
}
