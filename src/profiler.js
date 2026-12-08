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