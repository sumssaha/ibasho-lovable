import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import * as z from "zod";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

import type { AssessmentData } from "./api";

/* -----------------------------
   Zod Schemas (ported verbatim)
------------------------------*/
export const schema = z.object({
  ageGroup: z.enum(["lt60", "60_69", "70_80", "gt80"], {
    message: "This field is required",
  }),
  activityLevel: z.enum(["active", "mostly_indoors", "uses_walker"], {
    message: "This field is required",
  }),
  healthConditions: z
    .array(
      z.enum([
        "arthritis",
        "vision_problems",
        "diabetes",
        "balancing_issues",
        "cognitive_decline",
        "parkisons_disease",
        "stroke_history",
        "heart_issues",
        "frequent_urination",
        "none",
      ]),
    )
    .min(1, { message: "Select at least one option" }),
  medications: z
    .array(
      z.enum(["more_than_5", "sleep_medication", "none"], {
        message: "This field is required",
      }),
    )
    .min(1, { message: "Select at least one option" }),
  recent_fall_history: z.enum(["major", "near_slip", "none"], {
    message: "This field is required",
  }),
});

type HealthCondition = z.infer<typeof schema>["healthConditions"][number];
const healthConditionOptions: {
  label: string;
  subText: string;
  value: HealthCondition;
}[] = [
  {
    label: "Arthritis",
    subText: "Joint pain in knees, hips, shoulders affecting movements",
    value: "arthritis",
  },
  {
    label: "Vision problems",
    subText:
      "Difficulty seeing clearly, especially at distance or in dim light",
    value: "vision_problems",
  },
  {
    label: "Diabetes with neuropathy",
    subText: "Numbness or tingling in feet affecting balance",
    value: "diabetes",
  },
  {
    label: "Balance or dizziness issues",
    subText: "Feeling unsteady or lightheaded when standing or walking",
    value: "balancing_issues",
  },
  {
    label: "Cognitive decline",
    subText: "Memory loss, confusion, or early dementia",
    value: "cognitive_decline",
  },
  {
    label: "Parkinson's disease",
    subText: "Tremors, stiffness, or movement issues",
    value: "parkisons_disease",
  },
  {
    label: "Stroke history",
    subText: "Previous stroke with lasting weakness or imbalance",
    value: "stroke_history",
  },
  {
    label: "Heart or blood pressure issues",
    subText: "Heart disease, arrhythmia, or uncontrolled blood pressure",
    value: "heart_issues",
  },
  {
    label: "Frequent Night Urination",
    subText: "Waking up one or more times during the night to urinate.",
    value: "frequent_urination",
  },
  {
    label: "None of the above",
    subText: "No significant health conditions affecting fall risk",
    value: "none",
  },
];

type Medications = z.infer<typeof schema>["medications"][number];
const medicationOptions: {
  label: string;
  subText: string;
  value: Medications;
}[] = [
  {
    value: "more_than_5",
    label: "Takes 5+ medications daily",
    subText: "Multiple medications increase fall risk due to side effects",
  },
  {
    value: "sleep_medication",
    label: "Takes sleep medication",
    subText: "Sedatives can cause drowsiness and impaired balance",
  },
  {
    value: "none",
    label: "None of the above",
    subText: "No concerning medications affecting fall risk",
  },
];

const fallHistoryOptions = [
  {
    value: "major",
    label: "Major fall (required medical attention)",
    subText: "A fall that resulted in injury, hospital visit, or medical care",
  },
  {
    value: "near_slip",
    label: "Near-miss/Slip (lost balance but didn't fall)",
    subText:
      "A moment of lost balance that was caught or prevented from becoming a fall",
  },
  {
    value: "none",
    label: "None of the above",
    subText: "No falls or near-misses in the last 12 months",
  },
];

// Toggling a multi-select checkbox while keeping "none" mutually exclusive.
function toggleWithNone(
  current: string[] | undefined,
  value: string,
  isChecked: boolean,
): string[] {
  let next = current ?? [];
  if (value === "none") {
    return isChecked ? ["none"] : [];
  }
  next = next.filter((v) => v !== "none");
  if (isChecked) {
    return next.includes(value) ? next : [...next, value];
  }
  return next.filter((v) => v !== value);
}

