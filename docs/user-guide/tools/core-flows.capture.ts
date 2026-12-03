import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { expect, test, type Locator, type Page, type TestInfo } from "@playwright/test";

enum Locale {
  Ar = "ar",
  En = "en",
}

enum Persona {
  Accountant = "mona.abdelrahman",
  Admin = "nadia.shafik",
  FinanceManager = "tarek.mansour",
}

enum Flow {
  SignIn = "signin",
  Tour = "tour",
  CustomerNew = "customer-new",
  SalesInvoice = "sales-invoice",
  Collect = "collect",
  SalesReturn = "sales-return",
  SupplierNew = "supplier-new",
  PurchaseInvoice = "purchase-invoice",
  PaySupplier = "pay-supplier",
  Expense = "expense",
  Transfer = "transfer",
  Cheque = "cheque",
  Journal = "journal",
  Reports = "reports",
  BankRec = "bank-rec",
  PhysicalCount = "physical-count",
  ClosePeriod = "close-period",
}

const OUT = path.resolve("docs/user-guide/images");
const DEMO_PASSWORD = "Cyag@2026";
const MARK = "#e11d48";

interface StepRecord {
  readonly n: number;
  readonly file: string;
  readonly persona: string;
  readonly note: string;
  readonly target: string;
  readonly url: string;
}

const escapeRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const bi = (ar: string, en: string): RegExp => new RegExp(`^\\s*(?:${escapeRe(ar)}|${escapeRe(en)})\\s*$`);
const biStart = (ar: string, en: string): RegExp => new RegExp(`^\\s*(?:${escapeRe(ar)}|${escapeRe(en)})`);
const biPart = (ar: string, en: string): RegExp => new RegExp(`(?:${escapeRe(ar)}|${escapeRe(en)})`);

class Guide {
  private n = 0;
  private readonly records: StepRecord[] = [];
  readonly dir: string;

  constructor(
    readonly page: Page,
    readonly flow: Flow,
    readonly locale: Locale,
    public persona: string,
  ) {
    this.dir = path.join(OUT, locale, "steps");
    mkdirSync(this.dir, { recursive: true });
    for (const f of readdirSync(this.dir)) if (f.startsWith(`${flow}-`)) rmSync(path.join(this.dir, f));
  }

  pick<T>(ar: T, en: T): T {
    return this.locale === Locale.Ar ? ar : en;
  }

  async shot(targets: Locator | readonly Locator[] | null, note: string): Promise<void> {
    this.n += 1;
    const list = targets === null ? [] : Array.isArray(targets) ? (targets as Locator[]) : [targets as Locator];
    const boxes: { x: number; y: number; width: number; height: number }[] = [];
    for (const t of list) {
      await t.scrollIntoViewIfNeeded().catch(async () => {
        await this.page.waitForTimeout(800);
        await t.scrollIntoViewIfNeeded();
      });
    }
    // Measure only after every scroll: scrolling a later target moves the earlier ones.
    if (list.length > 1) await list[0]?.scrollIntoViewIfNeeded().catch(() => undefined);
    for (const t of list) {
      const box = await t.boundingBox();
      if (box) boxes.push(box);
    }
    if (list.length > 0 && boxes.length === 0) throw new Error(`step ${this.n} (${note}): target has no box`);
    await this.page.evaluate(
      ({ boxes, n, color }) => {
        const layer = document.createElement("div");
        layer.id = "guide-marks";
        layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647";
        for (const b of boxes) {
          const r = document.createElement("div");
          r.style.cssText = `position:fixed;left:${b.x - 5}px;top:${b.y - 5}px;width:${b.width + 10}px;height:${b.height + 10}px;border:4px solid ${color};border-radius:8px;box-sizing:border-box`;
          layer.appendChild(r);
        }
        const first = boxes[0];
        if (first) {
          const badge = document.createElement("div");
          const left = Math.min(Math.max(first.x - 18, 2), window.innerWidth - 36);
          const top = Math.min(Math.max(first.y - 18, 2), window.innerHeight - 36);
          badge.textContent = String(n);
          badge.style.cssText = `position:fixed;left:${left}px;top:${top}px;width:30px;height:30px;border-radius:50%;background:${color};color:#fff;font:700 16px/30px system-ui,sans-serif;text-align:center;box-shadow:0 1px 4px rgba(0,0,0,.4)`;
          layer.appendChild(badge);
        }
        document.body.appendChild(layer);
      },
      { boxes, n: this.n, color: MARK },
    );
    const file = `${this.flow}-${String(this.n).padStart(2, "0")}.jpg`;
    await this.page.screenshot({ path: path.join(this.dir, file), type: "jpeg", quality: 72 });
    await this.page.evaluate(() => document.getElementById("guide-marks")?.remove());
    const labels: string[] = [];
    for (const t of list) labels.push(((await t.ariaSnapshot().catch(() => "")) || (await t.innerText().catch(() => ""))).split("\n")[0] ?? "");
    const target = labels.join(" ¦ ").slice(0, 900);
    this.records.push({ n: this.n, file, persona: this.persona, note, target, url: new URL(this.page.url()).pathname });
  }

  save(): void {
    writeFileSync(path.join(this.dir, `${this.flow}.json`), JSON.stringify(this.records, null, 1));
  }
}

async function openApp(page: Page, locale: Locale): Promise<void> {
  await page.addInitScript((l) => {
    window.localStorage.setItem("mezan.tenantCode", "demo");
    window.localStorage.setItem("mezan.locale", l);
  }, locale);
  await page.goto("/");
  await waitForLogin(page);
}

async function waitForLogin(page: Page): Promise<void> {
  const wizard = page.getByRole("button", { name: bi("إلغاء والعودة لتسجيل الدخول", "Cancel and go back to sign-in") });
  const password = page.locator('input[type="password"], input[autocomplete="current-password"]').first();
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    if (await password.isVisible().catch(() => false)) return;
    if (await wizard.isVisible().catch(() => false)) await wizard.click().catch(() => undefined);
    await page.waitForTimeout(250);
  }
  throw new Error("login screen never appeared");
}

const emailBox = (page: Page): Locator => page.getByRole("textbox", { name: bi("البريد الإلكتروني", "Email") });
const passwordBox = (page: Page): Locator => page.getByLabel(bi("كلمة المرور", "Password"), { exact: true });
const signInButton = (page: Page): Locator => page.getByRole("button", { name: bi("دخول", "Sign in") });
const navRail = (page: Page): Locator => page.getByRole("navigation", { name: bi("التنقل بين مساحات العمل", "Workspace navigation") });

const someoneElse = (page: Page): Locator => page.getByRole("button", { name: bi("آخر", "Someone else") });

async function signIn(page: Page, email: string, password = DEMO_PASSWORD): Promise<void> {
  if (!(await emailBox(page).isVisible().catch(() => false))) await someoneElse(page).click();
  await emailBox(page).fill(email);
  await passwordBox(page).fill(password);
  await passwordBox(page).press("Enter");
  await page.locator("main").first().waitFor({ state: "visible", timeout: 60_000 });
  await page.waitForLoadState("networkidle").catch(() => undefined);
}

async function startAs(page: Page, locale: Locale, persona: Persona): Promise<void> {
  await openApp(page, locale);
  await signIn(page, `${persona}@cyag.example`);
}

async function settle(page: Page): Promise<void> {
  await page.waitForLoadState("networkidle").catch(() => undefined);
  await page.waitForTimeout(400);
}

async function dumpOnFailure(page: Page, testInfo: TestInfo): Promise<void> {
  if (testInfo.status === testInfo.expectedStatus) return;
  const snap = await page.locator("body").ariaSnapshot().catch((e: unknown) => String(e));
  writeFileSync(testInfo.outputPath("aria.yml"), snap);
  await page.screenshot({ path: testInfo.outputPath("fail.png") }).catch(() => undefined);
}

