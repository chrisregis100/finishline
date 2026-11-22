"use client";

import { useEffect } from "react";
import { saveSnapshot, type TodaySnapshot } from "@/lib/browser/offline";

export function SnapshotSaver({ snapshot }: { snapshot: TodaySnapshot }) {
  useEffect(() => {
    void saveSnapshot(snapshot);
  }, [snapshot]);
  return null;
}
