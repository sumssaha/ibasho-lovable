import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import * as z from "zod";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { InputOTP, InputOTPSlot } from "@/components/ui/input-otp";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const schema = z.object({
  otp: z
    .string()
    .min(4, "OTP must be 4 digits")
    .max(4, "OTP must be 4 digits")
    .regex(/^\d{4}$/, "OTP must contain only numbers"),
});

// Mask the contact value for display (e.g. abc@x.com -> xxx@x.com).
function maskContact(value?: string) {
  if (!value) return "";
  if (value.includes("@")) {
    const at = value.indexOf("@");
    return (
      value
        .slice(0, at)
        .split("")
        .map(() => "x")
        .join("") + value.slice(at)
    );
  }
  return (
    value.slice(0, 3) +
    value
      .slice(3)
      .split("")
      .map(() => "x")
      .join("")
  );
}

export default function OtpVerificationForm({
  phoneOrEmail,
  setOtp,
}: {
  phoneOrEmail?: string;
  setOtp: (otp: string) => void;
}) {
  const form = useForm({
    resolver: zodResolver(schema),
    mode: "onChange",
    shouldUnregister: false,
    defaultValues: { otp: "" },
  });

  const { handleSubmit, formState } = form;
  const { isValid } = formState;

  const onSubmit = handleSubmit((data) => {
    setOtp(data.otp);
  });

  return (
    <Card className="mx-auto mt-4 max-w-2xl gap-0 rounded-3xl border-border/60 shadow-xl">
      <CardHeader className="my-2 text-center">
        <h3 className="text-2xl font-bold sm:text-3xl">
          Verify your contact details
        </h3>
        <p className="mx-auto mt-4 max-w-sm text-muted-foreground">
          We have sent a one time password (OTP) at {maskContact(phoneOrEmail)}
        </p>
      </CardHeader>

      <CardContent className="space-y-2 px-4 sm:px-8">
        <FormProvider {...form}>
          <form className="space-y-4 pt-4" onSubmit={onSubmit}>
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem className="mx-auto text-center">
                  <FormLabel className="mx-auto text-center font-normal">
                    OTP
                  </FormLabel>
                  <FormControl>
                    <InputOTP
                      maxLength={4}
                      {...field}
                      containerClassName="justify-center"
                    >
                      <InputOTPSlot index={0} className="rounded-sm" />
                      <InputOTPSlot index={1} className="rounded-sm" />
                      <InputOTPSlot index={2} className="rounded-sm" />
                      <InputOTPSlot index={3} className="rounded-sm" />
                    </InputOTP>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <hr className="my-6" />
            <button
              type="submit"
              disabled={!isValid}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent text-base font-semibold text-accent-foreground shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              Get Risk Score
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  );
}
