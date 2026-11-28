import fs from "node:fs";
import path from "node:path";

const EMOJI = "🌌";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

fs.mkdirSync(outputDir, { recursive: true });

for (const item of fs.readdirSync(outputDir)) {
  fs.rmSync(path.join(outputDir, item), { recursive: true, force: true });
}

fs.writeFileSync(path.join(outputDir, "entry.txt"), EMOJI + "\n", "utf8");
