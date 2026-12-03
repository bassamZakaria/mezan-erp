# Company setup

This chapter is for the **company administrator**. That is the person who sets Mezan up and gives staff their accounts. Do these tasks once, in order, before the accountants start work.

This guide is for the **cloud version** of Mezan. You sign in with your email and password in an internet browser.

You find most of these screens in the **Setup & permissions** («الإعداد والصلاحيات») workspace in the left column. It is near the bottom of the column. If you do not see it, scroll the left column down, or click **All screens** («كل الشاشات»).

## What your company already has on day one

When your company is created, Mezan already gives you:

- The standard **chart of accounts** («دليل الحسابات»), the list of all accounts.
- One VAT rate of 14%.
- One branch, «الفرع الرئيسي» (the main branch), code `MAIN`.
- Two warehouses: «المستودع الرئيسي» (the main warehouse, `WH-MAIN`) and «صالة التشغيل» (the production hall, `WH-WIP`).
- Monthly **fiscal periods** for the current calendar year.
- Your own account, as **company administrator** («مدير المنشأة»), with a temporary password.

## Your setup checklist

Do these in this order. Tick each one when it is done.

1. Sign in and set your own password.
2. Fill in the company details and the start of your financial year.
3. Add your branches.
4. Add your warehouses.
5. Check the fiscal periods.
6. Optional: set document numbering.
7. Check the taxes.
8. Make the roles, then add the users.
9. Optional: print templates, approvals, notification rules.
10. Learn where the audit log is.
11. Bring in your old data and opening balances. Do this last, when everything above is ready.

## How to sign in for the first time

Who does this: you, and every new user.

1. Open Mezan's web address in your browser.
2. In **Email** («البريد الإلكتروني»), type your email.
3. In **Password** («كلمة المرور»), type the temporary password you were given.
4. Click **Sign in** («دخول»).
5. The screen **Change your temporary password** («غيّر كلمة المرور المؤقتة») opens.
6. In **Temporary password** («كلمة المرور المؤقتة»), type the temporary password again.
7. In **New password** («كلمة المرور الجديدة»), type your own new password. Use at least 8 characters.
8. In **Confirm the new password** («تأكيد كلمة المرور الجديدة»), type the same new password again.
9. Click **Save and continue** («حفظ والمتابعة»).

**You should see:** the **Dashboard** («لوحة التحكم»). From now on, sign in with your email and your new password.

![Sign-in page](../images/en/screens/login.jpg)

**If something goes wrong:**

- **The email or password is incorrect.** («البريد الإلكتروني أو كلمة المرور غير صحيحة.») Check that the keyboard is in English. Type the password again slowly.
- **The new password and its confirmation do not match.** («كلمة المرور الجديدة وتأكيدها غير متطابقين.») Type the same new password in both boxes.
- **Too many sign-in attempts. Try again in …** («محاولات دخول كثيرة. حاول بعد …») Wait until the button works again.

**Good to know:** the cloud version has no setup wizard. You do the setup with the tasks below.

## How to fill in the company details

Who does this: the company administrator.

1. In the left column, click **Setup & permissions** («الإعداد والصلاحيات»). At the top, click **General** («عام»).
2. The tab **Company details** («بيانات المنشأة») is open.
3. Type the **Company name** («اسم المنشأة»), exactly as on your tax card.
4. Type the **Tax number** («الرقم الضريبي»). Printed tax invoices need it.
5. Type the **Commercial registration** («السجل التجاري»).
6. Type the phone, the email and the address.
7. Click the tab **Regional & currency** («الإقليمية والعملة»).
8. In **Default currency** («العملة الافتراضية»), type the 3-letter code `EGP`.
9. In **Financial year starts (month)** («بداية السنة المالية (شهر)»), choose the first month of your financial year.
10. Click the tab **Tax** («الضريبة»). Check that **Enable VAT** («تفعيل ضريبة القيمة المضافة») is right for your company.
11. Click the tab **Policies** («السياسات»). Read each card. Change nothing you do not understand. Ask your accountant.
12. Click **Save the settings** («حفظ الإعدادات»).

