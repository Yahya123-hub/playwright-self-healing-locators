import { test } from "@playwright/test";
import { smartClick, smartFill } from "../utils/smartlocator.js";

test("Login test with self-healing locators", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await smartFill(page, "usernameField", "standard_user");
  await smartFill(page, "passwordField", "secret_sauce");
  await smartClick(page, "loginButton");

  await page.waitForURL("**/inventory.html");
  console.log("✅ Login successful!");
});
