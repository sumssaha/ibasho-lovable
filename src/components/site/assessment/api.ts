// Shared API helpers + types for the Fall Risk assessment flow.
// Ported from the old Next.js services page (app/url.ts + utils/meta-tracking.ts).
import axios from "axios";
import { v4 as uuidv4 } from "uuid";

// The backend base URL. Configure it per environment by setting
// VITE_API_BASE_URL (e.g. in a .env file). Falls back to the old default.
export const API_BASE_URL: string =
  (import.meta as { env?: Record<string, string | undefined> }).env
    ?.VITE_API_BASE_URL ?? "http://localhost:8000/api";

// Shared axios instance: JSON by default, credentials included (mirrors the
// old `withCredentials: true` calls).
export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

// Pull a human-readable message out of an axios error, matching the old code's
// `error.response?.data?.message || error.message` pattern.
export function apiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return (
      (error.response?.data as { message?: string } | undefined)?.message ||
      error.message
    );
  }
  return error instanceof Error ? error.message : "Something went wrong";
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Fire a deduplicated Meta Pixel event and return the event id so the same id
 * can be forwarded to the backend (server-side conversions API). Ported from
 * the old utils/meta-tracking.ts.
 */
export const fireDeduplicatedEvent = (
  eventName: string,
  pixelData: Record<string, unknown> = {},
): string => {
  const eventId = uuidv4();

  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("trackCustom", eventName, pixelData, { eventID: eventId });
  }

  return eventId;
};

/* -----------------------------
   Shared types (ported verbatim)
------------------------------*/
export type AssessmentData = {
  ageGroup: "lt70" | "70_80" | "80_90" | "gt90";
  activityLevel: "active" | "mostly_indoors" | "uses_walker";
  healthConditions: (
    | "arthritis"
    | "vision_problems"
    | "diabetes"
    | "balancing_issues"
    | "cognitive_decline"
    | "parkisons_disease"
    | "stroke_history"
    | "heart_issues"
    | "none"
  )[];
  medications: ("none" | "more_than_5" | "sleep_medication")[];
  recent_fall_history: "none" | "major" | "near_slip";
};

export type HomeEnvironmentData = {
  antiSlipCoating: boolean;
  indianToilet: boolean;
  grabBarsAvailable: boolean;
  fixtures: boolean;
  lightSwitchBesideBed: boolean;
  nightLights: boolean;
  tripHazards: boolean;
  stairRailings: boolean;
  hardToReachShelves: boolean;
  stepLadder: boolean;
};

export type HealthRisk = {
  level: string;
  score: number;
  details: string;
};

export type HomeRisk = {
  insightText: string;
  level: string;
  score: number;
  details: string;
};
