import { Pool } from "pg";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { progressHandler } from "./handler.js";

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 3, idleTimeoutMillis: 5000 });
pool.on("error", () => console.warn("Idle progress connection closed"));
const issuer = new URL(process.env.NEON_AUTH_BASE_URL).origin;
const keys = createRemoteJWKSet(new URL(process.env.NEON_AUTH_JWKS_URL));
const origins = ["https://ntustray.github.io"];
if (process.env.LOCAL_PREVIEW === "true") origins.push("http://localhost:8000");

export default {
  fetch: progressHandler({
    origins,
    query: (sql, args) => pool.query(sql, args),
    async verify(token) {
      const { payload } = await jwtVerify(token, keys, { issuer, requiredClaims: ["exp", "sub"] });
      return payload.sub;
    },
  }),
};
