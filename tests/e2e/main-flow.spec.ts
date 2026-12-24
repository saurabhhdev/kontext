import { expect, test } from "@playwright/test";

test.describe("Kontext main user flow", () => {
  test("navigates from landing page to /import, imports via manual paste, generates context, and enables exports", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /YOUR CONVERSATIONS/i })
    ).toBeVisible();
    await expect(page.locator("#how-it-works")).toBeVisible();
    await expect(page.locator("#features")).toBeVisible();

    await page.getByRole("link", { name: "Import Context" }).first().click();
    await expect(page).toHaveURL(/\/import$/);

    // Sample preview is labeled and export buttons are disabled initially
    await expect(page.getByText("Sample Preview")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Copy Markdown" })
    ).toBeDisabled();
    await expect(
      page.getByRole("button", { name: "Generate Context" })
    ).toBeDisabled();

    // Unsupported URL shows validation error
    await page
      .getByPlaceholder("Paste your ChatGPT or Claude public share link...")
      .fill("https://example.com/chat/123");
    await page.getByRole("button", { name: "Import Conversation" }).click();
    await expect(page.getByRole("alert")).toContainText(/Unsupported link/i);

    // Manual paste fallback flow
    await page.getByRole("button", { name: /Manual paste fallback/i }).click();
    await page
      .getByLabel(/Paste conversation text/i)
      .fill(
        "You: We decided to build Kontext with Next.js and Zod.\nAssistant: We must keep API keys server-side and avoid a database for v1."
      );
    await page.getByRole("button", { name: "Import Pasted Text" }).click();

    await expect(page.getByRole("status")).toContainText("Import Successful");
    await expect(page.getByText("Imported • MANUAL")).toBeVisible();

    // Consent checkbox enables Generate Context
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Generate Context" }).click();

    await expect(
      page.getByText("Context Generated Successfully! Ready to export below.")
    ).toBeVisible();

    // Export buttons become enabled
    await expect(
      page.getByRole("button", { name: "Copy Markdown" })
    ).toBeEnabled();
    await expect(page.getByRole("button", { name: "Copy JSON" })).toBeEnabled();
    await expect(
      page.getByRole("button", { name: "Download Markdown" })
    ).toBeEnabled();
    await expect(
      page.getByRole("button", { name: "Download JSON" })
    ).toBeEnabled();

    // Reset clears imported data and returns to Sample Preview
    await page.getByRole("button", { name: "Reset" }).click();
    await expect(page.getByText("Sample Preview")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Copy Markdown" })
    ).toBeDisabled();
  });
});
