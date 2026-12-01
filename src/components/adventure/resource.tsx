import Link from "next/link";
import type { ReactNode } from "react";
import { adventurePath } from "@/content/adventures";
import { sleepingGarden } from "@/content/adventures/sleeping-garden";
import { PrintButton } from "./print-button";

export function AdventureResource({
  title, printLabel, children,
}: { title: string; printLabel: string; children: ReactNode }) {
  return (
    <article className="adventure-paper adventure-print-resource">
      <header>
        <p className="adventure-label">Wyrmfern Hall · Lantern School</p>
        <h1>{title}</h1>
        <p>{sleepingGarden.title}</p>
        <div className="adventure-actions adventure-hide-print">
          <PrintButton label={printLabel} />
          <Link className="adventure-button adventure-secondary" href={adventurePath(sleepingGarden)} prefetch={false}>Back to the adventure</Link>
        </div>
      </header>
      {children}
    </article>
  );
}
