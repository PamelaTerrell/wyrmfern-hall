import Link from "next/link";
import type { ReactNode } from "react";
import { AcademyFrame } from "@/components/academy/frame";
import "@/components/adventure/adventure.css";
import "@/components/adventure/astral.css";

export default function WanderingStarsLayout({ children }: { children: ReactNode }) {
  return (
    <AcademyFrame navigation={{ href: "/schools/astral", label: "Back to Astral School" }}>
      <div className="astral-preview">
        {children}
        <nav className="adventure-hide-print astral-navigation" aria-label="Academy navigation">
          <Link href="/great-hall" prefetch={false}>Back to the Great Hall</Link>
        </nav>
      </div>
    </AcademyFrame>
  );
}
