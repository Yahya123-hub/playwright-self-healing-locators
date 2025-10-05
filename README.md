# 🧠 Playwright Self-Healing Locators

A demo project showing how **self-healing automation** can recover from broken locators in Playwright — without manual fixes.

---

## 💡 How It Works
Whenever a locator fails, the script:
1. Searches for alternate selectors automatically.
2. Updates the JSON locator store with the healed locator.
3. Reuses it in future runs — just like a smart recovery system!

---

## 🧰 Tech Stack
- **Playwright**
- **TypeScript**
- **Node.js (fs module)** for saving healed locators
- **Custom Locator Manager**

---

## 🚀 Run Locally
```bash
git clone https://github.com/<your-username>/playwright-self-healing-locators.git
cd playwright-self-healing-locators
npm install
npx playwright test
