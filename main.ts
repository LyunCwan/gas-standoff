// Wordless Standoff: Robot Vacuum vs. One Stubborn Sock.
// Copies the wordless illustration (standoff.jpg, made with an image
// model in this session) to /output/entry.png. The gate accepts a
// whole PNG or JPEG, at most 1 MiB and at most 1024x1024; the
// shipped picture is a 1024x1024 JPEG well under the size cap.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "standoff.jpg");
const bytes = statSync(src).size;
if (bytes === 0 || bytes > 1_048_576) {
  throw new Error(`standoff.jpg is ${bytes} bytes, outside the 1 MiB gate`);
}

// Deterministic: the same bytes go out on every run, so two graded
// runs produce a byte-identical picture.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const dest = join(dir, "entry.png");
copyFileSync(src, dest);
console.log(`wrote ${dest} (${bytes} bytes)`);