**You should see:** the pill **Unsaved changes** («تغييرات غير محفوظة») disappears.

**One Save covers all the tabs.** If you leave the screen before you click **Save the settings**, your changes on every tab are lost.

**Two policies to know:**

- **Allowed email domains** («النطاقات المسموحة للبريد»): if you fill it, users can only have email addresses at those domains. Leave it empty to allow any address.
- **Single-operator mode** («وضع المشغّل الواحد») in the **Contracting** card, and **Single-operator mode for period close** («وضع المشغّل الواحد لإقفال الفترات»). Mezan normally needs two different people for some approvals. Switch these on only if one person does all the work.

![General settings](../images/en/screens/settings-general.jpg)

**If something goes wrong:**

- **The company name is required.** («اسم المنشأة مطلوب.») Type the company name.
- **The company name contains characters that are not allowed.** («اسم المنشأة يحتوي على رموز غير مسموح بها.») Remove special signs from the name.
- **Could not save the settings** («تعذر حفظ الإعدادات») Read the rest of the message. Fix what it names and save again.

## How to add a branch

Who does this: the company administrator.

1. In **Setup & permissions** («الإعداد والصلاحيات»), open **Company** («المنشأة») and click **Branches** («الفروع»).
2. To rename the main branch, click it, then click **Edit** («تعديل»).
3. To add a branch, click **Add a branch** («إضافة فرع»).
4. Type the **Branch name** («اسم الفرع») and a short **Branch code** («رمز الفرع»), for example `ALEX`.
5. Type the phone, email and address.
6. Click **Save the branch** («حفظ الفرع»).

**You should see:** the branch in the list.

![Branches](../images/en/screens/settings-branches.jpg)

**If something goes wrong:**

- **Branch code "…" is already in use.** («كود الفرع «…» مستخدم بالفعل.») Choose another code.
- **You have reached the maximum number of branches in your plan** («وصلتم إلى الحد الأقصى للفروع في باقتكم») Your plan allows no more branches. See **Plan and usage** («الباقة والاستخدام») to upgrade.

## How to add a warehouse

Who does this: the company administrator.

Every warehouse belongs to one branch.

1. In **Setup & permissions** › **Company** («المنشأة»), click **Warehouses** («المستودعات»).
2. Click **Add warehouse** («إضافة مستودع»).
3. Type the **Warehouse name** («اسم المستودع»), the English name and a short **Warehouse code** («رمز المستودع»), for example `WH-ALEX`.
4. Choose the branch.
5. Choose the **Warehouse type** («نوع المستودع»). Most companies use **Main** («رئيسي»). Contractors use **Site store** («مستودع موقع») for a building site, and then also choose the project and the **Site custodian** («أمين عهدة الموقع»).
6. Tick **Default warehouse for the branch** («مستودع افتراضي للفرع») for the branch's usual warehouse.
7. **Check the name and code carefully.** You cannot change a warehouse from this screen after you save it.
8. Click **Save warehouse** («حفظ المستودع»).

**You should see:** the warehouse in the list.

**If something goes wrong:**

- **You have reached the maximum number of warehouses in your plan** («وصلتم إلى الحد الأقصى للمستودعات في باقتكم») See **Plan and usage** to upgrade.
- You made a mistake in a saved warehouse. Contact Mezan support. Do not create a second warehouse with the same name.

![Warehouses](../images/en/screens/settings-warehouses.jpg)

## How to check the fiscal periods

Who does this: the company administrator or the chief accountant.

Mezan only accepts documents dated in an **open** month. See "Periods" in the "Accounting in plain words" chapter.

1. In the left column, click **Finance & closing** («المالية والإقفال»). At the top, open **Reconciliation & closing** («المطابقة والإقفال») and click **Fiscal periods** («الفترات المالية»).
2. In the year list, choose your current financial year.
3. Check that every month you will work in is there and shows **Open** («مفتوحة»).
4. If you need the next year, click **Create next year** («إنشاء السنة التالية»). If you need last year, click **Create previous year** («إنشاء السنة السابقة»).

