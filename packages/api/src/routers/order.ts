import { z } from "zod";
import { router, publicProcedure } from "../trpc";

export const orderRouter = router({
  list: publicProcedure.output(z.array(z.any())).query(async () => []),

  get: publicProcedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ order: z.any() }))
    .query(async () => ({ order: {} })),

  status: publicProcedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ status: z.string(), updatedAt: z.string() }))
    .query(async ({ input }) => ({ status: "pending", updatedAt: new Date().toISOString() })),
});
