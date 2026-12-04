export const earth = { period: 365.25, radius: 1 };
export const mars = { period: 687, radius: 1.524 };
export const astronomicalUnitMeters = 149_597_870_700;
export const stationaryTolerance = .02;
export const oppositionWindow = { min: -100, max: 100 };
const turn = 2 * Math.PI;

export function degrees(radians: number) {
  return radians * 180 / Math.PI;
}

export function radians(degrees: number) {
  return degrees * Math.PI / 180;
}

export function earthYears(days: number) {
  return days / earth.period;
}

export function keplerYears(semimajorAxis: number) {
  return Math.sqrt(semimajorAxis ** 3);
}

export function synodicDays(first: number, second: number) {
  return 1 / Math.abs(1 / first - 1 / second);
}

export function wrapDegrees(angle: number) {
  return ((angle % 360) + 360) % 360;
}

// Select the equivalent angle nearest the reference for a continuous chart.
export function unwrapNear(angle: number, reference: number) {
  return reference + wrapDegrees(angle - reference + 180) - 180;
}

type Orbit = { period: number; radius: number };
type Point = { x: number; y: number };

export function orbitalPosition(orbit: Orbit, days: number, initialAngle = 0) {
  const angularSpeed = turn / orbit.period;
  const angle = initialAngle + angularSpeed * days;
  const x = orbit.radius * Math.cos(angle);
  const y = orbit.radius * Math.sin(angle);
  return { x, y, vx: -y * angularSpeed, vy: x * angularSpeed, angle, turns: days / orbit.period };
}

export function sightlineEnd(from: Point, toward: Point, extension: number): Point {
  const dx = toward.x - from.x;
  const dy = toward.y - from.y;
  const separation = Math.hypot(dx, dy);
  if (separation === 0) return toward;
  return { x: toward.x + dx * extension / separation, y: toward.y + dy * extension / separation };
}

export function apparentMotion(day: number) {
  // Both bodies start on the +x axis, with Earth between the Sun and Mars.
  const observer = orbitalPosition(earth, day);
  const planet = orbitalPosition(mars, day);
  const x = planet.x - observer.x;
  const y = planet.y - observer.y;
  const vx = planet.vx - observer.vx;
  const vy = planet.vy - observer.vy;
  const longitude = wrapDegrees(degrees(Math.atan2(y, x)));
  // Analytic derivative of atan2. The rate is independent of coordinate wraps.
  const rate = degrees((x * vy - y * vx) / (x * x + y * y));
  const status = Math.abs(rate) <= stationaryTolerance ? "Nearly stationary" : rate > 0 ? "Prograde" : "Retrograde";
  return { day, observer, planet, x, y, longitude, rate, status };
}

export function stationaryDay(first: number, last: number) {
  let low = first;
  let high = last;
  const sign = Math.sign(apparentMotion(low).rate);
  if (sign === Math.sign(apparentMotion(high).rate)) throw new RangeError("Choose days on opposite sides of a stationary point.");
  for (let iteration = 0; iteration < 40; iteration++) {
    const middle = (low + high) / 2;
    if (Math.sign(apparentMotion(middle).rate) === sign) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

const windowSize = oppositionWindow.max - oppositionWindow.min + 1;
export const longitudeSeries = Array.from({ length: windowSize }, (_, index) => apparentMotion(index + oppositionWindow.min)).reduce(
  (series, position) => {
    const previous = series.at(-1)?.continuousLongitude ?? unwrapNear(position.longitude, 0);
    series.push({ ...position, continuousLongitude: unwrapNear(position.longitude, previous) });
    return series;
  },
  [] as (ReturnType<typeof apparentMotion> & { continuousLongitude: number })[],
);

export function chartLongitude(day: number) {
  const index = Math.min(windowSize - 1, Math.max(0, Math.round(day) - oppositionWindow.min));
  return unwrapNear(apparentMotion(day).longitude, longitudeSeries[index].continuousLongitude);
}

export function clampDay(day: number, min: number, max: number) {
  return Math.min(max, Math.max(min, day));
}

export function simulationDay(startDay: number, elapsedMilliseconds: number, daysPerSecond: number, min: number, max: number) {
  return clampDay(startDay + Math.max(0, elapsedMilliseconds) * daysPerSecond / 1000, min, max);
}

export const syntheticObservations = [
  { day: 0, longitude: 112 }, { day: 7, longitude: 115 }, { day: 14, longitude: 117 },
  { day: 21, longitude: 116 }, { day: 28, longitude: 113 }, { day: 35, longitude: 110 },
  { day: 42, longitude: 111 },
] as const;