**Careful:** do not click **Lock** («قفل») here. A locked month can never be opened again.

**If your financial year does not start in January:** set the month in **General** first (see above). Then check this screen. If the months shown do not match your financial year, stop. Do not post anything. Contact Mezan support.

![Fiscal periods](../images/en/screens/fiscal-periods.jpg)

## How to set document numbering

Who does this: the company administrator. This is optional.

1. In **Setup & permissions** › **Company** («المنشأة»), click **Numbering sequences** («تسلسلات الترقيم»).
2. Click the document type, for example sales invoices.
3. Change the **Prefix** («البادئة»), for example `INV-`, and the **Number length** («طول الترقيم»).
4. Turn **Reset each financial year** («إعادة الضبط بالسنة المالية») on or off.
5. Click **Save** («حفظ»).

**Good to know:**

- Numbers restart on **1 January**, at the start of the calendar year, when the reset is on.
- A counter can never go back to a lower number. This protects the company from duplicate numbers.

![Numbering sequences](../images/en/screens/settings-sequences.jpg)

**If something goes wrong:**

- **The prefix and number length are both required** («البادئة وطول الترقيم مطلوبان») Fill both.

## How to check the taxes

Who does this: the chief accountant.

Your company starts with VAT at 14%. To check it, or to add withholding tax rates, open **Finance & closing** («المالية والإقفال») › **Taxes** («الضرائب»).

## How to make roles

Who does this: the company administrator.

A **role** («دور») is a named set of permissions, for example "Accountant". You give each user one role. You do not tick permissions user by user.

### The easy way: from a template

1. In **Setup & permissions** («الإعداد والصلاحيات»), open **Permissions** («الصلاحيات») and click **User provisioning** («تجهيز المستخدمين»).
2. Click the tab **Role templates** («قوالب الأدوار»).
3. Find the template you need. Click **Create a role from this template** («إنشاء دور من هذا القالب»).
4. Type the role name. Leave the code empty.
5. Click **Create role** («إنشاء الدور»).

### Your own role

1. In **Permissions** («الصلاحيات»), click **Roles & permissions** («الأدوار والصلاحيات»).
2. Click **New role** («دور جديد»).
3. Type the **Role name \*** («اسم الدور \*») and a short **Role code \*** («رمز الدور \*»).
4. Tick the permissions. When you tick one, Mezan also ticks the ones it needs.
5. Permissions with a ⚠ sign are sensitive. Give them only to people you trust. For example, staff who must not see cost prices should not get the cost permission.
6. Click **Save role** («حفظ الدور»).

**You should see:** the role in the list.

![Roles](../images/en/screens/roles.jpg)

**If something goes wrong:**

- **The role's name and code are both required** («اسم الدور ورمزه مطلوبان») Fill both.
- **The role is in use by some users** («الدور مستخدم من قبل مستخدمين») You tried to delete a role that users have. Give them another role first.
- The screen warns about a conflict of duties. One role should not both prepare and approve the same thing. Remove one of the two permissions, or ask your auditor.

## How to add a user

Who does this: the company administrator.

1. In **Setup & permissions** › **Permissions** («الصلاحيات»), click **Users** («المستخدمون»).
2. Click **Add a user** («إضافة مستخدم»). A panel opens.
3. Type the **Name in Arabic** («الاسم بالعربية»). The English name is optional.
4. In **Email \*** («البريد الإلكتروني \*»), type the person's work email. **This email is their sign-in name.**
5. Leave **Temporary password (optional, at least 8 characters)** («كلمة مرور مؤقتة (اختيارية، 8 أحرف على الأقل)») empty. Mezan makes one for you.
6. Leave **Access ends at** («ينتهي الوصول في») empty, unless the person is a temporary worker or an external auditor. For an external auditor it is required.
7. Under **Role and rights** («الدور والصلاحيات»), choose the **Role \*** («الدور \*»). Or tick **Company administrator rights** («صلاحيات مدير المنشأة») for a second administrator. **Do one of the two, never both, never neither.**
8. If the person is an employee who will use **My services**, choose them in **Linked employee (optional)** («الموظف المرتبط (اختياري)»).
9. Tick at least one branch in **Branches available \*** («الفروع المتاحة \*»).
10. Tick the **Warehouses available** («المستودعات المتاحة»).
11. Click **Save the user** («حفظ المستخدم»).
12. A box **Temporary password for …** («كلمة المرور المؤقتة لـ …») opens. **It is shown only once.** Copy the password or write it down.
13. Click **Done, hide the password** («تم، إخفاء كلمة المرور»).
14. Give the person their email and the temporary password, face to face or by phone. Never in a group chat.

