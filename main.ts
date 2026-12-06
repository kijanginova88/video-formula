// Milo Formula — Best AI Video Formula for Animation.
// Writes the complete, repeatable formula to entry.txt.
// Node 22, stdlib only, no network.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `MILO FORMULA: repeatable AI animation.
TEMPLATE: [Milo: small orange tabby, big green eyes, blue knitted scarf] + [ACTION] + [LIGHT] + [CAMERA] + [Pixar-style 3D, warm light] + [slow smooth motion] - seed 4217, ref sheet.png, 9:16, 24fps.
WORKFLOW: 1 sheet->2 ref->3 keyframe->4 video->5 voice+SFX->6 music->7 stitch->8 lock-check.
TOOLS: Midjourney/Kling/ElevenLabs/CapCut. Seed 4217, CFG 7, motion 3/10, 5s clips.
CHARACTER: same sheet+seed 4217+ref every prompt; reject frames where scarf/eyes change.
SOUND: Milo=one warm voice (ElevenLabs, stab. 0.5); rain -18dB, piano 60bpm, same meow; mix -14 LUFS.
QUALITY: 9:16 1080x1920, 24fps, same style, motion 3/10, no fast pans. NEG: no flicker, no extra limbs.
SCENES: 1 Milo walks alone in drizzle, lantern unlit, grey-blue. 2 Lantern glows warm gold, rain turns to sparkles. 3 Milo shares light with friends under one big umbrella.
CARRY: last frame of N = first frame of N+1; same seed/sheet/voice/style; re-check all locks before export.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const __content = ENTRY;
if (typeof __content !== "string" || __content.trim().length === 0) {
  throw new Error("entry is empty");
}
if (__content.length > 10000) {
  throw new Error("entry unexpectedly long");
}
writeFileSync(join(outDir, "entry.txt"), __content, "utf8");
chmodSync(join(outDir, "entry.txt"), 0o644);
const __written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (__written !== __content) {
  throw new Error("verification failed: written bytes differ from entry");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${__content.length} chars)`);
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
