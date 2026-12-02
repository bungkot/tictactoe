import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("two players can place marks and the required GIFs load", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Tic-Tac-Toe" }).locator("img")).toHaveCount(0);
  await expect(page.getByTestId("status")).toHaveText("Bot Turn");
  await expect(page.getByTestId("score-x")).toHaveText("0");
  await expect(page.getByTestId("score-draws")).toHaveText("0");
  await expect(page.getByTestId("score-o")).toHaveText("0");
  await expect(page.getByTestId("round")).toHaveText("Round 1");
  await expect(page.getByText("Good Luck!", { exact: true })).toBeVisible();
  await expect(page.getByText("Every game starts with one move.", { exact: true })).toBeVisible();
  await expect(page.getByTestId("leader-x")).toHaveText("Tied");
  await expect(page.getByTestId("leader-o")).toHaveText("Tied");

  await page.getByTestId("cell-0").click();
  await expect(page.getByTestId("status")).toHaveText("Human Turn");
  await page.getByTestId("cell-1").click();

  await expect(page.getByTestId("cell-0")).toContainText("X");
  await expect(page.getByTestId("cell-1")).toContainText("O");
  await expect(page.getByTestId("status")).toHaveText("Bot Turn");

  for (const [cellId, filename] of [["cell-0", "bot.gif"], ["cell-1", "human.gif"]]) {
    const image = page.getByTestId(cellId).locator("img");
    await expect(image).toHaveAttribute("src", new RegExp(`/icons/${filename.replace(".", "\\.")}`));
    await expect
      .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
      .toBeGreaterThan(0);
  }
});

test("announces a winner and New Game resets all cells", async ({ page }) => {
  for (const index of [0, 3, 1, 4, 2]) {
    await page.getByTestId(`cell-${index}`).click();
  }

  const status = page.getByTestId("status");
  await expect(status).toHaveText("Bot Win");
  await expect(status).toHaveCSS("animation-name", "winner-pop");
  await expect
    .poll(() => status.evaluate((element) => getComputedStyle(element, "::before").animationName))
    .toBe("winner-firework");
  await expect
    .poll(() =>
      status.evaluate((element) => getComputedStyle(element, "::before").animationIterationCount),
    )
    .toBe("infinite");
  await expect(page.getByTestId("cell-0").locator("img")).toHaveAttribute("src", /bot-win\.gif/);
  await expect(page.getByTestId("cell-0")).toBeDisabled();
  await expect(page.getByTestId("cell-5")).toBeDisabled();
  await expect(page.getByTestId("score-x")).toHaveText("1");
  await expect(page.getByTestId("round")).toHaveText("Round 2");

  await page.getByTestId("new-game").click();
  await expect(page.getByTestId("status")).toHaveText("Bot Turn");
  await expect
    .poll(() => status.evaluate((element) => getComputedStyle(element, "::before").animationName))
    .toBe("none");
  await expect(page.getByTestId("score-x")).toHaveText("1");
  await expect(page.getByTestId("round")).toHaveText("Round 2");
  for (let index = 0; index < 9; index++) {
    const cell = page.getByTestId(`cell-${index}`);
    await expect(cell).toBeEnabled();
    await expect(cell).toBeEmpty();
  }

  for (const index of [0, 3, 1, 4, 2]) {
    await page.getByTestId(`cell-${index}`).click();
  }
  await expect(status).toHaveText("Bot Win");
  await expect
    .poll(() =>
      status.evaluate((element) => getComputedStyle(element, "::before").animationIterationCount),
    )
    .toBe("infinite");
  await page.getByTestId("reset-all").click();
  await expect(status).toHaveText("Bot Turn");
  await expect
    .poll(() => status.evaluate((element) => getComputedStyle(element, "::before").animationName))
    .toBe("none");
});

test("announces a draw", async ({ page }) => {
  for (const index of [0, 1, 2, 4, 3, 5, 7, 6, 8]) {
    await page.getByTestId(`cell-${index}`).click();
  }

  const status = page.getByTestId("status");
  await expect(status).toHaveText("Draw!");
  await expect(status).toHaveCSS("animation-name", "draw-wobble");
  await expect(status).toHaveCSS("animation-duration", "0.8s");
  await expect
    .poll(() => status.evaluate((element) => getComputedStyle(element).animationIterationCount))
    .toBe("infinite");
  await expect(page.getByTestId("cell-8")).toBeDisabled();
  await expect(page.getByTestId("score-draws")).toHaveText("1");

  await page.getByTestId("new-game").click();
  await expect(status).toHaveText("Bot Turn");
  await expect(status).toHaveCSS("animation-name", "none");

  for (const index of [0, 1, 2, 4, 3, 5, 7, 6, 8]) {
    await page.getByTestId(`cell-${index}`).click();
  }
  await expect(status).toHaveText("Draw!");
  await expect
    .poll(() => status.evaluate((element) => getComputedStyle(element).animationIterationCount))
    .toBe("infinite");
  await page.getByTestId("reset-all").click();
  await expect(status).toHaveText("Bot Turn");
  await expect(status).toHaveCSS("animation-name", "none");
  await expect(page.getByTestId("score-draws")).toHaveText("0");
});

