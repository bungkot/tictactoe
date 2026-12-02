import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const testsDir = join(root, "tests");
const lockPath = join(root, ".harness", "tests.lock");

async function listFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listFiles(path)));
    } else if (entry.isFile()) {
      files.push(path);
    }
  }

  return files;
}

const files = (await listFiles(testsDir)).sort();
const hashes = {};

for (const path of files) {
  const relativePath = relative(root, path).split(sep).join("/");
  const contents = await readFile(path);
  hashes[relativePath] = createHash("sha256").update(contents).digest("hex");
}

await mkdir(join(root, ".harness"), { recursive: true });
await writeFile(lockPath, `${JSON.stringify({ version: 1, files: hashes }, null, 2)}\n`);
console.log(`Locked ${files.length} test file(s) in .harness/tests.lock.`);
