"use client";

import { useRef, useState } from "react";
import type { Adventure } from "@/content/adventures";
import { AcademyArtwork } from "@/components/academy/artwork";

export function Certificate({ achievement, adventureTitle }: { achievement: Adventure["achievement"]; adventureTitle: string }) {
  const [name, setName] = useState("");
  const [printing, setPrinting] = useState(false);
  const [notice, setNotice] = useState("");
  const certificate = useRef<HTMLDivElement>(null);
  const displayName = name.trim();
  const line = achievement.nameLine;
  const nameSize = Math.min(line?.scale ?? 3, (line ? 32 : 70) / Math.max(1, Array.from(displayName).length));

  async function printCertificate(blank: boolean) {
    const sheet = certificate.current;
    if (!sheet || printing) return;
    setPrinting(true);
    setNotice("");
    const original = new Image();
    original.src = achievement.artwork.src;
    try {
      await original.decode();
      if (!sheet.isConnected) return;
      if (blank) sheet.dataset.blankPrint = "true";
      else delete sheet.dataset.blankPrint;
      window.addEventListener("afterprint", () => { delete sheet.dataset.blankPrint; }, { once: true });
      window.print();
    } catch {
      setNotice("The certificate artwork could not load. Try printing again when the image is available.");
    } finally {
      setPrinting(false);
    }
  }

  return (
    <section className="adventure-achievement" aria-labelledby="achievement-title">
      <div className="adventure-paper adventure-achievement-copy">
        <p className="adventure-label">{achievement.school}</p>
        <h2 id="achievement-title">{achievement.title}</h2>
        {achievement.text.map((line) => <p key={line}>{line}</p>)}
        <label htmlFor="certificate-name">Name on certificate (optional)</label>
        <p id="certificate-name-note">Use a name or nickname, up to 64 characters. It stays in this page’s memory and clears when you refresh or replay.</p>
        <input
          id="certificate-name"
          value={name}
          maxLength={64}
          autoComplete="off"
          spellCheck={false}
          aria-describedby="certificate-name-note"
          onChange={(event) => setName(event.target.value)}
        />
        <div className="adventure-actions">
          <button type="button" disabled={printing} className="adventure-button" onClick={() => void printCertificate(false)}>
            Print or save certificate as PDF
          </button>
          <button type="button" disabled={printing} className="adventure-button adventure-secondary" onClick={() => void printCertificate(true)}>
            Print blank certificate
          </button>
        </div>
        <p className="adventure-feedback" role="status">{notice}</p>
      </div>

      <figure className="adventure-certificate-sheet" ref={certificate} aria-describedby="certificate-transcript">
        <AcademyArtwork artwork={achievement.artwork} kind="scene" sizes="(max-width: 52rem) 94vw, 50rem" originalForPrint />
        {displayName && (
          <span className="adventure-certificate-name" aria-hidden="true" style={{
            fontSize: `${nameSize}cqw`,
            ...(line && { left: `${line.left}%`, width: `${line.width}%`, bottom: `${line.bottom}%` }),
          }}>
            {displayName}
          </span>
        )}
        <figcaption id="certificate-transcript" className="sr-only">
          {achievement.transcript ? achievement.transcript.replace("{name}", () => displayName || "the recipient") : (
            <>{achievement.school}. Certificate of Achievement. Proudly recognizes {displayName || "the recipient"} with the distinguished title of {achievement.title},
              for demonstrating curiosity, careful observation, scientific reasoning, and dedication in completing {adventureTitle}.
              Curiosity lights the way.</>
          )}
        </figcaption>
      </figure>
    </section>
  );
}
