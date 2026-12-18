import { test, expect } from "@playwright/test";
import { registerNewUser } from "./helpers";

test.describe("Clients", () => {
  test("a user can create a client and see it in the list", async ({
    page,
  }) => {
    await registerNewUser(page);
    await page.goto("/clients");

    // A brand-new workspace has no clients yet (empty state).
    await expect(page.getByText("No clients yet")).toBeVisible();

    // Open the form with the TOOLBAR button.
    await page.getByRole("button", { name: "Add Client", exact: true }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // --- Validation: a 1-letter name is rejected by the server (Zod min 2) ---
    await dialog.getByLabel("Client Name").fill("A");
    await dialog.getByRole("button", { name: "Create Client" }).click();

    await expect(
      dialog.getByText("Please check the information you entered."),
    ).toBeVisible();

    // --- Happy path: a valid client ---
    const clientName = `Acme Studio ${Date.now()}`;

    await dialog.getByLabel("Client Name").fill(clientName);
    await dialog.getByLabel("Company").fill("Acme Pvt Ltd");

    await dialog.getByLabel("Email").fill("hello@acme.test");

    await dialog.getByRole("button", { name: "Create Client" }).click();

    // Success toast, and the dialog closes.
    await expect(page.getByText("Client created successfully.")).toBeVisible();
    await expect(dialog).toBeHidden();

    await expect(
      page.getByRole("button", { name: `Actions for ${clientName}` }),
    ).toBeVisible();
  });
});
