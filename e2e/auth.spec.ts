import { test, expect } from "@playwright/test";
import { registerNewUser } from "./helpers";

test.describe("Authentication", () => {
  test("a new user can register, sign out and sign back in", async ({
    page,
  }) => {
    // 1. Register (helper waits for /dashboard)
    const user = await registerNewUser(page);
    await expect(
      page.getByRole("heading", { name: "Welcome to ClientFlow" }),
    ).toBeVisible();

    // 2. Sign out: open the avatar menu in the top bar, then click "Sign out"
    await page.getByRole("button", { name: "Open user menu" }).click();
    await page.getByRole("menuitem", { name: "Sign out" }).click();

    await expect(page).toHaveURL("/login", { timeout: 15_000 });
    // The page is server-rendered first; wait until React has hydrated the form.
    await page.waitForLoadState("networkidle");

    // 3. Sign back in with the same user
    await page.getByLabel("Email").fill(user.email);

    await page.getByLabel("Password", { exact: true }).fill(user.password);
    // The login page has a "Sign in" button AND a "Try the demo" button.
    // Match the button name exactly.
    await page.getByRole("button", { name: "Sign in", exact: true }).click();

    await expect(page).toHaveURL("/dashboard", { timeout: 15_000 });
  });
});
