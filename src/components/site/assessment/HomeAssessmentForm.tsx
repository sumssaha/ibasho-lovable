import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import * as z from "zod";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

import type { HomeEnvironmentData } from "./api";
import YesNoInput from "./YesNoInput";

/* -----------------------------
   Zod Schema (ported)
------------------------------*/
export const schema = z.object({
  antiSlipCoating: z.boolean({ message: "This field is required" }),
  indianToilet: z.boolean({ message: "This field is required" }),
  grabBarsAvailable: z.boolean({ message: "This field is required" }),
  fixtures: z.boolean({ message: "This field is required" }),
  lightSwitchBesideBed: z.boolean({ message: "This field is required" }),
  nightLights: z.boolean({ message: "This field is required" }),
  tripHazards: z.boolean({ message: "This field is required" }),
  stairRailings: z.boolean({ message: "This field is required" }),
  hardToReachShelves: z.boolean({ message: "This field is required" }),
  stepLadder: z.boolean({ message: "This field is required" }),
});

type SchemaKey = keyof z.infer<typeof schema>;
type QuestionConfig = {
  key: SchemaKey;
  question: string;
  subText: string;
};

const bathRoomSafety: QuestionConfig[] = [
  {
    key: "antiSlipCoating",
    question: "Do bathroom floors have anti-slip coating?",
    subText: "Wet tiles cause sudden slips",
  },
  {
    key: "indianToilet",
    question: "Do they use Indian-squatting-style toilet?",
    subText: "More challenging for elderly with weak legs to stand up safely",
  },
  {
    key: "grabBarsAvailable",
    question: "Are there grab bars near toilet/shower area?",
    subText: "Critical for balance while standing up",
  },
  {
    key: "fixtures",
    question: "Are there fixtures like towel hangers to hold?",
    subText: "Unsafe supports can actually increase fall risk",
  },
];

const nightTimeSafety: QuestionConfig[] = [
  {
    key: "lightSwitchBesideBed",
    question: "Can lights be operated from bed?",
    subText: "Fumbling in darkness causes falls",
  },
  {
    key: "nightLights",
    question: "Do they use night lights in hallways?",
    subText: "Lighting on the path prevents disorientation",
  },
  {
    key: "tripHazards",
    question:
      "Any rugs, decorative fixtures, or steps on the way from bedroom to bathroom?",
    subText: "Trip hazards on the nighttime path are dangerous",
  },
];

const staircaseSafety: QuestionConfig[] = [
  {
    key: "stairRailings",
    question: "Does staircase have railings on both sides?",
    subText: "Essential for going up and down safely",
  },
];

const kitchenSafety: QuestionConfig[] = [
  {
    key: "hardToReachShelves",
    question: "Are there overhead hard-to-reach shelves?",
    subText: "Reaching up increases fall risk and strain",
  },
  {
    key: "stepLadder",
    question: "Do they use a step ladder in the kitchen?",
    subText: "Climbing ladders is extremely risky for elderly",
  },
];

const sections: { title: string; items: QuestionConfig[] }[] = [
  { title: "Bathroom Safety (Fall Prone Area)", items: bathRoomSafety },
  { title: "Getting Up at night", items: nightTimeSafety },
  { title: "Staircase", items: staircaseSafety },
  { title: "Kitchen", items: kitchenSafety },
];

export default function HomeAssessmentForm({
  setHomeEnvironmentData,
}: {
  setHomeEnvironmentData: (data: HomeEnvironmentData) => void;
}) {
  const form = useForm<HomeEnvironmentData>({
    resolver: zodResolver(schema),
    mode: "onChange",
    shouldUnregister: false,
    defaultValues: {
      antiSlipCoating: undefined,
      fixtures: undefined,
      indianToilet: undefined,
      grabBarsAvailable: undefined,
      hardToReachShelves: undefined,
      nightLights: undefined,
      lightSwitchBesideBed: undefined,
      stairRailings: undefined,
      stepLadder: undefined,
      tripHazards: undefined,
    } as unknown as HomeEnvironmentData,
  });

  const { handleSubmit, formState } = form;
  const { isValid } = formState;

  const onSubmit = handleSubmit((data) => {
    setHomeEnvironmentData(data);
  });

  return (
    <Card className="mx-auto mt-4 max-w-4xl rounded-3xl border-border/60 shadow-xl">
      <CardHeader className="mt-2 space-y-4 px-4 sm:px-8">
        <Progress value={100} />
      </CardHeader>

      <CardContent className="space-y-2 px-4 sm:px-8">
        <h3 className="text-center text-2xl font-bold sm:text-3xl">
          Home Environment Assessment
        </h3>
        <p className="mx-auto text-center text-muted-foreground md:w-3/4">
          Now let&apos;s see how their home environment impacts that score. Look
          around your parent&apos;s home — these are observation-based and
          they&apos;re all fixable.
        </p>
        <h4 className="mt-8 text-lg font-semibold text-foreground">
          Basic Home Safety Audit
        </h4>
        <p className="text-sm text-muted-foreground">
          Observe your parent&apos;s home environment. Be honest — identifying
          gaps is the first step to safety.
        </p>

        <FormProvider {...form}>
          <form
            onSubmit={onSubmit}
            className="grid grid-cols-1 gap-6 pt-6 md:grid-cols-2"
          >
            {sections.map((section) => (
              <Card key={section.title} className="rounded-2xl">
                <CardHeader className="font-bold text-foreground">
                  {section.title}
                </CardHeader>
                <CardContent>
                  {section.items.map((item) => (
                    <div key={item.key}>
                      <Controller
                        name={item.key}
                        control={form.control}
                        render={({ field }) => (
                          <YesNoInput
                            question={item.question}
                            subtext={item.subText}
                            value={field.value}
                            onChange={field.onChange}
                          />
                        )}
                      />
                      <hr className="my-4" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}

            <div className="col-span-full border-t pt-6 text-right">
              <button
                type="submit"
                disabled={!isValid}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 text-base font-semibold text-accent-foreground shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                See your home environment score
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  );
}
