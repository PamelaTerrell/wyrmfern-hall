"use client";

export function PrintButton({ label }: { label: string }) {
  return (
    <button className="adventure-button" type="button" onClick={() => window.print()}>
      {label}
    </button>
  );
}
