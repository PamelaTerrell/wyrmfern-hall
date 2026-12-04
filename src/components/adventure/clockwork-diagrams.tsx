import { clockAngles, drivenPhase, drivenTurns, gearCenters, gearDriver, gearModule, pitchRadius } from "@/content/adventures/clockwork-math";

function polar(radius: number, angle: number) {
  return `${(radius * Math.cos(angle)).toFixed(3)},${(radius * Math.sin(angle)).toFixed(3)}`;
}

export function AnalogClock({ hour, minute, description }: { hour: number; minute: number; description: string }) {
  const angles = clockAngles(hour, minute);
  return (
    <svg className="clockwork-clock" viewBox="-68 -68 136 136" role="img" aria-label={description}>
      <circle r="63" fill="#fffdf7" stroke="currentColor" strokeWidth="2" />
      {Array.from({ length: 60 }, (_, tick) => (
        <line key={tick} y1={tick % 5 === 0 ? -53 : -57} y2="-60" stroke="currentColor"
          strokeWidth={tick % 5 === 0 ? 2 : 1} transform={`rotate(${tick * 6})`} />
      ))}
      {Array.from({ length: 12 }, (_, index) => {
        const number = index + 1;
        const angle = number * Math.PI / 6;
        return <text key={number} x={45 * Math.sin(angle)} y={45 * -Math.cos(angle)} textAnchor="middle" dominantBaseline="central" fill="currentColor" fontSize="10">{number}</text>;
      })}
      <line className="clockwork-hour" y2="-29" stroke="currentColor" strokeWidth="5" strokeLinecap="round" transform={`rotate(${angles.hour})`} />
      <line className="clockwork-minute" y2="-51" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${angles.minute})`} />
      <circle r="3" fill="currentColor" />
    </svg>
  );
}

// Sample the involute-like flank around a common pitch circle. The shortened
// tips, relieved flanks and generous root clearance are for this diagram only.
function toothProfile(teeth: number) {
  const pitch = pitchRadius(teeth);
  const base = pitch * Math.cos(Math.PI / 9);
  const root = pitch - gearModule;
  const tip = pitch + .75 * gearModule;
  const pitchAngle = 2 * Math.PI / teeth;
  const involute = (radius: number) => {
    const angle = Math.acos(Math.min(1, base / radius));
    return Math.tan(angle) - angle;
  };
  const thickness = (radius: number) => pitchAngle * .225 + involute(pitch) - involute(radius);
  const radii = [Math.max(root, base), pitch, (pitch + tip) / 2, tip];
  return Array.from({ length: teeth }, (_, index) => {
    const angle = index * pitchAngle;
    return [
      polar(root, angle - pitchAngle / 2),
      polar(root, angle - thickness(root)),
      ...radii.map((radius) => polar(radius, angle - thickness(radius))),
      ...[...radii].reverse().map((radius) => polar(radius, angle + thickness(radius))),
      polar(root, angle + thickness(root)),
    ].join(" ");
  }).join(" ");
}

const profiles = new Map([12, 18, 24, 36].map((teeth) => [teeth, toothProfile(teeth)]));

export function GearPair({ teeth, turns = 0, description }: { teeth: number; turns?: number; description: string }) {
  const [driver, driven] = gearCenters(gearDriver, teeth);
  const pad = 8;
  const extent = pitchRadius(teeth);
  const width = driven + extent + pad * 2;
  const height = (extent + pad) * 2;
  const angle = drivenTurns(turns, gearDriver, teeth) * 360;
  return (
    <svg className="clockwork-gears" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={description}>
      <line x1={driver + pad} y1={height / 2} x2={driven + pad} y2={height / 2} stroke="currentColor" strokeDasharray="3 3" />
      {([{ count: gearDriver, center: driver, rotation: turns * 360, shade: "#d9b873" },
        { count: teeth, center: driven, rotation: angle + drivenPhase(teeth), shade: "#b68466" }]).map(({ count, center, rotation, shade }, index) => (
        <g key={index} transform={`translate(${center + pad} ${height / 2})`}>
          <g className={index === 0 ? "clockwork-driver" : "clockwork-driven"} transform={`rotate(${rotation})`}>
            <polygon points={profiles.get(count)} fill={shade} stroke="#38251e" strokeWidth=".6" />
            <circle r={pitchRadius(count)} fill="none" stroke="#4f3225" strokeDasharray="2 2" strokeWidth=".5" />
            <path d={`M 0 0 H ${pitchRadius(count) - 5}`} stroke="#45272a" strokeWidth="2" />
          </g>
          <circle r="4" fill="#fff8e8" stroke="#38251e" strokeWidth="1.4" />
        </g>
      ))}
    </svg>
  );
}
