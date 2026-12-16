import { test } from "node:test";
import assert from "node:assert/strict";
import { progressHandler, readSQL, createSQL, updateSQL } from "../server/handler.js";
import { readState } from "../model.js";
import { syncDecision, snapshot } from "../sync-model.js";

test("only normalized progress goes to the cloud", () => {
  const value = readState();
  value.path.records["photo-234~spell"] = { tries: 2, place: "local" };
  value.path.records["daily-5~build0"] = { tries: 2, place: "daily-5" };
  value.notes.example = { title: "Timer", date: 1, body: "See you later." };
  value.path.drafts.placement = "My draft";
  value.recording = "local";
  const clean = snapshot(value);
  assert.equal(clean.recording, undefined);
  assert.equal(clean.path.records["photo-234~spell"], undefined);
  assert.ok(value.path.records["photo-234~spell"]);
  assert.equal(clean.path.records["daily-5~build0"].tries, 2);
  assert.equal(clean.path.drafts.placement, "My draft");
  assert.deepEqual(clean.notes, value.notes);
  assert.throws(() => snapshot({ xp: -1 }));
});

test("initial copy requires a choice, stale offline work requires a conflict decision", () => {
  assert.equal(syncDecision(null, { revision: 0 }), "choose");
  assert.equal(syncDecision(null, { revision: 1 }), "download");
  for (const [dirty, server, expected] of [
    [true, 1, "upload"],
    [false, 1, "current"],
    [true, 2, "conflict"],
    [false, 2, "download"],
  ])
    assert.equal(syncDecision({ dirty, revision: 1 }, { revision: server }), expected);
});

const origin = "https://ntustray.github.io";
function fixture() {
  const rows = new Map();
  const handle = progressHandler({
    origins: [origin],
    verify: async (token) => {
      if (token === "bad") throw Error();
      return token;
    },
    query: async (sql, [id, state, previous]) => {
      const found = rows.get(id);
      if (sql === readSQL) return { rows: found ? [found] : [] };
      if ((sql === createSQL && found) || (sql === updateSQL && (!found || found.revision !== previous)))
        return { rows: [] };
      const row = { revision: (found?.revision || 0) + 1, state: JSON.parse(state) };
      rows.set(id, row);
      return { rows: [row] };
    },
  });
  function send(token, method = "GET", body, account = token, domain = origin) {
    const headers = { Origin: domain, "X-Account": account, "Content-Type": "application/json" };
    if (token) headers.Authorization = "Bearer " + token;
    return handle(new Request("https://progress.test/", { method, headers, body: JSON.stringify(body) }));
  }
  return { rows, send };
}

test("rejects missing, invalid and switched identities, foreign origins and invalid state", async () => {
  const { rows, send } = fixture();
  assert.equal((await send("", "OPTIONS")).status, 204);
  assert.equal((await send("")).status, 401);
  assert.equal((await send("bad")).status, 401);
  assert.equal((await send("alice", "GET", undefined, "bob")).status, 401);
  assert.equal((await send("alice", "GET", undefined, "alice", "https://example.org")).status, 403);
  assert.equal((await send("alice", "DELETE")).status, 405);
  assert.equal((await send("alice", "PUT", { revision: 0, state: {} })).status, 400);
  assert.equal((await send("alice", "PUT", { revision: -1, state: readState() })).status, 400);
  assert.equal((await send("alice", "PUT", { revision: 0, state: "a".repeat(1500001) })).status, 413);
  assert.equal(rows.size, 0);
});

test("account isolation and optimistic writes do not overwrite another device", async () => {
  const { send } = fixture();
  const body = { revision: 0, state: readState(), user_id: "bob" };
  assert.equal((await send("alice", "PUT", body)).status, 200);
  assert.equal((await send("alice", "PUT", body)).status, 409);
  assert.equal((await (await send("bob")).json()).state, null);
  body.revision = 1;
  body.state.xp = 50;
  assert.equal((await send("bob", "PUT", body)).status, 409);
  assert.equal((await send("alice", "PUT", body)).status, 200);
  body.state.xp = 10;
  assert.equal((await send("alice", "PUT", body)).status, 409);
  const res = await send("alice");
  assert.equal(res.headers.get("cache-control"), "no-store");
  assert.equal(res.headers.get("access-control-allow-origin"), origin);
  const data = await res.json();
  assert.equal(data.revision, 2);
  assert.equal(data.state.xp, 50);
});
