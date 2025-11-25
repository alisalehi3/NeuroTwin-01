import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  session: router({
    start: publicProcedure.mutation(() => ({
      sessionId: Math.random().toString(36).substring(7),
      startTime: new Date(),
      status: "active",
    })),
    end: publicProcedure.mutation(() => ({
      endTime: new Date(),
      status: "completed",
    })),
    list: publicProcedure.query(() => [
      {
        id: 1,
        date: "2024-11-24",
        time: "10:30 AM",
        duration: "15 min",
        state: "Focused",
        hrAvg: 72,
        cogLoad: 65,
      },
      {
        id: 2,
        date: "2024-11-23",
        time: "2:15 PM",
        duration: "20 min",
        state: "Calm",
        hrAvg: 68,
        cogLoad: 45,
      },
    ]),
  }),

  dashboard: router({
    getRealtimeData: publicProcedure.query(() => ({
      hr: Math.floor(70 + Math.random() * 20),
      hrv: Math.floor(40 + Math.random() * 30),
      cognitiveLoad: Math.floor(30 + Math.random() * 50),
      engagement: Math.floor(50 + Math.random() * 40),
      emotion: "neutral",
      latency: Math.floor(700 + Math.random() * 200),
    })),
    getReport: publicProcedure.query(() => ({
      sessionId: "session-123",
      narrative: "User is in a state of focused attention with moderate engagement.",
      insights: [
        "Peak cognitive load at 20 minutes",
        "Stable heart rate throughout session",
        "High engagement levels indicate effective task approach",
      ],
    })),
  }),
});

export type AppRouter = typeof appRouter;
