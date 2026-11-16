# Instalments

This chapter shows how to split one invoice into dated payments. It also shows how to chase late payments. Sales and collection staff use it.

You find these screens in the **Installments** («الأقساط») workspace in the left column.

## What an instalment plan is, and what it is not

An **instalment plan** («خطة أقساط») is a **payment timetable**. It says: "this customer will pay this invoice in 6 parts, one each month".

- The plan **does not** put anything into the books. The debt is already in the books from the sales invoice.
- The plan **does not** record money you receive. You record money on the **invoice** or with a **cash voucher**, as usual.
- **Mezan does not update the plan when the customer pays.** The plan's **Paid** («مدفوع») and **Remaining** («المتبقي») figures stay as they were. The instalment reports also stay the same.

**The golden rule of this chapter:** to know what a customer **really** paid, open the **customer statement** («كشف حساب»). Do not trust the plan for that. The plan only tells you the dates the customer promised.

## How to create an instalment plan

Who does this: sales or collection staff.

You need a **confirmed** sales invoice that still has money to pay.

1. In the left column, click **Installments** («الأقساط»). At the top, click **Installment plans** («خطط الأقساط»).
2. Click **New plan** («خطة جديدة»). The panel **New instalment plan** («خطة أقساط جديدة») opens.
3. In **Invoice \*** («الفاتورة \*»), choose the invoice. The list only shows confirmed invoices that are not fully paid.
4. In **Number of instalments \*** («عدد الأقساط \*»), type how many payments, for example `6`.
5. In **Frequency \*** («التكرار \*»), choose **Weekly** («أسبوعي»), **Fortnightly** («كل أسبوعين»), **Monthly** («شهري») or **Quarterly** («ربع سنوي»).
6. In **Start date \*** («تاريخ البدء \*»), choose the date of the first payment.
7. In **Down payment** («دفعة مقدمة»), type the amount the customer pays now, if any. This only shapes the timetable. Record the down payment on the invoice too (see "How to record a payment").
8. Click **Preview schedule** («معاينة الجدول»). Check the dates and amounts.
9. Click **Save** («حفظ»).

**You should see:** the plan in the list with the status **Active** («نشط»). Saving also confirms the plan.

You can also start a plan from the invoice. In the **Sales invoices** («فواتير المبيعات») list, click the **⋮** button on the invoice. Then click **Create installment plan** («إنشاء خطة أقساط»).

![Instalment plans list](../images/en/screens/installment-plans.jpg)

**If something goes wrong:**

- The invoice is not in the list. It is still a draft, or it is already fully paid. Confirm the invoice first, as the "Customers and sales" chapter shows.

## How to confirm a plan that stayed a draft

Who does this: sales or collection staff with permission to create plans.

A plan stays **Draft** («مسودة») only if Mezan could not confirm it when you saved.

1. Open **Installment plans** («خطط الأقساط»).
2. Click the **⋮** button on the draft plan.
3. Click **Confirm plan** («تأكيد الخطة»).

**You should see:** the status **Active** («نشط»). The plan now counts in the tiles **Active plans** («خطط نشطة») and **Overdue** («متأخرة»).

**Nothing goes into the books.** Confirming a plan only fixes the timetable.

## How to record a payment from the customer

Who does this: the cashier or the accountant.

There is **no button on the plan** to mark an instalment as paid. Record the money the normal way:

1. In the left column, click **Selling & collecting** («البيع والتحصيل»). At the top, click **Sales invoices** («فواتير المبيعات»).
2. Open the invoice the plan belongs to.
3. Click the **Payments** («المدفوعات») tab.
4. In **Payment amount** («قيمة الدفعة»), type the amount the customer paid today.
5. In **Received into** («الخزينة المستلمة»), choose the cash box or bank that got the money.
6. Click **Record payment** («تحصيل دفعة»).

**You should see:** the **Collected** («المحصل») figure goes up. The **Remaining** («المتبقي») figure on the invoice goes down.

This records that cash went up and the customer owes less.

**The plan does not change.** Its lines still show **Due** («مستحق») or **Overdue** («متأخر»). This is normal in Mezan. Always check the customer statement (next task).

**If something goes wrong:**

- **The payment exceeds the invoice's remaining balance.** («الدفعة تتجاوز الرصيد المتبقي للفاتورة.») The customer paid more than the invoice. Record only the invoice amount. Ask your manager about the rest.
- **The payment must be greater than zero.** («قيمة الدفعة يجب أن تكون أكبر من صفر.») Type the amount.

## How to see what the customer really paid

Who does this: anyone who follows up a customer.

