# Fixed assets

This chapter shows how to record the things your company owns and uses for years. It also shows how to spread their cost over those years. The accountant does this work. Some steps need the manager.

A **fixed asset** («أصل ثابت») is something you buy to use, not to sell. Examples: a forklift, a delivery van, office computers.

**Depreciation** («إهلاك») spreads the asset's cost over its useful life. Example: a van that cost 420,000 and lasts 7 years. Each month, a small part of its cost becomes an expense. This is fairer than putting the whole cost into one month.

You only see this chapter's screens if your company has the Assets part of Mezan.

## Where to find the Assets screens

In the left column, click **Assets** («الأصول»). A row of tabs appears at the top of the page:

| Tab | Arabic | What it is for |
|---|---|---|
| **Overview** | «نظرة عامة» | Totals and the latest depreciation runs. |
| **Asset register** | «سجل الأصول» | The list of your assets. You add and dispose of assets here. |
| **Depreciation** | «الإهلاك» | The monthly depreciation run. |
| **Asset categories** | «تصنيفات الأصول» | Groups of assets, such as vehicles. Only managers see this tab. |

## The order of work

1. Your manager creates the **categories** once.
2. When you buy an asset, you record **the purchase** in the books **and** you register the asset. These are two separate steps. Do both.
3. Every month, you run and post **depreciation**.
4. When you sell or scrap an asset, you **dispose** of it.

## How to add an asset category

Who does this: your manager.

A **category** («تصنيف») groups similar assets. It holds their usual useful life and their accounts.

1. In the left column, click **Assets** («الأصول»).
2. At the top, click **Asset categories** («تصنيفات الأصول»).
3. Click **Add category** («إضافة تصنيف»). A panel opens on the side.
4. In **Category code \*** («كود التصنيف *»), type a short code. Example: `FA-02`.
5. In **Category name \*** («اسم التصنيف *»), type the name. Example: `مركبات`.
6. In **Default useful life (months) \*** («العمر الإنتاجي الافتراضي (شهور) *»), type the life in months. Example: `84` for 7 years.
7. In **Default salvage rate (%) \*** («نسبة القيمة المتبقية الافتراضية (%) *»), type the percentage the asset is still worth at the end. Type `0` if you are not sure.
8. Under **Account mapping** («ربط الحسابات المحاسبية»), type the **Default asset account code** («كود حساب الأصل الافتراضي») yourself. Example: `1520` for vehicles, `1510` for equipment.
9. Leave the other four account boxes empty. Mezan then uses its normal depreciation, gain and loss accounts.
10. Check every code against the chart of accounts. Mezan does not check them for you.
11. Click **Save** («حفظ»).

![Asset categories](../images/en/screens/asset-categories.jpg)

**Why type the asset account yourself:** if you leave it empty, you cannot be sure which account the asset uses. You need to know it, because you record the purchase in that same account.

**You should see:** the new category in the list.

**If something goes wrong:**

- **Asset category code "…" already exists.** («كود فئة الأصول "…" مستخدم من قبل.») Choose another code.
- **A category name is required.** («اسم التصنيف مطلوب.») Type the name.
- **The default salvage rate must be between 0 and 100.** («نسبة القيمة المتبقية الافتراضية يجب أن تكون بين 0 و100.») Type a number from 0 to 100.
- If a saved category is wrong, ask your system administrator.

## How to record the purchase of an asset in the books

Who does this: the accountant.

**Important:** registering an asset in the asset register does **not** record the purchase in the books. You must record the purchase yourself, with a journal entry. If you skip this, the asset register and the books will not agree.

1. Find the asset's account. Ask your manager which category the asset belongs to, and which asset account that category uses. Example: `1520 Vehicles`.
2. In the left column, click **Finance & closing** («المالية والإقفال»).
3. At the top, click **Journal entries** («القيود المحاسبية»).
4. Click **New entry** («قيد جديد»).
5. In **Entry date \*** («تاريخ القيد *»), type the purchase date. Example: `2026-03-15`.
6. In **Description \*** («الوصف *»), type what you bought. Example: `Purchase of delivery van`.
7. In the first line, click **Account** («الحساب») and choose the asset account. Example: `1520`.
8. In **Debit** («مدين») on that line, type the asset's cost, without VAT for now. Example: `420000`. Step 11 explains the VAT.
9. In the second line, click **Account** and choose how you paid:
   - Paid now: choose your bank or cash account.
   - Will pay later: choose **2100 Suppliers**. Then choose the supplier in **Customer / supplier** («العميل / المورد»).
10. In **Credit** («دائن») on that line, type the total you paid or owe.
11. If the invoice has VAT, ask your manager or tax adviser whether it can be deducted.
    - Deductible: click **Add line** («إضافة سطر»). Choose **1400 Input VAT** and type the VAT in **Debit**.
    - Not deductible: add the VAT to the asset's cost. Change the amount in step 8 to cost plus VAT. Use the same total as the **Acquisition cost** when you register the asset.
12. Check that the panel shows **Balanced ✓** («متوازن ✓»).
13. Click **Post entry** («ترحيل القيد»).

