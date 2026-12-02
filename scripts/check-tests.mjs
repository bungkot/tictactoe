import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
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

let lock;
try {
  lock = JSON.parse(await readFile(lockPath, "utf8"));
} catch (error) {
  throw new Error("Missing or unreadable .harness/tests.lock. Review the tests before running npm run lock:tests.", {
    cause: error,
  });
}

const actualFiles = await listFiles(testsDir);
const actual = new Map();
for (const path of actualFiles) {
  const relativePath = relative(root, path).split(sep).join("/");
  const contents = await readFile(path);
  actual.set(relativePath, createHash("sha256").update(contents).digest("hex"));
}

const expected = new Map(Object.entries(lock.files ?? {}));
const differences = [];
for (const [path, hash] of expected) {
  if (!actual.has(path)) {
    differences.push(`Missing: ${path}`);
  } else if (actual.get(path) !== hash) {
    differences.push(`Changed: ${path}`);
  }
}
for (const path of actual.keys()) {
  if (!expected.has(path)) differences.push(`Untracked: ${path}`);
}

if (lock.version !== 1 || differences.length > 0) {
  throw new Error(
    `Test lock check failed${lock.version !== 1 ? " (unsupported lock version)" : ""}:\n${differences.join("\n")}`,
  );
}

console.log(`Test lock is intact (${actual.size} file(s)).`);
