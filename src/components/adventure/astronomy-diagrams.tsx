import type { ReactNode } from "react";
import {
  apparentMotion, chartLongitude, earth, longitudeSeries, mars, oppositionWindow,
  orbitalPosition, sightlineEnd, stationaryDay, syntheticObservations,
} from "@/content/adventures/orbital-math";

const center = 160;
const scale = 54;
const xAt = (x: number) => center + x * scale;
const yAt = (y: number) => center - y * scale;

export function OrbitDiagram({ day, sightline = false }: { day: number; sightline?: boolean }) {
  const observer = orbitalPosition(earth, day);
  const planet = orbitalPosition(mars, day);
  const endpoint = sightlineEnd(observer, planet, .95);
  return (
    <figure className="astral-figure">
      <svg className="astral-orbits" viewBox="0 0 320 320" role="img" aria-label={sightline
        ? "Sun-centered view. A dashed sightline extends from Earth through Mars toward the background stars. Both planets orbit counterclockwise."
        : "Sun-centered view. Earth follows the inner circle and Mars follows the outer circle. Both planets orbit counterclockwise."}>
        <circle cx={center} cy={center} r={earth.radius * scale} fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx={center} cy={center} r={mars.radius * scale} fill="none" stroke="currentColor" strokeDasharray="2 3" strokeWidth="1.4" />
        {sightline && (
          <g stroke="currentColor" fill="none">
            <line className="astral-sightline" x1={xAt(observer.x)} y1={yAt(observer.y)} x2={xAt(endpoint.x)} y2={yAt(endpoint.y)} strokeDasharray="6 4" strokeWidth="2" />
            <path d="M-11 -4L0 0 -11 4" transform={`translate(${xAt(endpoint.x)} ${yAt(endpoint.y)}) rotate(${Math.atan2(observer.y-planet.y,planet.x-observer.x)*180/Math.PI})`} strokeWidth="2" />
          </g>
        )}
        <circle cx={center} cy={center} r="9" fill="#f3cc6e" stroke="currentColor" />
        <circle className="astral-earth-point" cx={xAt(observer.x)} cy={yAt(observer.y)} r="6" fill="#82b6e7" stroke="currentColor" />
        <rect className="astral-mars-point" x={xAt(planet.x)-5} y={yAt(planet.y)-5} width="10" height="10" fill="#eabb9a" stroke="currentColor" />
        <g fill="currentColor" fontSize="13">
          <text x="160" y="184" textAnchor="middle">Sun</text>
          <text x="31" y="23">↺ Counterclockwise orbits</text>
          <text x={xAt(observer.x)} y={yAt(observer.y)+19} textAnchor="middle">Earth</text>
          <text x={xAt(planet.x)} y={yAt(planet.y)-11} textAnchor="middle">Mars</text>
        </g>
      </svg>
      <figcaption>Earth is a circle and Mars a square. Orbital distances share one scale. Planet and Sun sizes are exaggerated.</figcaption>
    </figure>
  );
}

type LongitudePoint = { day: number; longitude: number };

function LongitudeChart({
  points, xLabel, yLabel, yTicks, xTicks, summary, marker,
}: { points: readonly LongitudePoint[]; xLabel: string; yLabel: string; yTicks: readonly number[]; xTicks: readonly number[]; summary: string; marker?: LongitudePoint }) {
  const xMin = xTicks[0];
  const xMax = xTicks[xTicks.length - 1];
  const yMin = yTicks[0];
  const yMax = yTicks[yTicks.length - 1];
  const px = (day: number) => 63 + 309 * (day - xMin) / (xMax - xMin);
  const py = (longitude: number) => 153 - 119 * (longitude - yMin) / (yMax - yMin);
  return (
    <svg className="astral-chart" viewBox="0 0 398 208" role="img" aria-label={summary}>
      <path d="M63 34V153H372" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <g fill="currentColor" fontSize="13">
        <text x="63" y="16">{yLabel}</text>
        <text x="216" y="199" textAnchor="middle">{xLabel}</text>
        {yTicks.map(tick => <g key={tick}><text x="55" y={py(tick)+4} textAnchor="end">{tick}°</text><line x1="63" x2="372" y1={py(tick)} y2={py(tick)} stroke="currentColor" opacity=".2" /></g>)}
        {xTicks.map(tick => <g key={tick}><text x={px(tick)} y="174" textAnchor="middle">{tick}</text><line x1={px(tick)} x2={px(tick)} y1="153" y2="158" stroke="currentColor" /></g>)}
      </g>
      <polyline className="astral-chart-line" points={points.map(({day,longitude})=>`${px(day)},${py(longitude)}`).join(" ")} fill="none" stroke="currentColor" strokeWidth="2.5" />
      {marker
        ? <circle className="astral-chart-marker" cx={px(marker.day)} cy={py(marker.longitude)} r="5" fill="#ffcf79" stroke="currentColor" strokeWidth="1.7" />
        : points.map(({day,longitude})=><circle key={day} cx={px(day)} cy={py(longitude)} r="3.5" fill="currentColor" />)}
    </svg>
  );
}

