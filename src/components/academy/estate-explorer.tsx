"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { EstateDestination } from "@/content/estate";

type Props = {
  children: ReactNode;
  destinations: readonly EstateDestination[];
};

export function EstateExplorer({ children, destinations }: Props) {
  const [selected, setSelected] = useState(destinations[0]);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusDetails = useRef(false);

  useLayoutEffect(() => {
    if (!focusDetails.current) return;
    heading.current?.focus();
    focusDetails.current = false;
  }, [selected]);

  function select(destination: EstateDestination) {
    if (destination === selected) {
      heading.current?.focus();
      return;
    }
    focusDetails.current = true;
    setSelected(destination);
  }

  return (
    <>
      <div className="estate-chart">
        {children}
        <div className="estate-markers" role="group" aria-label="Landmarks on the estate map">
          {destinations.map((destination) => (
            <button
              key={destination.id}
              className="estate-marker"
              type="button"
              style={{ left: `${destination.position[0]}%`, top: `${destination.position[1]}%` }}
              aria-label={destination.name}
              aria-pressed={selected === destination}
              aria-controls="estate-details"
              onClick={() => select(destination)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <div className="estate-guide">
        <section aria-labelledby="estate-destinations">
          <h2 id="estate-destinations" tabIndex={-1}>Destination directory</h2>
          <ul className="estate-directory" role="list">
            {destinations.map((destination) => (
              <li key={destination.id}>
                <button
                  type="button"
                  aria-pressed={selected === destination}
                  aria-controls="estate-details"
                  onClick={() => select(destination)}
                >
                  {destination.name}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="estate-details" id="estate-details" aria-labelledby="estate-place">
          <h2 id="estate-place" ref={heading} tabIndex={-1}>{selected.name}</h2>
          <p>{selected.description}</p>
          {selected.status === "available" ? (
            <ul className="estate-place-links" role="list">
              <li><a className="estate-entrance" href={selected.href}>{selected.entrance}</a></li>
              {selected.adventure && <li><a href={selected.adventure.href}>{selected.adventure.name}</a></li>}
            </ul>
          ) : (
            <p className="estate-future">Awaiting discovery</p>
          )}
          <a className="estate-directory-return" href="#estate-destinations">Back to destinations</a>
        </section>
      </div>
    </>
  );
}
