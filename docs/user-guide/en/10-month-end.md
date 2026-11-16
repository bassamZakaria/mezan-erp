# Month-end

This chapter is the routine for the first days of each new month. It checks that last month's books are complete and right, then closes the month. The accountant does most steps. The manager does the last ones.

**Closing** a month means Mezan refuses any new entry dated in that month. This keeps reports stable after you hand them to the owner or the tax office.

If you do not see a button named in this chapter, your account does not have permission. Ask your system administrator.

In this chapter:

- [The month-end routine, in order](#the-month-end-routine-in-order)
- [Step 1: Make sure everything is entered](#step-1-make-sure-everything-is-entered)
- [Step 2: Month-end entries](#step-2-month-end-entries)
- [Step 3: Foreign currency revaluation](#step-3-foreign-currency-revaluation)
- [Step 4: Bank reconciliation](#step-4-bank-reconciliation)
- [Step 5: Balance reconciliation](#step-5-balance-reconciliation)
- [Step 6: Trial balance](#step-6-trial-balance)
- [Step 7: Income statement and balance sheet](#step-7-income-statement-and-balance-sheet)
- [Step 8: VAT return](#step-8-vat-return)
- [Step 9: The Close workspace checks](#step-9-the-close-workspace-checks)
- [Step 10: Close the month](#step-10-close-the-month)
- [WARNING: never click Lock](#warning-never-click-lock)

## The month-end routine, in order

Do the steps in this order. Each one depends on the one before.

| # | Step | Who |
|---|---|---|
| 1 | Make sure everything of the month is entered | Accountant |
| 2 | Month-end entries: recurring entries, depreciation, stock write-down, contract revenue | Accountant and manager |
| 3 | Foreign currency revaluation | Manager |
| 4 | Bank reconciliation, for each bank account | Accountant |
| 5 | Balance reconciliation | Accountant |
| 6 | Trial balance | Accountant |
| 7 | Income statement and balance sheet | Accountant, then manager |
| 8 | VAT return | Accountant prints, manager files |
| 9 | Close workspace checks | Accountant and manager |
| 10 | Close the month | Manager |

**Run the reports (steps 6 to 8) only after steps 2 and 3.** Before that, the reports leave out depreciation and the other month-end entries. If a later step adds an entry (for example bank charges found in step 4), run the reports again.

## Step 1: Make sure everything is entered

Who does this: the accountant.

1. Collect every paper of the month: sales invoices, supplier bills, receipts, expense slips, bank slips.
2. Check that each one is in Mezan and **confirmed** or **posted**.
3. If your company runs payroll in Mezan, check with your manager that the month's payroll is approved.
4. Look for drafts. In each list (sales invoices, purchase invoices, cash vouchers, journal entries), click the **Draft** («مسودة») filter.
5. Write down each draft of the month. A draft you created by mistake, you may delete. Give your manager the list of the other drafts. Your manager decides what happens to each one.
6. Record every sales and purchase return before the month ends. A return is always dated today. It cannot be back-dated.

A draft left in the month stops the month from closing. See "Journal entries", "Draft entries".

## Step 2: Month-end entries

Who does this: the accountant prepares. The manager runs the ones that need a manager.

Some costs belong to the month but no paper arrives for them. Do each one that your company uses, dated the last day of the month:

- **Recurring entries**, such as rent or accruals. Write each one as a manual journal entry. Do not use **Recurring journals** («القيود المتكررة»): its drafts cannot be posted. See "Journal entries", "Recurring templates".
- **Depreciation of fixed assets.** See "Fixed assets", "How to run the monthly depreciation".
- **Write-down of old stock.** See "Stock", "How to run the monthly write-down of old stock".
- **Contract revenue.** See "Contracting", "How to run revenue recognition at month end".

If you are not sure which of these your company uses, ask your manager. Skip the ones it does not use.

## Step 3: Foreign currency revaluation

Your manager does this. Skip it if your company has no customers, suppliers or bank accounts in a foreign currency.

At month-end, money in dollars or euros is worth a different amount of pounds. **Foreign currency revaluation** («إعادة تقييم العملات الأجنبية») records that change.

Your manager:

1. Opens **Finance & closing** («المالية والإقفال») → **Reconciliation & closing** («المطابقة والإقفال») → **Foreign currency revaluation** («إعادة تقييم العملات الأجنبية»).
2. Checks **As of (entry date)** («إلى تاريخ (تاريخ القيد)»): the last day of the month.
3. Clicks **Preview** («معاينة») and reads **Total gains** («إجمالي المكاسب») and **Total losses** («إجمالي الخسائر»).
4. Clicks **Post revaluation** («ترحيل التقييم»).

**Post revaluation** posts at once, with no "are you sure?". Your manager should always click **Preview** first. Mezan only uses exchange rates that are approved.

**The next day, Mezan reverses it by itself.** The box **Reverses automatically (reversing entry on …)** («العكس التلقائي (قيد عكسي في …)») is ticked when the page opens. So on the first day of the new month you see the opposite entry in the ledger. This is normal. Do not post anything to undo it.

## Step 4: Bank reconciliation

Who does this: the accountant.

**Bank reconciliation** compares the bank's statement with the bank account in Mezan. Every line on the statement must match a movement in Mezan. At the end the **difference** must be zero.

Before you start, get the month's statement from the bank as a file. A CSV file is easiest. Ask your manager how to get it.

### How to import the bank statement

1. In the side column (on the left in English, on the right in Arabic), click **Finance & closing** («المالية والإقفال»).

   ![Finance & closing](../images/en/steps/bank-rec-01.jpg)

2. At the top, click **Reconciliation & closing** («المطابقة والإقفال»). A menu opens.

   ![Reconciliation & closing](../images/en/steps/bank-rec-02.jpg)

3. Click **Bank reconciliation** («تسوية كشوف البنك»).

   ![Bank reconciliation](../images/en/steps/bank-rec-03.jpg)

4. Click **Import a statement** («استيراد كشف بنك»).

   ![Import a statement](../images/en/steps/bank-rec-04.jpg)

5. A panel opens. Fill it from top to bottom:

   ![The import panel](../images/en/steps/bank-rec-05.jpg)

   - **Treasury account \*** («حساب الخزينة *»): choose the bank account.
   - **Source \*** («المصدر *»): the type of file. Leave **CSV file** («ملف CSV») if your file is CSV.
   - **Statement file \*** («ملف الكشف *»): click and choose the file from your computer.
   - **Period start \*** («بداية الفترة *») and **Period end \*** («نهاية الفترة *»): the first and last day on the statement.
   - **Opening balance \*** («الرصيد الافتتاحي *») and **Closing balance \*** («الرصيد الختامي *»): copy them from the paper statement.
   - **Statement number** («رقم الكشف»): optional.
   - **Column mapping \*** («تعيين الأعمدة *»): tell Mezan which column of the file is the date, the description and the amount. Mezan remembers this for next time.

6. Click **Import** («استيراد»).

**You should see:** the statement in the list with the status **Being reconciled** («قيد التسوية»).

If you are not sure about the column mapping, stop and ask your manager. A wrong mapping gives wrong amounts.

### How to match the lines

1. At the end of the statement's row, click **⋮**.
2. Click **Open reconciliation** («فتح التسوية»).

   ![Open reconciliation](../images/en/steps/bank-rec-06.jpg)

3. Look at the top. **Difference** («الفرق») shows how far you are from the end. It must reach zero.

   ![The difference must reach zero](../images/en/steps/bank-rec-07.jpg)

4. Click **Suggest matches** («اقتراح المطابقات»). Mezan pairs bank lines with movements in the books.

   ![Suggest matches](../images/en/steps/bank-rec-08.jpg)

5. Look at the two tabs: **For review** («للمراجعة») and **Matched** («مطابَقة»).

   ![For review and Matched](../images/en/steps/bank-rec-09.jpg)

6. On **For review**, read the first line. It shows the bank line and, next to it, the movement Mezan suggests.
7. If they are the same money (same amount, close date), click **Accept** («قبول»).

   ![Accept](../images/en/steps/bank-rec-10.jpg)

8. If they are not the same money, click **Reject** («رفض»).
9. Repeat steps 6 to 8 for every line.

   ![The line moved to Matched](../images/en/steps/bank-rec-11.jpg)

**Lines with no partner:**

- **A bank line with nothing in Mezan** (for example bank charges): tell your manager. They may use **Create entry** («إنشاء قيد») to record it.
- **Several movements for one bank line**: use **Match manually** («مطابقة يدوية»). Tick the movements, then click **Match selected** («مطابقة المحدد»).
- **You accepted a wrong pair**: on **Matched**, click **Unmatch** («إلغاء المطابقة») on that line.

### How to finish

1. Check that **Difference** («الفرق») is `0.00`.
2. Tell your manager the reconciliation is ready.
3. Your manager clicks **Finish reconciliation** («إنهاء التسوية»).

   ![Finish reconciliation](../images/en/steps/bank-rec-12.jpg)

4. A window asks **Finalize the reconciliation for good** («إنهاء التسوية نهائياً»). It warns that the statement cannot be reopened afterwards.
5. Your manager clicks **Finalize for good** («إنهاء نهائي»).

**Finish is final.** After it, nobody can change the matches. Do not click it if the difference is not zero.

## Step 5: Balance reconciliation

Who does this: the accountant.

**Balance reconciliation** checks that the customers' and suppliers' own balances add up to their accounts in the books.

1. In the side column, click **Finance & closing** («المالية والإقفال»).
2. At the top, click **Reconciliation & closing** («المطابقة والإقفال»).
3. Click **Balance reconciliation** («مطابقة الأرصدة»).
4. Click **Refresh** («تحديث»).

![Balance reconciliation](../images/en/screens/reconciliation.jpg)

**You should see:** **Every balance matches** («جميع الأرصدة متطابقة»). In the table **Reconciliation summary** («ملخص المطابقة»), every row says **Matched** («متطابق»).

If you see **There are differences that need review** («توجد فروقات تحتاج إلى مراجعة»), a row says **Not matched** («غير متطابق»). Do not try to fix it with a journal entry. Take a photo of the screen and give it to your manager.

## Step 6: Trial balance

Who does this: the accountant.

1. Run the **Trial balance** («ميزان المراجعة») with **As of** («حتى تاريخ») = the last day of the month. See "Reports".
2. Check the green line **The books balance — total debit equals total credit** («الدفاتر متوازنة — إجمالي المدين يساوي إجمالي الدائن»).
3. Check the cash account against the cash you counted on the last day.
4. Check each bank account against the bank statement's closing balance.
5. Click **Export Excel** («تصدير Excel») and keep the file.

## Step 7: Income statement and balance sheet

Who does this: the accountant runs them. The manager reads them.

1. Run the **Income statement** («قائمة الدخل») for the month, from the 1st to the last day.
2. Run the **Balance sheet** («الميزانية العمومية») as of the last day.
3. Compare them with last month. Write down every number that changed a lot.
4. Give both reports and your notes to your manager.

See "Reports" for the steps.

## Step 8: VAT return

Who does this: the accountant prints it. Only the manager files it.

1. Open **Financial reports** («التقارير المالية») and the tab **VAT return** («إقرار ضريبة القيمة المضافة»).
2. Choose the whole month in **Period** («الفترة»).
3. Click **Print** («طباعة») or **Export Excel** («تصدير Excel»).
4. Give it to your manager.
5. Your manager posts the VAT offset entry (clears input VAT 1400 against 2200) before paying the net amount. See "Accounting in plain words", "VAT in one minute".

Do **not** click **File this period's return** («تقديم إقرار هذه الفترة»). After filing, Mezan refuses any posting dated in that month. Your manager files it after the tax return is really sent.

## Step 9: The Close workspace checks

Who does this: the accountant prepares. The manager decides.

The **Close workspace** («مساحة الإقفال») runs a list of checks on the month. It shows what still stops the month from closing, with a button to fix each one.

1. In the side column, click **Finance & closing** («المالية والإقفال»).

   ![Finance & closing](../images/en/steps/close-period-01.jpg)

2. At the top, click **Reconciliation & closing** («المطابقة والإقفال»).

   ![Reconciliation & closing](../images/en/steps/close-period-02.jpg)

3. Click **Close workspace** («مساحة الإقفال»). It is the last line of the menu.

   ![The Reconciliation & closing menu](../images/en/steps/bank-rec-03.jpg)

4. The **Fiscal periods** page also has a **Close workspace** button. Your manager may use that way.

   ![The Close workspace button](../images/en/steps/close-period-07.jpg)

5. In **Fiscal period** («الفترة المالية»), choose the month you are closing.

   ![Choose the month](../images/en/steps/close-period-08.jpg)

6. Read the line at the top, for example **5 of 10 checks clear** («5 من 10 فحوص مكتملة»).
7. Read each red item. It says what is still missing. Click its button to open the screen that fixes it.

   ![Each red item says what still blocks the close](../images/en/steps/close-period-09.jpg)

8. Fix what you can. Bring the rest to your manager.
9. Click **Re-run checks** («إعادة الفحص») after each fix.

The checks include:

- **Unposted documents** («المستندات غير المرحَّلة»): drafts left in the month. Drafts made by a recurring template: your manager deletes them. Then you write the manual entries.
- **Documents awaiting approval** («مستندات بانتظار الاعتماد»).
- **Sub-ledgers tie to their control accounts** («مطابقة الدفاتر المساعدة مع حسابات المراقبة»): step 5.
- **Trial balance balances** («توازن ميزان المراجعة»): step 6.
- **Bank statements** («كشوف البنوك»): step 4.
- **Foreign-currency revaluation** («إعادة تقييم العملات الأجنبية»): step 3.
- **Recurring journals due** («القيود المتكررة المستحقة») and **Depreciation run** («تشغيل الإهلاك»): step 2.
- **Document number sequence** («تسلسل أرقام المستندات») and **E-invoice errors** («أخطاء الفاتورة الإلكترونية»).

**You should see, when all is done:** **Every check is clear — the period is ready to close.** («كل الفحوص مكتملة — الفترة جاهزة للإقفال.»)

**Close period** («إقفال الفترة») stays grey until every check is clear. Under it you may read: **Resolve the open checks first. Overriding them needs the "override close checks" permission.** In Arabic the message is:

> عالج الفحوص غير المكتملة أولاً. تجاوزها يتطلب صلاحية «تجاوز فحوص الإقفال».

![Close period stays grey](../images/en/steps/close-period-10.jpg)

## Step 10: Close the month

Your manager does this.

1. In the **Close workspace** («مساحة الإقفال»), with every check clear, click **Close period** («إقفال الفترة»).
2. A window asks **Close [month]?** («إقفال …؟»). It explains that no posting dated in the month will be accepted.
3. Read it, then confirm.

A **closed** month can still be reopened by the manager if a real mistake is found. Reopening is done from **Fiscal periods** («الفترات المالية»). Read the warning below first. Do it only with the owner's or auditor's agreement.

## WARNING: never click Lock

The **Fiscal periods** («الفترات المالية») page is titled **Financial periods**. It has one row per month. Each row has a **⋮** menu at its end:

- An **Open** («مفتوحة») month: **Close** («إغلاق»).
- A **Closed** («مغلقة») month: **Reopen** («إعادة فتح») and **Lock** («قفل»), next to each other.
- A **Locked** («مقفلة») month: nothing.

![One row per month](../images/en/steps/close-period-04.jpg)

**Lock is permanent.** A locked month can never be reopened, and nothing can ever be posted to it. Nobody can undo it.

**Lock runs the moment you click it.** There is no "are you sure?" window. When your manager reopens a month, **Lock** is right next to **Reopen**. One wrong click locks the month forever.

![Locked at once](../images/en/steps/close-period-06.jpg)

**On the Arabic screen, the words look alike. Read them letter by letter:**

| Arabic word on a button | What it does | Can it be undone? |
|---|---|---|
| «إغلاق» or «إقفال» | Close | Yes, a manager can reopen the month. |
| «قفل» | Lock | **Never.** |

The status words follow the same pattern: «مغلقة» means closed, «مقفلة» means locked. If the button says «قفل», stop. Do not click it.

Rules:

- **Accountants: never open the ⋮ menu on the Fiscal periods page.** You do not need it.
- **Managers: close months from the Close workspace, not from this menu.** The Close workspace runs the checks first. It also asks "are you sure?" before closing.
- **Lock a month only when the owner decides it.** Do it only from the Close workspace. Its **Lock period permanently** («قفل الفترة نهائياً») button asks **Lock [month] permanently?** («قفل … نهائياً؟») before it acts.

The **Close** («إغلاق») choice in the same menu also runs at once with no question. Use the Close workspace instead.

**If something goes wrong:**

- **You locked a month by mistake.** It cannot be undone. Tell your manager at once, the same day.
- **A document is refused because its month is closed.** See "Fixing mistakes".