function DataTable({ caption, headings, children }: { caption: string; headings: readonly string[]; children: ReactNode }) {
  return (
    <div className="astral-table-wrap" tabIndex={0} role="region" aria-label={caption}>
      <table>
        <caption>{caption}</caption>
        <thead><tr>{headings.map(heading=><th key={heading} scope="col">{heading}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function ObservationRecord() {
  return (
    <section className="astral-study" aria-label="Synthetic observation record">
      <h3>Synthetic observation record</h3>
      <p>These invented instructional observations are separate from real ephemerides and the orbital laboratory. Increasing apparent longitude means eastward motion.</p>
      <LongitudeChart points={syntheticObservations} xLabel="Observation day" yLabel="Apparent longitude (degrees)" xTicks={[0,7,14,21,28,35,42]} yTicks={[109,111,113,115,117,119]}
        summary="Invented observation chart showing longitude over seven observation days. Numerical pairs are in the accompanying table." />
      <DataTable caption="Invented instructional observations" headings={["Observation day","Apparent longitude"]}>
        {syntheticObservations.map(({day,longitude})=><tr key={day}><th scope="row">{day}</th><td>{longitude}°</td></tr>)}
      </DataTable>
    </section>
  );
}

export function HistoricalModels() {
  return (
    <figure className="astral-figure">
      <svg className="astral-models" viewBox="0 0 400 138" role="img" aria-label="Simplified comparison of model centers. The Earth-centered diagram puts Earth in the center. The Sun-centered diagram puts the Sun in the center of the planetary system.">
        <g stroke="currentColor" fill="none">
          {[100,300].map(x=><g key={x}><circle cx={x} cy="53" r="39" /><circle cx={x} cy="53" r="28" strokeDasharray="4 4" /></g>)}
          <rect x="94" y="47" width="12" height="12" fill="#82b6e7" />
          <circle cx="300" cy="53" r="8" fill="#f3cc6e" />
        </g>
        <g fill="currentColor" textAnchor="middle" fontSize="14">
          <text x="100" y="76">Earth</text><text x="300" y="76">Sun</text>
          <text x="100" y="116">Earth-centered</text><text x="300" y="116">Sun-centered</text>
        </g>
      </svg>
      <figcaption>The diagrams compare the choice of center. Their circles are schematic and omit the historical models’ other mechanisms.</figcaption>
    </figure>
  );
}

const points = longitudeSeries.map(point=>({day:point.day,longitude:point.continuousLongitude}));
const lowerTick = Math.floor(Math.min(...points.map(point=>point.longitude))/10)*10;
const upperTick = Math.ceil(Math.max(...points.map(point=>point.longitude))/10)*10;
const longitudeTicks = Array.from({length:(upperTick-lowerTick)/10+1},(_,index)=>lowerTick+index*10);
export const modelObservationDays = [
  oppositionWindow.min, -60, stationaryDay(-100, 0), 0, stationaryDay(0, 100), 60, oppositionWindow.max,
];

export function RetrogradeChart({ day }: { day: number }) {
  return (
    <figure className="astral-figure">
      <LongitudeChart points={points} marker={{day,longitude:chartLongitude(day)}} xLabel="Days from model opposition" yLabel="Continuous apparent longitude (degrees)"
        xTicks={[-100,-50,0,50,100]} yTicks={longitudeTicks}
        summary="Model chart of continuous apparent longitude versus days from opposition. The slope rises, reverses, then rises again. A marker identifies the selected day." />
      <figcaption>A continuous angle passes smoothly through 0° here. The decreasing part is westward apparent motion. Its reversal follows from the sightline, independently of angle wrapping.</figcaption>
    </figure>
  );
}

export function RetrogradeObservations() {
  return (
    <DataTable caption="Model-generated observations near opposition" headings={["Model day","Longitude (0° to <360°)","Continuous longitude","Rate (°/day)","Apparent motion"]}>
      {modelObservationDays.map(day=>{
        const value=apparentMotion(day);
        return <tr key={day}><th scope="row">{day.toFixed(1)}</th><td>{value.longitude.toFixed(2)}°</td><td>{chartLongitude(day).toFixed(2)}°</td><td>{value.rate.toFixed(3)}</td><td>{value.status}</td></tr>;
      })}
    </DataTable>
  );
}
