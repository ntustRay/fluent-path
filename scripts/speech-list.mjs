import { rooms } from "../data/places.js";
import { courses } from "../data/stories.js";
import { assessment } from "../data/placement.js";
import { stepsFor } from "../missions.js";
import { createHash } from "node:crypto";
const items = [...new Map(rooms.flatMap((x) => x.items).map((item) => [item.id, item])).values()];
const texts = [
  ...assessment[3].map((x) => x[4]),
  ...items.map((w) => w.words[0]),
  "chalkboard",
  "whiteboard",
  ...courses.flatMap((c) => c.steps.map((s) => s.ask)),
  ...courses.flatMap((c) => c.steps.map((s) => s.reply)),
  ...items.map((w) => w.line),
  ...rooms.slice(0, 7).flatMap((r) => stepsFor(r).map((x) => x.line)),
];
export const speechList = Object.fromEntries(
  [...new Set(texts)].map((text) => [
    text,
    "fp-" + createHash("sha256").update(text).digest("hex").slice(0, 12),
  ]),
);
