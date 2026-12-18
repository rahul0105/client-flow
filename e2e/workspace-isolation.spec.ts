import { test, expect } from "@playwright/test";
import { createClient, registerNewUser } from "./helpers";

test.describe("Workspace isolation", () => {
  test("a user cannot open another workspace's client", async ({
    page,
    browser,
    baseURL,
  }) => {
    // --- User A: register, create a client, open its details page ---
    await registerNewUser(page);

    const clientName = `Private Client ${Date.now()}`;
    await createClient(page, clientName);

    await page
      .getByRole("button", { name: `Actions for ${clientName}` })
      .click();
    await page.getByRole("button", { name: "View Client" }).click();

    // Wait for a URL like /clients/abc123 (a regular expression)
    await expect(page).toHaveURL(/\/clients\/.+/, { timeout: 15_000 });

    // Positive control: User A CAN see their own client here.
    await expect(page.getByRole("heading", { name: clientName })).toBeVisible();

    const clientUrl = page.url(); // full URL, e.g. http://localhost:3000/clients/abc123

    // --- User B: a separate browser context = separate login ---
    const contextB = await browser.newContext({ baseURL });
    const pageB = await contextB.newPage();

    await registerNewUser(pageB);

    // B tries A's client URL directly.
    const response = await pageB.goto(clientUrl);

    expect(response?.status()).toBe(404);

    await expect(
      pageB.getByText("This page could not be found."),
    ).toBeVisible();
    await expect(pageB.getByText(clientName)).toHaveCount(0);

    // Clean up the extra context we opened.
    await contextB.close();
  });
});