async function signInFlow(g: Guide): Promise<void> {
  const { page } = g;
  const local = `${Persona.Accountant}@cyag.example`;
  await openApp(page, g.locale);
  await g.shot(emailBox(page), "type your work email");
  await emailBox(page).fill(local);
  await g.shot(passwordBox(page), "type your password");
  await passwordBox(page).fill("Wrong-pass-1");
  const eye = page.getByRole("button", { name: bi("إظهار كلمة المرور", "Show password") });
  await g.shot(eye, "eye button shows what you typed");
  await eye.click();
  await g.shot(passwordBox(page), "password now visible");
  await page.getByRole("button", { name: bi("إخفاء كلمة المرور", "Hide password") }).click();
  await g.shot(signInButton(page), "click sign in");
  await signInButton(page).click();
  const wrong = page.getByText(bi("البريد الإلكتروني أو كلمة المرور غير صحيحة.", "The email or password is incorrect."));
  await expect(wrong).toBeVisible();
  await g.shot(wrong, "wrong password message");
  const forgot = page.getByRole("button", { name: bi("نسيت كلمة المرور؟", "Forgot your password?") }).or(page.getByRole("link", { name: bi("نسيت كلمة المرور؟", "Forgot your password?") }));
  await g.shot(forgot, "forgot your password link");
  await forgot.click();
  const sendLink = page.getByRole("button", { name: bi("إرسال الرابط", "Send the link") }).or(page.getByText(bi("اطلب من مدير النظام إعادة تعيين كلمة المرور.", "Ask your system administrator to reset your password.")));
  await expect(sendLink.first()).toBeVisible();
  await g.shot(sendLink.first(), "forgot password screen");
  await page.getByRole("button", { name: biPart("العودة إلى تسجيل الدخول", "Back to sign-in") }).or(page.getByRole("link", { name: biPart("العودة إلى تسجيل الدخول", "Back to sign-in") })).first().click();
  await waitForLogin(page);
  await emailBox(page).fill(local);
  await passwordBox(page).fill(DEMO_PASSWORD);
  await expect(signInButton(page)).toBeEnabled();
  await g.shot(signInButton(page), "sign in with the right password");
  await signInButton(page).click();
  const greeting = page.getByRole("heading", { level: 1 });
  await expect(greeting).toBeVisible({ timeout: 60_000 });
  await settle(page);
  await g.shot(greeting, "dashboard after sign-in");
  const signOut = navRail(page).getByRole("button", { name: bi("تسجيل الخروج", "Sign out") });
  await g.shot(signOut, "sign out");
  await signOut.click();
  await waitForLogin(page);
  const who = page.getByRole("radiogroup", { name: bi("مَن يعمل الآن؟", "Who is working now?") });
  await g.shot(who, "next time: the screen remembers who worked here");
  await g.shot(someoneElse(page), "a different person clicks Someone else");

  g.persona = Persona.Admin;
  await signIn(page, `${Persona.Admin}@cyag.example`);
  await page.goto("/setup/users");
  await settle(page);
  const addUser = page.getByRole("button", { name: bi("إضافة مستخدم", "Add a user") }).first();
  await g.shot(addUser, "admin: add a user");
  await addUser.click();
  const form = page.getByRole("dialog", { name: bi("إضافة مستخدم", "Add a user") });
  await expect(form).toBeVisible();
  const newEmail = g.pick("sara.fathy@cyag.example", "sara.wagdy@cyag.example");
  await form.getByLabel(bi("الاسم بالعربية", "Name in Arabic")).fill(g.pick("سارة فتحي", "سارة وجدي"));
  await form.getByRole("textbox", { name: biStart("البريد الإلكتروني *", "Email *") }).fill(newEmail);
  const role = form.getByLabel(bi("الدور *", "Role *"));
  await role.click();
  await page.getByRole("option", { name: /ACCOUNTANT$/ }).first().click();
  await form.getByRole("checkbox", { name: /الفرع الرئيسي|main|head/i }).first().check();
  const saveUser = form.getByRole("button", { name: bi("حفظ المستخدم", "Save the user") });
  await g.shot([form.getByRole("textbox", { name: biStart("البريد الإلكتروني *", "Email *") }), saveUser], "fill name, email, role; leave password empty");
  await saveUser.click();
  const tempDialog = page.getByRole("dialog").filter({ hasText: biPart("كلمة المرور المؤقتة", "Temporary password") }).last();
  await expect(tempDialog).toBeVisible();
  const temp = (await tempDialog.locator("code, .mz-num, [dir=ltr]").filter({ hasText: /^\S{8,}$/ }).first().innerText()).trim();
  expect(temp.length).toBeGreaterThanOrEqual(8);
  await g.shot(tempDialog, "the system shows a one-time temporary password: hand it to the new user");
  await tempDialog.getByRole("button", { name: bi("تم، إخفاء كلمة المرور", "Done, hide the password") }).click();
  await navRail(page).getByRole("button", { name: bi("تسجيل الخروج", "Sign out") }).click();
  await waitForLogin(page);

  g.persona = "new user (Accountant role)";
  if (!(await emailBox(page).isVisible().catch(() => false))) await someoneElse(page).click();
  await emailBox(page).fill(newEmail);
  await passwordBox(page).fill(temp);
  await passwordBox(page).press("Enter");
  const change = page.getByRole("heading", { name: bi("غيّر كلمة المرور المؤقتة", "Change your temporary password") });
  await expect(change).toBeVisible();
  await g.shot(change, "first sign-in: change the temporary password");
  const newPass = g.pick("Sara-2026-pass", "Sara-2026-word");
  await page.getByLabel(bi("كلمة المرور المؤقتة", "Temporary password")).fill(temp);
  await page.getByLabel(bi("كلمة المرور الجديدة", "New password")).fill(newPass);
  await page.getByLabel(bi("تأكيد كلمة المرور الجديدة", "Confirm the new password")).fill(newPass);
  const saveContinue = page.getByRole("button", { name: bi("حفظ والمتابعة", "Save and continue") });
  await g.shot(saveContinue, "type the temporary one, then the new one twice; save and continue");
  await saveContinue.click();
  const home = page.getByRole("heading", { level: 1 });
  await expect(home).toBeVisible({ timeout: 60_000 });
  await expect(change).toBeHidden();
  await settle(page);
  await g.shot(home, "the new user is in");
}

const workspaceBar = (page: Page): Locator => page.getByRole("navigation", { name: biStart("شاشات مساحة العمل", "Workspace screens") });

async function openScreen(g: Guide, workspace: readonly [string, string], screen: readonly [string, string], section?: readonly [string, string]): Promise<void> {
  const { page } = g;
  const ws = navRail(page).getByRole("button", { name: bi(...workspace) });
  await g.shot(ws, `open workspace ${workspace[1]}`);
  await ws.click();
  const bar = page.getByRole("navigation", { name: new RegExp(`^(?:شاشات مساحة العمل|Workspace screens).*(?:${escapeRe(workspace[0])}|${escapeRe(workspace[1])})$`) });
  await expect(bar).toBeVisible();
  const direct = bar.getByRole("button", { name: bi(...screen) });
  if (await direct.isVisible().catch(() => false)) {
    await g.shot(direct, `open ${screen[1]}`);
    await direct.click();
  } else {
    if (!section) throw new Error(`${screen[1]} is not a tab and no section given`);
    const menu = bar.getByRole("button", { name: bi(...section) });
    await g.shot(menu, `open the ${section[1]} menu`);
    await menu.click();
    const item = page.getByRole("menuitem", { name: bi(...screen) }).or(page.getByRole("link", { name: bi(...screen) })).first();
    await g.shot(item, `choose ${screen[1]}`);
    await item.click();
  }
  await settle(page);
}

const WS_SELL = ["البيع والتحصيل", "Selling & collecting"] as const;
const WS_BUY = ["الشراء والتوريد", "Buying & supply"] as const;
const WS_TREASURY = ["الخزينة", "Treasury"] as const;
const WS_MONEY = ["المالية والإقفال", "Finance & closing"] as const;
const WS_STOCK = ["المخزون", "Stock"] as const;

