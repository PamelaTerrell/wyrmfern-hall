"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import {
  apparentMotion, chartLongitude, clampDay, degrees, earth, mars, oppositionWindow, orbitalPosition,
  simulationDay, stationaryTolerance, wrapDegrees,
} from "@/content/adventures/orbital-math";
import { OrbitDiagram, RetrogradeChart, RetrogradeObservations, modelObservationDays } from "./astronomy-diagrams";

const motionPreference = "(prefers-reduced-motion: reduce)";
const orbitWindow = { min: -100, max: 800 };
const modelSpeed = 12;

function subscribeMotion(update: () => void) {
  const media = matchMedia(motionPreference);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function Longitude({ angle }: { angle: number }) {
  return <>{wrapDegrees(Math.round(angle * 100) / 100).toFixed(2)}°</>;
}

function MotionLab({ retrograde = false }: { retrograde?: boolean }) {
  const heading = useId();
  const initialDay = retrograde ? oppositionWindow.min : 0;
  const { min, max } = retrograde ? oppositionWindow : orbitWindow;
  const [day, setDay] = useState(initialDay);
  const [running, setRunning] = useState(false);
  const clock = useRef(initialDay);
  const reduced = useSyncExternalStore(subscribeMotion, () => matchMedia(motionPreference).matches, () => false);
  const playing = running && !reduced;

  useEffect(() => {
    if (!playing) return;
    const startDay = clock.current;
    const started = performance.now();
    let frame: number;

    function advance(now: number) {
      const next = simulationDay(startDay, now - started, modelSpeed, min, max);
      clock.current = next;
      setDay(next);
      if (next === max) setRunning(false);
      else frame = requestAnimationFrame(advance);
    }

    const pauseWhenHidden = () => { if (document.hidden) setRunning(false); };
    const pauseForReducedMotion = (event: MediaQueryListEvent) => { if (event.matches) setRunning(false); };
    const media = matchMedia(motionPreference);
    frame = requestAnimationFrame(advance);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    media.addEventListener("change", pauseForReducedMotion);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      media.removeEventListener("change", pauseForReducedMotion);
    };
  }, [playing, min, max]);

  function inspect(next: number) {
    setRunning(false);
    clock.current = clampDay(next, min, max);
    setDay(clock.current);
  }

  const apparent = retrograde ? apparentMotion(day) : undefined;
  return (
    <section className="astral-study astral-lab" aria-labelledby={heading}>
      <h3 id={heading}>{retrograde ? "Apparent Retrograde Motion Laboratory" : "Planetary Orbit Laboratory"}</h3>
      <p>{retrograde
        ? "Follow one day in both views. Day zero is an illustrative opposition, with Earth between the Sun and Mars. Watch the direction from Earth through Mars change against the distant background."
        : "Compare Earth and Mars in circular orbits in the same plane. Each moves uniformly around the Sun. Days count from an illustrative start, with zero on the same reference line for both planets."}</p>
      <label className="astral-range">Simulation day · {day.toFixed(2)}
        <input type="range" min={min} max={max} step=".25" value={day} aria-label="Simulation day"
          aria-valuetext={`Day ${day.toFixed(2)}${retrograde ? " relative to model opposition" : " since the model start"}`}
          onChange={event=>inspect(Number(event.target.value))} />
      </label>
      <div className="astral-controls">
        <button className="adventure-button adventure-secondary" type="button" onClick={()=>inspect(day-1)} disabled={day<=min}>Back 1 day</button>
        <button className="adventure-button adventure-secondary" type="button" onClick={()=>inspect(day+1)} disabled={day>=max}>Forward 1 day</button>
        <button className="adventure-button" type="button" disabled={playing||reduced} onClick={()=>{
          if (clock.current >= max) inspect(initialDay);
          setRunning(true);
        }}>{day > initialDay && day < max ? "Resume animation" : "Start animation"}</button>
        <button className="adventure-button adventure-secondary" type="button" disabled={!playing} onClick={()=>setRunning(false)}>Pause</button>
        <button className="adventure-button adventure-secondary" type="button" onClick={()=>inspect(initialDay)}>Reset</button>
      </div>
      <p>{reduced ? "Reduced motion is on. Select a day or use the step controls for static observations." : "Static observations are available with the slider and step controls. Animation advances 12 model days per second."}</p>
      {retrograde && (
        <div className="astral-controls" aria-label="Model landmarks">
          <button className="adventure-button adventure-secondary" type="button" onClick={()=>inspect(modelObservationDays[2])}>First stationary point</button>
          <button className="adventure-button adventure-secondary" type="button" onClick={()=>inspect(0)}>Opposition</button>
          <button className="adventure-button adventure-secondary" type="button" onClick={()=>inspect(modelObservationDays[4])}>Second stationary point</button>
        </div>
      )}
      <div className={retrograde ? "astral-perspectives" : undefined}>
        <OrbitDiagram day={day} sightline={retrograde} />
        {retrograde && <RetrogradeChart day={day} />}
      </div>
      {apparent ? (
        <>
          <dl className="astral-readouts">
            <div><dt>Model day</dt><dd>{day.toFixed(2)} relative to opposition</dd></div>
            <div><dt>Apparent longitude</dt><dd><Longitude angle={apparent.longitude} /> ({chartLongitude(day).toFixed(2)}° on continuous chart)</dd></div>
            <div><dt>Apparent angular rate</dt><dd>{apparent.rate.toFixed(3)}°/day</dd></div>
            <div><dt>Apparent motion</dt><dd>{apparent.status}</dd></div>
            <div><dt>Actual orbital direction</dt><dd>Earth and Mars both continue counterclockwise.</dd></div>
          </dl>
          <p>Increasing longitude is eastward (prograde). Decreasing longitude is westward (retrograde). A rate within ±{stationaryTolerance.toFixed(2)}° per day is labeled nearly stationary.</p>
          <details><summary>Model observation table</summary><RetrogradeObservations /></details>
          <p>The coplanar model shows a reversal in one coordinate. Orbital inclination and the viewing geometry can give real sky paths loops or other shapes.</p>
        </>
      ) : (
        <>
          <dl className="astral-readouts">
            {[{ name: "Earth", planet: earth }, { name: "Mars", planet: mars }].map(({ name, planet })=>{
              const position = orbitalPosition(planet,day);
              return <div key={name}><dt>{name}</dt><dd>{planet.radius} AU · {planet.period} days per orbit<br />
                {position.turns.toFixed(3)} turns since start · {degrees(position.angle).toFixed(1)}° angular displacement</dd></div>;
            })}
          </dl>
          <p>Earth moves {Math.abs(360/earth.period-360/mars.period).toFixed(3)}° per day faster around the Sun than Mars. Negative turns and displacement describe days before the model start.</p>
        </>
      )}
      <details><summary>Model assumptions</summary>
        <p>Both circular orbits are coplanar and uniformly paced. The position angle is θ = θ₀ + 2πt/P with t and P in days. Initial angles are illustrative. The model omits orbital eccentricity, inclination and perturbations and cannot predict the night sky.</p>
        {retrograde && <p>The sightline vector subtracts Earth’s position from Mars’s. Its longitude is atan2(y, x) converted to degrees. The angular rate is computed from that vector and its velocity, independently of the 0°/360° boundary.</p>}
      </details>
    </section>
  );
}

export function PlanetaryOrbitLab() {
  return <MotionLab />;
}

export function RetrogradeMotionLab() {
  return <MotionLab retrograde />;
}