**You should see:** the entry in the list of journal entries, with the status **Posted** («مرحل»).

**What happens in the books:** the asset account goes up by the cost. The bank goes down, or you now owe the supplier. The chapter "Journal entries" explains this screen in detail.

If you will pay the supplier later, pay them in the usual way when the time comes.

## How to register an asset

Who does this: the accountant.

Register the asset after you record the purchase. Use the same cost and date.

**Check before you save:** the name, code, category and cost cannot be changed after saving. Have the purchase invoice in front of you.

1. In the left column, click **Assets** («الأصول»).
2. At the top, click **Asset register** («سجل الأصول»).
3. Click **Register an asset** («تسجيل أصل»). A panel opens on the side.

**Part 1: Identity and classification** («الهوية والتصنيف»)

4. In **Arabic name \*** («الاسم بالعربية *»), type the name. Example: `سيارة توزيع صغيرة`.
5. In the next box, type the English name, if you have one. The screen labels it **Asset name** («اسم الأصل»).
6. In **Asset code \*** («كود الأصل *»), type a code. Example: `AST-0006`. Ask your manager how your company numbers assets.
7. Click **Category \*** («التصنيف *») and choose the category.
8. Click **Asset scope \*** («نطاق الأصل *») and choose **Company-wide** («عام»), **Branch** («فرع») or **Warehouse** («مستودع»).
9. If you chose **Branch**, click **Branch \*** («الفرع *») and choose the branch.

**Part 2: Acquisition** («الاقتناء»)

10. In **Acquired on \*** («تاريخ الاقتناء *»), type the purchase date. Example: `2026-03-15`.
11. In **Acquisition cost \*** («تكلفة الاقتناء *»), type the cost. It must be the same as the debit on the asset account in your journal entry. Example: `420000`.
12. Leave **Depreciation starts** («تاريخ بدء الإهلاك») empty. Mezan then uses the purchase date. Fill it only if the asset started work later.

**Part 3: Depreciation and value** («الإهلاك والقيمة»)

13. **Depreciation method** («طريقة الإهلاك») shows **Straight line** («القسط الثابت»). This means the same amount every month.
14. In **Useful life (months) \*** («العمر الإنتاجي (شهور) *»), type how many months the asset will be used. Example: `84`.
15. In **Residual value** («القيمة المتبقية»), type what the asset will still be worth at the end. Type `0` if you are not sure.
16. Leave **Internal hourly rate** («سعر الساعة الداخلي») empty, unless it is a machine you charge to projects by the hour.
17. Check everything against the invoice once more.
18. Click **Save** («حفظ»).

![Asset register](../images/en/screens/asset-register.jpg)

**You should see:** the asset in the list with the status **Active** («نشط»). Its **Book value** («القيمة الدفترية») equals its cost for now. Book value is the cost minus the depreciation so far.

**What happens in the books:** nothing. Registering only adds the asset to the list. The purchase is in the books because of your journal entry.

**If something goes wrong:**

- **Asset code "…" already exists.** («كود الأصل "…" مستخدم من قبل.») Choose another code.
- **The Arabic name is required.** («الاسم بالعربية مطلوب.») Type the Arabic name.
- **Could not register the asset.** («تعذّر تسجيل الأصل.») Check the starred boxes. The cost cannot be negative. The useful life must be more than zero.

### How to change the depreciation terms

Who does this: the accountant, with the manager's permission.

You can change the start date, useful life and residual value until the first depreciation is posted.

1. In the asset register, click the asset.
2. Under **Depreciation terms** («شروط الإهلاك»), change the boxes.
3. Click **Save depreciation terms** («حفظ شروط الإهلاك»).

**You should see:** **Depreciation terms saved.** («حُفظت شروط الإهلاك.»)

If the boxes are grey, depreciation has already been posted on this asset. Ask your manager.

## How to run the monthly depreciation

Who does this: the accountant, once a month, after the month ends.

Depreciation does not happen by itself. Someone must run and post it every month. Do the months in order: January, then February, and so on.

1. In the left column, click **Assets** («الأصول»).
2. At the top, click **Depreciation** («الإهلاك»).
3. Click **Run depreciation** («تشغيل إهلاك جديد»). A panel opens on the side.
4. In **Year \*** («السنة *»), type the year. Example: `2026`.
5. In **Month \*** («الشهر *»), type the month number. Example: `5` for May.
6. Leave **All branches** («كل الفروع»), unless your manager asks for one branch.
7. Click **Run** («تشغيل»).
8. In the list, at the end of the new run's row, click **⋮**, then **View** («عرض»). The run has the status **Draft** («مسودة»).
9. Read **Depreciation detail** («تفاصيل الإهلاك»). Check that each asset's amount looks sensible.
10. Close the panel.
11. At the end of the run's row, click **⋮**.
12. Click **Post** («ترحيل»).

![Depreciation](../images/en/screens/depreciation-runs.jpg)

**You should see:** the status **Posted** («مرحل»). Each asset's book value is now lower.

