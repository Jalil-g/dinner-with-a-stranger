import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { Prisma } from "@prisma/client";
import { HONEYPOT_FIELD, PRIVACY_NOTE_VERSION, submissionSchema } from "@dws/shared";
import { SUBMIT_RATE_LIMIT } from "../config.js";
import { prisma } from "../db.js";

export function createSubmissionsRouter() {
  const router = Router();

  // Created per app so each instance (and each test) has its own counter.
  const submitLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: SUBMIT_RATE_LIMIT,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    // Only count requests that were accepted. Typos (400s) must not use up the
    // budget, otherwise one confused student, or a whole campus behind one
    // proxy IP, could lock everyone out during a sign-up rush.
    skipFailedRequests: true,
    message: { error: "Too many signups from this network. Please try again in a few minutes." },
  });

  router.post("/submit", submitLimiter, async (req, res) => {
    // Honeypot: the field is hidden from people, but bots tend to fill in every
    // input. Pretend it worked so they don't learn to skip it, but leave a trace
    // (without any personal data) so organisers can tell if real people are
    // being caught by it.
    const { [HONEYPOT_FIELD]: honeypot, ...body } = req.body ?? {};
    if (honeypot) {
      console.warn("honeypot hit: signup discarded");
      return res.status(201).json({ ok: true });
    }

    const parsed = submissionSchema.safeParse(body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid submission", details: parsed.error.flatten() });
    }

    // consent is required to get this far. Rather than a boolean, store which
    // version of the privacy note was agreed to (createdAt records when).
    const { consent: _consent, ...fields } = parsed.data;
    const data = { ...fields, privacyVersion: PRIVACY_NOTE_VERSION };

    try {
      // create (not upsert): without email verification, upserting by email would
      // let anyone overwrite someone else's signup just by knowing their address.
      await prisma.submission.create({ data });
      return res.status(201).json({ ok: true });
    } catch (e) {
      // Already signed up: keep the original row untouched and answer exactly as
      // for a new signup, so the API can't be used to check whether a given
      // student is on the list.
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
        return res.status(201).json({ ok: true });
      }
      console.error(e);
      return res.status(500).json({ error: "Failed to save submission" });
    }
  });

  return router;
}
