import type { ReactNode } from "react";
import { AcademyFrame } from "@/components/academy/frame";
import "@/components/adventure/adventure.css";
import "@/components/adventure/fernling.css";

export default function MissingSeedsLayout({ children }: { children: ReactNode }) {
  return <AcademyFrame navigation={{ href: "/schools/fernling", label: "Back to Fernling School" }}>{children}</AcademyFrame>;
}
