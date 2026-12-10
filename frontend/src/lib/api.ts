import { HONEYPOT_FIELD, type Submission, type SubmissionFieldErrors } from "@dws/shared";

const configuredBase = import.meta.env.VITE_API_BASE_URL;

// A production build must say where the API lives. Falling back to localhost
// would ship a site whose form silently fails for everyone. vite.config.ts
// stops the build; this guards anything that slips past it.
if (import.meta.env.PROD && !configuredBase) {
  throw new Error("VITE_API_BASE_URL is not set. Set it to the backend URL when building the frontend.");
}

const API_BASE = configuredBase || "http://localhost:5174";

export const OFFLINE_MESSAGE = "We couldn't reach the server. Check your connection and try again.";
const GENERIC_MESSAGE = "Something went wrong on our side. Your answers are still here; please try again in a moment.";

export class ApiError extends Error {
  fieldErrors: SubmissionFieldErrors;

  constructor(message: string, fieldErrors: SubmissionFieldErrors = {}) {
    super(message);
    this.fieldErrors = fieldErrors;
  }
}

/** Sends an already-validated submission. `honeypot` is the hidden bot-trap field. */
export async function submitSignup(submission: Submission, honeypot: string): Promise<void> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}/api/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...submission, [HONEYPOT_FIELD]: honeypot }),
    });
  } catch {
    // fetch only rejects when the request never got an HTTP answer:
    // offline, DNS, CORS refusal, server down.
    throw new ApiError(OFFLINE_MESSAGE);
  }

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    // 400 and 429 carry a message written for people; 5xx messages don't.
    const message = res.status < 500 && typeof body?.error === "string" ? body.error : GENERIC_MESSAGE;
    throw new ApiError(message, body?.details?.fieldErrors ?? {});
  }
}
