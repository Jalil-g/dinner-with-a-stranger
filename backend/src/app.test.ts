import { beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import { Prisma } from "@prisma/client";
import { GRAD_YEAR_MIN, HONEYPOT_FIELD, PRIVACY_NOTE_VERSION } from "@dws/shared";

// No database in tests: replace the Prisma client with a stub.
const create = vi.fn();
vi.mock("./db.js", () => ({ prisma: { submission: { create: (...args: unknown[]) => create(...args) } } }));

const { createApp } = await import("./app.js");
const { configWarnings, SUBMIT_RATE_LIMIT } = await import("./config.js");

const valid = {
  email: "Ada@Example.edu",
  name: "Ada Lovelace",
  program: "Mathematics",
  gradYear: GRAD_YEAR_MIN + 1,
  interests: ["chess"],
  bio: "I like long dinners.",
  gender: "Woman",
  matchPreference: ["Anyone"],
  groupSize: 2,
  consent: true,
};

function uniqueViolation() {
  return new Prisma.PrismaClientKnownRequestError("Unique constraint failed", { code: "P2002", clientVersion: "test" });
}

beforeEach(() => {
  create.mockReset();
  create.mockResolvedValue({ id: "row1" });
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("API", () => {
  it("GET /api/health", async () => {
    const res = await request(createApp()).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });

  it("unknown routes return JSON 404", async () => {
    const res = await request(createApp()).get("/api/submissions");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Not found" });
  });

  it("malformed JSON returns 400 JSON, not an HTML stack trace", async () => {
    const res = await request(createApp()).post("/api/submit").set("Content-Type", "application/json").send("{oops");
    expect(res.status).toBe(400);
    expect(res.headers["content-type"]).toMatch(/json/);
  });

  it("invalid body returns 400 with field errors and never touches the database", async () => {
    const res = await request(createApp()).post("/api/submit").send({ ...valid, email: "nope", consent: false });
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.details.fieldErrors).sort()).toEqual(["consent", "email"]);
    expect(create).not.toHaveBeenCalled();
  });

  it("creates a signup with normalised data and the privacy-note version", async () => {
    const res = await request(createApp()).post("/api/submit").send({ ...valid, id: "evil", createdAt: "2000-01-01" });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ ok: true });
    const { data } = create.mock.calls[0][0];
    expect(data.email).toBe("ada@example.edu");
    expect(data.privacyVersion).toBe(PRIVACY_NOTE_VERSION);
    expect(data).not.toHaveProperty("consent");
    expect(data).not.toHaveProperty("id");
    expect(data).not.toHaveProperty("createdAt");
  });

  it("answers a duplicate email exactly like a new signup", async () => {
    const app = createApp();
    const first = await request(app).post("/api/submit").send(valid);
    create.mockRejectedValueOnce(uniqueViolation());
    const second = await request(app).post("/api/submit").send({ ...valid, name: "Someone Else" });
    expect(second.status).toBe(first.status);
    expect(second.body).toEqual(first.body);
  });

  it("returns 500 without details when the database fails", async () => {
    create.mockRejectedValueOnce(new Error("connection refused"));
    const res = await request(createApp()).post("/api/submit").send(valid);
    expect(res.status).toBe(500);
    expect(JSON.stringify(res.body)).not.toMatch(/connection refused/);
  });

  it("honeypot: pretends to succeed, stores nothing, logs one line without personal data", async () => {
    const res = await request(createApp())
      .post("/api/submit")
      .send({ ...valid, [HONEYPOT_FIELD]: "https://spam.example" });
    expect(res.status).toBe(201);
    expect(create).not.toHaveBeenCalled();
    expect(console.warn).toHaveBeenCalledTimes(1);
    expect(String(vi.mocked(console.warn).mock.calls[0][0])).not.toMatch(/ada|example/i);
  });

  it("invalid submissions do not use up the rate limit", async () => {
    const app = createApp();
    for (let i = 0; i < SUBMIT_RATE_LIMIT + 5; i++) {
      await request(app).post("/api/submit").send({ ...valid, email: "nope" }).expect(400);
    }
    await request(app).post("/api/submit").send(valid).expect(201);
  });

  it("accepted submissions are rate limited with 429 and a message", async () => {
    const app = createApp();
    for (let i = 0; i < SUBMIT_RATE_LIMIT; i++) {
      await request(app).post("/api/submit").send(valid).expect(201);
    }
    const res = await request(app).post("/api/submit").send(valid);
    expect(res.status).toBe(429);
    expect(res.body.error).toMatch(/too many/i);
  });

  it("refuses CORS for unknown origins", async () => {
    const res = await request(createApp()).get("/api/health").set("Origin", "https://evil.example");
    expect(res.headers["access-control-allow-origin"]).toBeUndefined();
  });
});

describe("configWarnings", () => {
  it("warns when production runs with TRUST_PROXY=0", () => {
    expect(configWarnings({ production: true, trustProxy: 0 })).toHaveLength(1);
  });
  it("is quiet otherwise", () => {
    expect(configWarnings({ production: true, trustProxy: 1 })).toEqual([]);
    expect(configWarnings({ production: false, trustProxy: 0 })).toEqual([]);
  });
});