async function tourFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Accountant);
  await settle(page);
  const rail = navRail(page);
  await g.shot(rail.getByRole("list").first(), "the workspace column");
  const money = rail.getByRole("button", { name: bi(...WS_MONEY) });
  await g.shot(money, "click a workspace");
  await money.click();
  await settle(page);
  await g.shot(workspaceBar(page), "its screens appear as tabs along the top");
  const reports = workspaceBar(page).getByRole("button", { name: bi("القوائم والتقارير", "Statements & reports") });
  await reports.click();
  const menu = page.getByRole("menu").first();
  await expect(menu).toBeVisible();
  await g.shot(menu, "a tab with an arrow opens a menu");
  await page.keyboard.press("Escape");
  const search = rail.getByRole("button", { name: biStart("بحث وأوامر", "Search") });
  await g.shot(search, "search button (or Ctrl+K / Cmd+K)");
  await page.keyboard.press("ControlOrMeta+k");
  const box = page.getByPlaceholder(biStart("ابحث أو نفّذ أمراً", "Search or run a command"));
  await expect(box).toBeVisible();
  await box.fill(g.pick("ميزان المراجعة", "Trial balance"));
  await page.waitForTimeout(300);
  await g.shot(box, "type what you want and press Enter");
  await page.keyboard.press("Escape");
  const lang = rail.getByRole("button", { name: bi("التبديل إلى الإنجليزية", "التبديل إلى العربية") }).or(rail.getByRole("button", { name: /Switch to Arabic|English|العربية/ })).first();
  await g.shot(lang, "language button");
  await g.shot([rail.getByRole("combobox").nth(0), rail.getByRole("combobox").nth(1)], "branch and warehouse you are working in");
  const inbox = rail.getByRole("button", { name: biStart("صندوق الوارد", "Inbox") });
  await g.shot(inbox, "notifications (inbox)");
  await inbox.click();
  await settle(page);
  await g.shot(page.getByRole("heading", { level: 1 }), "the notifications page");
  const me = rail.getByRole("button", { name: bi("منى عبد الرحمن", "Mona Abdelrahman") });
  await g.shot(me, "your name: opens your profile");
  await me.click();
  await settle(page);
  await g.shot(page.getByRole("heading", { level: 1 }), "your profile page");
  await g.shot(rail.getByRole("button", { name: bi("كل الشاشات", "All screens") }), "every screen in one list");
  await g.shot(rail.getByRole("button", { name: bi("تسجيل الخروج", "Sign out") }), "sign out");
}

const textField = (scope: Page | Locator, ar: string, en: string): Locator =>
  scope.getByLabel(bi(ar, en)).or(scope.locator(`label:text-is(${JSON.stringify(ar)}) + input, label:text-is(${JSON.stringify(en)}) + input`)).first();

function saveVerify(g: Guide): void {
  writeFileSync(path.join(g.dir, "verify.json"), JSON.stringify(shared[g.locale], null, 1));
}

const shared: Record<string, Record<string, string>> = { ar: {}, en: {} };

async function customerFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Admin);
  await openScreen(g, WS_SELL, ["العملاء", "Customers"], ["العملاء والفرص", "Customers & opportunities"]);
  const add = page.getByRole("button", { name: bi("إضافة عميل", "Add customer") }).first();
  await g.shot(add, "add customer");
  await add.click();
  const form = page.getByRole("dialog", { name: bi("إضافة عميل", "Add customer") });
  await expect(form).toBeVisible();
  const name = g.pick("مكتبة الشروق للأدوات المكتبية", "Sunrise Stationery");
  shared[g.locale].customer = name;
  await textField(form, "اسم العميل *", "Customer name *").fill(name);
  await textField(form, "الهاتف", "Phone").fill("01001234567");
  await textField(form, "شروط الدفع (أيام)", "Payment terms (days)").fill("30");
  await g.shot(textField(form, "اسم العميل *", "Customer name *"), "type the customer name (the only required box)");
  const save = form.getByRole("button", { name: bi("إضافة عميل", "Add customer") });
  await g.shot(save, "save");
  await save.click();
  await expect(form).toBeHidden();
  await page.getByPlaceholder(biStart("بحث بالاسم", "Search by name")).fill(name);
  const row = page.locator("table tbody tr").filter({ hasText: name });
  await expect(row).toHaveCount(1);
  await g.shot(row, "the new customer is in the list");
}

async function pickEntity(page: Page, scope: Page | Locator, label: RegExp, query: string): Promise<void> {
  const input = scope.getByLabel(label);
  await input.click();
  await input.fill(query);
  await page.getByRole("button", { name: new RegExp(escapeRe(query)) }).first().click();
}

async function pickOption(page: Page, text: string): Promise<void> {
  const re = new RegExp(escapeRe(text));
  await page.getByRole("option", { name: re }).or(page.getByRole("button", { name: re })).first().click();
}

const ITEM = ["أرز مصري 1 كجم", "أرز مصري"] as const;

async function salesInvoiceFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Admin);
  await openScreen(g, WS_SELL, ["فواتير المبيعات", "Sales invoices"], ["الشغل اليومي", "Daily work"]);
  const add = page.getByRole("button", { name: biStart("فاتورة جديدة", "New invoice") }).first();
  await g.shot(add, "new invoice");
  await add.click();
  const cont = page.getByRole("button", { name: bi("متابعة", "Continue") });
  await g.shot(cont, "keep 'create new invoice' and continue");
  await cont.click();
  const customer = shared[g.locale].customer ?? "شركة الأمل للتجارة";
  const custBox = page.getByRole("combobox", { name: bi("العميل *", "Customer *") });
  await custBox.click();
  await custBox.fill(customer.slice(0, 12));
  await g.shot(custBox, "type part of the customer name");
  await pickOption(page, customer);
  const itemBox = page.getByRole("combobox", { name: bi("الصنف — سطر 1", "Item — line 1") });
  await itemBox.click();
  await itemBox.fill(ITEM[1]);
  await g.shot(itemBox, "type the item name, pick it from the list");
  await pickOption(page, ITEM[0]);
  const qty = page.getByLabel(bi("الكمية للسطر 1", "Quantity for line 1"));
  await qty.fill("3");
  await qty.press("Tab");
  const price = page.getByLabel(bi("السعر للسطر 1", "Price for line 1"));
  const vat = page.getByRole("combobox", { name: bi("الضريبة", "Tax rate") }).first();
  await g.shot([qty, price, vat], "quantity, price (comes from the item) and VAT 14%");
  const draft = page.getByRole("button", { name: bi("حفظ كمسودة", "Save as draft") });
  await g.shot(draft, "save as draft (nothing is posted yet)");
  await draft.click();
  await expect(page.getByRole("heading", { name: bi("فواتير المبيعات", "Sales invoices") })).toBeVisible();
  await page.getByPlaceholder(biStart("بحث برقم الفاتورة", "Search by invoice")).fill(customer);
  const row = page.locator("table tbody tr").filter({ hasText: customer }).first();
  await expect(row).toBeVisible();
  await g.shot(row, "the draft in the list");
  await row.click();
  const confirm = page.getByRole("button", { name: bi("تأكيد الفاتورة", "Confirm invoice") });
  await expect(confirm).toBeVisible();
  await g.shot(confirm, "open it and confirm");
  await confirm.click();
  const dlg = page.getByRole("dialog");
  if (await dlg.isVisible().catch(() => false)) {
    const ok = dlg.getByRole("button", { name: bi("تأكيد الفاتورة", "Confirm invoice") });
    await g.shot(ok, "confirm again in the dialog");
    await ok.click();
  }
  const heading = page.getByRole("heading", { name: /^INV-\d+/ });
  await expect(heading).toBeVisible();
  shared[g.locale].invoice = (await heading.innerText()).trim();
  const status = page.getByText(bi("مؤكد", "Confirmed")).first();
  await expect(status).toBeVisible();
  await g.shot([heading, status], "it now has a number and status Confirmed");
  const gl = page.getByRole("tab", { name: bi("القيود المحاسبية", "Journal entries") });
  await gl.click();
  await g.shot(gl, "the accounting entry it posted");
  const print = page.getByRole("button", { name: bi("طباعة", "Print") }).first();
  await g.shot(print, "print");
  await print.click();
  await settle(page);
  await g.shot(page.getByRole("button", { name: bi("طباعة", "Print") }).first(), "print preview: click Print again to send it to the printer");
}

async function openInvoice(g: Guide): Promise<void> {
  const { page } = g;
  const inv = shared[g.locale].invoice;
  if (!inv) throw new Error("run sales-invoice first");
  await page.getByPlaceholder(biStart("بحث برقم الفاتورة", "Search by invoice")).fill(inv);
  const row = page.locator("table tbody tr").filter({ hasText: inv });
  await expect(row).toHaveCount(1);
  await settle(page);
  await g.shot(row, `find invoice ${inv} and open it`);
  await row.click();
  await expect(page.getByRole("heading", { name: inv })).toBeVisible();
}

const voucherAmount = (page: Page): Locator => page.getByRole("textbox", { name: bi("المبلغ", "Amount") });

