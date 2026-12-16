import { test } from "node:test";
import assert from "node:assert/strict";
import { topics, courses, turns, alternatives, dailyTurn, matches } from "../data/catalog.js";
import { courses as recorded } from "../data/stories.js";
import { tokenize } from "../builder.js";
import { readState, backupText, restoreBackup } from "../model.js";
import { record, dueRows, nextDate } from "../learning.js";

test("all 32 recorded courses keep their routes and content", () => {
  for (const c of recorded) assert.deepEqual(courses.find((x) => x.id === c.id).steps, c.steps);
  assert.equal(topics.length, 8);
  assert.equal(courses.length, 64);
  assert.equal(new Set(courses.map((c) => c.id)).size, 64);
  assert.equal(turns.length, 192);
  for (const t of topics) {
    assert.equal(t.units.length, 8);
    for (const c of t.units) {
      assert.ok(c.id.startsWith(t.id + "-"));
      assert.match(c.level, /^[AB][12]$/);
      if (!c.miss) assert.ok(c.term && c.tip);
    }
  }
});

test("every builder is solvable with distinct choices and no missing punctuation", () => {
  for (const { course, step, index } of turns) {
    const options = [step.reply, ...alternatives(course, index)];
    assert.equal(new Set(options).size, 3, course.id);
    for (const opt of options) assert.ok(opt && opt.trim());
    assert.ok(step.goal && step.ask && step.reply);
    assert.equal(tokenize(step.reply).join(" "), step.reply);
  }
  const cycle = Array.from({ length: turns.length }, (_, i) => dailyTurn(nextDate("2026-12-16", i)));
  assert.equal(new Set(cycle).size, turns.length);
});

test("search works in both languages and respects the course level", () => {
  const result = courses.filter((c) => matches(c, " CACHE ", "B2"));
  assert.ok(result.some((c) => c.id === "engineering-7"));
  assert.ok(courses.some((c) => matches(c, "轉乘", "")));
  assert.ok(!matches(result[0], "cache", "A1"));
});

test("builders keep separate review dates and survive version 1 export", () => {
  const state = readState(),
    key = "daily-6~build2";
  state.path.last = "build/daily-6/2";
  record(state, key, false, "2026-12-01", "daily-6");
  const copy = restoreBackup(backupText(state));
  assert.equal(copy.path.last, state.path.last);
  assert.equal(dueRows(copy.path, "2026-12-02")[0][0], key);
  assert.equal(copy.path.records["daily-6~2"], undefined);
});
