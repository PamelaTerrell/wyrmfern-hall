import Link from "next/link";
import type { ReactNode } from "react";
import { adventurePath, type Adventure } from "@/content/adventures";
import { sleepingGarden } from "@/content/adventures/sleeping-garden";
import { PrintButton } from "./print-button";

export function AdventureResource({
  title, printLabel, children, adventure = sleepingGarden,
}: { title: string; printLabel: string; children: ReactNode; adventure?: Adventure }) {
  return (
    <article className="adventure-paper adventure-print-resource">
      <header>
        <p className="adventure-label">Wyrmfern Hall · {adventure.presentation?.schoolLabel ?? "Lantern School"}</p>
        <h1>{title}</h1>
        <p>{adventure.title}</p>
        <div className="adventure-actions adventure-hide-print">
          <PrintButton label={printLabel} />
          <Link className="adventure-button adventure-secondary" href={adventurePath(adventure)} prefetch={false}>Back to the adventure</Link>
        </div>
      </header>
      {children}
    </article>
  );
}
