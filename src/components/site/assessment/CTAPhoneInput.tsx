import type { BaseSyntheticEvent } from "react";
import { Controller, FormProvider, type UseFormReturn } from "react-hook-form";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { PhoneField } from "./PhoneField";

export type CTAFormValues = {
  countryCode: string;
  phone: string;
  timeSlot: "morning" | "afternoon" | "evening";
};

export default function CTAPhoneInput({
  form,
  onSubmit,
}: {
  form: UseFormReturn<CTAFormValues>;
  onSubmit: (e?: BaseSyntheticEvent) => Promise<void>;
}) {
  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-2xl bg-primary p-8 text-center text-primary-foreground sm:p-10">
      <h5 className="text-lg font-bold">We&apos;ll call you within 24 hours</h5>
      <FormProvider {...form}>
        <form className="space-y-4 text-left" onSubmit={onSubmit}>
          <Controller
            control={form.control}
            name="phone"
            render={({ field, fieldState }) => (
              <div className="space-y-2">
                <Label
                  htmlFor="cta-phone"
                  className="text-sm font-normal text-primary-foreground"
                >
                  Phone Number <span className="text-accent">*</span>
                </Label>
                <PhoneField
                  countryCode={form.watch("countryCode") || "+91"}
                  phone={field.value || ""}
                  onCountryCodeChange={(code) =>
                    form.setValue("countryCode", code, { shouldValidate: true })
                  }
                  onPhoneChange={(val) => field.onChange(val)}
                  onBlur={field.onBlur}
                  invalid={!!fieldState.error}
                />
                {fieldState.error && (
                  <p className="text-sm font-medium text-accent">
                    {fieldState.error.message}
                  </p>
                )}
              </div>
            )}
          />

          <div className="space-y-2">
            <Label className="text-sm font-normal text-primary-foreground">
              Best time to call <span className="text-accent">*</span>
            </Label>
            <Controller
              name="timeSlot"
              control={form.control}
              render={({ field }) => (
                <Select
                  onValueChange={field.onChange}
                  value={field.value ?? ""}
                >
                  <SelectTrigger className="w-full bg-background text-foreground">
                    <SelectValue placeholder="—— Select a time ——" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">
                      Morning (9am – 12pm)
                    </SelectItem>
                    <SelectItem value="afternoon">
                      Afternoon (12pm – 3pm)
                    </SelectItem>
                    <SelectItem value="evening">Evening (3pm – 6pm)</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-full bg-accent text-base font-semibold text-accent-foreground shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            Confirm &amp; send my details
          </button>
        </form>
      </FormProvider>
    </div>
  );
}