**You should see:** the user in the list with the badge **Must change password** («يجب تغيير كلمة المرور»). At first sign-in, Mezan makes them choose their own password (see "How to sign in for the first time"). Then the badge goes away.

![Users](../images/en/screens/users.jpg)

**If something goes wrong:**

- **A user must have exactly one role or company-administrator access, not both.** («يجب أن يكون للمستخدم دور واحد فقط أو صلاحية مدير الشركة، وليس كليهما.») You see this also when you chose **no** role. Choose one role, or tick administrator rights, not both.
- **Select at least one branch.** («يجب اختيار فرع واحد على الأقل.») Tick a branch.
- **The email domain is not allowed. Allowed domains: …** («نطاق البريد الإلكتروني غير مسموح. النطاقات المسموحة: …») Use a company email, or change **Allowed email domains** in **General** › **Policies**.
- **A user with the email "…" already exists** («يوجد مستخدم بالفعل بالبريد الإلكتروني "…"») This person already has an account. Find them in the list.
- **You have reached the maximum number of users in your plan** («وصلتم إلى الحد الأقصى للمستخدمين في باقتكم») Disable a user who left, or upgrade in **Plan and usage**.

## How to look after users later

Who does this: the company administrator.

In **Users** («المستخدمون»), each row has buttons:

- **Disable** («تعطيل»): for someone who left. They can no longer sign in. Their past work stays. **Always disable. Do not erase.**
- **Unlock** («فكّ القفل»): after too many wrong passwords.
- **Erase personal data** («محو البيانات الشخصية»): only when the law requires it. **It cannot be undone.** Ask your manager first.

**Good to know:** Mezan never lets you disable the last active company administrator. Make a second administrator first.

**To add many users at once**, open **User provisioning** › **Import users** («استيراد مستخدمين»). Click **Check the file** («فحص الملف»), then **Import users** («استيراد المستخدمين»). A sign-in sheet with each temporary password appears once. Click **Print the sheet** («طباعة الكشف»). Tick **I printed the sheet or saved it somewhere safe** («طبعتُ الكشف أو حفظته في مكان آمن»). Click **Close the sheet** («إغلاق الكشف»).

## How to set up print templates

Who does this: the company administrator. This is optional.

1. In **Setup & permissions** › **Company** («المنشأة»), click **Print templates** («قوالب الطباعة»).
2. Under **Identity** («الهوية»), type the **Logo URL** («رابط الشعار»). This is the **web address** of your logo picture, not a file on your computer. Ask whoever runs your website for it.
3. Under **Header** («الترويسة») and **Footer** («التذييل»), choose what to show.
4. Watch the **Live preview** («معاينة حية») as you change things.
5. To change only one document, for example the sales invoice, use **Per-document overrides** («تخصيص حسب الوثيقة»).
6. Click **Save the template** («حفظ القالب»). Or click **Discard** («تراجع») to undo your changes.

![Print templates](../images/en/screens/settings-print.jpg)

## How to require approvals

Who does this: the company administrator. This is optional.

An approval makes some actions wait until another person agrees.

First make at least one **custom** role for the approver (see "How to make roles"). Only custom roles can approve.

1. In **Setup & permissions** › **Permissions** («الصلاحيات»), click **Approval settings** («إعدادات الموافقات»).
2. Click **Add workflow** («إضافة سير عمل جديد»).
3. Choose the **Action type** («نوع الإجراء»).
4. Click **Add step** («إضافة خطوة»).
5. In **Choose the role** («اختر الدور»), choose the approving role. Add a **Step description** («وصف الخطوة») if it helps.
6. Add more steps if more people must approve.
7. Click **Save workflow** («حفظ سير العمل»).