async function collectFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Admin);
  await openScreen(g, WS_SELL, ["فواتير المبيعات", "Sales invoices"], ["الشغل اليومي", "Daily work"]);
  await openInvoice(g);
  const tab = page.getByRole("tab", { name: bi("المدفوعات", "Payments") });
  await g.shot(tab, "way 1: the invoice's Payments tab");
  await tab.click();
  const amount = page.getByLabel(bi("قيمة الدفعة", "Payment amount"));
  await amount.fill("50");
  const till = page.getByRole("combobox", { name: bi("الخزينة المستلمة", "Received into") });
  await g.shot([amount, till], "amount received and the cash box it went into");
  const pay = page.getByRole("button", { name: bi("تحصيل دفعة", "Record payment") });
  await g.shot(pay, "record the payment");
  await pay.click();
  const part = page.getByText(bi("مدفوع جزئياً", "Part paid")).first();
  await expect(part).toBeVisible();
  await g.shot(part, "status is now Part paid");
  const remaining = /(?:الرصيد المتبقي|Remaining balance)\s*([\d,]+\.\d+)/.exec(await page.locator("main").innerText())?.[1]?.replace(/,/g, "");
  if (!remaining) throw new Error("remaining balance not found");
  shared[g.locale].remaining = remaining;

  await openScreen(g, WS_TREASURY, ["السندات النقدية", "Cash vouchers"], ["الشغل اليومي", "Daily work"]);
  const add = page.getByRole("button", { name: bi("سند جديد", "New voucher") }).first();
  await g.shot(add, "way 2: a receipt voucher - new voucher");
  await add.click();
  const card = page.getByRole("button", { name: biPart("تحصيل من عميل", "Collect from customer") }).first();
  await g.shot(card, "choose Collect from customer");
  await card.click();
  await voucherAmount(page).fill(shared[g.locale].remaining);
  await voucherAmount(page).press("Tab");
  const cust = page.getByRole("combobox", { name: bi("ابحث عن عميل…", "Search for a customer…") });
  await cust.click();
  await cust.fill(shared[g.locale].customer.slice(0, 12));
  await pickOption(page, shared[g.locale].customer);
  await g.shot([voucherAmount(page), cust], "amount and customer");
  const create = page.getByRole("button", { name: bi("إنشاء وتأكيد", "Create and confirm") });
  await g.shot(create, "create and confirm");
  await create.click();
  await settle(page);
  const vrow = page.locator("table tbody tr").filter({ hasText: shared[g.locale].customer }).first();
  await expect(vrow).toBeVisible();
  await g.shot(vrow, "the voucher is posted but not yet linked to an invoice; open it");
  await vrow.click();
  const alloc = page.getByRole("tab", { name: biStart("تخصيص على الفواتير", "Invoice allocations") });
  await alloc.click();
  const invSel = page.getByRole("combobox", { name: bi("الفاتورة", "Invoice") });
  await invSel.click();
  await pickOption(page, shared[g.locale].invoice);
  const allocAmount = page.getByRole("textbox", { name: bi("مبلغ التخصيص", "Amount to allocate") });
  await allocAmount.fill(shared[g.locale].remaining);
  await allocAmount.press("Tab");
  const allocate = page.getByRole("button", { name: bi("تخصيص", "Allocate") });
  await g.shot([invSel, allocAmount, allocate], "pick the invoice, type the amount, allocate");
  await allocate.click();
  const allocated = page.getByRole("tabpanel").locator("table tbody tr").filter({ hasText: shared[g.locale].invoice });
  await expect(allocated).toBeVisible();
  await g.shot(allocated, "the amount is now linked to the invoice");
  await openScreen(g, WS_SELL, ["فواتير المبيعات", "Sales invoices"], ["الشغل اليومي", "Daily work"]);
  await openInvoice(g);
  await page.reload();
  await settle(page);
  const paid = page.getByText(bi("مدفوع", "Paid")).first();
  await expect(paid).toBeVisible();
  await g.shot(paid, "the invoice is now Paid");
}

async function salesReturnFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Admin);
  await openScreen(g, WS_SELL, ["مرتجعات المبيعات", "Sales returns"], ["الشغل اليومي", "Daily work"]);
  const add = page.getByRole("button", { name: bi("مرتجع جديد", "New return") }).first();
  await g.shot(add, "new return");
  await add.click();
  const src = page.getByRole("combobox", { name: bi("فاتورة المصدر *", "Source invoice *") });
  await src.click();
  await src.fill(shared[g.locale].invoice).catch(() => undefined);
  await pickOption(page, shared[g.locale].invoice);
  const wh = page.getByRole("combobox", { name: bi("المستودع *", "Warehouse *") });
  await g.shot([src, wh], "pick the invoice the goods came from, and the warehouse they go back to");
  const reason = page.getByRole("combobox", { name: bi("سبب الإرجاع *", "Reason for return *") });
  await g.shot(reason, "why are they returned");
  const qty = page.getByRole("spinbutton", { name: bi("الكمية", "Quantity") }).first();
  await qty.fill("1");
  await g.shot([page.getByRole("combobox", { name: bi("الصنف", "Item") }).first(), qty], "the invoice lines are filled in: set how many come back");
  const save = page.getByRole("button", { name: bi("حفظ وتأكيد", "Save and confirm") });
  await g.shot(save, "save and confirm");
  await save.click();
  await settle(page);
  const retRow = page.locator("table tbody tr").filter({ hasText: shared[g.locale].customer }).filter({ hasText: shared[g.locale].invoice });
  await expect(retRow).toHaveCount(1);
  const status = retRow.getByText(bi("مؤكد", "Confirmed"));
  await expect(status).toBeVisible();
  shared[g.locale].returnRow = (await retRow.innerText()).replace(/\s+/g, " ");
  await g.shot([retRow, status], "the return is in the list, status Confirmed");
}

async function supplierFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Admin);
  await openScreen(g, WS_BUY, ["الموردون", "Suppliers"], ["الموردون", "Suppliers"]);
  const add = page.getByRole("button", { name: bi("إضافة مورد", "Add supplier") }).first();
  await g.shot(add, "add supplier");
  await add.click();
  const form = page.getByRole("dialog").last();
  await expect(form).toBeVisible();
  const name = g.pick("مطبعة النيل للورق", "Nile Paper Mill");
  shared[g.locale].supplier = name;
  await textField(form, "اسم المورد *", "Supplier name *").fill(name);
  await textField(form, "الهاتف", "Phone").fill("01112223334");
  await g.shot(textField(form, "اسم المورد *", "Supplier name *"), "type the supplier name");
  const save = form.getByRole("button", { name: bi("إضافة مورد", "Add supplier") }).or(form.getByRole("button", { name: bi("حفظ", "Save") })).first();
  await g.shot(save, "save");
  await save.click();
  await expect(form).toBeHidden();
  await settle(page);
  const row = page.locator("table tbody tr").filter({ hasText: name });
  await page.getByPlaceholder(biStart("ابحث باسم المورد", "Search by supplier")).fill(name).catch(() => undefined);
  await expect(row).toHaveCount(1);
  await g.shot(row, "the new supplier is in the list");
}

async function purchaseInvoiceFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Admin);
  await openScreen(g, WS_BUY, ["فواتير المشتريات", "Purchase invoices"], ["الشغل اليومي", "Daily work"]);
  const add = page.getByRole("button", { name: bi("فاتورة مشتريات جديدة", "New purchase invoice") }).first();
  await g.shot(add, "new purchase invoice");
  await add.click();
  const cont = page.getByRole("button", { name: bi("متابعة", "Continue") });
  await g.shot([page.getByRole("button", { name: biStart("إنشاء فاتورة جديدة", "Create a new invoice") }), cont], "type it in by hand, continue");
  await cont.click();
  const sup = page.getByRole("combobox", { name: bi("المورد *", "Supplier *") });
  await sup.click();
  await sup.fill(shared[g.locale].supplier.slice(0, 10)).catch(() => undefined);
  await pickOption(page, shared[g.locale].supplier);
  await g.shot(sup, "pick the supplier");
  const kind = page.getByRole("radio", { name: bi("مخزني", "Stock") });
  const item = page.getByRole("combobox", { name: bi("الصنف", "Item") });
  await item.click();
  await item.fill(ITEM[1]).catch(() => undefined);
  await pickOption(page, ITEM[0]);
  const qty = page.getByRole("textbox", { name: bi("الكمية", "Quantity") });
  await qty.fill("20");
  const cost = page.getByRole("textbox", { name: bi("التكلفة", "Cost") });
  await expect(cost).not.toHaveValue(/^0(\.0+)?$/);
  shared[g.locale].prefilledCost = await cost.inputValue();
  await cost.fill("");
  await cost.fill("30");
  await cost.press("Tab");
  const tax = page.getByRole("combobox", { name: bi("الضريبة", "Tax rate") });
  await g.shot([kind, item, qty, cost, tax], "a stock line: item, quantity, unit cost, VAT 14%");
  const ref = page.getByRole("textbox", { name: bi("رقم فاتورة المورد", "Supplier's invoice number") });
  await ref.fill(g.pick("F-1187", "F-1188"));
  await g.shot(ref, "the number printed on the supplier's paper invoice");
  await expect(page.getByText(/^(?:0\.00|0)\s*ج\.م$|^EGP\s*0\.00$/).first()).toBeHidden();
  const draft = page.getByRole("button", { name: bi("حفظ مسودة", "Save draft") });
  await g.shot(draft, "save draft");
  await draft.click();
  await settle(page);
  const row = page.locator("table tbody tr").filter({ hasText: shared[g.locale].supplier }).first();
  await expect(row).toBeVisible();
  await g.shot(row, "the draft is in the list: open it");
  await row.click();
  const heading = page.getByRole("heading", { name: /PI-\d+/ });
  await expect(heading).toBeVisible();
  shared[g.locale].purchase = /PI-\d+/.exec(await heading.innerText())?.[0] ?? "";
  const confirm = page.getByRole("button", { name: bi("تأكيد الفاتورة", "Confirm invoice") });
  await g.shot(confirm, "confirm the invoice");
  await confirm.click();
  const dlg = page.getByRole("dialog");
  if (await dlg.isVisible().catch(() => false)) {
    const ok = dlg.getByRole("button").filter({ hasText: biPart("تأكيد", "Confirm") }).last();
    await g.shot(ok, "confirm again in the dialog");
    await ok.click();
  }
  const status = page.getByText(bi("مؤكد", "Confirmed")).first();
  await expect(status).toBeVisible();
  await g.shot([heading, status], "status Confirmed: stock went up and you now owe the supplier");
}

