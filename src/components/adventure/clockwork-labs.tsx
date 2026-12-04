"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { drivenOptions, drivenTurns, gearDriver, gearRatio, gravity, lengthOptions, pendulumAngle, pendulumPeriod } from "@/content/adventures/clockwork-math";
import { AnalogClock, GearPair } from "./clockwork-diagrams";

function rotations(turns: number) {
  if (turns === 0) return "0 rotations · at start";
  return `${Math.abs(turns).toLocaleString("en", { maximumFractionDigits: 3 })} rotations ${turns > 0 ? "clockwise" : "counterclockwise"}`;
}

export function GearLab() {
  const id = useId();
  const [teeth, setTeeth] = useState<(typeof drivenOptions)[number]>(24);
  const [quarters, setQuarters] = useState(0);
  const [direction, setDirection] = useState(1);
  const turns = quarters / 4;
  const driven = drivenTurns(turns, gearDriver, teeth);
  const ratio = gearRatio(gearDriver, teeth);
  return (
    <section className="clockwork-lab" aria-labelledby={id}>
      <h3 id={id}>Interactive Gear Laboratory</h3>
      <p>Two externally meshing spur gears turn on fixed, parallel axes. Choose a driven gear, then advance the 12-tooth driver by one-quarter or one full turn.</p>
      <div className="clockwork-controls">
        <label>Driven gear
          <select value={teeth} onChange={(event) => {
            setTeeth(Number(event.target.value) as typeof teeth);
            setQuarters(0);
          }}>
            {drivenOptions.map((count) => <option key={count} value={count}>{count} teeth</option>)}
          </select>
        </label>
        <button type="button" className="adventure-button adventure-secondary" onClick={() => setDirection(-direction)}>Reverse direction</button>
        <button type="button" className="adventure-button" onClick={() => setQuarters((total) => total + direction)}>Advance ¼ turn</button>
        <button type="button" className="adventure-button" onClick={() => setQuarters((total) => total + 4 * direction)}>Advance 1 turn</button>
        <button type="button" className="adventure-button adventure-secondary" onClick={() => { setQuarters(0); setDirection(1); setTeeth(24); }}>Reset gears</button>
      </div>
      <p><strong>Next step:</strong> driver {direction > 0 ? "clockwise" : "counterclockwise"}, driven gear {direction > 0 ? "counterclockwise" : "clockwise"}.</p>
      <GearPair teeth={teeth} turns={turns} description={`Meshing spur gears. Driver ${gearDriver} teeth, driven ${teeth} teeth. Center marks and dashed pitch circles show the fixed spacing.`} />
      <dl className="clockwork-readouts" aria-live="polite" aria-atomic="true">
        <div><dt>Driver · {gearDriver} teeth</dt><dd>{rotations(turns)}</dd></div>
        <div><dt>Driven · {teeth} teeth</dt><dd>{rotations(driven)}</dd></div>
        <div><dt>Gear ratio · driven to driver</dt><dd>{teeth}:{gearDriver} = {ratio}:1</dd></div>
      </dl>
      <p>Rotation totals measure net displacement from the starting position. This ideal model uses simplified tooth profiles and omits friction, backlash, deformation and load limits.</p>
    </section>
  );
}

const motionQuery = "(prefers-reduced-motion: reduce)";
const defaultLengths = [25, 50, 100];

