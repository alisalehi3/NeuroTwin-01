import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createTestContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Session Router", () => {
  it("should start a new session", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.session.start();

    expect(result).toHaveProperty("sessionId");
    expect(result).toHaveProperty("startTime");
    expect(result.status).toBe("active");
    expect(typeof result.sessionId).toBe("string");
    expect(result.sessionId.length).toBeGreaterThan(0);
  });

  it("should end a session", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.session.end();

    expect(result).toHaveProperty("endTime");
    expect(result.status).toBe("completed");
  });

  it("should list sessions", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.session.list();

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0]).toHaveProperty("id");
    expect(result[0]).toHaveProperty("date");
    expect(result[0]).toHaveProperty("state");
    expect(result[0]).toHaveProperty("hrAvg");
    expect(result[0]).toHaveProperty("cogLoad");
  });
});

describe("Dashboard Router", () => {
  it("should return real-time data", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.dashboard.getRealtimeData();

    expect(result).toHaveProperty("hr");
    expect(result).toHaveProperty("hrv");
    expect(result).toHaveProperty("cognitiveLoad");
    expect(result).toHaveProperty("engagement");
    expect(result).toHaveProperty("emotion");
    expect(result).toHaveProperty("latency");

    // Verify data ranges
    expect(result.hr).toBeGreaterThanOrEqual(70);
    expect(result.hr).toBeLessThanOrEqual(90);
    expect(result.hrv).toBeGreaterThanOrEqual(40);
    expect(result.hrv).toBeLessThanOrEqual(70);
    expect(result.cognitiveLoad).toBeGreaterThanOrEqual(30);
    expect(result.cognitiveLoad).toBeLessThanOrEqual(80);
    expect(result.engagement).toBeGreaterThanOrEqual(50);
    expect(result.engagement).toBeLessThanOrEqual(90);
    expect(result.latency).toBeGreaterThanOrEqual(700);
    expect(result.latency).toBeLessThanOrEqual(900);
  });

  it("should return report data", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.dashboard.getReport();

    expect(result).toHaveProperty("sessionId");
    expect(result).toHaveProperty("narrative");
    expect(result).toHaveProperty("insights");
    expect(typeof result.narrative).toBe("string");
    expect(Array.isArray(result.insights)).toBe(true);
    expect(result.insights.length).toBeGreaterThan(0);
  });
});