const treasuryCard = (page: Page, ar: string, en: string): Locator => page.getByRole("button", { name: biStart(ar, en) }).first();

async function newVoucher(g: Guide, ar: string, en: string): Promise<void> {
  const { page } = g;
  await openScreen(g, WS_TREASURY, ["السندات النقدية", "Cash vouchers"], ["الشغل اليومي", "Daily work"]);
  const add = page.getByRole("button", { name: bi("سند جديد", "New voucher") }).first();
  await g.shot(add, "new voucher");
  await add.click();
  const card = treasuryCard(page, ar, en);
  await g.shot(card, `choose ${en}`);
  await card.click();
  await expect(page.getByRole("heading", { name: bi(ar, en) })).toBeVisible();
}

async function createAndConfirm(g: Guide): Promise<void> {
  const { page } = g;
  const create = page.getByRole("button", { name: bi("إنشاء وتأكيد", "Create and confirm") });
  await expect(create).toBeEnabled();
  await g.shot(create, "create and confirm");
  await create.click();
  await expect(page.getByRole("heading", { name: bi("السندات النقدية", "Cash vouchers") })).toBeVisible();
  await settle(page);
}

async function openFirstVoucher(g: Guide, note: string): Promise<void> {
  const { page } = g;
  const row = page.locator("table tbody tr").first();
  await g.shot(row, note);
  await row.click();
  await expect(page.getByRole("heading", { name: /^CV-\d+/ })).toBeVisible();
}

async function voucherNo(page: Page): Promise<string> {
  return /CV-\d+/.exec(await page.getByRole("heading", { name: /CV-\d+/ }).first().innerText())?.[0] ?? "";
}

async function showJournalFor(g: Guide, docNo: string, note: string): Promise<string> {
  const { page } = g;
  await openScreen(g, WS_MONEY, ["القيود المحاسبية", "Journal entries"], ["الشغل اليومي", "Daily work"]);
  const search = page.getByPlaceholder(bi("بحث برقم القيد...", "Search by entry number…"));
  await search.fill(docNo);
  const row = page.locator("table tbody tr").filter({ hasText: docNo }).first();
  await expect(row).toBeVisible();
  await g.shot(row, `in Journal entries, search ${docNo}`);
  await row.click();
  const lines = page.locator("main table").first();
  await expect(lines).toBeVisible();
  await settle(page);
  await g.shot(lines, note);
  return lines.innerText();
}

async function paySupplierFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Admin);
  await newVoucher(g, "دفع لمورد", "Pay supplier");
  await voucherAmount(page).fill("684");
  await voucherAmount(page).press("Tab");
  const sup = page.getByRole("combobox", { name: bi("ابحث عن مورّد…", "Search for a supplier…") });
  await sup.click();
  await sup.fill(shared[g.locale].supplier.slice(0, 10));
  await pickOption(page, shared[g.locale].supplier);
  const till = page.getByRole("combobox", { name: bi("حساب الخزينة *", "Treasury account *") });
  await g.shot([voucherAmount(page), till, sup], "full invoice amount, the cash box or bank it leaves from, the supplier");
  const wht = page.getByRole("spinbutton", { name: biStart("نسبة ضريبة الخصم", "Withholding rate") });
  await g.shot(wht, "withholding tax %: left empty, because the rate would be taken on the VAT too");
  await g.shot(page.getByRole("heading", { name: bi("تأثيرات هذا السند", "What this voucher does") }).locator(".."), "check what it will do");
  await createAndConfirm(g);
  await openFirstVoucher(g, "open the new voucher to link it to the invoice");
  await page.getByRole("tab", { name: biStart("تخصيص على الفواتير", "Invoice allocations") }).click();
  const invSel = page.getByRole("combobox", { name: bi("الفاتورة", "Invoice") });
  await invSel.click();
  await pickOption(page, shared[g.locale].purchase);
  const allocAmount = page.getByRole("textbox", { name: bi("مبلغ التخصيص", "Amount to allocate") });
  await allocAmount.fill("684");
  await allocAmount.press("Tab");
  const allocate = page.getByRole("button", { name: bi("تخصيص", "Allocate") });
  await g.shot([invSel, allocAmount, allocate], "pick the purchase invoice and allocate");
  await allocate.click();
  const allocated = page.getByRole("tabpanel").locator("table tbody tr").filter({ hasText: shared[g.locale].purchase });
  await expect(allocated).toBeVisible();
  await g.shot(allocated, "the payment is now linked to the invoice");
  const cv = await voucherNo(page);
  shared[g.locale].paymentGl = await showJournalFor(g, cv, "the entry: supplier debited, cash credited, the same amount");
  saveVerify(g);
}

async function expenseFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Admin);
  await newVoucher(g, "مصروف آخر", "Other expense");
  await voucherAmount(page).fill("150");
  await voucherAmount(page).press("Tab");
  const contra = page.getByRole("combobox", { name: bi("الحساب المقابل *", "Contra account *") });
  shared[g.locale].contraUntouched = await contra.innerText();
  const create = page.getByRole("button", { name: bi("إنشاء وتأكيد", "Create and confirm") });
  await expect(create).toBeEnabled();
  shared[g.locale].createEnabledUntouched = String(await create.isEnabled());
  await g.shot([contra, create], "WARNING: the contra account looks empty, yet Create and confirm is already active");
  await contra.click();
  const opt = page.getByRole("option", { name: /^5200/ }).first();
  await g.shot(opt, "always open it and choose the expense account yourself");
  await opt.click();
  await page.getByRole("textbox", { name: bi("ملاحظات", "Notes") }).fill(g.pick("أجرة نقل بضاعة", "Delivery charge"));
  await g.shot([voucherAmount(page), contra], "amount and the chosen expense account");
  await createAndConfirm(g);
  await openFirstVoucher(g, "open it to check");
  shared[g.locale].safeGl = await showJournalFor(g, await voucherNo(page), "the expense account was debited, the cash box credited");

  await newVoucher(g, "مصروف آخر", "Other expense");
  await voucherAmount(page).fill("1");
  await voucherAmount(page).press("Tab");
  await expect(create).toBeEnabled();
  await create.click();
  await expect(page.getByRole("heading", { name: bi("السندات النقدية", "Cash vouchers") })).toBeVisible();
  await settle(page);
  await page.locator("table tbody tr").first().click();
  await expect(page.getByRole("heading", { name: /CV-\d+/ })).toBeVisible();
  shared[g.locale].untouchedGl = await showJournalFor(g, await voucherNo(page), "what happens if you skip the contra account");
  expect(shared[g.locale].untouchedGl).toMatch(/^4900 /m);
  saveVerify(g);
}

