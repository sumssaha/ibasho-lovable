import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Info } from "lucide-react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import * as z from "zod";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { PhoneField } from "./PhoneField";

/* -----------------------------
   Zod Schema (ported)
------------------------------*/
const schema = z
  .object({
    name: z.string().min(1, "Name is required"),
    contactType: z.enum(["email", "phone"]),
    email: z.string().optional(),
    phone: z.string().optional(),
    countryCode: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.contactType === "email") {
      if (!data.email || !z.string().email().safeParse(data.email).success) {
        ctx.addIssue({
          code: "custom",
          path: ["email"],
          message: "Enter a valid email address",
        });
      }
    }

    if (data.contactType === "phone") {
      const phoneVal = (data.phone || "").replace(/\D/g, "");
      if (!phoneVal || phoneVal.length < 6) {
        ctx.addIssue({
          code: "custom",
          path: ["phone"],
          message: "Enter a valid phone number",
        });
      }
    }
  });

export type UserFormData = z.infer<typeof schema>;

export default function RequestOtpForm({
  setUserData,
}: {
  setUserData: (data: UserFormData) => void;
}) {
  const form = useForm<UserFormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      name: "",
      contactType: "phone",
      email: "",
      phone: "",
      countryCode: "+91",
    },
  });

  const contactType = form.watch("contactType");

  const handleTypeChange = (val: "email" | "phone") => {
    form.setValue("contactType", val);
    form.clearErrors();
    if (val === "email") {
      form.setValue("phone", "", { shouldValidate: false, shouldDirty: false });
    } else {
      form.setValue("email", "", { shouldValidate: false, shouldDirty: false });
    }
  };

  // The phone field already holds only the subscriber number (dial code lives
  // in countryCode), so no stripping is needed here.
  const onSubmit = form.handleSubmit((data) => {
    setUserData(data);
  });

  return (
    <Card className="mx-auto mt-4 max-w-2xl rounded-3xl border-border/60 shadow-xl">
      <CardHeader className="my-2 text-center">
        <h3 className="text-2xl font-bold sm:text-3xl">
          Just one last step to view the risk score
        </h3>
      </CardHeader>

      <CardContent className="space-y-2 px-4 sm:px-8">
        <FormProvider {...form}>
          <form className="space-y-5" onSubmit={onSubmit}>
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-normal">
                    Name <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      value={field.value ?? ""}
                      className="h-12"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="contactType"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormControl>
                    <RadioGroup
                      value={field.value}
                      onValueChange={(val: "email" | "phone") =>
                        handleTypeChange(val)
                      }
                      className="flex gap-8"
                    >
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="phone" id="contact-phone" />
                        <Label
                          htmlFor="contact-phone"
                          className="text-sm font-normal"
                        >
                          Phone
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="email" id="contact-email" />
                        <Label
                          htmlFor="contact-email"
                          className="text-sm font-normal"
                        >
                          Email
                        </Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {contactType === "email" && (
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-normal">
                      Email Address <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="email"
                        value={field.value ?? ""}
                        className="h-12"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {contactType === "phone" && (
              <>
                <Controller
                  control={form.control}
                  name="phone"
                  render={({ field, fieldState }) => (
                    <FormItem className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className={`text-sm font-normal ${
                          fieldState.error ? "text-destructive" : ""
                        }`}
                      >
                        Phone Number <span className="text-destructive">*</span>
                      </Label>
                      <PhoneField
                        countryCode={form.watch("countryCode") || "+91"}
                        phone={field.value || ""}
                        onCountryCodeChange={(code) =>
                          form.setValue("countryCode", code, {
                            shouldValidate: true,
                          })
                        }
                        onPhoneChange={(val) => field.onChange(val)}
                        onBlur={field.onBlur}
                        invalid={!!fieldState.error}
                      />
                      {fieldState.error && (
                        <p className="text-sm font-medium text-destructive">
                          {fieldState.error.message}
                        </p>
                      )}
                    </FormItem>
                  )}
                />
                <div className="flex items-center space-x-1">
                  <Info />
                  <small>For other countries, please use email option.</small>
                </div>
              </>
            )}

            <hr className="my-6" />
            <button
              type="submit"
              disabled={!form.formState.isValid}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent text-base font-semibold text-accent-foreground shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              Submit
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  );
}
