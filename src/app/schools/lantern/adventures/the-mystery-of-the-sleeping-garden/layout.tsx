import type { ReactNode } from "react";
import { AcademyFrame } from "@/components/academy/frame";
import "@/components/adventure/adventure.css";

export default function AdventureLayout({ children }: { children: ReactNode }) {
  return <AcademyFrame navigation={{ href: "/schools/lantern", label: "Back to Lantern School" }}>{children}</AcademyFrame>;
}
