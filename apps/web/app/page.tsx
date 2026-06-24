import { MissionGrid } from "@/components/sprout/MissionGrid";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-2 text-4xl font-bold tracking-tight">
        What would you like to do?
      </h1>
      <p className="mb-8 text-lg text-muted-foreground">
        Your AI-powered grocery assistant is ready.
      </p>
      <MissionGrid />
    </main>
  );
}
