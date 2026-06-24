import { z } from "zod";

// ── User & Auth ──────────────────────────────────────────
export const UserProfileSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  displayName: z.string().min(1).max(128),
  householdSize: z.number().int().min(1).max(20).default(1),
  dietaryRestrictions: z.array(z.string()).default([]),
  allergies: z.array(z.string()).default([]),
  preferences: z.array(z.string()).default([]),
  storeId: z.string().optional(),
  onboardingComplete: z.boolean().default(false),
  subscriptionTier: z.enum(["free", "pro", "family"]).default("free"),
  createdAt: z.string().datetime(),
});
export type UserProfile = z.infer<typeof UserProfileSchema>;

// ── Sessions ─────────────────────────────────────────────
export const SessionSchema = z.object({
  id: z.string(),
  userId: z.string(),
  status: z.enum(["active", "completed", "expired"]),
  mission: z.string().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type Session = z.infer<typeof SessionSchema>;

// ── Missions ─────────────────────────────────────────────
export const MissionEntrySchema = z.enum([
  "plan_my_meals",
  "plan_event",
  "quick_shop",
  "discover",
  "restock",
  "recipe_assist",
  "continue_plan",
  "get_started",
]);
export type MissionEntry = z.infer<typeof MissionEntrySchema>;

export const MissionSchema = z.object({
  entry: MissionEntrySchema,
  label: z.string(),
  description: z.string(),
  icon: z.string(),
  locked: z.boolean().default(false),
  requiresOnboarding: z.boolean().default(false),
  surfaceBadge: z.number().int().min(0).default(0),
});
export type Mission = z.infer<typeof MissionSchema>;

// ── Planning ─────────────────────────────────────────────
export const MealScheduleSchema = z.object({
  day: z.enum(["monday","tuesday","wednesday","thursday","friday","saturday","sunday"]),
  meals: z.array(z.object({
    type: z.enum(["breakfast","lunch","dinner","snack"]),
    name: z.string(),
    ingredients: z.array(z.string()),
    prepTime: z.number().int().min(0).optional(),
  })),
});
export type MealSchedule = z.infer<typeof MealScheduleSchema>;

export const PlanningConstraintsSchema = z.object({
  budget: z.number().positive().optional(),
  householdSize: z.number().int().min(1).max(20).optional(),
  dietaryRestrictions: z.array(z.string()).default([]),
  allergies: z.array(z.string()).default([]),
  cuisine: z.string().optional(),
  planType: z.enum(["weekly", "event"]).default("weekly"),
  guestCount: z.number().int().min(0).optional(),
  timeAvailable: z.number().int().min(5).optional(),
});
export type PlanningConstraints = z.infer<typeof PlanningConstraintsSchema>;

// ── Cart ─────────────────────────────────────────────────
export const CartItemSchema = z.object({
  id: z.string(),
  productId: z.string(),
  name: z.string(),
  quantity: z.number().int().min(1),
  price: z.number().nonnegative(),
  imageUrl: z.string().optional(),
});
export type CartItem = z.infer<typeof CartItemSchema>;

export const CartSchema = z.object({
  items: z.array(CartItemSchema),
  totalItems: z.number().int().min(0),
  subtotal: z.number().nonnegative(),
});
export type Cart = z.infer<typeof CartSchema>;

// ── Recipes ──────────────────────────────────────────────
export const RecipeSchema = z.object({
  id: z.string(),
  name: z.string(),
  ingredients: z.array(z.object({
    name: z.string(),
    quantity: z.number().positive(),
    unit: z.string(),
  })),
  instructions: z.array(z.string()),
  prepTime: z.number().int().min(0),
  cookTime: z.number().int().min(0),
  servings: z.number().int().min(1),
  dietaryTags: z.array(z.string()).default([]),
  imageUrl: z.string().optional(),
});
export type Recipe = z.infer<typeof RecipeSchema>;

// ── Orders ───────────────────────────────────────────────
export const OrderStatusSchema = z.enum([
  "pending", "confirmed", "preparing", "picked_up",
  "out_for_delivery", "delivered", "cancelled",
]);
export type OrderStatus = z.infer<typeof OrderStatusSchema>;

export const OrderSchema = z.object({
  id: z.string(),
  status: OrderStatusSchema,
  items: z.array(CartItemSchema),
  total: z.number().nonnegative(),
  deliveryAddress: z.string().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type Order = z.infer<typeof OrderSchema>;

// ── Search / Products ────────────────────────────────────
export const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.string(),
  brand: z.string().optional(),
  price: z.number().nonnegative(),
  unit: z.string(),
  inStock: z.boolean().default(true),
  imageUrl: z.string().optional(),
  dietaryTags: z.array(z.string()).default([]),
  allergens: z.array(z.string()).default([]),
});
export type Product = z.infer<typeof ProductSchema>;

export const SearchResultSchema = z.object({
  products: z.array(ProductSchema),
  totalResults: z.number().int().min(0),
  facets: z.record(z.string(), z.array(z.string())).optional(),
  recommendations: z.array(ProductSchema).optional(),
});
export type SearchResult = z.infer<typeof SearchResultSchema>;

// ── SSE / Streaming ──────────────────────────────────────
export const SSEEventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("heartbeat") }),
  z.object({ type: z.literal("mode_detected"), mode: z.string(), confidence: z.number() }),
  z.object({ type: z.literal("product_found"), products: z.array(ProductSchema) }),
  z.object({ type: z.literal("cart_action"), action: z.string() }),
  z.object({ type: z.literal("planning_update"), status: z.string(), plan: z.any().optional() }),
  z.object({ type: z.literal("recipe"), recipe: RecipeSchema.optional() }),
  z.object({ type: z.literal("error"), message: z.string(), code: z.string().optional() }),
  z.object({ type: z.literal("complete"), finalMessage: z.string().optional() }),
]);
export type SSEEvent = z.infer<typeof SSEEventSchema>;

// ── API Envelope ─────────────────────────────────────────
export const APIResponseSchema = <T extends z.ZodTypeAny>(data: T) =>
  z.object({
    ok: z.boolean(),
    data: data.optional(),
    error: z.object({ code: z.string(), message: z.string() }).optional(),
    meta: z.object({ timestamp: z.string(), requestId: z.string() }).optional(),
  });
export type APIResponse<T> = { ok: boolean; data?: T; error?: { code: string; message: string }; meta?: { timestamp: string; requestId: string } };