async function transferFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Admin);
  await newVoucher(g, "تحويل بين الخزائن", "Transfer between treasuries");
  await voucherAmount(page).fill("5000");
  await voucherAmount(page).press("Tab");
  const from = page.getByRole("combobox", { name: bi("من الخزينة *", "From treasury *") });
  const to = page.getByRole("combobox", { name: bi("إلى الخزينة *", "To treasury *") });
  await from.click();
  await page.getByRole("option", { name: /CASH-001/ }).first().click();
  await to.click();
  await page.getByRole("option", { name: /BANK-001/ }).first().click();
  await g.shot([voucherAmount(page), from, to], "amount, from the cash box, to the bank");
  await createAndConfirm(g);
  await openFirstVoucher(g, "the transfer in the list");
  await showJournalFor(g, await voucherNo(page), "bank debited, cash box credited");
}

async function chequeFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Admin);
  await openScreen(g, WS_TREASURY, ["سجل الشيكات", "Cheque register"], ["الشغل اليومي", "Daily work"]);
  const add = page.getByRole("button", { name: bi("شيك جديد", "New cheque") }).first();
  await g.shot(add, "new cheque");
  await add.click();
  const incoming = page.getByRole("button", { name: biStart("واردة", "Incoming") });
  await g.shot(incoming, "a cheque you received from a customer");
  await incoming.click();
  const cust = page.getByRole("combobox", { name: bi("اختر العميل...", "Choose the customer…") });
  await cust.click();
  await cust.fill(shared[g.locale].customer?.slice(0, 12) ?? "شركة الأمل").catch(() => undefined);
  await pickOption(page, shared[g.locale].customer ?? "شركة الأمل للتجارة");
  const no = page.getByRole("textbox", { name: bi("رقم الشيك *", "Cheque number *") });
  const chequeNo = `${Date.now() % 1_000_000}${g.locale === Locale.Ar ? 1 : 2}`;
  await no.fill(chequeNo);
  const bank = page.getByRole("textbox", { name: bi("اسم البنك *", "Bank name *") });
  await bank.fill(g.pick("بنك مصر", "Banque Misr"));
  await voucherAmount(page).fill("1000");
  await voucherAmount(page).press("Tab");
  const due = page.getByRole("textbox", { name: bi("تاريخ الاستحقاق *", "Due date *") });
  const branch = page.getByRole("combobox", { name: bi("اختر الفرع...", "Choose the branch…") });
  await branch.click();
  await page.getByRole("option").filter({ hasText: /الفرع الرئيسي|Main|Head/i }).first().click();
  await g.shot([cust, no, bank, voucherAmount(page), due, branch], "customer, cheque number, bank, amount, due date, branch");
  const save = page.getByRole("button", { name: bi("حفظ الشيك", "Save cheque") });
  await g.shot(save, "save the cheque");
  await save.click();
  await settle(page);
  await page.getByRole("searchbox", { name: biStart("بحث برقم الشيك", "Search by cheque") }).fill(chequeNo);
  const row = page.locator("table tbody tr").filter({ hasText: chequeNo });
  await expect(row).toHaveCount(1);
  await g.shot(row, "saved: status Pending");
  for (const [ar, en, doneAr, doneEn] of [
    ["إيداع في البنك", "Deposit at the bank", "تحت التحصيل بالبنك", "At the bank for collection"],
    ["تأكيد التحصيل", "Confirm collection", "محصل", "Collected"],
  ] as const) {
    await settle(page);
    const item = page.getByRole("menuitem", { name: bi(ar, en) });
    await expect(async () => {
      if (!(await item.isVisible())) await row.getByRole("button", { name: biStart("إجراءات", "Actions") }).click();
      await expect(item).toBeVisible({ timeout: 2_000 });
    }).toPass({ timeout: 20_000 });
    await g.shot(item, `row menu: ${en}`);
    await item.click();
    const dlg = page.getByRole("dialog");
    if (await dlg.isVisible().catch(() => false)) {
      const ok = dlg.getByRole("button", { name: bi(ar, en) });
      await g.shot(ok, "confirm");
      await ok.click();
    }
    const status = row.getByText(bi(doneAr, doneEn));
    await expect(status).toBeVisible();
    await g.shot(status, `status: ${doneEn}`);
  }
}

async function chooseCombo(page: Page, combo: Locator, option: RegExp): Promise<void> {
  await combo.click();
  await page.getByRole("option", { name: option }).first().click();
}

async function journalFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Accountant);
  await openScreen(g, WS_MONEY, ["القيود المحاسبية", "Journal entries"], ["الشغل اليومي", "Daily work"]);
  const add = page.getByRole("button", { name: bi("قيد جديد", "New entry") }).first();
  await g.shot(add, "new entry");
  await add.click();
  const date = page.getByRole("textbox", { name: bi("تاريخ القيد *", "Entry date *") });
  const memo = page.getByLabel(bi("الوصف *", "Description *"));
  const text = g.pick("سداد فاتورة كهرباء المخزن", "Warehouse electricity bill");
  await memo.fill(text);
  await g.shot([date, memo], "date (YYYY-MM-DD, today by default) and a description");
  const acc1 = page.getByRole("combobox", { name: bi("الحساب للسطر 1", "Account for line 1") });
  await chooseCombo(page, acc1, /^5910 —/);
  const dr1 = page.getByLabel(bi("مدين للسطر 1", "Debit for line 1"));
  await dr1.fill("500");
  await dr1.press("Tab");
  await g.shot([acc1, dr1], "line 1: the expense account, amount in Debit");
  const post = page.getByRole("button", { name: bi("ترحيل القيد", "Post entry") });
  const off = page.getByText(bi("غير متوازن", "Out of balance")).first();
  await expect(off).toBeVisible();
  await expect(post).toBeDisabled();
  await g.shot([off, post], "not balanced yet: the Post button stays grey");
  const acc2 = page.getByRole("combobox", { name: bi("الحساب للسطر 2", "Account for line 2") });
  await chooseCombo(page, acc2, /^1300-1 —/);
  const cr2 = page.getByLabel(bi("دائن للسطر 2", "Credit for line 2"));
  await cr2.fill("500");
  await cr2.press("Tab");
  const ok = page.getByText(bi("متوازن ✓", "Balanced ✓")).first();
  await expect(ok).toBeVisible();
  await g.shot([acc2, cr2, ok], "line 2: the cash box, same amount in Credit: Balanced");
  await g.shot(post, "post the entry");
  await post.click();
  await expect(page.getByRole("heading", { name: bi("القيود المحاسبية", "Journal entries") })).toBeVisible();
  await page.getByPlaceholder(bi("بحث برقم القيد...", "Search by entry number…")).fill(text);
  const row = page.locator("table tbody tr").filter({ hasText: text });
  await expect(row).toHaveCount(1);
  shared[g.locale].journalStatusAfterPost = (await row.innerText()).replace(/\s+/g, " ");
  await g.shot(row, "it is in the list straight away, status Posted");
  await row.click();
  const je = /JE-\d+/.exec(await page.getByRole("heading", { name: /JE-\d+/ }).first().innerText())?.[0] ?? "";
  const reverse = page.getByRole("button", { name: bi("عكس القيد", "Reverse entry") });
  await g.shot(reverse, "to undo a posted entry: Reverse entry");
  await reverse.click();
  const dlg = page.getByRole("dialog", { name: bi("عكس هذا القيد؟", "Reverse this entry?") });
  await expect(dlg).toBeVisible();
  const confirmReverse = dlg.getByRole("button", { name: bi("عكس القيد", "Reverse entry") });
  await g.shot([dlg.getByLabel(bi("تاريخ العكس", "Reversal date")), confirmReverse], "pick the reversal date and confirm");
  await confirmReverse.click();
  const reversed = page.getByText(bi("معكوس", "Reversed")).first();
  await expect(reversed).toBeVisible();
  await g.shot(reversed, "the entry is now Reversed (a mirror entry was posted)");
  await page.getByRole("button", { name: biStart("رجوع", "Back") }).first().click();
  const search = page.getByPlaceholder(bi("بحث برقم القيد...", "Search by entry number…"));
  await search.fill(je);
  await expect(page.locator("table tbody tr").filter({ hasText: je })).toHaveCount(2);
  await g.shot(page.locator("main table").first(), "the original and its reversal");

  await search.fill("");
  const draftChip = page.getByRole("tab", { name: /^(?:مسودة|Draft)\s*\d/ });
  await g.shot(draftChip, "the Draft filter");
  await draftChip.click();
  const draftRow = page.locator("table tbody tr").filter({ hasText: "2026-09-30" }).first();
  await expect(draftRow).toBeVisible();
  shared[g.locale].draftRowText = (await draftRow.innerText()).replace(/\s+/g, " ");
  const draftMenu = draftRow.getByRole("button", { name: biStart("إجراءات", "Actions") });
  if (await draftMenu.isVisible().catch(() => false)) {
    await draftMenu.click();
    shared[g.locale].draftRowMenu = (await page.getByRole("menuitem").allInnerTexts()).join(" | ");
    await page.keyboard.press("Escape");
  }
  await draftRow.click();
  await page.waitForURL(/\/money\/journals\/[^/]+$/);
  const draftHeading = page.getByRole("heading", { level: 1 });
  await settle(page);
  const draftNo = decodeURIComponent(new URL(page.url()).pathname.split("/").pop() ?? "");
  shared[g.locale].draftNo = draftNo;
  shared[g.locale].draftButtonsAccountant = (await page.locator("main").getByRole("button").allInnerTexts()).join(" | ");
  await g.shot(draftHeading, "a Draft entry: look for a Post button");
  const edit = page.getByRole("button", { name: bi("تعديل", "Edit") });
  if (await edit.isVisible().catch(() => false)) {
    await edit.click();
    await settle(page);
    shared[g.locale].draftEditButtons = (await page.locator("main").getByRole("button").allInnerTexts()).join(" | ");
    await g.shot(page.getByRole("button", { name: bi("حفظ التعديلات", "Save changes") }), "editing a draft only offers Save changes");
  }
  await navRail(page).getByRole("button", { name: bi("تسجيل الخروج", "Sign out") }).click();
  await waitForLogin(page);
  await signIn(page, `${Persona.Admin}@cyag.example`);
  await page.goto(`/money/journals/${draftNo}`);
  await settle(page);
  shared[g.locale].draftHeadingAdmin = await page.getByRole("heading", { level: 1 }).innerText();
  shared[g.locale].draftButtonsAdmin = (await page.locator("main").getByRole("button").allInnerTexts()).join(" | ");
  saveVerify(g);
}

