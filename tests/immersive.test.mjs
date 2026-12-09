import { test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { getRoom, rooms, groups, inside } from "../data/places.js";
import { topics, courses } from "../data/stories.js";
import { assessment, testItem, estimate } from "../data/placement.js";
import { accepts, readLearning, nextDate, record, dueRows, suggestedMode, practices } from "../learning.js";
import { backupText, restoreBackup } from "../model.js";
import { stepsFor } from "../missions.js";
import { coords, drawRoom } from "../room-art.js";
import { clips } from "../data/speech-map.js";
import { speechList } from "../scripts/speech-list.mjs";
import { relatedRoom } from "../world.js";
const file = (name) => readFileSync(new URL("../" + name, import.meta.url));
const fresh = () =>
  restoreBackup(backupText({ days: {}, cleared: {}, mastered: {}, xp: 0, notes: {}, mistakes: {} }));
test("a stable route to every place, item, alternate, storage interior and mission action", () => {
  assert.equal(groups.length, 10);
  assert.equal(rooms.length, 67);
  assert.equal(new Set(rooms.map((x) => x.id)).size, rooms.length);
  const icons = ["assets/objects.svg", "assets/alternate.svg"].map((p) => file(p).toString());
  const terms = new Set();
  for (const r of rooms) {
    assert.ok(r.name && r.en && groups[r.group]);
    assert.equal(new Set(r.items.map((w) => w.id)).size, r.items.length);
    if (r.scene != null) {
      for (const v of [0, 1]) {
        assert.match(drawRoom(r.scene, v), /<svg/);
        const pts = coords(r.scene, v);
        assert.equal(pts.length, r.items.length);
        for (const [x, y] of pts) assert.ok(x > 0 && x < 800 && y > 0 && y < 460);
      }
      assert.notEqual(drawRoom(r.scene, 0), drawRoom(r.scene, 1));
    }
    for (const w of r.items) {
      terms.add(w.id);
      assert.ok(w.line && w.zh && w.words[0]);
      for (const x of w.words) assert.ok(accepts(w, x, 0));
      assert.ok(w.variants.split(/、| · /).length >= 2, w.id);
      if (w.art) for (const sprite of icons) assert.ok(sprite.includes('id="obj-' + w.art + '"'));
      if (w.opens) assert.ok(getRoom(w.opens));
    }
    for (const s of stepsFor(r)) assert.ok(s.line && getRoom(s.room).items[s.index]);
  }
  for (const [k, ids] of Object.entries(inside)) {
    assert.ok(getRoom(k));
    for (const id of ids) assert.ok(getRoom(id));
  }
  assert.equal(terms.size, 215);
  assert.equal(practices.length, 5);
  assert.deepEqual(
    stepsFor(getRoom("kitchen")).map((s) => getRoom(s.room).items[s.index].words[0]),
    ["drawer", "spoon", "coffee"],
  );
});
test("spelling accepts synonyms and punctuation without confusing a related object with a synonym", () => {
  const kitchen = getRoom("kitchen");
  assert.ok(accepts(kitchen.items[3], " The TAP!", 0));
  assert.ok(!accepts(kitchen.items[3], "sink", 0));
  assert.ok(accepts(getRoom("living").items[0], "Couch.", 1));
  assert.ok(accepts(getRoom("living").items[0], "sectional sofa", 1));
  assert.ok(!accepts(getRoom("living").items[0], "sectional sofa", 0));
  const other = relatedRoom("fridge", "milk");
  assert.notEqual(other.room, "fridge");
  assert.equal(other.word, "milk");
});
test("all spoken English excerpts resolve to bounded MP3 fragments", () => {
  assert.deepEqual(Object.keys(clips), Object.keys(speechList));
  const parts = new Map();
  for (const [line, [id, offset, size]] of Object.entries(clips)) {
    if (!parts.has(id)) parts.set(id, file("audio/voices-" + id + ".bin"));
    const bytes = parts.get(id);
    assert.ok(offset >= 0 && size > 1000 && offset + size <= bytes.length, line);
    assert.equal(bytes.subarray(offset, offset + 3).toString(), "ID3", line);
  }
});
test("every story has three distinct connected turns, alternatives and voice recordings", () => {
  assert.equal(topics.length, 8);
  assert.equal(courses.length, 32);
  assert.equal(new Set(courses.map((x) => x.id)).size, 32);
  for (const c of courses) {
    assert.equal(c.steps.length, 3);
    for (const s of c.steps) {
      assert.ok(s.goal && clips[s.ask] && clips[s.reply]);
      assert.equal(new Set([s.reply, ...c.miss]).size, 3);
    }
  }
});
test("placement adapts per domain, does not infer skipped listening, and anchors support settings", () => {
  for (let score = 0; score <= 2; score++) {
    const a = Array.from({ length: 8 }, (_, i) => Number(i < score * 4));
    for (let j = 0; j < 8; j++) {
      const { row, index, area } = testItem(a);
      assert.equal(index, 2 + 2 * score + Math.floor(j / 4));
      assert.equal(area, j % 4);
      assert.equal(new Set(row.slice(1, 4)).size, 3);
      if (area === 3) assert.ok(clips[row[4]]);
      a.push(1);
    }
  }
  assert.deepEqual(estimate(Array(16).fill(1)), ["B2", "B2", "B2", "B2"]);
  assert.deepEqual(estimate(Array(16).fill(0)), ["A1", "A1", "A1", "A1"]);
  assert.equal(estimate(Array.from({ length: 16 }, (_, i) => (i === 3 ? -1 : 1)))[3], null);
  assert.equal(suggestedMode({ history: [{ levels: ["A1", null, null, "B2"] }] }), 0);
  assert.equal(assessment.flat().length, 32);
});
test("review never accelerates on an early retry, backs up progress and protects legacy data", () => {
  const state = fresh(),
    id = "living-0~spell",
    day = "2026-12-30";
  state.notes.demo = { title: "Legacy", body: "Keep me", date: 2 };
  state.path.round = {
    key: "living/spell/",
    order: [2, 1, 0],
    cursor: 1,
    score: 1,
    v: 1,
    wrong: false,
    help: false,
  };
  state.path.drafts["gaming-1~0"] = "Which bridge?";
  record(state, id, false, day, "living");
  record(state, id, true, day, "living");
  assert.equal(dueRows(state.path, day).length, 0);
  let when = nextDate(day, 1);
  for (const gap of [3, 7]) {
    assert.equal(dueRows(state.path, when).length, 1);
    const row = record(state, id, true, when, "living");
    when = nextDate(when, gap);
    assert.equal(row.due, when);
  }
  assert.equal(record(state, id, true, when, "living").due, "");
  assert.deepEqual(restoreBackup(backupText(state)), state);
  assert.equal(readLearning({ last: "javascript:bad", round: { key: "bad" } }).last, "");
  assert.equal(readLearning({ assessment: ["wrong"] }).assessment.length, 0);
  assert.equal(readLearning({ history: [{ day: "fail", levels: ["B2"] }] }).history.length, 0);
});
