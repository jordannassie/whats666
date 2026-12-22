import fs from "node:fs";
import path from "node:path";

const blogDir = path.join(process.cwd(), "content", "blog");
const outDir = path.join(process.cwd(), "src", "generated");
const outFile = path.join(outDir, "blog-slugs.json");

const slugs = fs.existsSync(blogDir)
  ? fs
      .readdirSync(blogDir)
      .filter((name) => name.endsWith(".md"))
      .map((name) => name.replace(/\.md$/, ""))
      .sort()
  : [];

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, `${JSON.stringify(slugs, null, 2)}\n`);
