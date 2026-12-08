/* eslint-disable import/newline-after-import */
/* eslint-disable import/first */
// We do it here so its literally the first thing setup.
import { Profiler } from "./profiler";
window.globalProfiler = new Profiler();
import "drag-drop-touch";
import "./shims";
import "./merge-globals";
import { browserCheck, init } from "./game";
import { watchLatestCommit } from "./commit-watcher";

if (browserCheck()) init();
if (LOCAL) watchLatestCommit();