async function reportsFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Accountant);
  await openScreen(g, WS_MONEY, ["ميزان المراجعة", "Trial balance"], ["القوائم والتقارير", "Statements & reports"]);
  const asOf = page.getByRole("textbox", { name: bi("حتى تاريخ", "As of") });
  const branch = page.getByRole("combobox", { name: bi("الفرع", "Branch") });
  const show = page.getByRole("button", { name: bi("عرض التقرير", "Run report") });
  await g.shot([asOf, branch], "the date filter: balances up to this date, and which branch");
  await g.shot(show, "show the report");
  await show.click();
  const balanced = page.getByRole("status").filter({ hasText: biPart("الدفاتر متوازنة", "balance") }).first();
  await expect(balanced).toBeVisible();
  const totals = /=[^\d]*([\d,]+\.\d{2})[^\d]*([\d,]+\.\d{2})/.exec(await page.locator("main").innerText());
  shared[g.locale].trialBalanceTotals = totals ? `${totals[1]} / ${totals[2]}` : "not found";
  await g.shot(balanced, "total debit = total credit: the books balance");
  const exportsRow = [
    page.getByRole("button", { name: bi("طباعة", "Print") }),
    page.getByRole("button", { name: bi("تصدير CSV", "Export CSV") }),
    page.getByRole("button", { name: bi("تصدير Excel", "Export Excel") }),
  ];
  await g.shot(exportsRow, "print or export to Excel/CSV");
  const download = page.waitForEvent("download", { timeout: 15_000 }).then((d) => d.suggestedFilename()).catch(() => "no download");
  await exportsRow[2].click();
  shared[g.locale].excelDownload = await download;
  const cash = page.getByRole("button", { name: bi("صندوق نقدي الفرع الرئيسي", "Main branch cash box") }).first();
  await g.shot(cash, "click an account name to see its ledger (every movement)");
  await cash.click();
  const ledger = page.getByRole("dialog", { name: bi("صندوق نقدي الفرع الرئيسي", "Main branch cash box") });
  await expect(ledger).toBeVisible();
  await settle(page);
  await g.shot(ledger, "the account's totals and the documents behind them");
  await ledger.getByRole("button", { name: bi("إغلاق اللوحة", "Close panel") }).click();
  await openScreen(g, WS_MONEY, ["التقارير المالية", "Financial reports"], ["القوائم والتقارير", "Statements & reports"]);
  const tabs = page.getByRole("tablist", { name: bi("القوائم المالية", "Financial statements") });
  await g.shot(tabs, "one screen, one tab per statement");
  const from = page.getByRole("textbox", { name: biStart("الفترة — من", "Period — from") });
  const to = page.getByRole("textbox", { name: biStart("الفترة — إلى", "Period — to") });
  const income = tabs.getByRole("tab", { name: bi("قائمة الدخل", "Income statement") });
  await income.click();
  await settle(page);
  await g.shot([income, from, to, page.getByRole("button", { name: bi("هذه السنة", "This year") })], "Income statement: pick the period (or a quick button like This year)");
  await g.shot(page.locator("main table").first(), "revenue minus expenses = net profit");
  const bs = tabs.getByRole("tab", { name: bi("الميزانية العمومية", "Balance sheet") });
  await bs.click();
  await settle(page);
  const equation = page.getByText(biStart("الأصول = الالتزامات + حقوق الملكية", "Assets = liabilities + equity")).first();
  shared[g.locale].balanceSheet = await equation.innerText().catch(() => "");
  await g.shot([bs, equation], "Balance sheet: assets must equal liabilities + equity");
  const ledgerTab = tabs.getByRole("tab", { name: bi("دفتر حساب", "Account ledger") });
  await ledgerTab.click();
  await settle(page);
  const account = page.getByRole("combobox", { name: bi("الحساب", "Account") });
  await chooseCombo(page, account, /^1300-1 —/);
  const run = page.getByRole("button", { name: bi("عرض التقرير", "Run report") });
  await g.shot([ledgerTab, account, from, to, run], "Account ledger: pick an account and a period, then Run report");
  await run.click();
  await settle(page);
  await expect(page.locator("main table").first()).toBeVisible();
  await g.shot(page.locator("main table").first(), "every movement on that account with a running balance");

  await openScreen(g, WS_SELL, ["أعمار ديون العملاء", "Customer receivables aging"], ["التقارير", "Reports"]);
  await settle(page);
  const agingTable = page.locator("main table").first();
  await expect(agingTable).toBeVisible();
  await g.shot([page.getByRole("textbox", { name: bi("حتى تاريخ", "As of") }), agingTable], "how old each customer's unpaid balance is");

  shared[g.locale].accountantSellTabs = (await page.getByRole("navigation", { name: biStart("شاشات مساحة العمل", "Workspace screens") }).getByRole("button").allInnerTexts()).join(" | ");
  await navRail(page).getByRole("button", { name: bi("تسجيل الخروج", "Sign out") }).click();
  await waitForLogin(page);
  g.persona = Persona.Admin;
  await signIn(page, `${Persona.Admin}@cyag.example`);
  await openScreen(g, WS_SELL, ["العملاء", "Customers"], ["العملاء والفرص", "Customers & opportunities"]);
  const who = shared[g.locale].customer ?? "شركة الأمل للتجارة";
  await page.getByPlaceholder(biStart("بحث بالاسم", "Search by name")).fill(who);
  const crow = page.locator("table tbody tr").filter({ hasText: who }).first();
  await g.shot(crow, "open the customer");
  await crow.click();
  const st = page.getByRole("tab", { name: bi("كشف حساب", "Statement") });
  await g.shot(st, "the Statement tab");
  await st.click();
  await settle(page);
  await g.shot(page.getByRole("tabpanel"), "the customer statement: invoices, payments, returns, running balance");
  saveVerify(g);
}

