import { restoreBackup } from "./model.js";

export function snapshot(state) {
  const clean = restoreBackup(JSON.stringify({ app: "fluent-path", version: 1, state }));
  // Photo labels, binary data and recordings live on the device. Do not sync references either.
  for (const key of Object.keys(clean.path.records)) {
    if (key.startsWith("photo-")) delete clean.path.records[key];
  }
  return clean;
}

export function syncDecision(local, remote) {
  if (!local) return remote.revision ? "download" : "choose";
  if (!local.dirty) return remote.revision > local.revision ? "download" : "current";
  if (local.revision === remote.revision) return "upload";
  return "conflict";
}
