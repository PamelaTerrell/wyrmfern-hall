import assert from "node:assert/strict";
import { test } from "node:test";
import {
  clockAngles, drivenOptions, drivenPhase, drivenTurns, elapsedMinutes,
  gearCenters, gearDriver, gearModule, gearRatio, gravity, pendulumAngle,
  pendulumPeriod, pitchRadius, releaseAngle, secondsIn,
} from "../src/content/adventures/clockwork-math.ts";

function near(actual, expected, tolerance = 1e-10) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} differs from ${expected}`);
}

test("analog clock hands advance at different rates, including between hours", () => {
  assert.deepEqual(clockAngles(12, 0), { hour: 0, minute: 0 });
  assert.deepEqual(clockAngles(9, 35), { hour: 287.5, minute: 210 });
  assert.deepEqual(clockAngles(4, 15), { hour: 127.5, minute: 90 });
  assert.deepEqual(clockAngles(16, 50), { hour: 145, minute: 300 });
});

test("same-day intervals and time conversions use consistent units", () => {
  assert.equal(elapsedMinutes([8, 50], [9, 35]), 45);
  assert.equal(elapsedMinutes([9, 48], [10, 12]), 24);
  assert.equal(secondsIn(0, 2, 30), 150);
  assert.equal(secondsIn(1, 5) / 60, 65);
  assert.equal(secondsIn(0, 3, 20), 200);
});

test("every gear pairing respects the ratio, direction, fraction and zero state", () => {
  drivenOptions.forEach((teeth, index) => {
    const perTurn = [1, 2 / 3, 1 / 2, 1 / 3][index];
    near(gearRatio(gearDriver, teeth), [1, 1.5, 2, 3][index]);
    for (const turns of [-6, -1, -.25, 0, .25, 1, 4, 6]) {
      near(drivenTurns(turns, gearDriver, teeth), -turns * perTurn);
    }
    assert.equal(drivenTurns(0, gearDriver, teeth), 0);
  });
  near(drivenTurns(6, 12, 24), -3);
});

test("pitch circles are tangent and the driven gear starts one half tooth out of phase", () => {
  for (const teeth of drivenOptions) {
    const [driver, driven] = gearCenters(gearDriver, teeth);
    assert.equal(driven - driver, pitchRadius(gearDriver) + pitchRadius(teeth));
    for (const count of [gearDriver, teeth]) near(2 * Math.PI * pitchRadius(count) / count, Math.PI * gearModule);
    near(180 - drivenPhase(teeth), 180 / teeth);
    const step = 1 / gearDriver;
    near(-drivenTurns(step, gearDriver, teeth) * teeth, 1);
  }
});

test("pendulum periods use meters, reference values and the square-root relationship", () => {
  near(pendulumPeriod(25), 2 * Math.PI * Math.sqrt(.25 / gravity));
  near(pendulumPeriod(25), 1.00, .005);
  near(pendulumPeriod(50), 1.42, .005);
  near(pendulumPeriod(100), 2.01, .005);
  near(pendulumPeriod(100) / pendulumPeriod(25), 2);
});

test("one oscillation returns to the start of the same motion and depends on elapsed time", () => {
  for (const length of [25, 50, 75, 100]) {
    const period = pendulumPeriod(length);
    near(pendulumAngle(length, 0), releaseAngle);
    near(pendulumAngle(length, period / 4), 0);
    near(pendulumAngle(length, period / 2), -releaseAngle);
    near(pendulumAngle(length, period), releaseAngle);
    near(pendulumAngle(length, .1 + period), pendulumAngle(length, .1));
    assert.ok(pendulumAngle(length, period + .01) > pendulumAngle(length, period + .02));
    const fromFrames = rate => Array.from({ length: rate }, (_, frame) => pendulumAngle(length, (frame + 1) / rate)).at(-1);
    near(fromFrames(24), fromFrames(144));
  }
});
