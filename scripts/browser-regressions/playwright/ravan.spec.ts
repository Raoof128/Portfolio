import { expect, test } from "@playwright/test";

test("RAVAN follows FORMA and opens the localized dossier from its still preview", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const [prefix, width] of [
    ["", 1440],
    ["/fa", 390],
    ["/ar", 390],
    ["/es", 1440],
    ["/zh", 390],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${prefix}/projects`);
    await page
      .locator('input[type="search"][id^="_r_"]')
      .waitFor({ state: "attached" });
    const preview = page.locator('[data-project-art="ravan"]');
    await preview.scrollIntoViewIfNeeded();
    const row = page.getByRole("article").filter({ has: preview });
    await expect(
      row.locator("xpath=preceding-sibling::article[1]//h2"),
    ).toHaveText("FORMA");
    const svg = preview.locator(".ravan-projector svg");
    await expect(svg).toBeVisible();
    await expect(preview.locator(".ravan-reel").first()).toHaveCSS(
      "animation-play-state",
      "paused",
    );
    await row.getByRole("link", { name: "RAVAN", exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/projects/ravan/?$`));
    await expect(page.locator(".os-project-dossier h1")).toHaveText("RAVAN");
    await expect(page.locator(".os-project-resources a")).toHaveAttribute(
      "href",
      "https://github.com/Raoof128/RAVAN",
    );
    await page.locator(".os-project-motion").scrollIntoViewIfNeeded();
    await expect(page.locator(".ravan-projector svg")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});

test("RAVAN reels and projector beam follow the motion controls", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/projects/ravan");
  await page
    .locator('input[type="search"][id^="_r_"]')
    .waitFor({ state: "attached" });
  const artwork = page.locator(".ravan-artwork");
  await page.locator(".os-project-motion").scrollIntoViewIfNeeded();
  const states = () =>
    artwork.evaluate(async (element) => {
      const animations = element.getAnimations({ subtree: true });
      await Promise.all(animations.map((animation) => animation.ready));
      return animations.map((animation) => animation.playState);
    });
  await expect.poll(states).toEqual(["running", "running", "running"]);
  await page.getByRole("button", { name: "Pause Animation" }).click();
  await expect.poll(states).toEqual(["paused", "paused", "paused"]);
  await page.getByRole("button", { name: "Play Animation" }).click();
  await expect.poll(states).toEqual(["running", "running", "running"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(states).toEqual([]);
  await expect(page.locator(".os-motion-preference")).toHaveText("Still");
});
