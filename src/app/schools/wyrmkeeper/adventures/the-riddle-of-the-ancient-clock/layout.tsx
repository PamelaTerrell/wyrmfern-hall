import Link from "next/link";
import type { ReactNode } from "react";
import { AcademyFrame } from "@/components/academy/frame";
import "@/components/adventure/adventure.css";
import "@/components/adventure/clockwork.css";

export default function AncientClockLayout({ children }: { children: ReactNode }) {
  return (
    <AcademyFrame navigation={{ href: "/schools/wyrmkeeper", label: "Back to Wyrmkeeper School" }}>
      <div className="clockwork-preview">
        {children}
        <nav className="adventure-hide-print clockwork-navigation" aria-label="Academy navigation">
          <Link href="/great-hall" prefetch={false}>Back to the Great Hall</Link>
        </nav>
      </div>
    </AcademyFrame>
  );
}
