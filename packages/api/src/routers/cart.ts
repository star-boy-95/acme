import { z } from "zod";
import { CartItemSchema } from "@acme/types";
import { router, publicProcedure } from "../trpc";

export const cartRouter = router({
  get: publicProcedure.output(z.array(CartItemSchema)).query(async () => [] as any),

  add: publicProcedure
    .input(z.object({ productId: z.string(), quantity: z.number().int().min(1).default(1) }))
    .output(z.array(CartItemSchema))
    .mutation(async ({ input }) => [{ id: "stub", productId: input.productId, name: "", quantity: input.quantity, price: 0 }]),

  remove: publicProcedure
    .input(z.object({ itemId: z.string() }))
    .output(z.array(CartItemSchema))
    .mutation(async () => [] as any),
});
