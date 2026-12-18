import { expect, type Page } from "@playwright/test";

export type TestUser = {
  name: string;
  email: string;
  password: string;
};

// Makes a user nobody has registered before.
export function makeTestUser(): TestUser {
  const id = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;

  return {
    name: "E2E Tester",
    email: `e2e-${id}@example.com`,
    password: "TestPass123!",
  };
}

// Registers a brand-new user through the real UI and waits for the dashboard.
export async function registerNewUser(page: Page): Promise<TestUser> {
  const user = makeTestUser();

  await page.goto("/register");

  await page.getByLabel("Full name").fill(user.name);
  await page.getByLabel("Email").fill(user.email);

  // Careful: "Password" also matches "Confirm password" and the
  // "Show password" eye button (getByLabel matches part of the text by default).
  // exact: true means "the label must be exactly this".
  await page.getByLabel("Password", { exact: true }).fill(user.password);

  await page
    .getByLabel("Confirm password", { exact: true })
    .fill(user.password);

  await page.getByRole("button", { name: "Create account" }).click();

  await expect(page).toHaveURL("/dashboard", { timeout: 15_000 });

  return user;
}

// Creates a client through the UI. Assumes the user is signed in.
export async function createClient(page: Page, clientName: string) {
  await page.goto("/clients");
  await page.getByRole("button", { name: "Add Client", exact: true }).click();

  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Client Name").fill(clientName);

  // TODO 1: click the "Create Client" button inside the dialog,
  // then wait until the dialog is hidden (toBeHidden).
  await dialog.getByRole("button", { name: "Create Client" }).click();
  await expect(dialog).toBeHidden();
}
