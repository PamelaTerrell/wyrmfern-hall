import assert from "node:assert/strict";
import { test } from "node:test";
import {
  apparentMotion, astronomicalUnitMeters, chartLongitude, clampDay, degrees, earth, earthYears,
  keplerYears, longitudeSeries, mars, orbitalPosition, radians, sightlineEnd, simulationDay,
  stationaryDay, stationaryTolerance, synodicDays, unwrapNear, wrapDegrees,
} from "../src/content/adventures/orbital-math.ts";

function near(actual, expected, tolerance = 1e-9) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} differs from ${expected}`);
}

test("units, sidereal periods and Kepler and synodic relationships", () => {
  near(degrees(Math.PI / 2), 90);
  near(radians(270), 3 * Math.PI / 2);
  assert.equal(astronomicalUnitMeters, 149_597_870_700);
  assert.deepEqual([earth.period, mars.period], [365.25, 687]);
  near(earthYears(earth.period), 1);
  near(earthYears(mars.period), 1.88, .002);
  near(keplerYears(4), 8);
  near(keplerYears(mars.radius), earthYears(mars.period), .002);
  near(synodicDays(earth.period, mars.period), 780, .3);
});

test("Earth and Mars keep their radius and direction for quarter, half, full and fractional times", () => {
  for (const orbit of [earth, mars]) {
    const expected = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 0]];
    for (const [step, [x, y]] of expected.entries()) {
      const position = orbitalPosition(orbit, orbit.period * step / 4);
      near(position.x / orbit.radius, x);
      near(position.y / orbit.radius, y);
      near(position.turns, step / 4);
    }
    for (const time of [-150, -.25, 0, .25, 150]) {
      const p = orbitalPosition(orbit, time);
      near(Math.hypot(p.x, p.y), orbit.radius);
      assert.ok(p.x * p.vy - p.y * p.vx > 0);
    }
    near(orbitalPosition(orbit, 0, Math.PI / 2).y, orbit.radius);
  }
});

test("opposition, geocentric coordinates and sightline extension", () => {
  const { x, y, observer, planet, longitude, status } = apparentMotion(0);
  near(x, .524);
  near(y, 0);
  near(longitude, 0);
  assert.equal(status, "Retrograde");
  const oblique = apparentMotion(15);
  near(oblique.x, oblique.planet.x - oblique.observer.x);
  near(oblique.longitude, wrapDegrees(degrees(Math.atan2(oblique.y, oblique.x))));
  const end = sightlineEnd(oblique.observer, oblique.planet, 1);
  near(Math.hypot(end.x - oblique.planet.x, end.y - oblique.planet.y), 1);
  near((end.x-oblique.planet.x)*oblique.y - (end.y-oblique.planet.y)*oblique.x, 0);
  assert.ok((end.x-oblique.planet.x)*oblique.x + (end.y-oblique.planet.y)*oblique.y > 0);
  near(sightlineEnd(observer, planet, 1).x, 2.524);
});

test("wrap-safe differences agree with the analytic angular rate", () => {
  assert.equal(wrapDegrees(-1), 359);
  assert.equal(wrapDegrees(721), 1);
  assert.equal(unwrapNear(1, 359), 361);
  assert.equal(unwrapNear(-179, 179), 181);
  assert.equal(unwrapNear(179, -179), -181);
  for (const time of [-100, -65, -36, -1, 0, 1, 36, 65, 100]) {
    const { longitude, rate } = apparentMotion(time);
    const earlier = unwrapNear(apparentMotion(time - .001).longitude, longitude);
    const later = unwrapNear(apparentMotion(time + .001).longitude, longitude);
    near(rate, (later - earlier) / .002, .000001);
  }
});

test("the opposition window contains both stationary transitions with continuous chart data", () => {
  const before = stationaryDay(-100, 0), after = stationaryDay(0, 100);
  near(before, -after);
  assert.ok(after > 30 && after < 50);
  for (const day of [before, after]) {
    assert.equal(apparentMotion(day).status, "Nearly stationary");
    assert.ok(Math.abs(apparentMotion(day).rate) < stationaryTolerance);
  }
  assert.deepEqual([-100, before - 5, before + 5, 0, after - 5, after + 5, 100].map(day=>apparentMotion(day).status),
    ["Prograde","Prograde","Retrograde","Retrograde","Retrograde","Prograde","Prograde"]);
  for (const [index, point] of longitudeSeries.entries()) {
    near(chartLongitude(point.day), point.continuousLongitude);
    near(wrapDegrees(point.continuousLongitude), point.longitude, 1e-7);
    if (index) assert.ok(Math.abs(point.continuousLongitude-longitudeSeries[index - 1].continuousLongitude) < 2);
  }
  assert.ok(chartLongitude(-.25) > chartLongitude(.25));
});

test("simulation clocks use elapsed time rather than frames, with safe range endpoints", () => {
  const update = (frameRate) => Array.from({length:frameRate}, (_, i) =>
    simulationDay(-10, (i + 1) * 1000 / frameRate, 12, -100, 100)).at(-1);
  near(update(24), update(144));
  near(simulationDay(20, 425, 12, -100, 100), 25.1);
  near(simulationDay(25.1, 575, 12, -100, 100), 32);
  near(clampDay(-104, -100, 100), -100);
  near(clampDay(-4.5 + 1, -100, 100), -3.5);
  near(simulationDay(98, 1000, 12, -100, 100), 100);
});
