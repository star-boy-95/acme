import { z } from "zod";
import { router, publicProcedure } from "../trpc";

export const searchRouter = router({
  query: publicProcedure
    .input(z.object({ q: z.string().min(1), filters: z.record(z.string(), z.array(z.string())).optional() }))
    .output(z.object({ products: z.array(z.any()), totalResults: z.number() }))
    .query(async ({ input }) => ({ products: [], totalResults: 0 })),
});
