import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { Page } from "@playwright/test";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const locatorPath = path.join(__dirname, "locatorStore.json");
let locatorStore = JSON.parse(fs.readFileSync(locatorPath, "utf-8"));
export async function smartClick(page: Page, elementName: string) {
  const locators = locatorStore[elementName];
  if (!locators) throw new Error(`No locator found for ${elementName}`);

  for (const selector of [locators.primary, ...locators.alternates]) {
    try {
      await page.locator(selector).click({ timeout: 2000 });
      console.log(`✅ Clicked ${elementName} using: ${selector}`);
      if (selector !== locators.primary) healLocator(elementName, selector);
      return;
    } catch (err) {}
  }
  throw new Error(`❌ Could not find working locator for ${elementName}`);
}

export async function smartFill(page: Page, elementName: string, value: string) {
  const locators = locatorStore[elementName];
  if (!locators) throw new Error(`No locator found for ${elementName}`);

  for (const selector of [locators.primary, ...locators.alternates]) {
    try {
      await page.locator(selector).fill(value, { timeout: 2000 });
      console.log(`✅ Filled ${elementName} using: ${selector}`);
      if (selector !== locators.primary) healLocator(elementName, selector);
      return;
    } catch (err) {}
  }
  throw new Error(`❌ Could not find working locator for ${elementName}`);
}

function healLocator(elementName: string, newLocator: string) {
  console.log(`🩹 Healing: Updating ${elementName} primary locator to ${newLocator}`);
  locatorStore[elementName].primary = newLocator;
  fs.writeFileSync(locatorPath, JSON.stringify(locatorStore, null, 2));
}


      //If the primary locator succeeds, logs success
      //If we had to use an alternate, calls heallocator:
      //which basically retries on alternate locators and 
      //updates the primary locator in json store