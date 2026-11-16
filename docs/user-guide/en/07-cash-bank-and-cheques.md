# Cash, bank and cheques

This chapter shows how to record money that comes in or goes out. It also shows how to move money to the bank and follow cheques. The cashier and the accountant do this work every day.

If you do not see a button from this chapter, your account does not have permission. Ask your system administrator.

In this chapter:

- [Cash boxes and bank accounts](#cash-boxes-and-bank-accounts)
- [Which voucher to use](#which-voucher-to-use)
- [Record an expense](#how-to-record-an-expense)
- [Record other income](#how-to-record-other-income)
- [Move money between the cash box and the bank](#how-to-move-money-between-the-cash-box-and-the-bank)
- [Confirm a draft voucher](#how-to-confirm-a-draft-voucher)
- [Cheques](#cheques)
- [Count the cash at the end of the day](#how-to-count-the-cash-at-the-end-of-the-day)

## Before you start

- All these screens are in the side column, under **Treasury** («الخزينة»).
- At the top you see **Overview** («نظرة عامة»), **Cash vouchers** («السندات النقدية»), **Cheque register** («سجل الشيكات») and **Treasury accounts** («حسابات الخزينة»).
- **Cheque register** is a separate part of Mezan. If it is missing, your company may not have it. Ask your manager.
- If you cannot find a screen, click **All screens** («كل الشاشات») in the side column and type the screen's name.
- In the pictures, the red frame shows what to click. In some pictures the red number is not the same as your step number. Follow the step text and click what the red frame shows.

## Cash boxes and bank accounts

Mezan calls every place that holds money a **treasury account** («حساب خزينة»). There are two kinds:

- a **cash box** («خزينة نقدية»), such as the drawer in the shop, type **Cash** («نقدي»);
- a **bank account** («حساب بنكي»), type **Bank** («بنكي»).

To see them, click **Treasury** («الخزينة») in the side column. At the top, click **Treasury accounts** («حسابات الخزينة»).

![The Treasury accounts screen](../images/en/screens/treasury-accounts.jpg)

Each row shows the account's name, type, currency and **Balance** («الرصيد»). The balance comes straight from the books. Click a row to see every movement on that account.

A cash box can never go below zero. Mezan refuses a payment that would make it negative.

### How to add a cash box or bank account

Who does this: your manager.

1. In the side column, click **Treasury** («الخزينة»).
2. At the top, click **Treasury accounts** («حسابات الخزينة»).
3. Click **Add account** («إضافة حساب»). A panel opens on the side.
4. In **Account name \*** («اسم الحساب *»), type the name, for example `Giza branch cash box`.
5. In **Code \*** («الكود *»), type a short code that no other account uses, for example `CASH-003`.
6. Click **Account type \*** («نوع الحساب *») and choose **Cash** («نقدي») or **Bank** («بنكي»).
7. In **Currency \*** («العملة *»), type `EGP`.
8. Click **Branch \*** («الفرع *») and choose the branch that uses this account.
9. Leave **Ledger account** («حساب دفتر الأستاذ») empty. Mezan makes and links the account in the books by itself.
10. Leave **Opening balance (optional)** («الرصيد الافتتاحي (اختياري)») empty. A figure typed here does **not** go into the books. Always use **Set opening balance** in the next task to put in the starting money.
11. Click **Add** («إضافة»).

**You should see:** the new account in the list with a **Balance** of `0.00`.

**If something goes wrong:**

- **Code "…" is already in use — choose another.** («الكود "…" مستخدم بالفعل — اختر كوداً آخر.») Type another code.

### How to put the starting money in a new cash box

Who does this: your manager.

1. In **Treasury accounts** («حسابات الخزينة»), find the new account. Its balance must be `0.00`.
2. Open the row's ⋮ menu and click **Set opening balance** («تعيين رصيد افتتاحي»).
3. In **Balance** («الرصيد»), type the money in the box today.
4. Check the **Date** («التاريخ»).
5. Click **Save** («حفظ»).

**You should see:** the new amount in the **Balance** column.

This records the starting money in the books against the opening balances account.

## Which voucher to use

A **voucher** («سند») records money that comes in or goes out of a cash box or bank. Every voucher starts on the same screen: **Treasury** › **Cash vouchers** › **New voucher** («سند جديد»). Mezan then asks you to **Choose a voucher type** («اختر نوع السند»).

| Voucher type | Arabic | When to use it |
|---|---|---|
| **Collect from customer** | «تحصيل من عميل» | A customer pays you. Link it to their invoices afterwards. |
| **Pay supplier** | «دفع لمورد» | You pay a supplier. It can hold back withholding tax, but only if the supplier charges no VAT. For any other supplier, ask your manager. See "Suppliers and purchases". |
| **Refund a customer** | «رد مبلغ لعميل» | You give back money a customer paid by mistake. Ask your manager first. For goods that came back, do not use it: refund from the sales return (see "Customers and sales"). Using both pays the customer twice. |
| **Refund from supplier** | «استرداد من مورد» | A supplier gives you money back, for example after a purchase return. |
| **Other expense** | «مصروف آخر» | You pay a cost that is not a supplier invoice: rent, repairs, electricity, delivery. |
| **Other income** | «إيراد آخر» | You receive money that is not from a sale, for example a bank gift. |
| **Transfer between treasuries** | «تحويل بين الخزائن» | You move money between your own cash boxes and banks. |
| **Payment to the tax authority** | «دفع لمصلحة الضرائب» | Use it **only to pay VAT**. It lowers only the VAT you owe (account 2200). At month-end your manager clears the input VAT (1400) against 2200 with a manual journal entry. Ask your manager before you pay VAT. Do not use it for withholding tax, salary tax or social insurance. For those, ask your manager. |
| **Partner capital injection** | «ضخ رأس مال من الشريك» | An owner puts money into the company. |
| **Partner drawings** | «سحب شخصي للشريك» | An owner takes money out for personal use. |
| **Advance from a contracting customer** | «دفعة مقدمة من عميل مقاولات» | A contracting customer pays before work is done. It needs a project. |

Ask your manager before you use the last three types.

### Three things that are true for every voucher

1. **Create and confirm** («إنشاء وتأكيد») puts the voucher in the books at once. If you are allowed to confirm, there is no draft step. Check every box before you click.
2. **Treasury account \*** («حساب الخزينة *») always starts with the first cash box. Check that it is the box that really holds the money.
3. **Date \*** («التاريخ *») is a text box. Type the date as year-month-day, for example `2026-11-16`.

A posted voucher cannot be changed. If it is wrong, the treasurer or the accountant uses **Reverse voucher** («عكس السند»), after the manager agrees. If the voucher is dated in an earlier month that is still open, type the voucher's own date in **Reversal date** («تاريخ العكس»). Then the mistake and its fix are in the same month. If that month is closed, only your manager decides. If Mezan fills in a different date by itself, stop and ask your manager. See "Fixing mistakes".

## How to record money a customer pays you (receipt voucher)

Who does this: the cashier.

Use **Collect from customer** («تحصيل من عميل»). The steps, with pictures, are in "Customers and sales", in the task "How to collect money with a receipt voucher". Do not forget the second part: link the money to the invoices on the tab **Invoice allocations** («تخصيص على الفواتير»).

## How to record money you pay a supplier (payment voucher)

Who does this: the cashier.

Use **Pay supplier** («دفع لمورد»). The steps, with pictures, are in "Suppliers and purchases", in the task "How to pay a supplier".

## How to record an expense

Who does this: the cashier or the accountant.

Use **Other expense** («مصروف آخر») for costs such as rent, repairs, electricity or delivery. **Always open Contra account and choose the expense account yourself.** The **contra account** («الحساب المقابل») says what the money was spent on.

1. In the side column, click **Treasury** («الخزينة»).

   ![Treasury in the side column](../images/en/steps/expense-01.jpg)

2. At the top, click **Cash vouchers** («السندات النقدية»).

   ![The Cash vouchers tab](../images/en/steps/expense-02.jpg)

3. Click **New voucher** («سند جديد»).

   ![The New voucher button](../images/en/steps/expense-03.jpg)

4. Click the card **Other expense** («مصروف آخر»).

   ![The Other expense card](../images/en/steps/expense-04.jpg)

5. In **Amount \*** («المبلغ *»), type the money you paid, for example `150`. Then look at **Contra account \*** («الحساب المقابل *»). It shows **Choose…** («اختر…»). **Create and confirm** may look pale, but it can already be clicked. Do not click it yet.

   ![Contra account shows Choose…](../images/en/steps/expense-05.jpg)

6. Click **Contra account \*** and choose the account for this cost, for example **5200 — Freight & Shipping Expense** («5200 — مصروفات الشحن والنقل»). If you do not know which account, ask your manager.

   ![Choose the expense account](../images/en/steps/expense-06.jpg)

7. Fill in the rest:
   - **Payment method \*** («طريقة الدفع *»): **Cash** («نقدي») or another way.
   - **Treasury account \*** («حساب الخزينة *»): the cash box the money left.
   - **Notes** («ملاحظات»): what it was for, for example `Delivery charge`.
   - Check again that **Contra account** shows your expense account, not **Choose…**.

   ![Amount and the chosen expense account](../images/en/steps/expense-07.jpg)

8. Click **Create and confirm** («إنشاء وتأكيد»).

   ![The Create and confirm button](../images/en/steps/expense-08.jpg)

9. The list opens. Your voucher shows the status **Confirmed** («مؤكد»).

   ![The new voucher in the list](../images/en/steps/expense-09.jpg)

To check the journal entry (optional):

10. In the side column, click **Finance & closing** («المالية والإقفال»).

    ![Finance & closing](../images/en/steps/expense-10.jpg)

11. At the top, click **Journal entries** («القيود المحاسبية»).

    ![The Journal entries tab](../images/en/steps/expense-11.jpg)

12. In **Search by entry number…** («بحث برقم القيد...»), type the voucher number, for example `CV-001014`. Click the entry's row.

    ![Find the voucher's entry](../images/en/steps/expense-12.jpg)

13. Check the lines: your expense account is on the debit side, the cash box on the credit side.

    ![The expense entry](../images/en/steps/expense-13.jpg)

**You should see:** the expense account you chose with **Debit** 150.00, and the cash box with **Credit** 150.00.

The voucher takes the money out of the cash box and records it as a cost of the business.

If the entry shows another account than the one you meant, tell your manager the same day. After the manager agrees, reverse the voucher and record it again. See "Fixing mistakes".

**If something goes wrong:**

- **The voucher cannot be confirmed: cash box "…" would go negative (current balance …, amount to pay out …).** («لا يمكن تأكيد السند: الخزينة النقدية "…" سيصبح رصيده سالباً …») The box does not hold that much. Check the amount and the cash box. Record any money received first.
- **The voucher amount must be greater than zero.** («مبلغ السند يجب أن يكون أكبر من صفر.») Type the amount.
- **Fiscal period … is … and does not accept postings.** («… ولا تسمح بالترحيل.») The date is in a closed month. Check the date. If it is right, ask your manager.
- **This voucher was already recorded, so the recorded one was opened instead of recording another. Check it before continuing.** («سبق تسجيل هذا السند، ففُتح السند المسجَّل بدل تسجيل آخر. راجعه قبل المتابعة.») You clicked twice. Mezan kept one voucher. Check it.

## How to record other income

Who does this: the cashier or the accountant.

Use **Other income** («إيراد آخر») for money that is not a sale. The steps are the same as for an expense. Choose the card **Other income** in step 4.

**Contra account** («الحساب المقابل») already shows an account when the form opens. Do not keep it without looking. Open it and choose the right income account yourself, for example **4910 — Other Income** («إيرادات أخرى»). If you are not sure, ask your manager.

## How to move money between the cash box and the bank

Who does this: the cashier or the accountant.

Use **Transfer between treasuries** («تحويل بين الخزائن»), for example when you take the day's cash to the bank.

1. In the side column, click **Treasury** («الخزينة»).

   ![Treasury in the side column](../images/en/steps/transfer-01.jpg)

2. At the top, click **Cash vouchers** («السندات النقدية»).

   ![The Cash vouchers tab](../images/en/steps/transfer-02.jpg)

3. Click **New voucher** («سند جديد»).

   ![The New voucher button](../images/en/steps/transfer-03.jpg)

4. Click the card **Transfer between treasuries** («تحويل بين الخزائن»).

   ![The Transfer between treasuries card](../images/en/steps/transfer-04.jpg)

5. Fill in the transfer:
   - **Amount \*** («المبلغ *»): the money you move, for example `5000`.
   - **From treasury \*** («من الخزينة *»): where the money leaves, for example the main cash box.
   - **To treasury \*** («إلى الخزينة *»): where the money arrives, for example the bank.

   ![Amount, from and to](../images/en/steps/transfer-05.jpg)

6. Click **Create and confirm** («إنشاء وتأكيد»).

   ![The Create and confirm button](../images/en/steps/transfer-06.jpg)

7. The list opens. The row shows both accounts with an arrow between them.

   ![The transfer in the list](../images/en/steps/transfer-07.jpg)

To check the journal entry (optional):

8. In the side column, click **Finance & closing** («المالية والإقفال»).

   ![Finance & closing](../images/en/steps/transfer-08.jpg)

9. At the top, click **Journal entries** («القيود المحاسبية»).

   ![The Journal entries tab](../images/en/steps/transfer-09.jpg)

10. In **Search by entry number…** («بحث برقم القيد...»), type the voucher number. Click the entry's row.

    ![Find the transfer's entry](../images/en/steps/transfer-10.jpg)

11. Check the lines: the bank on the debit side, the cash box on the credit side.

    ![The transfer entry](../images/en/steps/transfer-11.jpg)

**You should see:** the transfer with the status **Confirmed** («مؤكد»).

The cash box goes down and the bank goes up by the same amount. The company's total money does not change.

**If something goes wrong:**

- **Create and confirm** stays grey. **From treasury** and **To treasury** are the same. Change one of them.
- **The voucher cannot be confirmed: cash box "…" would go negative …** («لا يمكن تأكيد السند: الخزينة النقدية "…" سيصبح رصيده سالباً …») The cash box holds less than the amount. Check the amount.

## How to confirm a draft voucher

Who does this: the person allowed to confirm vouchers, usually the manager or chief cashier.

Some users cannot confirm vouchers. For them, the button reads **Save as a draft for confirmation** («حفظ كمسودة للاعتماد»). The voucher waits as a **Draft** («مسودة») and does nothing to the books.

1. In the side column, click **Treasury** («الخزينة»).
2. At the top, click **Cash vouchers** («السندات النقدية»).
3. Above the list, click **Draft** («مسودة») to see only drafts.
4. Open the draft's row to check it. Then go back to the list.
5. On the draft's row, open the ⋮ menu.
6. Click **Confirm voucher** («تأكيد السند»). To drop a wrong draft, click **Cancel voucher** («إلغاء السند») instead.

![The Cash vouchers screen](../images/en/screens/treasury-vouchers.jpg)

**You should see:** the status changes to **Confirmed** («مؤكد»).

The draft's own page has no confirm button. Always confirm from the ⋮ menu on the list. A draft cannot be edited. If it is wrong, cancel it and make a new one.

## Cheques

The **Cheque register** («سجل الشيكات») follows each cheque from the day you receive it until the bank pays it or returns it.

### How to record a cheque from a customer

Who does this: the cashier or the accountant.

1. In the side column, click **Treasury** («الخزينة»).

   ![Treasury in the side column](../images/en/steps/cheque-01.jpg)

2. At the top, click **Cheque register** («سجل الشيكات»).

   ![The Cheque register tab](../images/en/steps/cheque-02.jpg)

3. Click **New cheque** («شيك جديد»).

   ![The New cheque button](../images/en/steps/cheque-03.jpg)

4. Under **Cheque type** («نوع الشيك»), click **Incoming** («واردة»). This is a cheque you received from a customer.

   ![The Incoming card](../images/en/steps/cheque-04.jpg)

5. Fill in the cheque, exactly as written on the paper:
   - **Customer \*** («العميل *»): click **Choose the customer…** («اختر العميل...») and pick the customer.
   - **Cheque number \*** («رقم الشيك *»).
   - **Bank name \*** («اسم البنك *»), for example `Banque Misr`.
   - **Amount \*** («المبلغ *»).
   - **Issue date \*** («تاريخ الإصدار *»): the date written on the cheque. Type it as `2026-11-16`.
   - **Due date \*** («تاريخ الاستحقاق *»): the day the bank may pay it. It shows 30 days from today. Change it to the real date.
   - **Branch \*** («الفرع *»): click **Choose the branch…** («اختر الفرع...») and pick your branch.

   ![The cheque details](../images/en/steps/cheque-05.jpg)

6. Click **Save cheque** («حفظ الشيك»).

   ![The Save cheque button](../images/en/steps/cheque-06.jpg)

7. The cheque appears in the list with the status **Pending** («قيد الانتظار»).

   ![The saved cheque](../images/en/steps/cheque-07.jpg)

**You should see:** a row with the cheque number, the customer, the amount, the due date and **Pending**.

Saving the cheque lowers what the customer owes by the cheque's amount. **It does not pay any particular invoice.** The customer's invoices still look unpaid in the invoice list. Open the customer's statement to see the cheque. Tell your manager which invoices it pays, so your manager can link it to them. Until then, those invoices show as unpaid. This is expected. See "How to see a customer's statement" in "Customers and sales".

**If something goes wrong:**

- **A … cheque numbered … already exists.** («يوجد بالفعل شيك … برقم "…".») This cheque is already recorded. Search the list for its number.

### How to deposit a cheque and confirm the bank paid it

Who does this: the cashier or the accountant.

1. In **Cheque register** («سجل الشيكات»), find the cheque's row.
2. On the day you take it to the bank, open the actions menu (⋮) at the end of the cheque's row. Click **Deposit at the bank** («إيداع في البنك»).

   ![Deposit at the bank](../images/en/steps/cheque-08.jpg)

3. The status changes to **At the bank for collection** («تحت التحصيل بالبنك»).

   ![The cheque is at the bank](../images/en/steps/cheque-09.jpg)

4. When the bank statement shows the money, open the row's actions menu (⋮) again. Click **Confirm collection** («تأكيد التحصيل»).

   ![Confirm collection](../images/en/steps/cheque-10.jpg)

5. The status changes to **Collected** («محصل»).

   ![The cheque is collected](../images/en/steps/cheque-11.jpg)

**Good to know:**

- **Deposit at the bank** does not ask which bank. Mezan uses your company's first bank account. If your company has more than one bank account in Mezan, do not click it. Ask your manager first.
- **Confirm collection** is always dated today. Click it on the day the bank pays, not before and not later.
- Depositing does not change the books. Confirming collection moves the money into the bank account.

**If something goes wrong:**

- **There is no active bank treasury account to deposit this cheque into.** («لا يوجد حساب خزينة بنكي نشط لإيداع الشيك فيه.») Your company has no bank account in Mezan. Ask your manager to add one.

### How to record a cheque that bounced

Who does this: the accountant, with the manager.

A cheque **bounces** when the bank refuses to pay it.

1. In **Cheque register** («سجل الشيكات»), find the cheque. Its status is **At the bank for collection**.
2. Open the row's ⋮ menu and click **Record a bounce** («تسجيل ارتداد»).

**You should see:** the status **Bounced** («مرتد»).

The customer owes the money again. Any invoices the cheque had paid become unpaid again. Tell your manager the same day.

If the bank returns a cheque **after** you confirmed its collection, your manager uses **Returned after collection** («ارتداد بعد التحصيل»). It needs a special permission.

When the customer gives a new cheque for a bounced one, ask your manager. Mezan's **Replace cheque** («استبدال الشيك») makes the new cheque by itself. It uses the old number with `-R` and a due date 30 days ahead. These are not the details on the new paper cheque. Give your manager the real number and due date of the new cheque, so the record can be corrected.

### What each cheque status means

| Status | Arabic | What it means | What to do |
|---|---|---|---|
| **Pending** | «قيد الانتظار» | Recorded. The due date is more than 3 days away. | Keep the cheque safe. |
| **Due soon** | «يقترب موعد الاستحقاق» | The due date is within 3 days. Mezan shows this by itself. | Get ready to take it to the bank. |
| **Due, not deposited** | «استحق ولم يُودع» | The due date has come, and the cheque is not at the bank. | Deposit it now. |
| **At the bank for collection** | «تحت التحصيل بالبنك» | You deposited it. The bank has not paid yet. | Watch the bank statement. |
| **Collected** | «محصل» | The bank paid it. The money is in the bank account. | Nothing. It is finished. |
| **Bounced** | «مرتد» | The bank refused it. The customer owes the money again. | Tell your manager. |
| **Replaced** | «مستبدل» | A new cheque took its place. | Nothing. Follow the new cheque. |

Do not confuse **Due soon** with **At the bank for collection**. Only the second one means the cheque is at the bank.

Cheques you write to suppliers are recorded the same way, with the card **Outgoing** («صادرة»). Ask your manager before you record one.

## How to count the cash at the end of the day

Who does this: the cashier, with the manager.

Mezan has no "close the cash box" screen. Count the cash yourself and compare it with Mezan.

1. Make sure every payment and receipt of the day is recorded as a voucher.
2. Count the cash in the box. Write the total on paper.
3. In the side column, click **Treasury** («الخزينة»).
4. At the top, click **Treasury accounts** («حسابات الخزينة»).
5. Find your cash box. Read its **Balance** («الرصيد»).
6. Compare the two amounts.

**You should see:** the counted cash equals the **Balance**.

If they are different:

- Count again.
- Look for a voucher you forgot to record, or recorded twice. Click the cash box's row to see every movement.
- If the difference stays, write it down and tell your manager the same day. Do not record a voucher to cover it. Your manager decides how to record it.
