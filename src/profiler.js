export class Profiler {
  constructor() {
    this.totalTime = 0;
    this.totalFrames = 0;
    this.profilerTimings = Array.repeat(0, 8);
    this._profilerTotalTimings = Array.repeat(0, 8);
    this._profilerInternalRecorder = Array.repeat(Date.now(), 8);
  }

  updateTotalTime(timeTaken) {
    this.totalTime += timeTaken;
    this.totalFrames += 1;
    for (let i = 0; i < this._profilerTotalTimings.length; i++) {
      this.profilerTimings[i] = this._profilerTotalTimings[i] / this.totalFrames;
    }
  }

  addProfilerTime(pos) {
    this._profilerTotalTimings[pos] += Date.now() - this._profilerInternalRecorder[pos];
    this._profilerInternalRecorder[pos] = Date.now();
  }
}

// Setup a global kill switch.
// If active, all loops should return before running any code.
window.KSwitch = false;

// Severities:
// 0: Minor (Throws a log, continues anyways)
// 1: Major (Throws a warn, runs debugger)
// 2: Severe (Throws an error and sets a global killswitch)
// We do not use throw here, because we do not want to stop execution mid loop, because this could cause more issues with a race condition.
window.assert = function(toAssert, severity = 0, runLive = false) {
  try {
    isValidAssert = toAssert?.();
  } catch {
    window.KSwitch = true;
    // eslint-disable-next-line no-console
    console.error("Attempted to assert a value that could not succeed");
    return;
  }
  // Explictly check for true, do not access type coercion;
  if (isValidAssert === true) return;
  // If runLive isnt a boolean, just throw an error entirely. Don't let a bad assert proceed.
  window.assert(runLive === true || runLive === false, 2, true);
  // If we are not in a dev environment, dont brick the game unless we say to
  if (!DEV && !runLive) return;
  // If we are going to check severity, explicitly check severity here, and throw an error if it doesnt hit
  window.assert(severity === 0 || severity === 1 || severity === 2, 2, true);
  if (severity === 2) {
    window.KSwitch = true;
    // eslint-disable-next-line no-console
    console.error("\"Severe\" assert failed");
    return;
  }
  if (severity === 1) {
    // eslint-disable-next-line no-console
    console.warn("\"Major\" assert failed");
    debugger;
    return;
  }
  // eslint-disable-next-line no-console
  console.print("\"Minor\" assert failed");
};