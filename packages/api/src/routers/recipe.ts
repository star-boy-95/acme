import { z } from "zod";
import { router, publicProcedure } from "../trpc";

export const recipeRouter = router({
  search: publicProcedure
    .input(z.object({ query: z.string().optional(), cuisine: z.string().optional() }))
    .output(z.object({ recipes: z.array(z.any()) }))
    .query(async () => ({ recipes: [] })),

  get: publicProcedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ recipe: z.any() }))
    .query(async () => ({ recipe: {} })),
});
