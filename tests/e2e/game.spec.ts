import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("two players can place marks and the required GIFs load", async ({ page }) => {
  await expect(page.getByTestId("status")).toHaveText("Turn: X");

  await page.getByTestId("cell-0").click();
  await expect(page.getByTestId("status")).toHaveText("Turn: O");
  await page.getByTestId("cell-1").click();

  await expect(page.getByTestId("cell-0")).toContainText("X");
  await expect(page.getByTestId("cell-1")).toContainText("O");
  await expect(page.getByTestId("status")).toHaveText("Turn: X");

  for (const [cellId, filename] of [["cell-0", "x.gif"], ["cell-1", "o.gif"]]) {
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

  await expect(page.getByTestId("status")).toHaveText("Winner: X");
  await expect(page.getByTestId("cell-0").locator("img")).toHaveAttribute("src", /x-win\.gif/);
  await expect(page.getByTestId("cell-0")).toBeDisabled();
  await expect(page.getByTestId("cell-5")).toBeDisabled();

  await page.getByTestId("new-game").click();
  await expect(page.getByTestId("status")).toHaveText("Turn: X");
  for (let index = 0; index < 9; index++) {
    const cell = page.getByTestId(`cell-${index}`);
    await expect(cell).toBeEnabled();
    await expect(cell).toBeEmpty();
  }
});

test("announces a draw", async ({ page }) => {
  for (const index of [0, 1, 2, 4, 3, 5, 7, 6, 8]) {
    await page.getByTestId(`cell-${index}`).click();
  }

  await expect(page.getByTestId("status")).toHaveText("Draw!");
  await expect(page.getByTestId("cell-8")).toBeDisabled();
});

test("uses static marks for reduced motion and fits a narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.getByTestId("cell-0").click();

  const image = page.getByTestId("cell-0").locator("img");
  await expect
    .poll(() => image.evaluate((element: HTMLImageElement) => element.currentSrc))
    .toMatch(/\/icons\/x\.png$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});
