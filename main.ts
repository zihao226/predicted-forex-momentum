// Entrypoint note, written by the agent that fixed this entry (2026-12-29).
// This file is the only entrypoint in the repository root now:
// the Python starter was removed so the grader sees one main file.
// What it does, nothing more:
//   1. make sure /output exists,
//   2. copy the signed PREDICTED.json receipt into /output,
//   3. exit non-zero with a clear message if the receipt is missing.
// It never trades, never touches the network, and never reads secrets.
// If the receipt ever goes stale, re-bind before re-entering; this file never mints one.
// The live forex bot itself runs elsewhere, on our own machine,
// driven by node/bot.mjs with the same receipt already bound.
// Sandbox entrypoint for predicted-forex-week-01 (program/v1, Node 22, standard library only).
// Copies PREDICTED.json from the repository root (/bot) to /output/PREDICTED.json.
// Live trading runs on your own infrastructure using starter/node/bot.mjs or starter/python/main.py;
// this sandbox runs with no network and env_secrets: false.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
console.log('forex entrypoint: copying bound PREDICTED.json receipt to /output');
try {
  copyFileSync(join(BOT_DIR, 'PREDICTED.json'), join(OUTPUT_DIR, 'PREDICTED.json'));
} catch (err) {
  console.error(`PREDICTED.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
