import { router } from "./trpc";
import { sessionRouter } from "./routers/session";
import { missionRouter } from "./routers/mission";
import { cartRouter } from "./routers/cart";
import { searchRouter } from "./routers/search";
import { planningRouter } from "./routers/planning";
import { recipeRouter } from "./routers/recipe";
import { orderRouter } from "./routers/order";

export const appRouter = router({
  session: sessionRouter,
  mission: missionRouter,
  cart: cartRouter,
  search: searchRouter,
  planning: planningRouter,
  recipe: recipeRouter,
  order: orderRouter,
});

export type AppRouter = typeof appRouter;
