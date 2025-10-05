import { test, expect } from "@playwright/test";
import { smartClick } from "../utils/smartlocator.js";

test("Inventory page with self-healing locators", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();

  await expect(page.locator("[data-test='inventory-list']")).toBeVisible();
  console.log("✅ Inventory page loaded.");

  await smartClick(page, "firstAddToCartButton");

  await expect(page.locator("#remove-sauce-labs-backpack")).toBeVisible();
  console.log("✅ Item added to cart.");

  await smartClick(page, "removeButton");
  console.log("✅ Item removed.");
});
