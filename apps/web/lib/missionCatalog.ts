import type { MissionEntry } from "@acme/types";

export interface MissionCatalogItem {
  entry: MissionEntry;
  label: string;
  description: string;
  icon: string;
  locked: boolean;
  requiresOnboarding: boolean;
}

export const MISSION_CATALOG: MissionCatalogItem[] = [
  { entry: "plan_my_meals", label: "Plan My Meals", description: "Weekly meal planning with AI", icon: "📅", locked: false, requiresOnboarding: true },
  { entry: "quick_shop", label: "Quick Shop", description: "Fast cart from your staples", icon: "🛒", locked: false, requiresOnboarding: false },
  { entry: "discover", label: "Discover", description: "Find new recipes and products", icon: "🔍", locked: false, requiresOnboarding: true },
  { entry: "restock", label: "Restock", description: "Replenish your essentials", icon: "📦", locked: false, requiresOnboarding: false },
  { entry: "recipe_assist", label: "Recipe Assist", description: "Cook with AI guidance", icon: "👨‍🍳", locked: false, requiresOnboarding: true },
  { entry: "plan_event", label: "Plan Event", description: "Meal plan for gatherings", icon: "🎉", locked: true, requiresOnboarding: true },
  { entry: "continue_plan", label: "Continue Plan", description: "Resume your active plan", icon: "▶️", locked: false, requiresOnboarding: true },
  { entry: "get_started", label: "Get Started", description: "Set up your profile", icon: "🚀", locked: false, requiresOnboarding: false },
];
