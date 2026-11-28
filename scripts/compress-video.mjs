// Compresses a hero video for the web: black and white (as the Figma B&W overlay),
// no audio, max 1280 px wide. Writes <out>.mp4 (H.264, faststart) and <out>.webm (VP9).
// Usage: node scripts/compress-video.mjs <input.mp4> <public/videos/name>
import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";
import ffmpeg from "ffmpeg-static";

const [input, out] = process.argv.slice(2);
if (!input || !out) throw new Error("Usage: node scripts/compress-video.mjs <input> <output-base>");

const filter = "scale='min(1280,iw)':-2,hue=s=0,format=yuv420p";
const run = (args) => execFileSync(ffmpeg, ["-y", "-hide_banner", "-loglevel", "error", ...args]);

run([
  "-i",
  input,
  "-an",
  "-vf",
  filter,
  "-c:v",
  "libx264",
  "-preset",
  "slow",
  "-crf",
  "28",
  "-profile:v",
  "high",
  "-movflags",
  "+faststart",
  `${out}.mp4`,
]);
run([
  "-i",
  input,
  "-an",
  "-vf",
  filter,
  "-c:v",
  "libvpx-vp9",
  "-crf",
  "40",
  "-b:v",
  "0",
  "-row-mt",
  "1",
  "-deadline",
  "good",
  "-cpu-used",
  "2",
  `${out}.webm`,
]);

for (const ext of ["mp4", "webm"]) {
  console.log(`${out}.${ext}: ${(statSync(`${out}.${ext}`).size / 1024).toFixed(0)} KB`);
}
