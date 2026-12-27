import { expect, test } from "@playwright/test";
test("citizen reports an issue and city operations update it", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", {name: "Better cities start with a report."})).toBeVisible();
  await page.getByRole("link", {name:"Explore demo", exact:true}).click();
  await expect(page.getByRole("heading", {name:"Citizen overview"})).toBeVisible();
  await page.getByRole("link", {name:"Report an issue"}).first().click();
  await page.getByLabel("Issue title").fill("Large pothole by the library");
  await page.getByLabel("Description").fill("A dangerous pothole is affecting traffic outside the library.");
  await page.getByLabel("Category", {exact:true}).selectOption("Road damage");
  await page.getByLabel("Location name").fill("Library Road, Bengaluru");
  await page.getByRole("button", {name:"Submit report"}).click();
  await expect(page.getByRole("heading", {name:"Report submitted"})).toBeVisible();
  await page.getByRole("link", {name:"View report"}).click();
  await expect(page.getByRole("heading", {name:"Large pothole by the library"})).toBeVisible();
  await page.getByRole("link", {name:"Management", exact:true}).click();
  await page.getByLabel("Search reports").fill("Large pothole by the library");
  await page.getByRole("link", {name:/^Large pothole by the library/}).click();
  await page.getByLabel("Status", {exact:true}).selectOption("Resolved");
  await page.getByRole("button", {name:"Save update"}).click();
  await expect(page.getByText("Update saved.")).toBeVisible();
  await page.getByRole("link", {name:"My reports", exact:true}).click();
  await expect(page.getByRole("row", {name:/Large pothole by the library/})).toContainText("Resolved");
  await page.getByRole("link", {name:"Analytics", exact:true}).click();
  await expect(page.getByRole("heading", {name:"Civic analytics"})).toBeVisible();
  await expect(page.getByText("Resolution rate")).toBeVisible();
});

test("map and analytics reflect the demo reports", async ({ page }) => {
  await page.goto("/workspace/map");
  await expect(page.getByRole("heading", { name: "Issue map" })).toBeVisible();
  await expect(page.locator(".leaflet-interactive")).toHaveCount(12);
  await page.getByLabel("Map category").selectOption("Road damage");
  await expect(page.locator(".leaflet-interactive")).toHaveCount(2);
  await page.getByRole("link", { name: "Analytics", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Civic analytics" })).toBeVisible();
  await expect(page.locator(".metric-card").filter({ hasText: "Total reports" })).toContainText("12");
});
