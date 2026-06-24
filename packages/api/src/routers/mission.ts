import { z } from "zod";
import { MissionSchema } from "@acme/types";
import { router, publicProcedure } from "../trpc";

export const missionRouter = router({
  launch: publicProcedure
    .input(z.object({ entry: z.string() }))
    .output(z.object({ sessionId: z.string(), mission: MissionSchema }))
    .mutation(async ({ input }) => {
      return { sessionId: "stub", mission: { entry: input.entry as any, label: "", description: "", icon: "", locked: false, requiresOnboarding: false, surfaceBadge: 0 } };
    }),

  catalog: publicProcedure
    .output(z.array(MissionSchema))
    .query(async () => {
      return [];
    }),
});
