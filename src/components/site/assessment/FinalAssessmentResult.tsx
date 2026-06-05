import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, Loader } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";

import {
  api,
  apiErrorMessage,
  fireDeduplicatedEvent,
  type AssessmentData,
  type HealthRisk,
  type HomeRisk,
} from "./api";
import AssessmentResultChip from "./AssessmentResultChip";
import CTAPhoneInput, { type CTAFormValues } from "./CTAPhoneInput";

const schema = z
  .object({
    countryCode: z.string(),
    phone: z.string(),
    timeSlot: z.enum(["morning", "afternoon", "evening"]),
  })
  .superRefine((data, ctx) => {
    const phoneVal = (data.phone || "").replace(/\D/g, "");
    if (!phoneVal || phoneVal.length < 6) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Enter a valid phone number",
      });
    }
  });

type Step = "cta" | "phoneInput" | "successConfirmation";

function totalColor(total: number) {
  if (total <= 4) return "text-primary";
  if (total <= 10) return "text-accent-foreground";
  return "text-destructive";
}

export default function FinalAssessmentResult({
  homeRisk,
  healthRisk,
  assessmentData,
}: {
  homeRisk: HomeRisk | null;
  healthRisk: HealthRisk | null;
  assessmentData: AssessmentData | null;
}) {
  const [summaryText, setSummaryText] = useState({ title: "", content: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<Step>("cta");

  const total = (homeRisk?.score ?? 0) + (healthRisk?.score ?? 0);

  const form = useForm<CTAFormValues>({
    resolver: zodResolver(schema),
    mode: "onSubmit",
    defaultValues: {
      timeSlot: undefined as unknown as CTAFormValues["timeSlot"],
      phone: "",
      countryCode: "+91",
    },
  });

  const onSubmit = form.handleSubmit((data) => {
    setIsLoading(true);
    const eventId = fireDeduplicatedEvent("Contact", {
      content_name: "Consultation Request",
    });
    api
      .post<{ success: boolean }>("/contact/cta", {
        phoneNumber: data.phone,
        countryCode: data.countryCode,
        timeSlot: data.timeSlot,
        eventId,
      })
      .then((response) => {
        if (response.data.success) {
          setStep("successConfirmation");
        }
      })
      .catch((error) => {
        toast.error("Error submitting request: " + apiErrorMessage(error), {
          position: "top-center",
          richColors: true,
        });
        console.error("Error submitting request:", error);
      })
      .finally(() => setIsLoading(false));
  });

  const renderCTASection = () => {
    if (isLoading)
      return <Loader className="mx-auto h-8 w-8 animate-spin text-primary" />;

    switch (step) {
      case "cta":
        return (
          <div className="mx-auto max-w-2xl space-y-8 rounded-2xl bg-primary p-8 text-center text-primary-foreground sm:p-10">
            <h5 className="text-lg font-bold">
              Would you like to speak with our expert about modification of your
              parent&apos;s home?
            </h5>
            <div className="flex flex-col items-center gap-4">
              <button
                type="button"
                className="w-full rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg"
                onClick={() => setStep("phoneInput")}
              >
                Yes, give me a call
              </button>
              <Link
                to="/"
                className="w-full rounded-full border border-primary-foreground/40 px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                I&apos;ll explore more first
              </Link>
            </div>
          </div>
        );
      case "phoneInput":
        return <CTAPhoneInput form={form} onSubmit={onSubmit} />;
      case "successConfirmation":
        return (
          <div className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-primary/30 bg-primary/5 p-8 text-center sm:p-10">
            <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
            <div className="flex flex-col items-center gap-3">
              <h5 className="text-xl font-semibold text-foreground">
                We have got your details!
              </h5>
              <p className="text-foreground">
                Our team will call you within 24 hours to discuss personalized
                modifications for your parent&apos;s home
              </p>
              <p className="text-sm text-muted-foreground">
                In the meantime, check your email for a summary of your
                assessment results.
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <Dialog>
      <Card className="mx-auto flex max-w-3xl rounded-3xl border-border/60 px-2 py-8 shadow-xl">
        {/* <CardHeader className="mt-2 space-y-4 px-4 sm:px-8">
          <Progress value={100} />
        </CardHeader> */}
        <CardContent className="space-y-6 px-4 text-center sm:px-8 w-full">
          <h3 className="text-center text-2xl font-bold sm:text-4xl">
            Complete Risk Assessment
          </h3>
          <p className="text-center text-muted-foreground">
            Here&apos;s the full picture of your parent&apos;s fall risk
          </p>

          <AssessmentResultChip risk={healthRisk?.level} score={total} />

          <div className={`text-3xl font-semibold ${totalColor(total)}`} />
          {healthRisk?.details && <p>{healthRisk.details}</p>}

          <Card className="mx-auto my-10 max-w-2xl rounded-2xl py-8">
            <CardHeader className="text-left text-2xl font-semibold text-foreground">
              Risk Breakdown
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="grid grid-cols-3">
                <p className="text-left text-sm md:text-base">Health Factors</p>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="text-sm underline underline-offset-2 hover:text-accent-foreground md:text-base"
                    onClick={() =>
                      setSummaryText({
                        title: "Health Factors Summary",
                        content: healthRisk?.details ?? "",
                      })
                    }
                  >
                    See summary
                  </button>
                </DialogTrigger>
                <p className="text-right text-sm font-semibold md:text-base">
                  {healthRisk?.score} points
                </p>
              </div>
              <hr />
              <div className="grid grid-cols-3">
                <p className="text-left text-sm md:text-base">
                  Home Environment
                </p>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="text-sm underline underline-offset-2 hover:text-accent-foreground md:text-base"
                    onClick={() =>
                      setSummaryText({
                        title: "Home Environment Summary",
                        content: homeRisk?.details ?? "",
                      })
                    }
                  >
                    See summary
                  </button>
                </DialogTrigger>
                <p className="text-right text-sm font-semibold md:text-base">
                  {homeRisk?.score} points
                </p>
              </div>
              <hr />
              <div className="grid grid-cols-2">
                <p className="text-left text-sm font-semibold md:text-base">
                  Total Risk Score
                </p>
                <p className="text-right text-sm font-semibold md:text-base">
                  {total} points
                </p>
              </div>
            </CardContent>
          </Card>

          {homeRisk?.insightText && (
            <div className="mb-10">{homeRisk.insightText}</div>
          )}

          {assessmentData?.recent_fall_history === "major" && (
            <div className="mx-auto max-w-2xl space-y-4 rounded-2xl border-l-4 border-l-destructive bg-destructive/10 p-6 text-left text-destructive md:p-10">
              <h5 className="font-semibold">The Cost of falling</h5>
              <p>
                <b>Physical Risk:</b> A single fall can result in fractures,
                head injuries, or mobility loss that dramatically impacts
                quality of life.
              </p>
              <p>
                <b>Financial Risk:</b> Fall-related medical costs in India
                typically range from ₹2-3 lakhs for treatment, hospitalization,
                and recovery — often out of pocket.
              </p>
            </div>
          )}

          {renderCTASection()}
        </CardContent>
      </Card>

      <DialogContent className="px-6 py-8">
        <DialogHeader>
          <DialogTitle className="space-y-4 text-lg font-normal">
            <span className="block text-2xl font-bold text-foreground">
              {summaryText.title}
            </span>
            <span className="block text-muted-foreground">
              {summaryText.content}
            </span>
          </DialogTitle>
          <DialogDescription className="sr-only">Summary</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
