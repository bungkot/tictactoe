import { readFile, readdir, stat } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];

async function read(path) {
  return readFile(join(root, path), "utf8");
}

function countGifFrames(data) {
  let offset = 13;
  const logicalScreenPacked = data[10];
  if (logicalScreenPacked & 0x80) {
    offset += 3 * 2 ** ((logicalScreenPacked & 0x07) + 1);
  }

  let frameCount = 0;
  while (offset < data.length) {
    const marker = data[offset++];
    if (marker === 0x3b) return frameCount;
    if (marker === 0x21) {
      offset += 1;
    } else if (marker === 0x2c) {
      const packed = data[offset + 8];
      offset += 9;
      if (packed & 0x80) offset += 3 * 2 ** ((packed & 0x07) + 1);
      offset += 1;
      frameCount += 1;
    } else {
      throw new Error("Invalid GIF block.");
    }

    while (offset < data.length) {
      const blockSize = data[offset++];
      if (blockSize === 0) break;
      offset += blockSize;
    }
  }

  throw new Error("GIF trailer is missing.");
}

const [packageJson, css, page, layout, game, icons] = await Promise.all([
  read("package.json").then(JSON.parse),
  read("src/app/globals.css"),
  read("src/app/page.tsx"),
  read("src/app/layout.tsx"),
  read("src/lib/game.ts"),
  read("src/lib/icons.ts"),
]);

