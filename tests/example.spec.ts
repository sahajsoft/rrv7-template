import { expect, test } from "@playwright/test";

test("has title", async ({ page }) => {
	await page.goto("/");
	await expect(page).toHaveTitle(/New React Router App/);
});

test("homepage loads", async ({ page }) => {
	await page.goto("/");
	const content = page.getByText("What's next?");
	await expect(content).toBeVisible();
});
