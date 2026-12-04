"use client";

import { useSyncExternalStore } from "react";
import type { Adventure } from "@/content/adventures";
import { restoreProgress } from "./progress";

function subscribe(onChange: () => void) {
  window.addEventListener("pageshow", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("pageshow", onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function AdventureEntry({ adventure, path }: { adventure: Adventure; path: string }) {
  const resumable = useSyncExternalStore(subscribe, () => {
    const { stage, solved } = restoreProgress(adventure);
    return stage >= 0 || solved.length > 0;
  }, () => false);

  return <a className="adventure-button" href={path}>{resumable ? "Continue Your Adventure" : "Begin Your Adventure"}</a>;
}