test("uses static marks for reduced motion and fits a narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.getByTestId("cell-0").click();

  const image = page.getByTestId("cell-0").locator("img");
  await expect
    .poll(() => image.evaluate((element: HTMLImageElement) => element.currentSrc))
    .toMatch(/\/icons\/bot\.png$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  await expect(page.getByTestId("score-x")).toBeVisible();
  await expect(page.getByTestId("score-draws")).toBeVisible();
  await expect(page.getByTestId("score-o")).toBeVisible();
  await expect(page.getByTestId("new-game")).toBeVisible();
  await expect(page.getByTestId("reset-all")).toBeVisible();

  for (const index of [3, 1, 4, 2]) {
    await page.getByTestId(`cell-${index}`).click();
  }
  const status = page.getByTestId("status");
  await expect(status).toHaveText("Bot Win");
  await expect(status).toHaveCSS("animation-name", "none");
  await expect
    .poll(() => status.evaluate((element) => getComputedStyle(element, "::before").animationName))
    .toBe("none");

  await page.getByTestId("new-game").click();
  for (const index of [0, 1, 2, 4, 3, 5, 7, 6, 8]) {
    await page.getByTestId(`cell-${index}`).click();
  }
  await expect(status).toHaveText("Draw!");
  await expect(status).toHaveCSS("animation-name", "none");
});

test("scores X wins, O wins, and draws across rounds and page reloads", async ({ page }) => {
  for (const index of [0, 3, 1, 4, 2]) {
    await page.getByTestId(`cell-${index}`).click();
  }
  await expect(page.getByTestId("score-x")).toHaveText("1");
  await expect(page.getByTestId("leader-x")).toHaveText("Leading");

  await page.getByTestId("new-game").click();
  for (const index of [0, 3, 2, 4, 8, 5]) {
    await page.getByTestId(`cell-${index}`).click();
  }
  await expect(page.getByTestId("status")).toHaveText("Human Win");
  await expect(page.getByTestId("cell-3").locator("img")).toHaveAttribute("src", /human-win\.gif/);
  await expect(page.getByTestId("score-o")).toHaveText("1");

  await page.getByTestId("new-game").click();
  for (const index of [0, 1, 2, 4, 3, 5, 7, 6, 8]) {
    await page.getByTestId(`cell-${index}`).click();
  }
  await expect(page.getByTestId("status")).toHaveText("Draw!");
  await expect(page.getByTestId("score-draws")).toHaveText("1");
  await expect(page.getByTestId("round")).toHaveText("Round 4");
  await expect(page.getByTestId("leader-x")).toHaveText("Tied");
  await expect(page.getByTestId("leader-o")).toHaveText("Tied");

  await page.reload();
  await expect(page.getByTestId("score-x")).toHaveText("1");
  await expect(page.getByTestId("score-draws")).toHaveText("1");
  await expect(page.getByTestId("score-o")).toHaveText("1");
  await expect(page.getByTestId("round")).toHaveText("Round 4");
});

test("Reset All clears the board and persistent scores", async ({ page }) => {
  for (const index of [0, 3, 1, 4, 2]) {
    await page.getByTestId(`cell-${index}`).click();
  }
  await page.getByTestId("new-game").click();
  await page.getByTestId("cell-4").click();
  await page.getByTestId("reset-all").click();

  await expect(page.getByTestId("status")).toHaveText("Bot Turn");
  await expect(page.getByTestId("score-x")).toHaveText("0");
  await expect(page.getByTestId("score-draws")).toHaveText("0");
  await expect(page.getByTestId("score-o")).toHaveText("0");
  await expect(page.getByTestId("round")).toHaveText("Round 1");

  for (let index = 0; index < 9; index++) {
    const cell = page.getByTestId(`cell-${index}`);
    await expect(cell).toBeEnabled();
    await expect(cell).toBeEmpty();
  }

  await page.reload();
  await expect(page.getByTestId("score-x")).toHaveText("0");
  await expect(page.getByTestId("score-draws")).toHaveText("0");
  await expect(page.getByTestId("score-o")).toHaveText("0");
});

test("announces invalid saved scores and lets Reset All replace them", async ({ page }) => {
  await page.evaluate(() => {
    window.localStorage.setItem("tic-tac-toe:scoreboard:v1", "{invalid");
  });
  await page.reload();

  const storageAlert = page.getByText("Saved scores could not be read. Use Reset All to replace them.", {
    exact: true,
  });
  await expect(storageAlert).toBeVisible();
  await page.getByTestId("reset-all").click();

  await expect(storageAlert).toHaveCount(0);
  await expect(page.getByTestId("score-x")).toHaveText("0");
  await page.reload();
  await expect(page.getByTestId("score-x")).toHaveText("0");
});
