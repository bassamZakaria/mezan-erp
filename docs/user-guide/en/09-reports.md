# Reports

This chapter shows how to run the main accounting reports, read them, and print or export them. The accountant runs them every week and every month. Managers read them.

Reports only read the books. Running a report never changes anything. You can run them as often as you like.

In this chapter:

- [Where to find the reports](#where-to-find-the-reports)
- [Dates, Run report, print and export](#dates-run-report-print-and-export)
- [How to run the trial balance](#how-to-run-the-trial-balance)
- [How to run the income statement](#how-to-run-the-income-statement)
- [How to run the balance sheet](#how-to-run-the-balance-sheet)
- [How to run the cash flow](#how-to-run-the-cash-flow)
- [How to see every movement on one account (account ledger)](#how-to-see-every-movement-on-one-account-account-ledger)
- [How to run customer aging](#how-to-run-customer-aging)
- [How to run supplier aging](#how-to-run-supplier-aging)
- [How to see a customer statement](#how-to-see-a-customer-statement)
- [How to read the VAT return](#how-to-read-the-vat-return)
- [Things that look strange but are normal](#things-that-look-strange-but-are-normal)

## Where to find the reports

| Report | Where |
|---|---|
| Trial balance | **Finance & closing** («المالية والإقفال») → **Statements & reports** («القوائم والتقارير») → **Trial balance** («ميزان المراجعة») |
| Income statement, balance sheet, cash flow, VAT return, general ledger, account ledger | **Finance & closing** → **Statements & reports** → **Financial reports** («التقارير المالية»), then a tab |
| Customer aging | **Selling & collecting** («البيع والتحصيل») → **Reports** («التقارير») → **Customer receivables aging** («أعمار ديون العملاء») |
| Supplier aging | **Buying & supply** («الشراء والتوريد») → **Reports** («التقارير») → **Supplier payables aging** («أعمار ديون الموردين») |
| Customer statement | **Selling & collecting** → **Customers** («العملاء») → the customer → tab **Statement** («كشف حساب») |

If you cannot see a report, your account does not have permission. Ask your system administrator.

## Dates, Run report, print and export

All reports work the same way.

**Dates.** Report dates are boxes with a small calendar icon. They show the date as day/month/year, for example `30/11/2026`. Click the calendar icon and click the day. Or click the box and type the day, the month and the year.

- **As of** («حتى تاريخ»): one date. The report shows everything up to and including that day.
- **Period** («الفترة»): two dates, from and to. The report shows only what happened between them.

**Quick buttons.** Some reports have buttons that fill the dates for you: **This month** («هذا الشهر»), **Last month** («الشهر الماضي»), **This quarter** («هذا الربع») and **This year** («هذه السنة»).

**Branch** («الفرع»). Leave **All branches** («كل الفروع») to see the whole company. Choose one branch to see only that branch.

**Run report** («عرض التقرير»). Some reports show nothing until you click it. You see: **Choose your filters, then press “Run report” to see the results.** («اختر الفلاتر ثم اضغط “عرض التقرير” لعرض النتائج.») Set the dates, then click **Run report**.

**Print and export.** At the top of the report:

- **Print** («طباعة»): opens the print window.
- **Export Excel** («تصدير Excel»): saves an Excel file in your **Downloads** folder.
- **Export CSV** («تصدير CSV»): saves a simple table file. Use it only if someone asks for CSV.

## How to run the trial balance

Who does this: the accountant, every week and at month-end.

The **trial balance** lists every account with its total debit or credit. If the books are healthy, total debit equals total credit.

1. In the side column, click **Finance & closing** («المالية والإقفال»).

   ![Finance & closing](../images/en/steps/reports-01.jpg)

2. At the top, click **Statements & reports** («القوائم والتقارير»). A menu opens.

   ![Statements & reports](../images/en/steps/reports-02.jpg)

3. Click **Trial balance** («ميزان المراجعة»).

   ![Trial balance](../images/en/steps/reports-03.jpg)

4. In **As of** («حتى تاريخ»), choose the date. At month-end, choose the last day of the month.
5. Leave **Branch** («الفرع») on **All branches** («كل الفروع»), unless you need one branch.

   ![As of and Branch](../images/en/steps/reports-04.jpg)

6. Click **Run report** («عرض التقرير»).

   ![Run report](../images/en/steps/reports-05.jpg)

**You should see:** a green line **The books balance — total debit equals total credit** («الدفاتر متوازنة — إجمالي المدين يساوي إجمالي الدائن»). Below it is one row per account.

![The books balance](../images/en/steps/reports-06.jpg)

**What "good" looks like:**

- The green line is there. **Total debit** and **Total credit** are the same number.
- **Difference** («الفرق») is `0.00`.
- Cash and bank accounts are on the **debit** side. A cash box on the credit side means more money left it than came in. Tell your manager.

If you see **The books do NOT balance — review the posted entries** («الدفاتر غير متوازنة — راجع القيود المرحّلة»), stop. Do not post anything else. Tell your manager at once.

### How to print or save the trial balance

1. After you run it, look at the top of the report.
2. Click **Print** («طباعة») to print, or **Export Excel** («تصدير Excel») to save a file.

![Print and export](../images/en/steps/reports-07.jpg)

### How to see what is behind an account

1. In the trial balance, click the name of an account.

   ![Click an account name](../images/en/steps/reports-08.jpg)

2. A panel opens on the side. It shows the account's **Total debit** («إجمالي المدين»), **Total credit** («إجمالي الدائن») and balance. Below is the list **Source documents** («المستندات المصدر»): the entries that make up the balance.

   ![The account panel](../images/en/steps/reports-09.jpg)

3. Press **Esc** to close the panel.

## How to run the income statement

Who does this: the accountant, at month-end. The manager reads it.

The **income statement** («قائمة الدخل») answers: did the business make money in this period? It shows revenue minus expenses equals **net income** («صافي الدخل»).

1. In the side column, click **Finance & closing** («المالية والإقفال»).
2. At the top, click **Statements & reports** («القوائم والتقارير»).
3. Click **Financial reports** («التقارير المالية»).

   ![Financial reports](../images/en/steps/reports-12.jpg)

4. A row of tabs appears, one tab per report. The page opens on **Trial balance**. That is normal.

   ![One tab per report](../images/en/steps/reports-13.jpg)

5. Click the tab **Income statement** («قائمة الدخل»).
6. Choose the dates in **Period** («الفترة»). Or click a quick button, for example **This year** («هذه السنة»).

   ![Income statement and its dates](../images/en/steps/reports-14.jpg)

**You should see:** boxes with **Revenue** («الإيرادات»), **Expenses** («المصروفات») and **Net income** («صافي الدخل»). Below is one row per account.

![Revenue, expenses and net income](../images/en/steps/reports-15.jpg)

**What "good" looks like:** revenue and expenses look like what you expect for the month. A big jump from last month needs a reason. Ask about it.

## How to run the balance sheet

Who does this: the accountant, at month-end.

The **balance sheet** («الميزانية العمومية») shows the company on one day. It lists what the company has, what it owes, and what belongs to the owners.

1. Open **Financial reports** («التقارير المالية») as above.
2. Click the tab **Balance sheet** («الميزانية العمومية»).
3. Choose the date in **As of** («حتى تاريخ»), usually the last day of the month.

![Balance sheet](../images/en/steps/reports-16.jpg)

**What "good" looks like:** the line **Assets = liabilities + equity** («الأصول = الالتزامات + حقوق الملكية»). Both sides are the same number. **Difference** («الفرق») is `0.00`.

If a total is negative and you do not understand why, ask your manager. Do not try to fix it yourself.

## How to run the cash flow

Who does this: the accountant, at month-end.

The **cash flow** («التدفقات النقدية») shows where cash came from and where it went in a period.

1. Open **Financial reports** («التقارير المالية»).
2. Click the tab **Cash flow** («التدفقات النقدية»).
3. Choose the dates in **Period** («الفترة»).

**You should see:** **Opening cash** («الرصيد الافتتاحي»), **Net change** («صافي التغيّر») and **Closing cash** («الرصيد الختامي»).

**What "good" looks like:** opening cash plus net change equals closing cash. If a number surprises you, ask your manager.

## How to see every movement on one account (account ledger)

Who does this: the accountant, when a balance looks wrong.

The **account ledger** («دفتر حساب») lists every movement on one account, with a running balance. The **General ledger** («دفتر الأستاذ العام») tab does the same for all accounts at once.

1. Open **Financial reports** («التقارير المالية»).
2. Click the tab **Account ledger** («دفتر حساب»).
3. Click **Account** («الحساب») and choose the account. Example: the main cash box.
4. Choose the dates in **Period** («الفترة»).
5. Click **Run report** («عرض التقرير»).

![Account ledger](../images/en/steps/reports-17.jpg)

**You should see:** one row per movement. Each row shows the date, the entry, the amount and the balance after it.

![Every movement with a running balance](../images/en/steps/reports-18.jpg)

Use it to find a mistake. Compare it line by line with the bank statement or the cash count.

## How to run customer aging

Who does this: the accountant or the person who collects money, every week.

The **aging** report shows how much each customer owes, and how late it is.

1. In the side column, click **Selling & collecting** («البيع والتحصيل»).

   ![Selling & collecting](../images/en/steps/reports-19.jpg)

2. At the top, click **Reports** («التقارير»). A menu opens.

   ![Reports](../images/en/steps/reports-20.jpg)

3. Click **Customer receivables aging** («أعمار ديون العملاء»).

   ![Customer receivables aging](../images/en/steps/reports-21.jpg)

4. Choose the date in **As of** («حتى تاريخ»). Usually today.
5. Click **Run report** («عرض التقرير») if the table is empty.

**You should see:** one row per customer. The columns put the money in age groups: **Current** («جاري»), **31–60 days** («31-60 يوم»), **61–90 days** («61-90 يوم»), **91–120 days** («91-120 يوم») and **Over 120 days** («أكثر من 120 يوم»).

![The customer aging table](../images/en/steps/reports-22.jpg)

**How to read it:** the days count from the invoice's **due date**. **Current** («جاري») means not due yet **or up to 30 days late**. Money in **91–120 days** («91-120 يوم») and **Over 120 days** («أكثر من 120 يوم») is old. Call those customers first.

**What "good" looks like:** the report total equals account 1105 (customers) in the trial balance. Use the same date for both. The report shows this check itself. If they differ, tell your manager.

## How to run supplier aging

Who does this: the accountant, every week, to plan payments.

1. In the side column, click **Buying & supply** («الشراء والتوريد»).
2. At the top, click **Reports** («التقارير»).
3. Click **Supplier payables aging** («أعمار ديون الموردين»).
4. Choose the date in **As of** («حتى تاريخ»).
5. Click **Run report** («عرض التقرير»).

**You should see:** one row per supplier, with the same age columns as customer aging. **Current** («جاري») again includes bills up to 30 days late.

**What "good" looks like:** the total equals the suppliers account (2100) in the trial balance. Bring the old amounts to your manager to plan payments.

## How to see a customer statement

Who does this: anyone who may see customers. Use it when a customer asks "how much do I owe?".

1. In the side column, click **Selling & collecting** («البيع والتحصيل»).

   ![Selling & collecting](../images/en/steps/reports-23.jpg)

2. At the top, click **Customers** («العملاء»).

   ![Customers](../images/en/steps/reports-24.jpg)

3. Click the customer's row.

   ![Open the customer](../images/en/steps/reports-25.jpg)

4. Click the tab **Statement** («كشف حساب»).

   ![The Statement tab](../images/en/steps/reports-26.jpg)

**You should see:** four boxes: **Opening balance** («رصيد افتتاحي»), **Total debit** («إجمالي المدين»), **Total credit** («إجمالي الدائن») and **Closing balance** («الرصيد الختامي»). Below is every invoice, payment, return and cheque, with a running balance.

![The customer statement](../images/en/steps/reports-27.jpg)

**How to read it:** invoices add to what the customer owes. Payments, returns and cheques take away. A **minus** closing balance means **you** owe the customer: they paid more than their invoices.

**What "good" looks like:** the tag **Matches the aging report** («مطابق لتقرير أعمار الديون»). If the tag says something different, tell your manager.

## How to read the VAT return

Who does this: the accountant reads it. Only your manager files it.

The **VAT return** («إقرار ضريبة القيمة المضافة») shows the VAT you charged customers and the VAT you paid suppliers.

1. Open **Financial reports** («التقارير المالية»).
2. Click the tab **VAT return** («إقرار ضريبة القيمة المضافة»).
3. Choose the whole month in **Period** («الفترة»): from the 1st to the last day.

**You should see:** **Output tax** («ضريبة المخرجات»): the output VAT, on your sales. **Input tax** («ضريبة المدخلات»): the input VAT, on your purchases. **Net tax** («صافي الضريبة»): the difference.

**How to read it:** a positive net means the company must pay that amount to the tax office. A negative net means the tax office owes the company.

**Do not click File this period's return** («تقديم إقرار هذه الفترة»). Filing blocks every posting in that month. Your manager does it after checking. Print or export the return and give it to your manager.

## Things that look strange but are normal

- **Financial reports** opens on a page called **Trial balance**. It is the first tab. Click the tab you need.
- Some account names stay in Arabic in the English screen. Nobody typed an English name for them.
- The trial balance has a column **Unattributed** («غير مخصص»). It holds amounts with no branch. Your manager reads it.
- Numbers in brackets or with a minus are not always mistakes. If one surprises you, ask before you change anything.
