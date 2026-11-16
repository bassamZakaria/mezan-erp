# Customers and sales

This chapter shows how to add a customer, sell to them, collect their money and take goods back. Sales staff and the accountant do this work every day.

If you do not see a button from this chapter, your account does not have permission. Ask your system administrator.

In this chapter:

- [Add a customer](#how-to-add-a-customer)
- [Make a quotation](#how-to-make-a-quotation-price-offer)
- [Make a sales invoice](#how-to-make-a-sales-invoice)
- [Collect money on the invoice itself](#how-to-collect-money-on-the-invoice-itself)
- [Collect money with a receipt voucher](#how-to-collect-money-with-a-receipt-voucher)
- [Take goods back](#how-to-take-goods-back-sales-return)
- [Give money back to a customer](#how-to-give-money-back-to-a-customer-refund)
- [See a customer's statement](#how-to-see-a-customers-statement)
- [Price lists and promotions](#price-lists-and-promotions)
- [Sales from vans](#if-your-company-sells-from-vans)

## Before you start

- All sales screens are in the side column (on the left in English, on the right in Arabic), under **Selling & collecting** («البيع والتحصيل»).
- Some screens sit in a menu at the top, for example **Daily work** («الشغل اليومي»). Click the menu name to open it.
- If you cannot find a screen, click **All screens** («كل الشاشات») in the side column and type the screen's name.
- To find a row in a long list, click the search box above the list. Type the number, or a few letters of the name. Then click the row.
- In the pictures, the red frame shows what to click. In some pictures the red number is not the same as your step number. Follow the step text and click what the red frame shows.

## How to add a customer

Who does this: sales staff or the accountant.

A **customer** («عميل») is a person or company you sell to. Add each customer once. After that, you pick them from a list.

1. In the side column, click **Selling & collecting** («البيع والتحصيل»).

   ![Selling & collecting in the side column](../images/en/steps/customer-new-01.jpg)

2. At the top, click **Customers** («العملاء»).

   ![The Customers tab](../images/en/steps/customer-new-02.jpg)

3. Click **Add customer** («إضافة عميل»). A panel opens on the side.

   ![The Add customer button](../images/en/steps/customer-new-03.jpg)

4. Fill in the customer's details:
   - In **Customer name \*** («اسم العميل *»), type the name. This is the only box you must fill.
   - In **Phone** («الهاتف»), type the phone number, for example `01001234567`.
   - In **Payment terms (days)** («شروط الدفع (أيام)»), type how many days the customer has to pay, for example `30`.
   - In **Credit limit** («الحد الائتماني»), type the most this customer may owe. Leave `0` for no limit.
   - If the customer is a company, click **Advanced options** («خيارات متقدمة») and type its **Tax number** («الرقم الضريبي»). Leave it empty for a private person.

   ![The customer name box](../images/en/steps/customer-new-04.jpg)

5. At the bottom of the panel, click **Add customer** («إضافة عميل») again to save.

   ![Save the new customer](../images/en/steps/customer-new-05.jpg)

6. The panel closes. Find the new customer in the list.

   ![The new customer in the list](../images/en/steps/customer-new-06.jpg)

**You should see:** a new row with the customer's name and a code such as `C000002`. It also shows the payment terms, for example **30 days**, and the status **Active** («نشط»). The amount owed is `0.00`.

Adding a customer does not change the books. It only adds a name to the list.

This form has no box for money the customer owed before you started using Mezan. Your manager enters those opening balances. See "Company setup".

**If something goes wrong:**

- **The Arabic name is required** («الاسم بالعربية مطلوب») You left **Customer name** empty. Type the name.
- **The customer could not be saved** («تعذر حفظ بيانات العميل») Try again. If it repeats, tell your manager.

## How to make a quotation (price offer)

Who does this: sales staff.

A **quotation** («عرض سعر») tells a customer what you will charge. It does not touch stock or the books. When the customer agrees, you turn it into an invoice.

1. In the side column, click **Selling & collecting** («البيع والتحصيل»).
2. At the top, click **Daily work** («الشغل اليومي»).
3. Click **Sales quotes** («عروض الأسعار»).
4. Click **New quote** («عرض سعر جديد»).
5. Click **Customer \*** («العميل *»), type a few letters of the name, and click the customer in the list.
6. Click **Branch \*** («الفرع *») and choose your branch.
7. Check **Expiry date** («تاريخ الانتهاء»). It shows 30 days from today. Change it if you need to.
8. In the first line, click **Item — line 1** («الصنف — بند 1») and pick the item from the list.
9. In **Quantity** («الكمية»), type how many.
10. Check **Unit price** («سعر الوحدة»). It fills in by itself. Change it if you agreed another price.
11. Click **Save as draft** («حفظ كمسودة»).
12. In the list, click the quote's row to open it.
13. When you give the quote to the customer, click **Send to customer** («إرسال للعميل»).
14. When the customer agrees, click **Customer accepted** («قبول العميل»).
15. In **Due date** («تاريخ الاستحقاق»), type the day the customer must pay.
16. Click **Warehouse \*** («المستودع *») and choose the warehouse the goods leave from.
17. Click **Create invoice** («إنشاء الفاتورة»).

![The Sales quotes screen](../images/en/screens/quotes.jpg)

**You should see:** the quote status changes from **Draft** («مسودة») to **Sent** («مرسل»), then **Accepted** («مقبول»). After step 17, Mezan makes a **draft** invoice. Open it with **View invoice** («عرض الفاتورة») and confirm it, as in the next task.

**Good to know:**

- You cannot change a saved quote. If it is wrong, click **Cancel quote** («إلغاء العرض») and make a new one.
- **Send to customer** and **Cancel quote** work at once. They do not ask "are you sure?".

**If something goes wrong:**

- **Choose a customer.** («اختر عميلاً.») Pick the customer from the list.
- **Choose a branch.** («اختر الفرع.») Pick a branch.
- **Enter a unit price for every line.** («أدخل سعر الوحدة لكل بند.») One line has no price. Type it.

## How to make a sales invoice

Who does this: sales staff or the accountant.

A **sales invoice** («فاتورة مبيعات») records a sale. It starts as a **draft**. When you **confirm** it, the goods leave the warehouse and the customer owes you the money.

1. In the side column, click **Selling & collecting** («البيع والتحصيل»).

   ![Selling & collecting](../images/en/steps/sales-invoice-01.jpg)

2. At the top, click **Daily work** («الشغل اليومي»).

   ![The Daily work menu](../images/en/steps/sales-invoice-02.jpg)

3. Click **Sales invoices** («فواتير المبيعات»).

   ![Sales invoices in the menu](../images/en/steps/sales-invoice-03.jpg)

4. Click **New invoice** («فاتورة جديدة»). You can also press **Ctrl** and **N** together.

   ![The New invoice button](../images/en/steps/sales-invoice-04.jpg)

5. Under **Creation method** («طريقة الإنشاء»), **Create new invoice** («إنشاء فاتورة جديدة») is already chosen. Click **Continue** («متابعة»).

   ![Continue with a new invoice](../images/en/steps/sales-invoice-05.jpg)

6. Click **Customer \*** («العميل *»). Type a few letters of the customer's name. Click the customer in the list.

   ![Choose the customer](../images/en/steps/sales-invoice-06.jpg)

7. Click **Item — line 1** («الصنف — سطر 1»). Type a few letters of the item's name. Click the item in the list.

   ![Choose the item](../images/en/steps/sales-invoice-07.jpg)

8. Fill in the line:
   - In **Quantity** («الكمية»), type how many you sell, for example `3`.
   - Check **Price** («السعر»). It fills in by itself from the item or the customer's price list. Change it only if your manager agreed another price.
   - Check **Tax rate** («الضريبة»). It shows VAT 14% («ضريبة القيمة المضافة · 14٪»). Change it only if your manager tells you to.
   - Under the line, look for **In stock** («متوفر»). If it says the item is short, stop and ask the storekeeper.
   - To add another item, click **Add line** («إضافة بند») and repeat steps 7 and 8.

   ![Quantity, price and tax on the line](../images/en/steps/sales-invoice-08.jpg)

9. Check your work, then save the draft:
   - Check **Date \*** («التاريخ *»). It decides which month the sale belongs to.
   - Check **Branch \*** («الفرع *») and **Warehouse** («المستودع»). The goods leave from this warehouse.
   - Check **Due date \*** («تاريخ الاستحقاق *»). It fills in from the customer's payment terms.
   - Check the total in **Invoice summary** («ملخص الفاتورة»).
   - Click **Save as draft** («حفظ كمسودة»).

   ![Save as draft](../images/en/steps/sales-invoice-09.jpg)

10. The list opens. Your invoice shows the status **Draft** («مسودة») and has no number yet. Click its row to open it.

    ![The draft in the list](../images/en/steps/sales-invoice-10.jpg)

11. Check the invoice one more time: the customer, every line and the **Total** («الإجمالي»). If all is right, click **Confirm invoice** («تأكيد الفاتورة»).

    ![The Confirm invoice button](../images/en/steps/sales-invoice-11.jpg)

12. The invoice now has a number, such as `INV-000535`, and the status **Confirmed** («مؤكد»).

    ![The confirmed invoice with its number](../images/en/steps/sales-invoice-12.jpg)

13. To see what Mezan wrote in the books, click the tab **Journal entries** («القيود المحاسبية»).

    ![The journal entry of the invoice](../images/en/steps/sales-invoice-13.jpg)

14. To print, click **Print** («طباعة»).

    ![The Print button](../images/en/steps/sales-invoice-14.jpg)

15. A print page opens with the heading **Tax invoice** («فاتورة ضريبية»). Click **Print** («طباعة») again to send it to the printer.

    ![The print page](../images/en/steps/sales-invoice-15.jpg)

**You should see:** the invoice with its number and **Confirmed**. The box **What this invoice did** («تأثيرات هذه الفاتورة») says the goods left the warehouse and how much the customer still owes.

Confirming does two things in the books. The customer now owes you the full total. The goods leave stock at their cost.

The journal entry looks like this (example: 3 items at 37.75 plus VAT):

| Account | Debit | Credit |
|---|---|---|
| 1105 Customers (the customer owes us) | 129.11 | |
| 4100 Sales revenue (we earned) | | 113.25 |
| 2200 VAT payable (we owe the tax office) | | 15.86 |
| 5100 Cost of goods sold | the goods' cost | |
| 1200 Stock | | the goods' cost |

**Good to know:**

- A draft does nothing to the books. You can change it, or remove it with **Cancel draft** («إلغاء المسودة»).
- After you confirm, you cannot change the lines. To take goods back, make a sales return. To cancel the whole sale, your manager uses **Void invoice** («إلغاء الفاتورة»). See "Fixing mistakes".
- If your company runs a promotion, Mezan applies it when you confirm. The total can then be lower than the draft. Check the total after you confirm.
- If the customer should get a cheaper price for a large quantity, check the **Price** yourself. Type the agreed price if it did not change.

**If something goes wrong:**

- **Issuing … of item "…" from warehouse "…" would make the available balance (…) negative, and negative stock is not allowed.** («صرف … من الصنف "…" من المستودع "…" سيجعل الرصيد المتاح (…) سالباً، والرصيد السالب غير مسموح به.») The warehouse does not hold enough. The invoice stays a draft. Lower the quantity, or ask the storekeeper to receive the goods first.
- **Fiscal period … is … and does not accept postings.** («… ولا تسمح بالترحيل.») The date is in a closed month. Check the date. If it is right, ask your manager.
- **No fiscal period covers the date "…".** («لا توجد فترة محاسبية تغطي التاريخ "…".») The date is outside the open months. Check the date. If it is right, ask your manager.
- **This invoice was already saved, so the saved one was opened instead of creating another. Check it before continuing.** («سبق حفظ هذه الفاتورة، ففُتحت الفاتورة المحفوظة بدل إنشاء أخرى. راجعها قبل المتابعة.») You clicked twice. Mezan kept only one invoice. Check it, then continue.
- **Save as draft** stays grey. Choose a customer and at least one item with a quantity.
- The item list says **No results** («لا توجد نتائج»). Your account cannot see items. Ask your system administrator.

## How to collect money on the invoice itself

Who does this: the cashier or the accountant.

Use this way when the customer pays **one** invoice. The money goes into the cash box and the invoice shows it as paid.

1. In the side column, click **Selling & collecting** («البيع والتحصيل»).

   ![Selling & collecting](../images/en/steps/collect-01.jpg)

2. At the top, click **Daily work** («الشغل اليومي»).

   ![The Daily work menu](../images/en/steps/collect-02.jpg)

3. Click **Sales invoices** («فواتير المبيعات»).

   ![Sales invoices](../images/en/steps/collect-03.jpg)

4. Find the invoice in the list and click its row. Its status must be **Confirmed** («مؤكد») or **Part paid** («مدفوع جزئياً»).

   ![Open the invoice](../images/en/steps/collect-04.jpg)

5. Click the tab **Payments** («المدفوعات»). It shows **Collected** («المحصل») and **Remaining** («المتبقي»).

   ![The Payments tab](../images/en/steps/collect-05.jpg)

6. Under **Record a payment** («تحصيل دفعة»), fill in:
   - **Payment amount** («قيمة الدفعة»): the money you received, for example `50`.
   - **Received into** («الخزينة المستلمة»): the cash box or bank where the money went. The first one is already chosen. Check it.
   - **Payment method** («طريقة الدفع»): **Cash** («نقدي»), **Bank** («بنكي») or another way.

   ![Payment amount and Received into](../images/en/steps/collect-06.jpg)

7. Click **Record payment** («تحصيل دفعة»).

   ![The Record payment button](../images/en/steps/collect-07.jpg)

8. Look at the status at the top of the invoice.

   ![The invoice is now Part paid](../images/en/steps/collect-08.jpg)

**You should see:** **Part paid** («مدفوع جزئياً») if money is still owed, or **Paid** («مدفوع») if the invoice is fully paid. **Remaining** shows what is left.

Mezan makes a receipt voucher for you and links it to this invoice. The cash box goes up and the customer owes less. The payment is always dated today. If the customer paid on another day, do not use this way. Use a receipt voucher (next task) and type the real date.

**If something goes wrong:**

- **The payment must be greater than zero.** («قيمة الدفعة يجب أن تكون أكبر من صفر.») Type the amount you received.
- **Choose the treasury account the money was received into** («اختر الخزينة التي استُلم فيها المبلغ») Choose the cash box or bank in **Received into**.
- **The payment exceeds the invoice's remaining balance.** («الدفعة تتجاوز الرصيد المتبقي للفاتورة.») The customer paid more than this invoice. Type the remaining amount here. Record the extra with a receipt voucher (next task).

## How to collect money with a receipt voucher

Who does this: the cashier or the accountant.

Use this way when one payment covers **several** invoices, or when you do not know the invoice yet. You do it in two parts. First you record the money. Then you **allocate** it, which means you link it to the invoices it pays.

1. In the side column, click **Treasury** («الخزينة»).

   ![Treasury in the side column](../images/en/steps/collect-09.jpg)

2. At the top, click **Cash vouchers** («السندات النقدية»).

   ![The Cash vouchers tab](../images/en/steps/collect-10.jpg)

3. Click **New voucher** («سند جديد»).

   ![The New voucher button](../images/en/steps/collect-11.jpg)

4. Click the card **Collect from customer** («تحصيل من عميل»).

   ![The Collect from customer card](../images/en/steps/collect-12.jpg)

5. Fill in the voucher:
   - **Amount \*** («المبلغ *»): the money you received, for example `79.11`.
   - **Payment method \*** («طريقة الدفع *»): it shows **Cash** («نقدي»). Change it if the money came another way.
   - **Treasury account \*** («حساب الخزينة *»): the first cash box is already chosen. Check it is the one that holds the money.
   - **Customer \*** («العميل *»): click **Search for a customer…** («ابحث عن عميل…»), type a few letters and click the customer.
   - **Date \*** («التاريخ *»): it shows today. Type it as `2026-11-16` if you must change it.

   ![Amount and customer](../images/en/steps/collect-13.jpg)

6. Check every box first. There is no draft step. To stop without saving, click **Cancel** («إلغاء»). If all is right, click **Create and confirm** («إنشاء وتأكيد»). The voucher goes into the books at once.

   ![The Create and confirm button](../images/en/steps/collect-14.jpg)

7. The list opens. Click your new voucher's row to open it. Its number starts with `CV-`.

   ![Open the new voucher](../images/en/steps/collect-15.jpg)

8. Link the money to the invoice:
   - Click the tab **Invoice allocations** («تخصيص على الفواتير»).
   - Click **Invoice** («الفاتورة») and choose the invoice. Each choice shows how much is still owed.
   - In **Amount** («المبلغ»), type the amount for this invoice. This box starts empty. You must type the amount. The picture shows it after the amount was typed.
   - Leave **Allocation date** («تاريخ التخصيص») as it is.
   - Click **Allocate** («تخصيص»).
   - If the money pays more invoices, repeat for each one.

   ![Choose the invoice, type the amount, allocate](../images/en/steps/collect-16.jpg)

9. A row appears with the invoice number, the amount and a **Reverse allocation** («عكس التخصيص») button.

   ![The allocation row](../images/en/steps/collect-17.jpg)

10. To check the invoice, click **Selling & collecting** («البيع والتحصيل») in the side column.

    ![Back to Selling & collecting](../images/en/steps/collect-18.jpg)

11. At the top, click **Daily work** («الشغل اليومي»).

    ![The Daily work menu](../images/en/steps/collect-19.jpg)

12. Click **Sales invoices** («فواتير المبيعات»).

    ![Sales invoices](../images/en/steps/collect-20.jpg)

13. Click the invoice's row to open it.

    ![Open the invoice](../images/en/steps/collect-21.jpg)

14. Press the **F5** key to refresh the page. The new status may not show until you do this.

    ![The invoice is now Paid](../images/en/steps/collect-22.jpg)

**You should see:** the invoice status **Paid** («مدفوع»), or **Part paid** if money is still owed.

The voucher puts the money in the cash box and lowers what the customer owes. The allocation tells Mezan which invoices are paid.

**Good to know:**

- Until you allocate, the voucher shows under **Needs allocation** («بحاجة لتخصيص») in the voucher list. The invoice still looks unpaid. Always finish step 8.
- A wrong allocation can be undone with **Reverse allocation** («عكس التخصيص»).

**If something goes wrong:**

- **This party has no open invoices.** («لا توجد فواتير مفتوحة لهذا الطرف.») The customer owes nothing on invoices. Ask your manager what the money is for.
- **The voucher cannot be confirmed: …** («لا يمكن تأكيد السند: …») See "Cash, bank and cheques".
- The invoice still shows the old status. Press **F5** to refresh the page.

## How to take goods back (sales return)

Who does this: sales staff or the storekeeper.

A **sales return** («مرتجع مبيعات») takes goods back from a customer. It is always linked to the invoice the goods came from.

1. In the side column, click **Selling & collecting** («البيع والتحصيل»).

   ![Selling & collecting](../images/en/steps/sales-return-01.jpg)

2. At the top, click **Daily work** («الشغل اليومي»).

   ![The Daily work menu](../images/en/steps/sales-return-02.jpg)

3. Click **Sales returns** («مرتجعات المبيعات»).

   ![Sales returns in the menu](../images/en/steps/sales-return-03.jpg)

4. Click **New return** («مرتجع جديد»).

   ![The New return button](../images/en/steps/sales-return-04.jpg)

5. Choose where the goods came from and where they go:
   - Click **Source invoice \*** («فاتورة المصدر *») and choose the invoice.
   - Click **Warehouse \*** («المستودع *») and choose the warehouse the goods go back to.

   ![Source invoice and warehouse](../images/en/steps/sales-return-05.jpg)

6. Click **Reason for return \*** («سبب الإرجاع *») and choose a reason, for example **Defective** («معيب»).

   ![Reason for return](../images/en/steps/sales-return-06.jpg)

7. The invoice lines fill in by themselves. In **Quantity** («الكمية»), type how many come back on each line.

   ![The return line and its quantity](../images/en/steps/sales-return-07.jpg)

8. Check the lines. Click **Save and confirm** («حفظ وتأكيد»).

   ![Save and confirm](../images/en/steps/sales-return-08.jpg)

9. The list opens. Find your return.

   ![The return in the list](../images/en/steps/sales-return-09.jpg)

**You should see:** a row with a number such as `SRT-000005`, the invoice number, the value and the status **Confirmed** («مؤكد»). It also says **Refund not yet paid** («بانتظار دفع المبلغ»).

The return puts the goods back in stock. It lowers what the customer owes by the return's value. **It does not pay any money back.**

**Good to know:**

- The return is always dated today.
- The tag **Refund not yet paid** appears on every confirmed return. It does not mean you owe the customer cash. Read the next task before you pay anything.

**If something goes wrong:**

- **Choose the source invoice and the warehouse.** («اختر فاتورة المصدر والمستودع.») Fill both boxes in step 5.
- **Add at least one line with a quantity above zero.** («أضف بنداً واحداً على الأقل بكمية أكبر من صفر.») Type a quantity on at least one line.
- **This invoice has no stock items left to return** («لا توجد أصناف مخزنية قابلة للإرجاع في هذه الفاتورة») All goods on this invoice were already returned, or it has no stock items.
- Mezan refuses the quantity. You are returning more than the customer still has from this invoice. Check the quantity.

## How to give money back to a customer (refund)

Who does this: the cashier, with the manager's agreement.

**Refund only if the customer actually paid you for those goods.** If the customer had not paid, the return already lowered their debt. A cash refund as well would pay them twice.

First, check what the customer paid:

1. Open the invoice the goods came from.
2. Click the tab **Payments** («المدفوعات»).
3. Look at **Collected** («المحصل»).

Also open the customer's **Statement** (see "How to see a customer's statement" below). A cheque or a voucher that was not linked to the invoice shows there, not under **Collected**.

If the customer paid nothing, do not refund. The return has already settled it. If the customer paid only part, or you are not sure, ask your manager before you refund.

To pay the refund:

1. In the side column, click **Selling & collecting** («البيع والتحصيل»).
2. At the top, click **Daily work** («الشغل اليومي»), then **Sales returns** («مرتجعات المبيعات»).
3. Click the return's row to open it.
4. Find the box **Refund the customer** («استرداد للعميل»).
5. Click **Treasury the money leaves** («الخزينة التي يخرج منها المبلغ») and choose the cash box or bank.
6. Click **Payment method** («طريقة الدفع») and choose **Cash** («نقدي»), **Bank** («بنكي») or **Cheque** («شيك»).
7. Click **Refund the customer** («استرداد للعميل»).

![The Sales returns screen](../images/en/screens/sales-returns.jpg)

**You should see:** **Payment voucher … was created and the money left the till.** («تم إنشاء سند الصرف … وخرج المبلغ من الخزينة.»)

The refund always pays the full value left on the return. There is no box to type a smaller amount.

The refund takes the money out of the cash box and records that you paid the customer back.

**If something goes wrong:**

- **Choose the treasury the money leaves.** («اختر الخزينة التي يخرج منها المبلغ.») Choose the cash box or bank in step 5.

## How to see a customer's statement

Who does this: the accountant or the collector.

A **statement** («كشف حساب») lists every invoice, payment, return and cheque for one customer, with the running balance.

1. In the side column, click **Selling & collecting** («البيع والتحصيل»).

   ![Selling & collecting](../images/en/steps/reports-23.jpg)

2. At the top, click **Customers** («العملاء»).

   ![The Customers tab](../images/en/steps/reports-24.jpg)

3. Click the customer's row.

   ![Open the customer](../images/en/steps/reports-25.jpg)

4. Click the tab **Statement** («كشف حساب»).

   ![The Statement tab](../images/en/steps/reports-26.jpg)

5. Read the statement.

   ![The customer statement](../images/en/steps/reports-27.jpg)

**You should see:** four boxes at the top: **Opening balance** («رصيد افتتاحي»), **Total debit** («إجمالي المدين»), **Total credit** («إجمالي الدائن») and **Closing balance** («الرصيد الختامي»). Below is one row per movement, with the **Balance** («الرصيد») after each one.

How to read it:

- An invoice makes the balance go up. Payments, returns and cheques make it go down.
- A positive closing balance is money the customer owes you.
- A **minus** closing balance means the customer paid more than they owe. Tell your manager.
- The label **Matches the aging report** («مطابق لتقرير أعمار الديون») means the figures agree with the receivables report. If you see a different message, tell your manager.

This tab has no print button and no date filter. If the customer wants a printed statement, ask your manager.

## Price lists and promotions

Who does this: your manager sets them up. You see their effect on invoices.

- A **price list** («قائمة الأسعار») holds special prices for a group of customers, such as wholesale buyers. To see them, click **Selling & collecting** in the side column. At the top, click **Settings** («الإعدادات»), then **Price lists** («قوائم الأسعار»). Your manager links a price list to a customer in the customer's **Price list** («قائمة الأسعار») box. The invoice then fills in that price.
- A **promotion** («عرض») is an automatic discount between two dates. To see them, open the same **Settings** menu and click **Promotions** («العروض»). Some promotions need a coupon. Type it in **Coupon code** («كود الكوبون») on the invoice.

![The Price lists screen](../images/en/screens/price-lists.jpg)

Always check each line's price and the invoice total. A price list can have a cheaper price for larger quantities. The invoice does not switch to that price by itself. Type it yourself if the customer should get it.

## If your company sells from vans

Who does this: van sales reps and the accountant.

Your company may send goods out in a van. The van trips screen is **Van sales trips** («رحلات المندوبين»). Your manager opens and settles the trips.

**Record every van sale with a sales invoice.** Follow "How to make a sales invoice" above. In **Warehouse** («المستودع»), choose the van's warehouse. Collect the money on the invoice's **Payments** tab. Ask your manager which cash box belongs to the van.

Do not record van sales with **Record a cash movement** («تسجيل حركة نقدية») on the trip screen. That would leave out the customer, the VAT and the stock.
