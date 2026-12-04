export const gravity = 9.81;
export const releaseAngle = 8;
export const gearDriver = 12;
export const drivenOptions = [12, 18, 24, 36] as const;
export const gearModule = 4;
export const lengthOptions = [25, 50, 75, 100] as const;

export function secondsIn(hours: number, minutes: number, seconds = 0) {
  return (hours * 60 + minutes) * 60 + seconds;
}

export function elapsedMinutes(start: readonly [number, number], end: readonly [number, number]) {
  return (secondsIn(...end) - secondsIn(...start)) / 60;
}

export function clockAngles(hour: number, minute: number) {
  return { hour: (hour % 12) * 30 + minute / 2, minute: minute * 6 };
}

export function gearRatio(driver: number, driven: number) {
  return driven / driver;
}

export function drivenTurns(turns: number, driver: number, driven: number) {
  return turns === 0 ? 0 : -turns / gearRatio(driver, driven);
}

export function pitchRadius(teeth: number) {
  return teeth * gearModule / 2;
}

export function gearCenters(driver: number, driven: number) {
  return [pitchRadius(driver), 2 * pitchRadius(driver) + pitchRadius(driven)] as const;
}

export function drivenPhase(teeth: number) {
  return 180 - 180 / teeth;
}

export function pendulumPeriod(centimeters: number) {
  return 2 * Math.PI * Math.sqrt((centimeters / 100) / gravity);
}

export function pendulumAngle(centimeters: number, elapsedSeconds: number) {
  return releaseAngle * Math.cos(2 * Math.PI * elapsedSeconds / pendulumPeriod(centimeters));
}