**You should see:** the workflow in the list. **Only workflows marked Active («نشط») hold anything.** A workflow marked **Not enforced yet** («غير مُفعَّل بعد») does nothing at present. Do not rely on it.

![Approval settings](../images/en/screens/settings-workflow.jpg)

**If something goes wrong:**

- **Choose an action type.** («اختر نوع الإجراء.») Choose one.
- **Add at least one step, with an approving role chosen.** («أضف خطوة واحدة على الأقل مع اختيار الدور المعتمد.») Add a step and choose its role.

## How to set notification rules

Who does this: the company administrator. This is optional.

A notification rule tells Mezan who to inform when something happens.

1. In **Setup & permissions** › **Permissions** («الصلاحيات»), click **Notification rules** («قواعد الإشعارات»).
2. Click **Add rule** («إضافة قاعدة»).
3. Type the **Rule name \*** («اسم القاعدة \*»).
4. Choose the **Event \*** («الحدث \*»). Do not choose an event marked "not emitted yet". It never happens.
5. In **Recipient type \*** («نوع المستلم \*»), choose **By permission** («حسب الصلاحية»), **A specific role** («دور محدد») or **A specific user** («مستخدم محدد»). Then choose the **Recipient \*** («قيمة المستلم \*»).
6. Choose the **Priority \*** («الأولوية \*»).
7. In **Delivery channels \*** («قنوات الإرسال \*»), tick **In-app** («داخل التطبيق»). In-app always works. A channel marked "not enabled yet" sends nothing.
8. Click **Add** («إضافة»).

![Notification rules](../images/en/screens/notification-rules.jpg)

## How to use the audit log

Who does this: the company administrator and auditors.

The **audit log** («سجل المراجعة») records who did what, and when. Nobody can change or delete it.

1. In **Setup & permissions** › **Permissions** («الصلاحيات»), click **Audit log** («سجل المراجعة»).
2. Choose the tab **Security events** («أحداث الأمان») or **Sensitive operations** («العمليات الحساسة»).
3. Use the filters: user, branch, and the date range.
4. To save a copy, click **Export Excel** («تصدير Excel»).
5. To check that nobody tampered with the log, click **Verify the log's integrity** («تحقق من سلامة السجل»).

**Controls and security** («الرقابة والأمان») holds more read-only reports: **Security exceptions** («الاستثناءات الأمنية»), **Changes after posting** («التعديلات بعد الترحيل»), **After-hours activity** («نشاط خارج أوقات العمل»), **Recently created accounts** («حسابات أُنشئت حديثاً»), **Segregation of duties** («تعارض الفصل بين المهام»), **Audit evidence pack** («حزمة أدلة المراجعة») and **Numbering gaps** («فجوات الترقيم»).

![Audit log](../images/en/screens/audit.jpg)

## How to bring in your old data and opening balances

Who does this: the company administrator together with the chief accountant.

**Opening balances** are what each account held on the day you start using Mezan. Examples: cash, bank, customers, suppliers and stock.

### First, agree a plan with your accountant

**Enter each opening amount once, in one place only.** If you enter the same amount twice, the books will be wrong. Use this plan:

| What | Enter it here | Leave it out of |
|---|---|---|
| What each customer owes | The card **Open customer invoices** («فواتير العملاء المفتوحة») | The opening trial balance |
| What you owe each supplier | The card **Open supplier invoices** («فواتير الموردين المفتوحة») | The opening trial balance |
| Stock | Stock adjustments with the reason "Opening balance". See the "Stock" chapter. | The opening trial balance |
| Cash boxes and bank accounts | The card **Opening trial balance** («ميزان المراجعة الافتتاحي») | The **Treasury accounts** card: leave its opening-balance column empty |
| All other accounts | The card **Opening trial balance** («ميزان المراجعة الافتتاحي») | Everywhere else |