function subscribeMotion(update: () => void) {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

export function PendulumLab() {
  const id = useId();
  const reduce = useSyncExternalStore(subscribeMotion, () => matchMedia(motionQuery).matches, () => false);
  const [lengths, setLengths] = useState(defaultLengths);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const elapsedRef = useRef(0);
  const active = running && !reduce;

  useEffect(() => {
    if (!active) return;
    const base = elapsedRef.current;
    const start = performance.now();
    let frame: number;
    function advance(now: number) {
      elapsedRef.current = base + Math.max(0, now - start) / 1000;
      setElapsed(elapsedRef.current);
      frame = requestAnimationFrame(advance);
    }
    function stopWhenHidden() {
      if (document.hidden) setRunning(false);
    }
    frame = requestAnimationFrame(advance);
    document.addEventListener("visibilitychange", stopWhenHidden);
    const motion = matchMedia(motionQuery);
    const stopForMotion = (event: MediaQueryListEvent) => { if (event.matches) setRunning(false); };
    motion.addEventListener("change", stopForMotion);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", stopWhenHidden);
      motion.removeEventListener("change", stopForMotion);
    };
  }, [active]);

  function stopAt(time: number) {
    setRunning(false);
    elapsedRef.current = time;
    setElapsed(time);
  }

  return (
    <section className="clockwork-lab" aria-labelledby={id}>
      <h3 id={id}>Interactive Pendulum Laboratory</h3>
      <p>Measure from the pivot to the center of the bob. One complete oscillation goes from one end to the other and back to the starting end.</p>
      <div className="clockwork-controls">
        {lengths.map((length, index) => (
          <label key={index}>Length {String.fromCharCode(65 + index)}
            <select value={length} onChange={(event) => {
              const value = Number(event.target.value);
              stopAt(0);
              setLengths(lengths.map((previous, slot) => slot === index ? value : previous));
            }}>
              {lengthOptions.map((centimeters) => <option key={centimeters} value={centimeters}>{centimeters} cm</option>)}
            </select>
          </label>
        ))}
        <button type="button" className="adventure-button" disabled={active || reduce} onClick={() => setRunning(true)}>{elapsed > 0 ? "Resume comparison" : "Start comparison"}</button>
        <button type="button" className="adventure-button adventure-secondary" disabled={!active} onClick={() => setRunning(false)}>Pause</button>
        <button type="button" className="adventure-button adventure-secondary" onClick={() => stopAt(elapsed + .25)}>Step ¼ second</button>
        <button type="button" className="adventure-button adventure-secondary" onClick={() => { stopAt(0); setLengths(defaultLengths); }}>Reset pendulums</button>
      </div>
      {reduce && <p>Reduced motion is on. Use the step button for individual snapshots, or compare the periods below.</p>}
      <figure>
        <svg className="clockwork-pendulums" viewBox="0 0 350 172" role="img" aria-label="Three pendulums on a shared support. Numeric lengths and periods are listed below.">
          <path d="M25 24H325" stroke="currentColor" strokeWidth="4" />
          {lengths.map((length, index) => (
            <g key={index} transform={`translate(${65 + 110 * index} 24)`}>
              <g className="clockwork-swing" transform={`rotate(${pendulumAngle(length, elapsed)})`}>
                <line y2={length * 1.15} stroke="#4a2c2a" strokeWidth="2.5" />
                <circle cy={length * 1.15} r="8" fill="#c19146" stroke="#4a2c2a" strokeWidth="1.5" />
              </g>
              <circle r="3" fill="currentColor" />
              <text y="144" textAnchor="middle" fill="currentColor">{String.fromCharCode(65 + index)}</text>
            </g>
          ))}
        </svg>
        <figcaption aria-live="off">Model time: {elapsed.toFixed(2)} seconds</figcaption>
      </figure>
      <dl className="clockwork-readouts">
        {lengths.map((length, index) => (
          <div key={index}><dt>{String.fromCharCode(65 + index)} · {length} cm</dt><dd>{pendulumPeriod(length).toFixed(2)} seconds per oscillation</dd></div>
        ))}
      </dl>
      <p>Longer pendulums take more time per oscillation. Four times the length gives twice the period in this model. Bob mass does not affect the ideal period.</p>
      <details>
        <summary>Model equations and assumptions</summary>
        <p>The period is T = 2π√(L/g), with length L in meters and g = {gravity} m/s². The model starts 8° from vertical and uses θ(t) = θ₀ cos(√(g/L) × t). The small-angle approximation neglects air resistance and friction.</p>
        <p>A pendulum regulates a mechanical clock’s timing. A weight or spring supplies energy, and the escapement regulates the release of that energy and helps sustain the swing.</p>
      </details>
    </section>
  );
}

export function ClockEvidence() {
  const id = useId();
  return (
    <section className="clockwork-lab" aria-labelledby={id}>
      <h3 id={id}>Clockkeeper’s evidence board</h3>
      <GearPair teeth={24} description="Schematic of the original 12-tooth driver and 24-tooth driven gear on fixed shafts." />
      <dl className="clockwork-evidence">
        <div><dt>Original gear pair</dt><dd>12-tooth driver and 24-tooth driven gear. The driven gear should turn at half the driver’s speed.</dd></div>
        <div><dt>Fixed frame</dt><dd>The replacement must fit the shaft and the existing center spacing.</dd></div>
        <div><dt>Inspection</dt><dd>The pendulum assembly and power source passed. The damaged gear stops motion from being transmitted correctly.</dd></div>
      </dl>
    </section>
  );
}

export function StoppedClock() {
  return (
    <figure className="clockwork-clock-figure">
      <AnalogClock hour={9} minute={35} description="Clock showing 9:35. The long hand points to 7, and the short hand is a little more than halfway from 9 to 10." />
      <figcaption>Stopped clock: <time dateTime="09:35">9:35 a.m.</time></figcaption>
    </figure>
  );
}
