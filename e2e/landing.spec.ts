import { test, expect } from "@playwright/test";

test.describe("Landing page", () => {
  test("shows the hero and links to register", async ({ page }) => {
    await page.goto("/");

    // The main headline. Using the role "heading" with level 1 means "the h1".
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Manage Clients",
    );
    await expect(page.getByText("Beta")).toBeVisible();
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Get started" })
      .click();
    await expect(page).toHaveURL("/register");
  });
});
