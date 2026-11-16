import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { loadScreenCatalog } from "../../../e2e/support/screen-catalog";

enum GuideLocale {
  Ar = "ar",
  En = "en",
}

const OUT = path.resolve("docs/user-guide/images");

async function useLocale(page: Page, locale: GuideLocale): Promise<void> {
  await page.evaluate((l) => window.localStorage.setItem("mezan.locale", l), locale);
}

async function signIn(page: Page): Promise<void> {
  // shortcut: demo personas carry no sign-in-email claim, so the company code is preset; a real cloud user types only email + password.
  await page.addInitScript(() => window.localStorage.setItem("mezan.tenantCode", "demo"));
  await page.goto("/");
  const wizard = page.getByRole("button", { name: "إلغاء والعودة لتسجيل الدخول" });
  const password = page.getByLabel("كلمة المرور", { exact: true });
  await expect(wizard.or(password).first()).toBeVisible({ timeout: 60_000 });
  if (await wizard.isVisible()) await wizard.click();
  await page.getByRole("textbox", { name: "البريد الإلكتروني" }).fill("nadia.shafik@cyag.example");
  await password.fill("Cyag@2026");
  await password.press("Enter");
  await page.locator("main").first().waitFor({ state: "visible", timeout: 60_000 });
}

async function settle(page: Page): Promise<void> {
  await page.waitForLoadState("networkidle").catch(() => undefined);
  await page.waitForTimeout(600);
}

test("capture every screen in Arabic and English", async ({ page }) => {
  const only = process.env.GUIDE_SCREENS?.split(",");
  const screens = loadScreenCatalog().filter((s) => s.routed && !s.path.includes(":") && !s.path.includes("{") && (!only || only.includes(s.key)));
  const index: Record<string, { path: string; group: string | null; label: string | null }> = {};

  await page.goto("/");
  for (const locale of Object.values(GuideLocale)) {
    await useLocale(page, locale);
    await page.reload();
    await settle(page);
    mkdirSync(path.join(OUT, locale, "screens"), { recursive: true });
    await page.screenshot({ path: path.join(OUT, locale, "screens", "login.jpg"), type: "jpeg", quality: 72 });
  }

  await useLocale(page, GuideLocale.Ar);
  await signIn(page);

  for (const locale of Object.values(GuideLocale)) {
    await useLocale(page, locale);
    for (const screen of screens) {
      index[screen.key] = { path: screen.path, group: screen.group, label: screen.label };
      await page.goto(screen.path);
      await page.locator("main").first().waitFor({ state: "visible" }).catch(() => undefined);
      await settle(page);
      await page.screenshot({ path: path.join(OUT, locale, "screens", `${screen.key}.jpg`), type: "jpeg", quality: 72 });
    }
  }
  if (!only) writeFileSync(path.join(OUT, "screens.json"), JSON.stringify(index, null, 2));
});
