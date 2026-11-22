import { expect, test } from "@playwright/test";

test("sign up through admin-approved refund", async ({ page }) => {
  await page.goto("/sign-up");
  await page.getByLabel("Name").fill("Alex Learner");
  await page.getByLabel("Email").fill("learner@finishline.test");
  await page.getByLabel("Password", { exact: true }).fill("password123");
  await page.getByLabel("Confirm password").fill("password123");
  await page.getByRole("button", { name: "Create account" }).click();
  await page.waitForURL("**/onboarding");

  await page.getByLabel("Title").fill("Intro to UX Design");
  await page.getByLabel("Total units").fill("12");
  await page.getByLabel("Already done").fill("0");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.waitForURL("**/onboarding/pace");

  await expect(page.getByLabel("Start date")).not.toHaveValue("");
  await page.getByRole("group", { name: "Days a week" }).getByText("7", { exact: true }).click();
  await page.getByRole("button", { name: "Build my plan" }).click();
  await page.waitForURL("**/onboarding/plan", { timeout: 30_000 });
  await expect(page.getByRole("heading", { name: "Intro to UX Design" })).toBeVisible();
  await page.getByRole("link", { name: "Continue to payment" }).click();
  await page.getByRole("button", { name: /test mode/ }).click();
  await page.waitForURL("**/today");

  await page.getByRole("link", { name: "Check in" }).click();
  await page.getByTestId("outcome-done").check();
  await page.getByTestId("check-in-note").fill("Finished the first block.");
  await page.getByTestId("check-in-submit").click();
  await expect(page.getByTestId("coach-reply")).toBeVisible();

  await page.goto("/today");
  await page.getByLabel("Jump to day").fill("7");
  await page.getByRole("button", { name: "Shift calendar" }).click();
  await expect(page.getByRole("link", { name: /Week 1 review/ })).toBeVisible();

  await page.goto("/reviews/1");
  await page.getByRole("button", { name: "Keep the plan" }).click();
  await expect(page.getByText("Review saved.")).toBeVisible();

  await page.goto("/today");
  await page.getByRole("button", { name: "Mark units finished" }).click();
  await page.waitForURL("**/finish");
  await page.getByRole("link", { name: /Request \$40 back/ }).click();
  await page.getByRole("button", { name: /Request \$40 back/ }).click();
  await expect(page.getByText("Request received")).toBeVisible();

  await page.getByRole("button", { name: "Sign out" }).click({ force: true });
  await page.waitForURL((url) => url.pathname === "/");

  await page.goto("/sign-up");
  await page.getByLabel("Name").fill("Ada Admin");
  await page.getByLabel("Email").fill("admin@finishline.test");
  await page.getByLabel("Password", { exact: true }).fill("password123");
  await page.getByLabel("Confirm password").fill("password123");
  await page.getByRole("button", { name: "Create account" }).click();
  await page.waitForURL("**/onboarding");
  await page.goto("/admin/refunds");
  await page.getByRole("button", { name: "Approve $40" }).click();
  await expect(page.getByText("Saved.")).toBeVisible();
  await expect(page.getByText("approved", { exact: true })).toBeVisible();
});
