import Link from "next/link";
import type { ReactNode } from "react";
import { academy } from "@/content/schools";
import { AcademyArtwork } from "./artwork";
import "./academy.css";

type AcademyFrameProps = {
  children: ReactNode;
  navigation: "entrances" | "great-hall" | { href: string; label: string };
};

export function AcademyFrame({ children, navigation }: AcademyFrameProps) {
  return (
    <div className="academy-preview">
      <header className="academy-masthead">
        <div className="academy-masthead-inner">
          <Link href="/" prefetch={false} className="academy-brand">
            <span className="academy-brand-crest">
              <AcademyArtwork artwork={academy.crest} kind="crest" sizes="48px" decorative />
            </span>
            <span>Wyrmfern Hall</span>
          </Link>
          {navigation === "entrances" ? (
            <a href="#school-entrances" className="academy-masthead-link">School entrances</a>
          ) : typeof navigation === "object" ? (
            <Link href={navigation.href} prefetch={false} className="academy-masthead-link">{navigation.label}</Link>
          ) : (
            <Link href="/great-hall" prefetch={false} className="academy-masthead-link">Back to the Great Hall</Link>
          )}
        </div>
      </header>
      <main className="academy-main">{children}</main>
    </div>
  );
}