export default function HealthAssessmentForm({
  setAssessmentData,
}: {
  setAssessmentData: (data: AssessmentData) => void;
}) {
  const form = useForm<AssessmentData>({
    resolver: zodResolver(schema),
    mode: "onChange",
    shouldUnregister: false,
    defaultValues: {
      ageGroup: undefined,
      activityLevel: undefined,
      healthConditions: [],
      medications: [],
      recent_fall_history: undefined,
    },
  });

  const { handleSubmit, formState } = form;
  const { isValid } = formState;

  const onSubmit = handleSubmit((data) => {
    setAssessmentData(data);
  });

  return (
    <Card className="mx-auto mt-4 max-w-4xl rounded-3xl border-border/60 shadow-xl">
      <CardHeader className="mt-2 space-y-4">
        <Progress value={50} />
      </CardHeader>

      <CardContent className="space-y-2 px-4 sm:px-8">
        <h3 className="text-center text-2xl font-bold sm:text-3xl">
          What&apos;s your parent&apos;s fall risk?
        </h3>
        <p className="text-center text-muted-foreground">
          Take a quick 30-second assessment to understand their specific fall
          risks.
        </p>

        <FormProvider {...form}>
          <form onSubmit={onSubmit} className="space-y-12 pt-6">
            {/* Basic information */}
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="font-semibold text-foreground">
                  Basic Information
                </h4>
                <p className="text-sm text-muted-foreground">
                  Let&apos;s start with some basic information
                </p>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Age Group</Label>
                <Controller
                  name="ageGroup"
                  control={form.control}
                  render={({ field }) => (
                    <Select
                      onValueChange={field.onChange}
                      value={field.value ?? ""}
                    >
                      <SelectTrigger className="w-full bg-background md:w-1/2">
                        <SelectValue placeholder="Select age group" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="lt60">&lt; 60</SelectItem>
                        <SelectItem value="60_69">60 - 69</SelectItem>
                        <SelectItem value="70_80">70 - 80</SelectItem>
                        <SelectItem value="gt80">80 +</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Activity Level</Label>
                <Controller
                  name="activityLevel"
                  control={form.control}
                  render={({ field }) => (
                    <Select
                      onValueChange={field.onChange}
                      value={field.value ?? ""}
                    >
                      <SelectTrigger className="w-full bg-background md:w-1/2">
                        <SelectValue placeholder="Select Activity Level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="mostly_indoors">
                          Mostly Indoors
                        </SelectItem>
                        <SelectItem value="uses_walker">Uses Walker</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
            </div>

            {/* Health conditions */}
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="font-semibold text-foreground">
                  Health Conditions
                </h4>
                <p className="text-sm text-muted-foreground">
                  Which of these apply to your parent? Select all that apply.
                </p>
              </div>
              <Controller
                name="healthConditions"
                control={form.control}
                render={({ field }) => (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {healthConditionOptions.map((opt) => {
                      const checked = field.value?.includes(opt.value);
                      return (
                        <Label
                          key={opt.value}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors",
                            checked
                              ? "border-primary bg-primary/10"
                              : "border-border bg-background hover:border-primary/40",
                          )}
                        >
                          <Checkbox
                            checked={checked}
                            onCheckedChange={(isChecked) =>
                              field.onChange(
                                toggleWithNone(
                                  field.value,
                                  opt.value,
                                  isChecked === true,
                                ),
                              )
                            }
                          />
                          <div className="flex flex-col gap-1">
                            <span className="font-semibold">{opt.label}</span>
                            <p className="text-sm font-normal text-muted-foreground">
                              {opt.subText}
                            </p>
                          </div>
                        </Label>
                      );
                    })}
                  </div>
                )}
              />
            </div>

            {/* Medications */}
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="font-semibold text-foreground">Medications</h4>
                <p className="text-sm text-muted-foreground">
                  Which apply to your parent&apos;s medication routine?
                </p>
              </div>
              <Controller
                name="medications"
                control={form.control}
                render={({ field }) => (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {medicationOptions.map((opt) => {
                      const checked = field.value?.includes(opt.value);
                      return (
                        <Label
                          key={opt.value}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors",
                            checked
                              ? "border-primary bg-primary/10"
                              : "border-border bg-background hover:border-primary/40",
                          )}
                        >
                          <Checkbox
                            checked={checked}
                            onCheckedChange={(isChecked) =>
                              field.onChange(
                                toggleWithNone(
                                  field.value,
                                  opt.value,
                                  isChecked === true,
                                ),
                              )
                            }
                          />
                          <div className="flex flex-col gap-1">
                            <span className="font-semibold">{opt.label}</span>
                            <p className="text-sm font-normal text-muted-foreground">
                              {opt.subText}
                            </p>
                          </div>
                        </Label>
                      );
                    })}
                  </div>
                )}
              />
            </div>

            {/* Recent fall history */}
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="font-semibold text-foreground">
                  Recent Fall History
                </h4>
                <p className="text-sm text-muted-foreground">
                  In the past 12 months, has your parent experienced:
                </p>
              </div>
              <Controller
                name="recent_fall_history"
                control={form.control}
                render={({ field }) => (
                  <RadioGroup
                    value={field.value ?? ""}
                    onValueChange={field.onChange}
                    className="grid grid-cols-1 gap-4 md:grid-cols-2"
                  >
                    {fallHistoryOptions.map((opt) => {
                      const checked = field.value === opt.value;
                      return (
                        <Label
                          key={opt.value}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors",
                            checked
                              ? "border-primary bg-primary/10"
                              : "border-border bg-background hover:border-primary/40",
                          )}
                        >
                          <RadioGroupItem value={opt.value} className="mt-1" />
                          <div className="flex flex-col gap-1">
                            <span className="font-semibold">{opt.label}</span>
                            <p className="text-sm font-normal text-muted-foreground">
                              {opt.subText}
                            </p>
                          </div>
                        </Label>
                      );
                    })}
                  </RadioGroup>
                )}
              />
            </div>

            <div className="border-t pt-6 text-right">
              <button
                type="submit"
                disabled={!isValid}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 text-base font-semibold text-accent-foreground shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                See your parent&apos;s health risk score
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  );
}
