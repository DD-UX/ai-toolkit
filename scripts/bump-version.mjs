// Called by semantic-release (@semantic-release/exec) with the next version.
// Keeps the plugin manifest in sync so installed copies see the update.
import { readFileSync, writeFileSync } from "node:fs";

const version = process.argv[2];
if (!version) {
  console.error("Usage: node scripts/bump-version.mjs <version>");
  process.exit(1);
}

const file = "plugins/ai-toolkit/.claude-plugin/plugin.json";
const manifest = JSON.parse(readFileSync(file, "utf8"));
manifest.version = version;
writeFileSync(file, JSON.stringify(manifest, null, 2) + "\n");
console.log(`${file} -> ${version}`);
