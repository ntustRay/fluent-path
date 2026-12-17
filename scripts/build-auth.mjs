import { build } from "esbuild";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const result = await build({
  entryPoints: ["scripts/auth-entry.js"],
  bundle: true,
  format: "esm",
  minify: true,
  outfile: "vendor/neon-auth.js",
  legalComments: "eof",
  metafile: true,
});
const dependencies = new Set(
  Object.keys(result.metafile.inputs)
    .map((file) => file.match(/^(.*node_modules\/(?:@[^/]+\/)?[^/]+)/)?.[1])
    .filter(Boolean),
);
const notices = [];
for (const dir of dependencies) {
  const pkg = JSON.parse(await readFile(resolve(dir, "package.json"), "utf8"));
  const license = (await readdir(dir)).find((name) => /^LICENSE(\.|$)/i.test(name));
  if (!license) throw Error("Missing license for " + pkg.name);
  notices.push(
    pkg.name + " " + pkg.version + "\n" + (await readFile(resolve(dir, license), "utf8")).trim(),
  );
}
await writeFile("vendor/neon-auth.LICENSE.txt", notices.join("\n\n") + "\n");
