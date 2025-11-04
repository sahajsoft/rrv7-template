import { expect, test } from "@playwright/test";

test("has title", async ({ page }) => {
	await page.goto("/");
	await expect(page).toHaveTitle(/Welcome/);
});

test("homepage loads", async ({ page }) => {
	await page.goto("/");
	const heading = page.getByRole("heading", { level: 1 });
	await expect(heading).toBeVisible();
});