const components = [];
async function collect(directory) {
  for (const entry of await readdir(join(root, directory), { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await collect(path);
    else if (entry.name.endsWith(".tsx")) components.push(path);
  }
}

await collect("src/components");
components.push("src/app/page.tsx", "src/app/layout.tsx");
if (components.length > 6) failures.push(`Found ${components.length} component files; the limit is 6.`);

const runtimeDependencies = Object.keys(packageJson.dependencies ?? {}).sort();
if (runtimeDependencies.join(",") !== "next,react,react-dom") {
  failures.push(`Unexpected runtime dependencies: ${runtimeDependencies.join(", ")}`);
}

if (
  !["teal", "bone", "ink", "x", "o"].every((token) =>
    new RegExp(`--${token}:\\s*#[0-9a-f]{6}`, "i").test(css),
  )
) {
  failures.push("Design tokens are missing from src/app/globals.css.");
}
if (
  !/\.status-win\s*\{[^}]*animation:\s*winner-pop\s+450ms/.test(css) ||
  !/\.status-win::before,\s*\.status-win::after\s*\{[^}]*animation:\s*winner-firework\s+900ms[^;]*infinite/.test(
    css,
  ) ||
  !/\.status-draw\s*\{[^}]*animation:\s*draw-wobble\s+0\.8s[^;]*infinite/.test(css) ||
  !/@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.status-win,\s*\.status-draw\s*\{\s*animation:\s*none;/.test(
    css,
  ) ||
  !/@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.status-win::before,\s*\.status-win::after\s*\{\s*display:\s*none;\s*animation:\s*none;/.test(
    css,
  )
) {
  failures.push("Winner fireworks and draw wobble must repeat only with motion enabled.");
}
const componentText = await Promise.all(
  [...components, "src/lib/game.ts", "src/lib/icons.ts"].map((path) => read(path)),
);
const combined = componentText.join("\n");
if (!/border-\[3px\]/.test(combined)) {
  failures.push("Cells need a 3px border.");
}

if (/#(?:[0-9a-f]{3,8})\b/i.test(combined)) failures.push("Hex color values belong only in globals.css.");
if (/gradient|backdrop-blur|shadow-(?:md|lg|xl)|animate-(?:pulse|bounce|ping|spin)/i.test(combined)) {
  failures.push("Found a prohibited visual style or animation.");
}
if (/\btracking-widest\b|\buppercase\b|[\u{1F300}-\u{1FAFF}]/u.test(combined)) {
  failures.push("Found all-caps styling or emoji in app source.");
}
if (/\b(?:welcome|elevate|seamless|unlock)\b/i.test(combined)) {
  failures.push("Marketing copy is out of scope.");
}
if (/<img\b(?![^>]*\balt=)/i.test(combined)) failures.push("Every img element needs an alt attribute.");
if (!/shadow-\[4px_4px_0_var\(--ink\)\]/.test(combined)) {
  failures.push("Required hard shadow is missing.");
}
if (!/bricolage-grotesque/.test(layout) || !/next\/font\/local/.test(layout)) {
  failures.push("The specified Bricolage Grotesque font is missing.");
}
if (
  !/data-testid="status"/.test(page) ||
  !/data-testid="new-game"/.test(page) ||
  !/data-testid="reset-all"/.test(page)
) {
  failures.push("The status, New Game, and Reset All test IDs must remain present.");
}
if (
  !/role="status"/.test(page) ||
  !/currentPlayer === "X" \? "Bot Turn" : "Human Turn"/.test(page)
) {
  failures.push("The live status must announce the current turn.");
}
if (
  !/getWinner\(board\)/.test(page) ||
  !/winner === "X" \? "Bot Win" : "Human Win"/.test(page) ||
  !/"Draw!"/.test(page)
) {
  failures.push("The winner and draw status states must remain present.");
}
if (
  !/New Game/.test(page) ||
  !/Reset All/.test(page) ||
  !/data-testid="score-x"/.test(page) ||
  !/data-testid="score-draws"/.test(page) ||
  !/data-testid="score-o"/.test(page) ||
  !/data-testid="leader-x"/.test(page) ||
  !/data-testid="leader-o"/.test(page) ||
  !/data-testid="round"/.test(page) ||
  !/Good Luck!/.test(page) ||
  !/Every game starts with one move\./.test(page) ||
  !/<dt className="text-xs font-bold sm:text-sm">Bot<\/dt>/.test(page) ||
  !/Draws/.test(page) ||
  !/<dt className="text-xs font-bold sm:text-sm">Human<\/dt>/.test(page) ||
  !/Cell \$\{index \+ 1\}/.test(await read("src/components/cell.tsx"))
) {
  failures.push("The accessible scoreboard, round, and reset controls must remain present.");
}
const mark = await read("src/components/mark.tsx");
if (!/prefers-reduced-motion: reduce/.test(mark) || !/icon\.reducedMotion/.test(mark)) {
  failures.push("Marks need a reduced-motion PNG fallback.");
}
if (!/<span className="sr-only">\{player\}<\/span>/.test(mark)) {
  failures.push("Mark text must remain available to assistive technology.");
}
if (!/export function (newBoard|nextPlayer|getWinner|isDraw|makeMove)/.test(game)) {
  failures.push("Required pure game functions are missing.");
}
if (
  !/bot\.gif/.test(icons) ||
  !/bot-win\.gif/.test(icons) ||
  !/bot\.png/.test(icons) ||
  !/human\.gif/.test(icons) ||
  !/human-win\.gif/.test(icons) ||
  !/human\.png/.test(icons)
) {
  failures.push("Bot and Human icons, winning variants, and reduced-motion fallbacks must be mapped.");
}

for (const filename of [
  "x.gif",
  "o.gif",
  "x-win.gif",
  "o-win.gif",
  "x.png",
  "o.png",
  "bot.gif",
  "human.gif",
  "bot-win.gif",
  "human-win.gif",
  "bot.png",
  "human.png",
]) {
  const path = join(root, "public", "icons", filename);
  try {
    const info = await stat(path);
    const bytes = await readFile(path);
    if (filename.endsWith(".gif")) {
      if (info.size >= 80_000) failures.push(`GIF exceeds 80KB: ${filename}`);
      const width = bytes.readUInt16LE(6);
      const height = bytes.readUInt16LE(8);
      if (bytes.toString("ascii", 0, 3) !== "GIF" || width < 96 || height < 96 || width !== height) {
        failures.push(`GIF must be square and at least 96px: ${filename}`);
      }
      if (!bytes.includes(Buffer.from("NETSCAPE2.0", "ascii"))) {
        failures.push(`GIF must loop infinitely: ${filename}`);
      }
      if (countGifFrames(bytes) !== 1) {
        failures.push(`GIF must contain one still frame to prevent blinking: ${filename}`);
      }
    } else if (
      bytes.toString("hex", 0, 8) !== "89504e470d0a1a0a" ||
      bytes.readUInt32BE(16) < 96 ||
      bytes.readUInt32BE(20) < 96
    ) {
      failures.push(`PNG must be at least 96px in both dimensions: ${filename}`);
    }
  } catch {
    failures.push(`Required icon is missing: ${filename}`);
  }
}

const tokenValues = Object.fromEntries(
  [...css.matchAll(/--(teal|bone|ink|x|o):\s*(#[0-9a-f]{6})/gi)].map(([, name, value]) => [
    name.toLowerCase(),
    value,
  ]),
);

function luminance(hex) {
  const channels = hex
    .slice(1)
    .match(/.{2}/g)
    .map((channel) => Number.parseInt(channel, 16) / 255)
    .map((channel) =>
      channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
    )
    .sort((left, right) => right - left);
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(first, second) {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

if (tokenValues.bone && tokenValues.ink && contrast(tokenValues.bone, tokenValues.ink) < 4.5) {
  failures.push("Bone and ink need at least 4.5:1 text contrast.");
}
if (tokenValues.bone && tokenValues.x && contrast(tokenValues.bone, tokenValues.x) < 3) {
  failures.push("The X mark needs at least 3:1 graphic contrast.");
}
if (tokenValues.bone && tokenValues.o && contrast(tokenValues.bone, tokenValues.o) < 3) {
  failures.push("The O mark needs at least 3:1 graphic contrast.");
}

if (failures.length) {
  throw new Error(`Design check failed:\n- ${failures.join("\n- ")}`);
}

console.log("Design and project constraints passed.");
