/**
 * @acme/api — Router definitions
 *
 * These define the API contract between the Next.js BFF and the Python AI service.
 * The actual tRPC implementation lives in apps/web.
 */
export type { AppRouter } from "./root";
export { appRouter } from "./root";
