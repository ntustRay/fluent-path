import { snapshot } from "../sync-model.js";

export const readSQL = "SELECT revision, state, updated_at FROM fluent_path.progress WHERE user_id = $1";
export const createSQL = `INSERT INTO fluent_path.progress (user_id, state)
  VALUES ($1, $2::jsonb) ON CONFLICT (user_id) DO NOTHING RETURNING revision, updated_at`;
export const updateSQL = `UPDATE fluent_path.progress SET state = $2::jsonb,
  revision = revision + 1, updated_at = now()
  WHERE user_id = $1 AND revision = $3 RETURNING revision, updated_at`;

export function progressHandler({ verify, query, origins }) {
  return async function handle(request) {
    const origin = request.headers.get("Origin");
    const headers = { "Cache-Control": "no-store", Vary: "Origin" };
    const reply = (status, data) => Response.json(data, { status, headers });
    if (origin && !origins.includes(origin)) return reply(403, { error: "origin" });
    if (origin) headers["Access-Control-Allow-Origin"] = origin;
    const { method } = request;
    if (method === "OPTIONS")
      return new Response(null, {
        status: 204,
        headers: {
          ...headers,
          "Access-Control-Allow-Methods": "GET, PUT, OPTIONS",
          "Access-Control-Allow-Headers": "Authorization, Content-Type, X-Account",
          "Access-Control-Max-Age": "600",
        },
      });
    if (!["GET", "PUT"].includes(method)) return reply(405, { error: "method" });
    let id;
    try {
      const token = /^Bearer (\S+)$/.exec(request.headers.get("Authorization") || "");
      if (token) id = await verify(token[1]);
    } catch {
      return reply(401, { error: "session" });
    }
    // The account header is a guard against a tab changing users, never an identity source.
    if (!id || id !== request.headers.get("X-Account")) return reply(401, { error: "session" });
    try {
      if (method === "GET") {
        const { rows } = await query(readSQL, [id]);
        return reply(200, rows[0] ?? { revision: 0, state: null });
      }
      if (request.headers.get("Content-Type")?.split(";")[0] !== "application/json")
        return reply(415, { error: "json" });
      const limit = 1_500_000;
      if (Number(request.headers.get("Content-Length")) > limit) return reply(413, { error: "size" });
      let revision, state;
      try {
        const bytes = await request.arrayBuffer();
        if (bytes.byteLength > limit) return reply(413, { error: "size" });
        const body = JSON.parse(new TextDecoder().decode(bytes));
        revision = body.revision;
        if (!Number.isSafeInteger(revision) || revision < 0 || revision > 2147483646)
          return reply(400, { error: "revision" });
        state = JSON.stringify(snapshot(body.state));
      } catch {
        return reply(400, { error: "backup" });
      }
      const { rows } =
        revision === 0
          ? await query(createSQL, [id, state])
          : await query(updateSQL, [id, state, revision]);
      return rows[0] ? reply(200, rows[0]) : reply(409, { error: "changed" });
    } catch {
      return reply(503, { error: "unavailable" });
    }
  };
}
