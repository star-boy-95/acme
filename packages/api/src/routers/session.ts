import { z } from "zod";
import { SessionSchema } from "@acme/types";
import { router, publicProcedure } from "../trpc";

export const sessionRouter = router({
  create: publicProcedure
    .input(z.object({ mission: z.string().optional() }))
    .output(SessionSchema)
    .mutation(async ({ input }) => {
      // Stub — calls Python AI service
      return { id: "stub", userId: "stub", status: "active" as const, mission: input.mission, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    }),

  get: publicProcedure
    .input(z.object({ id: z.string() }))
    .output(SessionSchema)
    .query(async ({ input }) => {
      return { id: input.id, userId: "stub", status: "active" as const, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    }),

  bootstrap: publicProcedure
    .output(z.object({ profile: z.any(), missions: z.array(z.any()) }))
    .query(async () => {
      return { profile: {}, missions: [] };
    }),
});
