import { ClipboardCheck, Loader } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import {
  api,
  apiErrorMessage,
  fireDeduplicatedEvent,
  type AssessmentData,
  type HealthRisk,
  type HomeEnvironmentData,
  type HomeRisk,
} from "./assessment/api";
import AssessmentResult from "./assessment/AssessmentResult";
import FinalAssessmentResult from "./assessment/FinalAssessmentResult";
import HealthAssessmentForm from "./assessment/HealthAssessmentForm";
import HomeAssessmentForm from "./assessment/HomeAssessmentForm";
import LandingStart from "./assessment/LandingStart";
import OtpVerificationForm from "./assessment/OtpVerificationForm";
import RequestOtpForm, { type UserFormData } from "./assessment/RequestOtpForm";

type Step =
  | "landing"
  | "health"
  | "requestOtp"
  | "verifyOtp"
  | "result"
  | "homeForm"
  | "finalResult";

export function FallRiskCalculator() {
  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(
    null,
  );
  const [healthRisk, setHealthRisk] = useState<HealthRisk | null>(null);
  const [homeRisk, setHomeRisk] = useState<HomeRisk | null>(null);
  const [userData, setUserData] = useState<UserFormData | null>(null);
  const [otp, setOtp] = useState<string | null>(null);
  const [verificationId, setVerificationId] = useState<string | null>(null);
  const [homeEnvironmentData, setHomeEnvironmentData] =
    useState<HomeEnvironmentData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<Step>("landing");

  const userId = useRef(-1);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scroll the form into view whenever we move past the landing step.
  useEffect(() => {
    if (sectionRef.current && step !== "landing") {
      sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [step]);

  // Send OTP whenever the user submits their contact details.
  useEffect(() => {
    if (userData == null) return;

    const isPhone = userData.contactType === "phone";
    const urlSuffix = isPhone ? "/send-otp/phone" : "/send-otp/email";
    const body = isPhone
      ? {
          phoneNumber: userData.phone,
          countryCode: userData.countryCode,
          name: userData.name,
        }
      : { email: userData.email, name: userData.name };

    setIsLoading(true);
    api
      .post<{ success: boolean; verificationId?: string }>(urlSuffix, body)
      .then((response) => {
        if (response.data.success) {
          if (isPhone) {
            setVerificationId(response.data.verificationId ?? null);
          }
          toast.success("OTP sent successfully", {
            position: "top-center",
            richColors: true,
          });
          setStep("verifyOtp");
        } else {
          toast.error("Error sending otp", {
            position: "top-center",
            richColors: true,
          });
        }
      })
      .catch((error) => {
        toast.error("Error sending OTP: " + apiErrorMessage(error), {
          position: "top-center",
          richColors: true,
        });
        console.error("Error sending OTP:", error);
      })
      .finally(() => setIsLoading(false));
  }, [userData]);

  // Verify OTP, then submit the health assessment for scoring.
  useEffect(() => {
    if (otp == null) return;

    const body =
      userData?.contactType === "email"
        ? { email: userData?.email, name: userData?.name, otp }
        : {
            phoneNumber: userData?.phone,
            countryCode: userData?.countryCode,
            name: userData?.name,
            otp,
            verificationId,
          };

    setIsLoading(true);
    api
      .post<{ success: boolean; message: string; userId: number }>(
        "/verify-otp",
        body,
      )
      .then((response) => {
        if (!response.data.success) {
          setIsLoading(false);
          return;
        }
        toast.success(response.data.message, {
          position: "top-center",
          richColors: true,
        });
        const eventId = fireDeduplicatedEvent("Contact", {
          content_name: "Health Assessment",
        });
        return api
          .post<{
            success: boolean;
            risk: HealthRisk;
            updatedUser: { PK: number };
          }>("/users/assessment", {
            ...assessmentData,
            userId: response.data.userId,
            eventId,
          })
          .then((res) => {
            if (res.data.success) {
              setHealthRisk(res.data.risk);
              userId.current = res.data.updatedUser.PK;
              setStep("result");
            }
            setIsLoading(false);
          })
          .catch((error) => {
            toast.error("Unable to assess user. Please contact support", {
              position: "top-center",
              richColors: true,
            });
            console.error("unable to compute score", error);
            setIsLoading(false);
          });
      })
      .catch((error) => {
        toast.error("Error verifying OTP: " + apiErrorMessage(error), {
          position: "top-center",
          richColors: true,
        });
        setIsLoading(false);
        console.error("Error verifying OTP:", error);
      });
  }, [otp]);

  // Submit the home environment assessment for scoring.
  useEffect(() => {
    if (!homeEnvironmentData) return;

    setIsLoading(true);
    const eventId = fireDeduplicatedEvent("Contact", {
      content_name: "Home Assessment",
    });
    api
      .post<{ success: boolean; risk: HomeRisk }>("/users/home-assessment", {
        ...homeEnvironmentData,
        userId: userId.current,
        eventId,
      })
      .then((res) => {
        if (res.data.success) {
          setHomeRisk(res.data.risk);
          setStep("finalResult");
        }
        setIsLoading(false);
      })
      .catch((error) => {
        toast.error("Unable to assess user's home. Please contact support", {
          position: "top-center",
          richColors: true,
        });
        console.error("unable to compute score", error);
        setIsLoading(false);
      });
  }, [homeEnvironmentData]);

  const resetAssessment = useCallback(() => {
    setAssessmentData(null);
    setUserData(null);
    setHealthRisk(null);
    setOtp(null);
    userId.current = -1;
    setStep("landing");
  }, []);

  const renderRiskSection = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center py-20">
          <Loader className="h-10 w-10 animate-spin text-primary" />
        </div>
      );
    }

    switch (step) {
      case "landing":
        return <LandingStart onStart={() => setStep("health")} />;

      case "health":
        return (
          <HealthAssessmentForm
            setAssessmentData={(data) => {
              setAssessmentData(data);
              setStep("requestOtp");
            }}
          />
        );

      case "requestOtp":
        return <RequestOtpForm setUserData={setUserData} />;

      case "verifyOtp":
        return (
          <OtpVerificationForm
            setOtp={setOtp}
            phoneOrEmail={userData?.email || userData?.phone}
          />
        );

      case "result":
        return (
          <AssessmentResult
            healthRisk={healthRisk}
            userId={userId.current}
            setShowHomeAssessmentForm={() => setStep("homeForm")}
          />
        );

      case "homeForm":
        return (
          <HomeAssessmentForm setHomeEnvironmentData={setHomeEnvironmentData} />
        );

      case "finalResult":
        return (
          <FinalAssessmentResult
            homeRisk={homeRisk}
            healthRisk={healthRisk}
            assessmentData={assessmentData}
          />
        );
    }
  };

  return (
    <section
      id="risk-calculator"
      ref={sectionRef}
      className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <ClipboardCheck className="h-3.5 w-3.5" />
            Free fall risk calculator
          </span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            How safe is your parent&apos;s home today?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            A quick guided assessment gives you your parent&apos;s personalised
            fall risk score and recommended next steps.
          </p>
        </div>

        <div className="mt-10">{renderRiskSection()}</div>

        {step !== "landing" && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={resetAssessment}
              className="text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Start over
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
