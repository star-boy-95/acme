import { z } from "zod";
import { router, publicProcedure } from "../trpc";

export const planningRouter = router({
  generate: publicProcedure
    .input(z.object({ constraints: z.any(), sessionId: z.string() }))
    .output(z.object({ planId: z.string(), status: z.string() }))
    .mutation(async ({ input }) => ({ planId: "stub", status: "gathering" })),

  get: publicProcedure
    .input(z.object({ planId: z.string() }))
    .output(z.object({ plan: z.any() }))
    .query(async () => ({ plan: {} })),
});