1. In the left column, click **Selling & collecting** («البيع والتحصيل»). At the top, click **Customers** («العملاء»).
2. Find the customer. Click the **⋮** button and then **Open customer file** («عرض ملف العميل»).
3. Click the **Statement** («كشف حساب») tab.

**You should see:** every invoice and every payment, with a running balance. **Closing balance** («الرصيد الختامي») is what the customer still owes today.

Compare it with the plan. If the statement shows the customer paid, **do not chase them**, even if the plan says "overdue".

## How to open a plan

Who does this: anyone who can see plans.

1. Open **Installment plans** («خطط الأقساط»).
2. Click the **⋮** button on the plan.
3. Click **View** («عرض»). A panel opens on the side.

**You should see:** each instalment with its date, amount and status: **Due** («مستحق»), **Paid** («مدفوع»), **Overdue** («متأخر») or **Cancelled** («ملغي»).

To open the invoice behind the plan, click **View source invoice** («عرض الفاتورة المصدر») in the same menu.

## How to mark late instalments

Who does this: your collection manager.

1. Open **Installment plans** («خطط الأقساط»).
2. Click **Process overdue** («معالجة المتأخرات»). A panel opens.
3. Read the panel. Then click **Process overdue** («معالجة المتأخرات») in the panel.

**You should see:** a message that says how many instalments moved to **Overdue** («متأخر»). No late fee is added. The penalty is always zero.

**Careful:** this marks instalments late by their date only. It does not know about payments made on the invoice. Before you call a customer, check their statement.

## How to cancel a plan

Who does this: your manager. It needs the permission to cancel plans.

Cancel a plan when it is wrong. Also cancel it when the customer paid the whole invoice. Then it stops showing as late.

1. Open **Installment plans** («خطط الأقساط»).
2. Click the **⋮** button on the plan.
3. Click **Cancel plan** («إلغاء الخطة»).

**You should see:** the status **Cancelled** («ملغي»).

**Nothing goes into the books.** The invoice and its payments stay exactly as they were.

## How to record a collection follow-up

Who does this: collection staff.

A follow-up is a note of each call or visit to a customer about money.

1. **First, check the customer statement** (see above). Make sure the customer really owes the money.
2. In the left column, click **Installments** («الأقساط»). At the top, click **Collection follow-ups** («متابعة التحصيل»).
3. Click **New follow-up** («متابعة جديدة»).
4. In **Customer \*** («العميل \*»), choose the customer.
5. In **Follow-up type \*** («نوع المتابعة \*»), choose **Call** («اتصال»), **Visit** («زيارة»), **Text message** («رسالة نصية»), **Email** («بريد إلكتروني») or **Note** («ملاحظة»).
6. In **Follow-up date \*** («تاريخ المتابعة \*»), choose the date.
7. Leave **Assigned to** («مسؤول المتابعة») empty to keep it yourself. Or choose a colleague.
8. Type any **Notes** («ملاحظات»). Write which invoice or instalment you are calling about.
9. Click **Add** («إضافة»).

**You should see:** the follow-up in the list with the status **Pending** («معلق»).

![Collection follow-ups](../images/en/screens/installment-follow-ups.jpg)

**If something goes wrong:**

- **Choose a customer.** («اختر عميلاً.») Pick the customer from the list.

## How to close a follow-up

Who does this: collection staff.

1. Open **Collection follow-ups** («متابعة التحصيل»).
2. Click the **⋮** button on the follow-up.
3. Click **Complete follow-up** («إكمال المتابعة»).
4. In **Outcome** («النتيجة»), type what happened, for example "Promised to pay next week".
5. Click **Complete follow-up** («إكمال المتابعة») in the panel.

**You should see:** the status **Done** («مكتمل»). To drop a follow-up you no longer need, click **Cancel follow-up** («إلغاء المتابعة») instead.

## Instalment reports

Who does this: collection managers.

Find both reports at the top of the **Installments** («الأقساط») workspace.

- **Installments overview** («نظرة عامة على الأقساط»): one row per plan, with **Total amount** («المبلغ الكلي»), **Paid %** («نسبة السداد») and **Remaining** («المبلغ المتبقي»).
- **Overdue installments** («الأقساط المتأخرة»): the late instalments by customer. Choose **As of** («حتى تاريخ») and **Overdue by** («التأخر»), for example **1–30 days** («1-30 يوم»).

**Read these reports as "what was promised", not "what was paid".** Payments recorded on invoices do not reach them. **Paid %** can show 0 even when the customer paid. For money really received, use the customer statement, or the **Customer receivables aging** («أعمار ديون العملاء») report (see "Reports").

![Overdue instalments report](../images/en/screens/report-installments-overdue.jpg)
