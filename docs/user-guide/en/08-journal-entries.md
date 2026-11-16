# Journal entries

This chapter shows how to write a journal entry by hand, check it, post it and reverse it. The accountant does this work. Read "Accounting in plain words" first.

In this chapter:

- [When to write a journal entry by hand](#when-to-write-a-journal-entry-by-hand)
- [How to write and post a journal entry](#how-to-write-and-post-a-journal-entry)
- [How to look at an entry](#how-to-look-at-an-entry)
- [How to reverse a posted entry](#how-to-reverse-a-posted-entry)
- [Draft entries](#draft-entries)
- [Recurring templates](#recurring-templates)

## When to write a journal entry by hand

**Most of the time, do not.** Mezan writes the entry for you when you confirm a document:

| What happened | Use this, not a journal entry | Chapter |
|---|---|---|
| You sold to a customer | Sales invoice | "Customers and sales" |
| A customer paid you | Collection on the invoice, or a receipt voucher | "Customers and sales" |
| You bought from a supplier | Purchase invoice | "Suppliers and purchases" |
| You paid a supplier | Payment voucher | "Cash, bank and cheques" |
| You paid an expense in cash | **Other expense** voucher | "Cash, bank and cheques" |
| You moved money from the cash box to the bank | Transfer voucher | "Cash, bank and cheques" |

A journal entry for these counts the money twice. It can also make customer and supplier balances wrong.

**Write a journal entry by hand only for special cases**, when your manager asks. Examples:

- An expense you owe but have not paid yet, at the end of the month (an **accrual**). The standard chart of accounts has no account for this. Your manager must first add one, for example **Accrued expenses** («مصروفات مستحقة») under 2000 Liabilities. Do not use 2100, 2130 or 2180 for it.
- Moving an amount from a wrong account to the right one, when no document did it.
- A correction your manager or auditor gives you on paper.

When in doubt, ask your manager before you post.

## Where to find journal entries

In the side column (on the left in English, on the right in Arabic), click **Finance & closing** («المالية والإقفال»). At the top, click **Journal entries** («القيود المحاسبية»).

![The journal entries list](../images/en/screens/journals.jpg)

The list shows every entry in the books, by hand or made by documents. Each row shows:

- **Entry number** («رقم القيد»), for example `JE-001977`.
- **Date** («التاريخ») and **Description** («البيان»).
- **Source** («المصدر»): **Manual entry** («قيد يدوي») if a person wrote it, or the document that made it.
- **Total debit** («إجمالي المدين») and **Status** («الحالة»).

The status buttons above the list filter it: **All** («الكل»), **Draft** («مسودة»), **Posted** («مرحل») and **Reversed** («معكوس»).

## Four rules for journal entries

1. **Post means final.** **Post entry** («ترحيل القيد») puts the entry in the books at once. There is no draft step and no approval. Check everything before you click.
2. **Debit must equal credit.** Mezan will not post an entry that is out of balance.
3. **Type the date as year-month-day.** Example: `2026-11-16`. Type the dashes yourself.
4. **Choose detail accounts only.** A parent account («حساب رئيسي») cannot take money. Choose a detail account («حساب تفصيلي»), the lowest account in the list.

## How to write and post a journal entry

Who does this: the accountant.

**Example:** the November electricity bill for the warehouse, 500 EGP. It arrived on 30 November and will be paid in December. Your manager asks you to record it in November as an accrual. Your manager has already added the **Accrued expenses** account.

If you paid a bill in cash today, do **not** use a journal entry. Use an **Other expense** voucher. See "Cash, bank and cheques".

1. In the side column, click **Finance & closing** («المالية والإقفال»).

   ![Finance & closing](../images/en/steps/journal-01.jpg)

2. At the top, click **Journal entries** («القيود المحاسبية»).

   ![Journal entries](../images/en/steps/journal-02.jpg)

3. Click **New entry** («قيد جديد»). The page **Create a journal entry** («إنشاء قيد يومي») opens.

   ![New entry](../images/en/steps/journal-03.jpg)

4. Check **Entry date \*** («تاريخ القيد *»). It already shows today. For this example, delete it and type the last day of the month as year-month-day: `2026-11-30`.
5. In **Description \*** («الوصف *»), type what the entry is for. Example: `Warehouse electricity bill, November (accrued)`.

   ![Entry date and description](../images/en/steps/journal-04.jpg)

6. On the first line, click **Account** («الحساب») and choose the expense account. Example: **5910 — Other Expenses**.
7. On the same line, type `500` in **Debit** («مدين»).

   ![Line 1: account and debit](../images/en/steps/journal-05.jpg)

8. Look at the **Balance** («التوازن») panel at the bottom. It says **Out of balance** («غير متوازن»). **Post entry** («ترحيل القيد») is grey. This is normal: the entry has only one side so far.

   ![Out of balance](../images/en/steps/journal-06.jpg)

9. On the second line, click **Account** («الحساب») and choose the accrued expenses account your manager added.
10. On the same line, type `500` in **Credit** («دائن»).
11. Look at the **Balance** panel again. It now says **Balanced ✓** («متوازن ✓»). **Difference** («الفرق») is `0.00`.
12. Read every line once more: accounts, amounts, date.
13. Click **Post entry** («ترحيل القيد») at the top of the page.

**You should see:** the list of journal entries. Your entry is at the top with a new number and the status **Posted** («مرحل»). Its source is **Manual entry** («قيد يدوي»).

![The posted entry in the list](../images/en/steps/journal-09.jpg)

**What happens in the books:** November's expenses go up by 500, and the company now shows that it owes 500.

**When the bill is paid in December, tell your manager first.** The payment must reduce the accrued expenses account, not go to an expense again. Otherwise the 500 is counted twice.

To leave without saving anything, click **Cancel** («إلغاء»).

If you do not see the **New entry** button, your account does not have permission. Ask your system administrator.

### More about the lines

- **One side only.** Each line has an amount in **Debit** or in **Credit**, never both. Typing in one box empties the other.
- **More lines.** Click **Add line** («إضافة سطر») for a third line. Click **✕** at the end of a line to remove it. An entry needs at least two lines.
- **Amounts.** Type numbers without commas. Use a dot for piastres: `1850.50`.
- **The line description.** Under each line, **Description** («البيان») is optional. Use it to explain that line.

### The Balance panel

The **Balance** («التوازن») panel shows:

- **Total debit** («إجمالي المدين») and **Total credit** («إجمالي الدائن»).
- **Difference** («الفرق»): debit minus credit. It must be `0.00`.
- A tag: **Balanced ✓** («متوازن ✓») or **Out of balance** («غير متوازن»).

**Post entry** stays grey until all of these are true:

- Debit equals credit, and the total is not zero.
- Every line has an account and one amount.
- The description is filled.
- Every customer or supplier line names the customer or supplier (see below).

### Lines on the customers or suppliers account

Two accounts are special: **1105** (customers) and **2100** (suppliers). These are **control accounts**. They hold the total that all customers owe, or that you owe all suppliers.

When you choose one of them, a box appears in **Customer / supplier** («العميل / المورد»). You must fill it:

1. Click **Choose the customer** («اختر العميل») or **Choose the supplier** («اختر المورد»).
2. Click the right name in the list.

Without a name, Mezan shows: **A line on the receivables or payables control account must name its customer or supplier.** («سطر على حساب مراقبة العملاء أو الموردين يجب أن يحدد العميل أو المورد.»)

This keeps each customer's and supplier's own balance correct.

### Cost centre

A **cost centre** («مركز التكلفة») is a label for a department or activity, for example **Sales** or **Administration**. It lets your manager see the profit or cost of each part of the business.

Under each line, click **Cost center** («مركز التكلفة») and choose one. If you do not know, leave **No cost center** («بدون مركز تكلفة»). Ask your manager which cost centres your company uses.

The boxes **Branch** («الفرع») and **Project** («المشروع») work the same way. Leave them empty unless your manager tells you.

**If something goes wrong:**

- **The entry is out of balance — posting stays disabled until debit equals credit** («القيد غير متوازن — زر الترحيل معطّل حتى يتساوى المدين والدائن»). Add the totals again. Look for a missing line or a wrong amount.
- **Fiscal period … is closed and does not accept postings.** («… مغلقة ولا تسمح بالترحيل.») The same message may say **locked** («مقفلة»). The date is in a month that is already closed. Check the date. If the date is right, ask your manager.
- **No fiscal period covers the date …** («لا توجد فترة محاسبية تغطي التاريخ …») The date is outside the company's years. Check the year you typed. If it is right, ask your manager.
- **A message in Arabic about the date format** («تاريخ القيد يجب أن يكون بصيغة YYYY-MM-DD …»). The date is not typed as year-month-day. Type it like `2026-11-16`. This message may appear in Arabic even in the English screen.
- **Account … is a header account and cannot be posted to.** («… حساب تجميعي، ولا يمكن الترحيل إليه.») You chose a parent account. Mezan's message calls it a header account. Choose a detail account under it.
- **Account … is inactive and cannot be posted to.** («… غير نشط، فلا يمكن الترحيل إليه.») Choose another account, or ask your manager.
- **The entry could not be posted.** («تعذر ترحيل القيد.») Try again once. If it repeats, take a photo of the screen and tell your manager.

## How to look at an entry

Who does this: anyone who may see journal entries.

1. Open **Journal entries** («القيود المحاسبية»).
2. In **Search by entry number…** («بحث برقم القيد...»), type the entry number. You can also type a voucher number, for example `CV-001014`, to find the entry it made.
3. Click the row.

**You should see:** the entry number at the top with its status. Below are the date, the source, the totals, and the tab **Entry lines** («بنود القيد») with every account and amount.

Buttons at the top: **Print** («طباعة»), and for a posted manual entry **Reverse entry** («عكس القيد»).

Ignore the **Awaiting approval** («بانتظار الموافقة») step at the top. Manual entries skip it.

## How to reverse a posted entry

Who does this: the accountant, after the manager agrees.

You cannot edit or delete a posted entry. To cancel it, you **reverse** it. Mezan posts a mirror entry: every debit becomes a credit, and every credit a debit. Then you post the correct entry.

1. Open the entry you want to cancel.
2. Click **Reverse entry** («عكس القيد»).

   ![Reverse entry](../images/en/steps/journal-10.jpg)

3. A window opens: **Reverse this entry?** («عكس هذا القيد؟»).
4. Check **Reversal date** («تاريخ العكس»). It shows today. It cannot be before the date of the original entry.
   - If the original entry is dated in this month, keep today.
   - If the original entry is dated in an earlier month that is still open, change it to the original entry's date. Then the mistake and its fix are in the same month.
   - If that earlier month is closed, stop. Click **Go back** («رجوع») and ask your manager.
5. Click **Reverse entry** («عكس القيد») in the window. To leave without reversing, click **Go back** («رجوع»).

   ![Choose the date and confirm](../images/en/steps/journal-11.jpg)

**You should see:** the status **Reversed** («معكوس»).

![The entry is reversed](../images/en/steps/journal-12.jpg)

When you search for the entry number, you see two rows: the original and its reversal.

![The original and its reversal](../images/en/steps/journal-13.jpg)

Now write the correct entry as a new entry.

**If something goes wrong:**

- **This entry belongs to document … and is not reversed from the journal.** («القيد يخص المستند … ولا يُعكس من دفتر اليومية.») A document made this entry. Go to that document and fix it there. See "Fixing mistakes".
- **Entry … is itself a reversal and cannot be reversed.** («القيد … قيد عكسي ولا يُعكس.») This entry is already a reversal. Do not reverse it. If you need the original entry back, write it again as a new entry.
- **Mezan says the month is closed or locked.** Choose a date in an open month, or ask your manager.

## Draft entries

Some entries in the list have the status **Draft** («مسودة»). Click **Draft** above the list to see them.

![The Draft filter](../images/en/steps/journal-14.jpg)

A draft is **not** in the books. Drafts come from recurring templates (see below) or from data brought in by your company.

When you open a draft, you see **Delete** («حذف»), **Edit** («تعديل»), **Print** («طباعة») and **Save as recurring template** («حفظ كقالب متكرر»). There is **no Post button** on a draft.

![A draft entry](../images/en/steps/journal-15.jpg)

**Edit** («تعديل») lets you change the lines. **Save changes** («حفظ التعديلات») keeps it as a draft. It does not post it.

![Editing a draft](../images/en/steps/journal-16.jpg)

**What to do with a draft:**

- **First look at the Source column.** If it does not say **Manual entry** («قيد يدوي»), a template or the system made the draft. Do not edit or delete it. Tell your manager.
- **If the draft is wrong or not needed:** click **Delete** («حذف»). Mezan asks **Delete this draft entry?** («حذف القيد المسودة؟»). Confirm. It is gone for good.
- **If the draft must go into the books:** do not try to post it yourself. Write down its number and tell your manager.

A draft left in a month stops that month from being closed. See "Month-end".

## Recurring templates

Some entries repeat every month, for example rent or a monthly accrual. A **recurring template** («قالب») saves the lines so nobody types them again.

### How to save an entry as a template

Who does this: the accountant, when the manager asks.

1. Open a posted entry that has the right lines.
2. Click **Save as recurring template** («حفظ كقالب متكرر»).
3. A window opens: **Save this entry as a recurring template** («حفظ هذا القيد كقالب متكرر»).
4. In **Name** («الاسم»), type a clear name. Example: `Warehouse rent`.
5. In **Frequency** («التكرار»), choose **Monthly** («شهري»), **Quarterly** («ربع سنوي») or **Yearly** («سنوي»).
6. In **Start date** («تاريخ البداية»), choose the first month.
7. Switch on **Auto-reverse next period (for accruals)** («عكس تلقائي بالفترة التالية (للاستحقاقات)») only if your manager says so.
8. Click **Save** («حفظ»).

**You should see:** **The entry was saved as a recurring template.** («تم حفظ القيد كقالب متكرر.»)

If Mezan refuses, your account may not handle templates. Ask your manager to save it.

### Generating the monthly entries

Your manager does this. The manager opens **Recurring journals** («القيود المتكررة») and clicks **Generate due drafts** («توليد المسودات المستحقة»).

The result is **draft** entries. A draft cannot be posted from the Journal entries screen. If you see a draft made by a template, do not post it, edit it or delete it. Tell your manager, and give them its number.
