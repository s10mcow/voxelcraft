/**
 * Day/night cycle manager.
 * A full cycle is DAY_DURATION + NIGHT_DURATION seconds.
 * getDaylight() returns 0 (full night) to 1 (full day).
 * isNight() returns true during the dark portion.
 */
const DAY_DURATION   = 600; // 10 minutes
const NIGHT_DURATION = 300; // 5 minutes
const CYCLE = DAY_DURATION + NIGHT_DURATION;

// Sunrise/sunset transition width in seconds
const TRANSITION = 30;

export class DayNight {
  constructor() {
    /** Time within the current cycle (0 … CYCLE). Starts at noon. */
    this._time = DAY_DURATION * 0.5;
  }

  update(dt) {
    this._time = (this._time + dt) % CYCLE;
  }

  /** 0 = full night, 1 = full day */
  getDaylight() {
    const t = this._time;
    if (t < DAY_DURATION) {
      // Daytime — fade in at start, fade out at end
      const riseEnd  = TRANSITION;
      const setStart = DAY_DURATION - TRANSITION;
      if (t < riseEnd)  return t / TRANSITION;
      if (t > setStart) return (DAY_DURATION - t) / TRANSITION;
      return 1;
    }
    // Nighttime
    return 0;
  }

  /** True during the dark part of the cycle. */
  isNight() {
    return this._time >= DAY_DURATION;
  }

  /** Fraction through the current phase (day or night), 0–1. */
  phaseProgress() {
    if (!this.isNight()) return this._time / DAY_DURATION;
    return (this._time - DAY_DURATION) / NIGHT_DURATION;
  }
}
