import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const config = await readFile(new URL("../account.js", import.meta.url), "utf8");
const origin = "https://ntustray.github.io";
const auth = config.match(/const authURL\s*=\s*"([^"]+)"/)[1];
const progress = config.match(/const progressURL\s*=\s*"([^"]+)"/)[1];
const probe = (url, opts = {}) =>
  fetch(url, { signal: AbortSignal.timeout(30000), redirect: "error", ...opts });
const preflight = await probe(progress, {
  method: "OPTIONS",
  headers: {
    Origin: origin,
    "Access-Control-Request-Method": "PUT",
    "Access-Control-Request-Headers": "authorization,content-type,x-account",
  },
});
assert.equal(preflight.status, 204);
assert.equal(preflight.headers.get("access-control-allow-origin"), origin);
const anon = await probe(progress, { headers: { Origin: origin } });
assert.equal(anon.status, 401);
assert.equal((await anon.json()).error, "session");
console.log("Sync endpoint allows the Pages origin and rejects anonymous access.");
const keys = await probe(auth + "/.well-known/jwks.json");
assert.ok(keys.ok, "Auth signing keys are not available");
assert.ok(Array.isArray((await keys.json()).keys));
const session = await probe(auth + "/get-session", { headers: { Origin: origin } });
assert.ok(session.ok, "Auth session endpoint is unavailable");
assert.equal(session.headers.get("access-control-allow-origin"), origin);
assert.ok(!(await session.json())?.user);
console.log("Neon Auth signing keys and unauthenticated session endpoint are reachable.");
