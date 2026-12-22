// Corgi Astronaut Slurping Ramen in Zero Gravity
// Writes the entry picture (1024x1024 JPEG bytes, shipped as entry.png)
// to /output/entry.png, creating the output directory if needed.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = "/output/entry.png";

mkdirSync("/output", { recursive: true });
copyFileSync(source, target);

const { size } = statSync(target);
if (size > 1_048_576) {
  throw new Error(`entry picture is ${size} bytes, over the 1 MiB gate`);
}
console.log(`wrote ${target} (${size} bytes)`);