async function bankRecFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Accountant);
  await openScreen(g, WS_MONEY, ["تسوية كشوف البنك", "Bank reconciliation"], ["المطابقة والإقفال", "Reconciliation & closing"]);
  const imp = page.getByRole("button", { name: bi("استيراد كشف بنك", "Import a statement") }).first();
  await g.shot(imp, "step 1 is always: import the bank's statement file");
  await imp.click();
  await settle(page);
  const form = page.getByRole("dialog").last();
  await expect(form).toBeVisible();
  await g.shot(form, "pick the bank account, the file type, the file, the period and the two balances");
  await page.keyboard.press("Escape");
  await expect(form).toBeHidden();
  const row = page.locator("table tbody tr").first();
  await row.getByRole("button", { name: biStart("إجراءات", "Actions") }).click();
  const open = page.getByRole("menuitem", { name: bi("فتح التسوية", "Open reconciliation") });
  await g.shot(open, "an imported statement: Open reconciliation");
  await open.click();
  const panel = page.getByRole("dialog").filter({ has: page.getByRole("button", { name: bi("اقتراح المطابقات", "Suggest matches") }) });
  await expect(panel).toBeVisible();
  await settle(page);
  await g.shot(panel.getByRole("heading").first(), "the difference must reach zero before you can finish");
  const suggest = panel.getByRole("button", { name: bi("اقتراح المطابقات", "Suggest matches") });
  await g.shot(suggest, "let the system suggest matches");
  await suggest.click();
  await settle(page);
  const toast = page.getByRole("region", { name: bi("رسائل النظام", "System messages") });
  shared[g.locale].suggestToast = await toast.innerText().catch(() => "");
  await g.shot(panel.getByRole("tablist"), "lines still to review, and lines already matched");
  const accept = panel.getByRole("button", { name: bi("قبول", "Accept") }).first();
  await g.shot(accept, "check the suggested book entry; Accept if it is the same money");
  await accept.click();
  await settle(page);
  await g.shot(panel.getByRole("tab", { name: biStart("مطابَقة", "Matched") }), "it moved to Matched");
  await g.shot(panel.getByRole("button", { name: bi("إنهاء التسوية", "Finish reconciliation") }), "when the difference is 0: Finish reconciliation (final, cannot be reopened)");
}

async function physicalCountFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.Admin);
  await openScreen(g, WS_STOCK, ["الجرد الفعلي", "Physical counts"], ["حركة المخزون", "Stock movement"]);
  const add = page.getByRole("button", { name: biStart("جرد جديد", "New count") }).first();
  await g.shot(add, "new count");
  await add.click();
  const wh = page.getByRole("combobox", { name: bi("المستودع *", "Warehouse *") });
  await chooseCombo(page, wh, bi("المستودع الرئيسي", "Main warehouse"));
  const start = page.getByRole("button", { name: bi("إضافة", "Add") });
  await g.shot([wh, start], "pick the warehouse; Add starts the count and freezes today's system quantities");
  await start.click();
  const sheet = page.getByRole("heading", { level: 1, name: /CNT-\d+/ });
  await expect(sheet).toBeVisible();
  const cnt = /CNT-\d+/.exec(await sheet.innerText())?.[0] ?? "";
  const first = page.getByRole("spinbutton").first();
  shared[g.locale].countSystemQty = await first.inputValue();
  await first.fill("170");
  await first.press("Tab");
  await g.shot(first, "type what you really counted on the shelf (it starts filled with the system quantity)");
  const later = page.getByRole("button", { name: bi("حفظ ومتابعة لاحقاً", "Save and continue later") });
  await g.shot(later, "Save and continue later?");
  const saveCall = page.waitForRequest((r) => ["POST", "PUT", "PATCH"].includes(r.method()) && /count/i.test(r.url()), { timeout: 4_000 }).then((r) => `${r.method()} ${r.url()}`).catch(() => "");
  await later.click();
  shared[g.locale].countSaveRequest = await saveCall;
  await settle(page);
  const row = page.locator("table tbody tr").filter({ hasText: cnt });
  await expect(row).toBeVisible();
  await row.getByRole("button", { name: biStart("إجراءات", "Actions") }).click();
  const cont = page.getByRole("menuitem", { name: bi("متابعة الجرد", "Continue count") });
  await g.shot(cont, "come back later: Continue count");
  await cont.click();
  await expect(page.getByRole("heading", { level: 1, name: new RegExp(cnt) })).toBeVisible();
  await settle(page);
  shared[g.locale].countAfterReopen = await page.getByRole("spinbutton").first().inputValue();
  await page.reload();
  await settle(page);
  await expect(page.getByRole("spinbutton").first()).toBeVisible();
  shared[g.locale].countAfterReload = await page.getByRole("spinbutton").first().inputValue();
  await g.shot(page.getByRole("spinbutton").first(), "WARNING: the number you typed is gone - finish a count in one sitting");
  const finish = page.getByRole("button", { name: bi("إنهاء الجرد", "Finish count") });
  await g.shot(finish, "Finish count saves the numbers (only when every row has one)");
  saveVerify(g);
}

async function closePeriodFlow(g: Guide): Promise<void> {
  const { page } = g;
  await startAs(page, g.locale, Persona.FinanceManager);
  await openScreen(g, WS_MONEY, ["الفترات المالية", "Fiscal periods"], ["المطابقة والإقفال", "Reconciliation & closing"]);
  await g.shot([page.getByRole("combobox", { name: bi("السنة المالية", "Financial year") }), page.locator("main table").first()], "one row per month: Open, Closed or Locked");
  const month = g.pick("يناير 2026", "February 2026");
  const row = page.locator("table tbody tr").filter({ hasText: month });
  await row.getByRole("button", { name: biStart("إجراءات", "Actions") }).click();
  const lock = page.getByRole("menuitem", { name: bi("قفل", "Lock") });
  await g.shot(lock, `row menu of a closed month (${month}): Lock`);
  const lockCall = page.waitForRequest((r) => r.method() === "POST" && /lock/i.test(r.url()), { timeout: 4_000 }).then((r) => r.url()).catch(() => "");
  await lock.click();
  const dlg = page.getByRole("dialog");
  shared[g.locale].lockDialogShown = String(await dlg.isVisible().catch(() => false));
  shared[g.locale].lockRequest = await lockCall;
  if (await dlg.isVisible().catch(() => false)) await g.shot(dlg, "a confirmation appears");
  const locked = row.getByText(bi("مقفلة", "Locked"));
  await expect(locked).toBeVisible();
  await g.shot(locked, "locked at once, with no are-you-sure: this is permanent");
  const ws = page.getByRole("button", { name: bi("مساحة الإقفال", "Close workspace") }).first();
  await g.shot(ws, "before closing a month, open the Close workspace");
  await ws.click();
  await settle(page);
  await g.shot(page.getByRole("combobox", { name: bi("الفترة المالية", "Fiscal period") }), "pick the month to close");
  const checks = page.getByRole("region").first();
  await g.shot(checks, "each red item says what still blocks closing, with a button to fix it");
  const closeBtn = page.getByRole("button", { name: bi("إقفال الفترة", "Close period") }).or(page.getByRole("button", { name: bi("إقفال مع تجاوز الفحوص", "Close with override") })).first();
  await g.shot(closeBtn, "Close period stays grey until every check is clear");
  saveVerify(g);
}

const FLOWS: readonly [Flow, (g: Guide) => Promise<void>, Persona][] = [
  [Flow.SignIn, signInFlow, Persona.Accountant],
  [Flow.Tour, tourFlow, Persona.Accountant],
  [Flow.CustomerNew, customerFlow, Persona.Admin],
  [Flow.SalesInvoice, salesInvoiceFlow, Persona.Admin],
  [Flow.Collect, collectFlow, Persona.Admin],
  [Flow.SalesReturn, salesReturnFlow, Persona.Admin],
  [Flow.SupplierNew, supplierFlow, Persona.Admin],
  [Flow.PurchaseInvoice, purchaseInvoiceFlow, Persona.Admin],
  [Flow.PaySupplier, paySupplierFlow, Persona.Admin],
  [Flow.Expense, expenseFlow, Persona.Admin],
  [Flow.Transfer, transferFlow, Persona.Admin],
  [Flow.Cheque, chequeFlow, Persona.Admin],
  [Flow.Journal, journalFlow, Persona.Accountant],
  [Flow.Reports, reportsFlow, Persona.Accountant],
  [Flow.BankRec, bankRecFlow, Persona.Accountant],
  [Flow.PhysicalCount, physicalCountFlow, Persona.Admin],
  [Flow.ClosePeriod, closePeriodFlow, Persona.FinanceManager],
];

test.describe.serial("core flows", () => {
  test.afterEach(async ({ page }, testInfo) => dumpOnFailure(page, testInfo));
  for (const [flow, run, persona] of FLOWS) {
    for (const locale of Object.values(Locale)) {
      test(`${flow} ${locale}`, async ({ page }) => {
        page.setDefaultTimeout(20_000);
        const g = new Guide(page, flow, locale, persona);
        try {
          await run(g);
        } finally {
          g.save();
        }
      });
    }
  }
});