**What happens in the books:** each asset's monthly share goes to 5400 Depreciation expense. The same amount goes to 1590 Accumulated depreciation. The entry is dated the last day of the month.

**How the amount is worked out:** cost minus residual value, divided by the useful life in months. Example: (420,000 − 0) ÷ 84 = 5,000 a month. The first month is smaller if the asset started part-way through it.

**If the draft is wrong:** at the end of its row, click **⋮**, then **Discard draft** («استبعاد المسودة»). Fix the asset, then run the month again.

**If something goes wrong:**

- **A draft depreciation run for period "…" … is still open. Post it or discard it before drafting another.** («يوجد تشغيل إهلاك مسودة للفترة "…" …») Find the draft in the list. Post it or discard it first.
- **No eligible assets have any depreciation due for period "…".** («لا توجد أصول مستحق عليها إهلاك للفترة "…".») No asset needs depreciation that month. Check the year and month.
- **Fiscal period … is … and does not accept postings.** («… ولا تسمح بالترحيل.») The month is closed. Ask your manager.

### How to reverse a posted depreciation run

Who does this: the accountant, with the manager's permission.

Always reverse the newest month first. Mezan refuses to reverse an older month while a newer one is posted for the same assets.

1. In the list of runs, find the run.
2. At the end of its row, click **⋮**.
3. Click **Reverse run** («عكس التشغيل»). A window opens: **Reverse this depreciation run?** («عكس تشغيل الإهلاك هذا؟»)
4. Check **Reversal date** («تاريخ العكس»). Click the calendar and choose the day.
5. Click **Reverse run** («عكس التشغيل») in the window.

**You should see:** the run no longer shows as **Posted**. The assets' book values go back up.

## How to dispose of an asset (sell or scrap)

Who does this: the accountant, with the manager's permission.

**Disposing** («التخلص») removes the asset from your books when you sell it or throw it away.

**Check before you click Confirm disposal:** it posts at once. There is no "Are you sure?" window. Ask your manager whether this month's depreciation must be posted first.

1. In the left column, click **Assets** («الأصول»).
2. At the top, click **Asset register** («سجل الأصول»).
3. Find the asset. At the end of its row, click **⋮**.
4. Click **Dispose asset** («التخلص من الأصل»).
5. In **Disposal date** («تاريخ التخلص»), type the date you sold or scrapped it. Example: `2026-09-30`.
6. In **Sale proceeds** («قيمة البيع»), type the money you received. Leave it empty if you scrapped it for nothing.
7. Click **Proceeds account** («حساب التحصيل») and choose the cash box or bank account where the money went.
8. Check the date, amount and account once more.
9. Click **Confirm disposal** («تأكيد التخلص»).

**You should see:** the asset with the status **Disposed** («تم التخلص»).

**What happens in the books:** Mezan removes the asset's cost and its accumulated depreciation. The money goes into the cash or bank account. Any difference is a gain (account 4500) or a loss (account 5450).

Example: office printers cost 36,000. Depreciation so far is 30,000, so the book value is 6,000. You sell them for 4,000. You lose 2,000. Mezan records the 2,000 as a loss on disposal.

**If something goes wrong:**

- **The sale proceeds cannot be negative.** («قيمة البيع لا يمكن أن تكون سالبة.») Type zero or more.
- **The proceeds account is required.** («حساب تحصيل قيمة البيع مطلوب.») Choose the cash or bank account.
- **The disposal date cannot be earlier than the acquisition date.** («تاريخ التخلص لا يمكن أن يسبق تاريخ الاقتناء.») Check the date.
- **The asset could not be disposed** («تعذّر التخلص من الأصل») Check the boxes and try again. If it repeats, tell your manager.

### How to undo a disposal

Who does this: the accountant, with the manager's permission.

1. In the asset register, find the disposed asset. At the end of its row, click **⋮**.
2. Click **Undo disposal** («التراجع عن الاستبعاد»). A window opens: **Undo this asset disposal?** («التراجع عن استبعاد الأصل؟»)
3. In **Reason for reversal** («سبب العكس»), type why. Example: `Sale cancelled by buyer`.
4. Leave **Reversal date** («تاريخ العكس») empty to use today.
5. Click **Undo disposal** («التراجع عن الاستبعاد») in the window.

**You should see:** the asset back in the register, with its cost and depreciation as before.

## How to read the Assets overview

Who does this: the accountant and the owner.

1. In the left column, click **Assets** («الأصول»).
2. At the top, click **Overview** («نظرة عامة»).

![Assets overview](../images/en/screens/assets-hub.jpg)

**You should see:**

- **Assets** («عدد الأصول») and **Active assets** («أصول نشطة»).
- **Total acquisition cost** («إجمالي تكلفة الاقتناء»): what all your assets cost.
- **Total accumulated depreciation** («إجمالي الإهلاك المتراكم»): how much of that cost is already an expense.
- **Latest depreciation runs** («أحدث عمليات الإهلاك»): the last five runs. If a month is missing, someone may have forgotten to run depreciation.

The buttons **New asset** («أصل جديد») and **Run depreciation** («تشغيل إهلاك جديد») are shortcuts to the screens above.