The opening trial balance does not accept the customers account (1105) or the suppliers account (2100). Leave out the stock account (1200) too. Put the total of these amounts on **3210 Opening balances**, so the file still balances.

Opening stock entered as stock adjustments is matched against the capital account. Ask your accountant to check the capital and opening balances accounts after all imports. Write the plan down before you start.

### Then import, card by card

1. In **Setup & permissions** › **Company** («المنشأة»), click **Data migration** («نقل البيانات»).
2. Work through the cards **in the order they appear on the screen**, from top to bottom. Some cards have no number. Follow the screen order anyway.
3. On a card, click **Download template** («تنزيل النموذج»). An Excel file downloads.
4. Fill the file in Excel. Use the same codes as the earlier cards: branch codes, account codes, department codes.
5. Save it as an Excel `.xlsx` file.
6. Click **Import** («استيراد») and choose your file. Mezan shows **Checking…** («جارِ التحقق…»). **This only checks the file. Nothing is saved yet.**
7. If a table with **Row** («الصف») and **Reason** («السبب») appears, fix those rows in Excel. Then import again.
8. When there are no errors, click **Confirm import** («تأكيد الاستيراد»). Now the data is saved.

**You should see:** **{count} records imported.** («تم الاستيراد بنجاح — عدد السجلات: {count}.») and the card shows **Registered: {count}** («مسجّل: {count}»).

**The opening trial balance** has one row per account. Each row has the account code and one amount, as debit **or** credit. The whole file must balance. Mezan posts it as **one** journal entry, dated the day before your first open month.

**Old invoices that are fully paid** (cards 10 to 13) are kept for reference only. They post nothing and do not change stock.

![Data migration](../images/en/screens/settings-data-migration.jpg)

**If something goes wrong:**

- **The file could not be read. Upload an Excel .xlsx file built on the template you download here.** («تعذّرت قراءة الملف. ارفع ملف Excel بصيغة ‎.xlsx مبنياً على النموذج الذي تنزّله من هنا.») Save the file as `.xlsx`, from the downloaded template.
- **The import could not be confirmed and nothing was saved. Try again.** («تعذّر تأكيد الاستيراد، ولم يُحفظ شيء. حاول مرة أخرى.») Nothing was saved. Try again. If it keeps failing, tell support.
- **Account "…" is the customer control account and cannot be imported from the trial balance…** («الحساب "…" حساب مراقبة العملاء ولا يُستورد رصيده من الميزان…») Remove the 1105 row. Put that amount on 3210, and import customer balances with **Open customer invoices**. The same applies to suppliers and 2100.

**After the import**, open **Finance & closing** › **Balance reconciliation** («مطابقة الأرصدة»). If you see the card **Opening balances posted more than once** («أرصدة افتتاحية مُرحّلة أكثر من مرة»), stop and ask your accountant before anyone posts more.

## Your own profile

Every user can open **Profile** («الملف الشخصي») in **Setup & permissions**, or from their picture at the corner of the screen.

To change your password: click the tab **Security** («الأمان»), then **Change the password** («تغيير كلمة المرور»). Type the **Current password** («كلمة المرور الحالية»), the **New password** («كلمة المرور الجديدة») and **Confirm the new password** («تأكيد كلمة المرور الجديدة»).

## Your plan

**Plan and usage** («الباقة والاستخدام») shows your subscription, this month's usage and its limits, and the modules in your plan. Limits only stop **new** documents. Returns, collections and month-end close always work.

## Screens not used in the cloud version

You may see these in the menu. In the cloud version they do nothing for you:

- **Connected devices** («الأجهزة المتصلة»): not used in the cloud version.
- **Backup & restore** («النسخ الاحتياطي والاستعادة»): not used in the cloud version. Ask Mezan support how your data is backed up.
- **System status** («حالة النظام»): not used in the cloud version. Its text describes the desktop version.
- **Shifts** («الورديات»): only for shops with a till.
- **Integrations and API** («التكامل وواجهة البرمجة»): for programmers only. Leave it alone.
