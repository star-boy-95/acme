"use client";

import { type MissionEntry, MISSION_CATALOG } from "@/lib/missionCatalog";
import Link from "next/link";

export function MissionGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {MISSION_CATALOG.map((mission) => (
        <Link
          key={mission.entry}
          href={`/m/${mission.entry}`}
          className="group flex flex-col items-center gap-3 rounded-2xl border bg-card p-5 text-center shadow-sm transition-all hover:border-accent hover:shadow-md"
        >
          <span className="text-3xl">{mission.icon}</span>
          <span className="text-sm font-semibold">{mission.label}</span>
          {mission.locked && (
            <span className="text-xs text-muted-foreground">Locked</span>
          )}
        </Link>
      ))}
    </div>
  );
}
