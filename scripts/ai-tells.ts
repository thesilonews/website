// Runs the shared AI-design-tells lint (the _ARTDIRECTOR skill's AiTells.ts) over the site's source and story files.
// The lint lives in the LifeOS skills folder, so this runs on Ryan's machines, not on Vercel.
// usage: bun scripts/ai-tells.ts
import { existsSync } from "fs";
import { join } from "path";

const home = process.env.HOME;
if (!home) {
  console.error("HOME is not set; cannot find the shared AiTells lint");
  process.exit(2);
}
const tool = join(home, ".claude/skills/_ARTDIRECTOR/Tools/AiTells.ts");
if (!existsSync(tool)) {
  console.error(`the shared lint is not at ${tool}`);
  process.exit(2);
}
const root = join(import.meta.dir, "..");
const proc = Bun.spawnSync(["bun", tool, join(root, "src"), join(root, "static/favicon.svg")], { stdout: "inherit", stderr: "inherit" });
process.exit(proc.exitCode ?? 1);
