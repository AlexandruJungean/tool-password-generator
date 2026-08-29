import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";

const source = path.resolve(process.cwd(), "public/_headers");
const destination = path.resolve(process.cwd(), process.env.ARTIFACT_DIR ?? "out", "_headers");

if (!existsSync(source)) {
  console.error("public/_headers is missing.");
  process.exit(1);
}

mkdirSync(path.dirname(destination), { recursive: true });
copyFileSync(source, destination);
