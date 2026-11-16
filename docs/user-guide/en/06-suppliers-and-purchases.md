# Suppliers and purchases

This chapter shows how to add a supplier, record what you buy, return goods and pay the supplier. The purchasing clerk and the accountant do this work.

If you do not see a button from this chapter, your account does not have permission. Ask your system administrator.

In this chapter:

- [Add a supplier](#how-to-add-a-supplier)
- [Purchase orders and goods receipts](#purchase-orders-and-goods-receipts)
- [Record a supplier's invoice](#how-to-record-a-suppliers-invoice)
- [Record a supplier's invoice from a goods receipt](#how-to-record-a-suppliers-invoice-from-a-goods-receipt)
- [Send goods back to a supplier](#how-to-send-goods-back-to-a-supplier-purchase-return)
- [Landed costs](#landed-costs-freight-customs-and-clearance)
- [Pay a supplier](#how-to-pay-a-supplier)

## Before you start

- All purchasing screens are in the side column (on the left in English, on the right in Arabic), under **Buying & supply** («الشراء والتوريد»).
- Most screens sit in the **Daily work** («الشغل اليومي») menu at the top. Click the menu name to open it.
- If you cannot find a screen, click **All screens** («كل الشاشات») in the side column and type the screen's name.
- In the pictures, the red frame shows what to click. In some pictures the red number is not the same as your step number. Follow the step text and click what the red frame shows.

## How to add a supplier

Who does this: the purchasing clerk or the accountant.

A **supplier** («مورد») is a company you buy from. Add each supplier once. After that, you pick them from a list.

1. In the side column, click **Buying & supply** («الشراء والتوريد»).

   ![Buying & supply in the side column](../images/en/steps/supplier-new-01.jpg)

2. At the top, click **Suppliers** («الموردون»).

   ![The Suppliers tab](../images/en/steps/supplier-new-02.jpg)

3. Click **Add supplier** («إضافة مورد»). A panel opens on the side.

   ![The Add supplier button](../images/en/steps/supplier-new-03.jpg)

4. Fill in the supplier's details:
   - In **Supplier name \*** («اسم المورد *»), type the name. You must fill this box.
   - In **Phone** («الهاتف»), type the phone number, for example `01112223334`.
   - In **Tax number** («الرقم الضريبي»), type the supplier's tax number from their invoice.
   - In **Payment terms (days)** («شروط الدفع (أيام)»), type how many days you have to pay them.
   - In **Opening balance** («الرصيد الافتتاحي»), type what you already owed this supplier when you started using Mezan. Leave it empty for a new supplier.

   ![The supplier name box](../images/en/steps/supplier-new-04.jpg)

5. At the bottom of the panel, click **Add supplier** («إضافة مورد») again to save.

   ![Save the new supplier](../images/en/steps/supplier-new-05.jpg)

6. The panel closes. Find the new supplier in the list.

   ![The new supplier in the list](../images/en/steps/supplier-new-06.jpg)

**You should see:** a new row with the supplier's name and a code such as `S000002`. It also shows the payment terms, for example **30 days**, and the status **Active** («نشط»).

A new supplier with no opening balance does not change the books. An **opening balance** does: Mezan records that you owe the supplier that amount. Type it only once, when you first add the supplier. If you are not sure of the amount, leave it empty and ask your manager.

**If something goes wrong:**

- **The Arabic name is required** («الاسم بالعربية مطلوب») You left **Supplier name** empty. Type the name.
- **The supplier could not be saved** («تعذر حفظ بيانات المورد») Try again. If it repeats, tell your manager.

## Purchase orders and goods receipts

Some companies order first, receive the goods, and only then get the supplier's bill. They use two extra documents. If your company does not, skip to "How to record a supplier's invoice".

- A **purchase order** («أمر شراء») is the order you send the supplier. It does not move stock or money.
- A **goods receipt** («استلام بضاعة») records that the goods arrived. Stock goes up when you confirm it. Mezan records what you owe for the goods in account 2120 **Goods Received Not Invoiced** («بضاعة واردة لم تُفوتر»). The supplier's invoice later moves that amount to the supplier's account.

The branch and warehouse come from the choices at the bottom of the side column. Check them before you start.

### How to make a purchase order

Who does this: the purchasing clerk.

1. In the side column, click **Buying & supply** («الشراء والتوريد»).
2. At the top, click **Daily work** («الشغل اليومي»), then **Purchase orders** («أوامر الشراء»).
3. Click **New purchase order** («أمر شراء جديد»).
4. Click **Supplier \*** («المورد *») and choose the supplier.
5. Under **Purchase order lines** («بنود أمر الشراء»), choose the **Item** («الصنف»).
6. Type the **Quantity** («الكمية») and the **Unit price** («سعر الوحدة»).
7. For each extra item, click **Add item** («إضافة صنف») and repeat steps 5 and 6.
8. Click **Save draft** («حفظ مسودة»).
9. In the list, open the order's ⋮ menu and click **Confirm and send** («تأكيد وإرسال»).

![The Purchase orders screen](../images/en/screens/purchase-orders.jpg)

**You should see:** the order with a number starting `PO-` and the status **Sent** («مرسل»). Give the order to the supplier yourself.

**If something goes wrong:**

- **Your permissions give you no branch or warehouse to create this document in.** («لا يوجد فرع أو مستودع متاح ضمن صلاحياتك لإنشاء المستند.») Choose a branch and warehouse at the bottom of the side column. If none is offered, ask your system administrator.

### How to receive the goods

Who does this: the storekeeper.

1. In the side column, click **Buying & supply** («الشراء والتوريد»).
2. At the top, click **Daily work** («الشغل اليومي»), then **Goods receipts** («استلام البضائع»).
3. Click **New goods receipt** («إيصال استلام جديد»).
4. Click **From a purchase order** («من أمر شراء»).
5. Click **Continue** («متابعة»).
6. Click **Purchase order \*** («أمر الشراء *») and choose the order. The lines fill in by themselves.
7. Change each **Quantity received** («الكمية المستلمة») to what really arrived.
8. Check **Receipt date** («تاريخ الاستلام»). It must be the day the goods arrived. Type it as `2026-11-16`.
9. Click **Save draft** («حفظ مسودة»).
10. Open the receipt and click **Confirm receipt** («تأكيد الاستلام»).

![The Goods receipts screen](../images/en/screens/goods-receipts.jpg)

**You should see:** the receipt with the status **Confirmed** («مؤكد»). The order shows as received in part or in full.

Confirming puts the goods in stock. Mezan also records, in account 2120, that a bill for them is still to come.

**If something goes wrong:**

- **No orders are ready to receive** («لا توجد أوامر قابلة للاستلام») No order is sent and waiting for goods. Ask the purchasing clerk.
- Mezan refuses a quantity because it is more than the order allows. Check the quantity. If more really arrived, ask your manager.

## How to record a supplier's invoice

Who does this: the accountant.

A **purchase invoice** («فاتورة مشتريات») records the supplier's bill. When you confirm it, you owe the supplier. This task types the invoice by hand, with no goods receipt. The invoice itself puts the goods in stock.

**If the goods came in with a goods receipt, do not use this task.** Use "How to record a supplier's invoice from a goods receipt" below. If you type it by hand, the goods are counted in stock twice.

1. In the side column, click **Buying & supply** («الشراء والتوريد»).

   ![Buying & supply](../images/en/steps/purchase-invoice-01.jpg)

2. At the top, click **Daily work** («الشغل اليومي»).

   ![The Daily work menu](../images/en/steps/purchase-invoice-02.jpg)

3. Click **Purchase invoices** («فواتير المشتريات»).

   ![Purchase invoices in the menu](../images/en/steps/purchase-invoice-03.jpg)

4. Click **New purchase invoice** («فاتورة مشتريات جديدة»).

   ![The New purchase invoice button](../images/en/steps/purchase-invoice-04.jpg)

5. Click **Create a new invoice** («إنشاء فاتورة جديدة»). Then click **Continue** («متابعة»).

   ![Create a new invoice, then Continue](../images/en/steps/purchase-invoice-05.jpg)

6. Click **Supplier \*** («المورد *») and choose the supplier from the list.

   ![Choose the supplier](../images/en/steps/purchase-invoice-06.jpg)

7. Fill in the first line:
   - Click the line type. Choose **Stock** («مخزني») for goods you keep in the warehouse.
   - Click **Item** («الصنف») and choose the item from the list.
   - In **Quantity** («الكمية»), type how many you bought, for example `20`.
   - Wait until **Cost** («التكلفة») fills in by itself. Click in **Cost**. Press **Ctrl** and **A** together (on a Mac: **Cmd** and **A**) to select the number. Type the unit price on the supplier's invoice, for example `30`.
   - Check **Tax rate** («الضريبة»). It shows VAT 14%. Change it only if the supplier's invoice shows another rate.
   - To add another line, click **Add item** («إضافة صنف») and fill it the same way.

   ![A stock line: item, quantity, cost and tax](../images/en/steps/purchase-invoice-07.jpg)

8. In **Supplier's invoice number** («رقم فاتورة المورد»), type the number printed on the supplier's paper invoice.

   ![The supplier's invoice number](../images/en/steps/purchase-invoice-08.jpg)

9. Check your work, then save the draft:
   - Check **Date** («التاريخ»). It must be the date on the supplier's invoice.
   - Look at **Subtotal (before tax)** («المجموع الفرعي (قبل الضريبة)»). It must not be `0.00`. If it is, a line has a wrong number. Fix the line first.
   - If any box shows a red message, **do not click Save draft**. Fix the red box first. If you save now, Mezan may drop that line without telling you.
   - Click **Save draft** («حفظ مسودة»).

   ![The Save draft button](../images/en/steps/purchase-invoice-09.jpg)

10. The list opens. Find your invoice. Its status is **Draft** («مسودة»). **Check that its total is not `0.00`.** Then click its row to open it.

    ![The draft in the list](../images/en/steps/purchase-invoice-10.jpg)

11. Check the supplier, every line and the **Grand total** («الإجمالي الكلي») against the paper invoice. If all is right, click **Confirm invoice** («تأكيد الفاتورة»).

    ![The Confirm invoice button](../images/en/steps/purchase-invoice-11.jpg)

12. The status changes to **Confirmed** («مؤكد»).

    ![The confirmed purchase invoice](../images/en/steps/purchase-invoice-12.jpg)

**You should see:** a number such as `PI-000319` and the status **Confirmed**.

Confirming puts the goods in stock at the cost you typed and records the input VAT. It also records that you owe the supplier the full total.

**Check the due date yourself.** After you confirm, look at **Due date** («تاريخ الاستحقاق»). It may show only **—**. Then work it out: the invoice date plus the supplier's payment terms. Write that date down so you pay on time.

**Good to know:**

- For costs that are not stock, choose the line type **Expense** («مصروف») or **Freight** («شحن»). Type a short description in the description box.
- A confirmed purchase invoice cannot be changed or cancelled. To send goods back, make a purchase return. For other mistakes, ask your manager. See "Fixing mistakes".

**If something goes wrong:**

- The saved draft is missing a line, or its total is `0.00`. A line had an empty or wrong number. Do not confirm it. Tell your manager, then type the invoice again as a new draft.
- **At most 6 decimal places** («حتى 6 خانات عشرية على الأكثر») shows under **Cost**. The box holds a wrong number. Clear it and type the price again, for example `30`.
- **Your permissions give you no branch or warehouse to create this document in.** («لا يوجد فرع أو مستودع متاح ضمن صلاحياتك لإنشاء المستند.») Choose a branch and warehouse at the bottom of the side column.
- **Fiscal period … is … and does not accept postings.** («… ولا تسمح بالترحيل.») The date is in a closed month. Check the date. If it is right, ask your manager.

## How to record a supplier's invoice from a goods receipt

Who does this: the accountant.

Use this when the goods were already received with a goods receipt. The invoice then does not add the goods to stock a second time.

1. In the side column, click **Buying & supply** («الشراء والتوريد»).
2. At the top, click **Daily work** («الشغل اليومي»), then **Purchase invoices** («فواتير المشتريات»).
3. Click **New purchase invoice** («فاتورة مشتريات جديدة»).
4. Click **From a goods receipt** («من إيصال استلام»). Then click **Continue** («متابعة»).
5. Click **Goods receipt \*** («إيصال الاستلام *») and choose the receipt. The lines fill in by themselves.
6. Check each line's quantity and cost against the supplier's paper invoice.
7. Type the **Supplier's invoice number** («رقم فاتورة المورد») and check the **Date** («التاريخ»).
8. Click **Save draft** («حفظ مسودة»).
9. Open the draft. Check the total is not `0.00`, then click **Confirm invoice** («تأكيد الفاتورة»).

![The Purchase invoices screen](../images/en/screens/purchase-invoices.jpg)

**You should see:** the invoice with the status **Confirmed**. Check its due date, as above.

**If something goes wrong:**

- **No uninvoiced receipts** («لا توجد إيصالات غير مفوترة») Every confirmed receipt already has an invoice. Ask the storekeeper whether the goods were received with a goods receipt. If they were, do not type the invoice by hand. Ask your manager.

## How to send goods back to a supplier (purchase return)

Who does this: the storekeeper or the accountant.

1. In the side column, click **Buying & supply** («الشراء والتوريد»).
2. At the top, click **Daily work** («الشغل اليومي»), then **Purchase returns** («مرتجعات المشتريات»).
3. Click **New return** («مرتجع جديد»).
4. Click **Original invoice \*** («الفاتورة الأصلية *») and choose the supplier's invoice.
5. Click **Warehouse \*** («المستودع *») and choose the warehouse the goods leave from.
6. Click **Reason \*** («السبب *») and choose a reason, for example **Defective goods** («بضاعة معيبة»).
7. The first line shows an item from the invoice. Click **Item** («الصنف») to choose another one.
   - In **Quantity** («الكمية»), type how many you send back.
   - For more items, click **Add line** («إضافة بند») and fill the new line the same way.
8. Click **Save and confirm** («حفظ وتأكيد»).

![The Purchase returns screen](../images/en/screens/purchase-returns.jpg)

**You should see:** the return with a number starting `PRT-` and the status **Confirmed** («مؤكد»). It is always dated today.

The return takes the goods out of stock and lowers what you owe the supplier.

If you had already paid that invoice, the supplier now owes you money. Collect it with the voucher **Refund from supplier** («استرداد من مورد»). See "Cash, bank and cheques".

**If something goes wrong:**

- **Choose the original invoice and the warehouse.** («اختر الفاتورة الأصلية والمستودع.») Fill both boxes.
- **Add at least one line with a quantity above zero.** («أضف بنداً واحداً على الأقل بكمية أكبر من صفر.») Type a quantity on at least one line.
- **This invoice has no stock items left to return** («لا توجد أصناف مخزنية قابلة للإرجاع في هذه الفاتورة») All the goods were already returned, or the invoice has no stock items.

## Landed costs (freight, customs and clearance)

Who does this: the accountant, with the manager.

**Landed costs** («التكاليف الإضافية») are extra costs of bringing goods in, such as freight, customs or clearance. Adding them to the goods gives the true stock cost.

Your manager or a senior accountant records them at **Buying & supply** › **Landed costs** («التكاليف الإضافية»). The form asks for the **Linked invoice \*** («الفاتورة المرتبطة *»), the **Distribution method \*** («طريقة التوزيع *») and the **Cost lines** («بنود التكلفة»).

![The Landed costs screen](../images/en/screens/landed-costs.jpg)

Recording a landed cost raises the cost of the goods. It also records that the extra cost is still to be paid. Ask your manager how to pay the freight or customs company.

## How to pay a supplier

Who does this: the cashier or the accountant.

Use a **Pay supplier** («دفع لمورد») voucher. It is the only way that can hold back withholding tax. **Withholding tax** («ضريبة الخصم والتحصيل») is a small percentage you keep from the payment and pay to the tax office for the supplier.

**Withholding tax is worked out on the invoice amount before VAT.** Mezan works it out on the whole **Amount** you type, VAT included. You cannot change the withheld amount. So:

- If the supplier charges VAT, do not type a withholding rate. Stop and ask your manager how to withhold the tax.
- If the supplier charges no VAT, you may type the rate your manager gives you.

1. In the side column, click **Treasury** («الخزينة»).

   ![Treasury in the side column](../images/en/steps/pay-supplier-01.jpg)

2. At the top, click **Cash vouchers** («السندات النقدية»).

   ![The Cash vouchers tab](../images/en/steps/pay-supplier-02.jpg)

3. Click **New voucher** («سند جديد»).

   ![The New voucher button](../images/en/steps/pay-supplier-03.jpg)

4. Click the card **Pay supplier** («دفع لمورد»).

   ![The Pay supplier card](../images/en/steps/pay-supplier-04.jpg)

5. Fill in the voucher:
   - **Amount \*** («المبلغ *»): the **full** amount you are settling, for example the whole invoice `684`. Do not take off the withholding yourself.
   - **Payment method \*** («طريقة الدفع *»): **Cash** («نقدي»), **Bank** («بنكي») or another way.
   - **Treasury account \*** («حساب الخزينة *»): the cash box or bank the money leaves from. The first one is already chosen. Check it.
   - **Supplier \*** («المورّد *»): click **Search for a supplier…** («ابحث عن مورّد…»), type a few letters and click the supplier.

   ![Amount, treasury account and supplier](../images/en/steps/pay-supplier-05.jpg)

6. Look at **Withholding rate %** («نسبة ضريبة الخصم %»). In this example the supplier charges VAT, so leave it as it is. Type a rate, for example `1`, only for a supplier who charges no VAT.

   ![The Withholding rate box](../images/en/steps/pay-supplier-06.jpg)

7. Read the box **What this voucher does** («تأثيرات هذا السند»). It shows what will happen.

   ![What this voucher does](../images/en/steps/pay-supplier-07.jpg)

8. Click **Create and confirm** («إنشاء وتأكيد»). The voucher goes into the books at once.

   ![The Create and confirm button](../images/en/steps/pay-supplier-08.jpg)

9. The list opens. Click your new voucher's row to open it. Its number starts with `CV-`.

   ![Open the new voucher](../images/en/steps/pay-supplier-09.jpg)

10. Link the payment to the invoice:
    - Click the tab **Invoice allocations** («تخصيص على الفواتير»).
    - Click **Invoice** («الفاتورة») and choose the purchase invoice.
    - In **Amount** («المبلغ»), type the amount. This box starts empty. You must type it.
    - Leave **Allocation date** («تاريخ التخصيص») as it is.
    - Click **Allocate** («تخصيص»).

    ![Choose the invoice, type the amount, allocate](../images/en/steps/pay-supplier-10.jpg)

11. A row appears with the invoice number and a **Reverse allocation** («عكس التخصيص») button.

    ![The allocation row](../images/en/steps/pay-supplier-11.jpg)

To check the journal entry (optional):

12. In the side column, click **Finance & closing** («المالية والإقفال»).

    ![Finance & closing](../images/en/steps/pay-supplier-12.jpg)

13. At the top, click **Journal entries** («القيود المحاسبية»).

    ![The Journal entries tab](../images/en/steps/pay-supplier-13.jpg)

14. In **Search by entry number…** («بحث برقم القيد...»), type the voucher number, for example `CV-001011`. Click the entry's row.

    ![Find the voucher's entry](../images/en/steps/pay-supplier-14.jpg)

15. Read the entry lines.

    ![The entry lines](../images/en/steps/pay-supplier-15.jpg)

**You should see:** the voucher with the status **Confirmed** («مؤكد»), linked to the invoice.

In this example no tax was withheld. The entry has two lines: 2100 Suppliers with **Debit** 684.00, and the cash box with **Credit** 684.00.

With withholding, for a supplier who charges no VAT, the entry has three lines. Example: an invoice of 600.00 with 1% withholding:

| Account | Debit | Credit |
|---|---|---|
| 2100 Suppliers (we owe the supplier less) | 600.00 | |
| Cash box (the money that left) | | 594.00 |
| 2210 Withholding tax payable (we owe the tax office) | | 6.00 |

The supplier's whole invoice is settled. The cash box pays only the net amount. Mezan keeps the difference to pay to the tax office. Do not pay it with **Payment to the tax authority** («دفع لمصلحة الضرائب»). Ask your manager how to pay it.

**Paying from the invoice screen.** A confirmed purchase invoice also has a tab **Payments** («السداد») with **Record payment** («تسجيل السداد»). That way has **no withholding box** and is always dated today. Use it only when no tax is withheld. When withholding applies, always use the **Pay supplier** voucher above.

**If something goes wrong:**

- **The supplier is settled in full; the difference is held for the tax authority** («يُسدَّد المورد بالكامل ويُحتجز الفرق لمصلحة الضرائب») This is a hint, not an error. It explains withholding.
- **The company is registered under the simplified tax regime (Law 6 of 2025), which is exempt from withholding tax, so no tax may be withheld on this voucher.** («المنشأة مسجّلة في النظام الضريبي المبسط (قانون ٦ لسنة ٢٠٢٥) وهي معفاة من الخصم والتحصيل، فلا يجوز خصم ضريبة على هذا السند.») Clear **Withholding rate %**.
- **The voucher cannot be confirmed: cash box "…" would go negative …** («لا يمكن تأكيد السند: الخزينة النقدية "…" سيصبح رصيده سالباً …») The cash box does not hold enough money. Choose another cash box or the bank.
- **This party has no open invoices.** («لا توجد فواتير مفتوحة لهذا الطرف.») The supplier has no unpaid invoice. Ask your manager what the payment is for.
- **The payment is more than what is left on the invoice.** («قيمة السداد أكبر من المتبقي على الفاتورة.») On the invoice's **Payments** tab, type no more than **Remaining** («المتبقي»).
