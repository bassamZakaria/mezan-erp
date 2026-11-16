# Contracting

This chapter is for building contractors. It shows how to run a project from the contract to the monthly progress certificate and the final handover. The technical office, the site team and the contracting accountant use it.

If your company only buys and sells goods, skip this chapter.

You find these screens in the **Contracting** («المقاولات») workspace in the left column. If you do not see it, scroll the left column down. All the screens are in one row at the top.

**Do not confuse the names:**

- The first screen in the row is also called **Contracting** («المقاولات»). It is the **list of projects**.
- **Contracts** («العقود») here means building contracts. **Contracts** in the **People** workspace means employment contracts.

## The words in this chapter

| Word on screen | Arabic | What it means |
|---|---|---|
| Bill of quantities (BOQ) | «جدول الكميات» | The list of work items in the contract, each with a quantity and a price. |
| Variation order | «أمر تغيير» | An approved change to the contract quantities or items. |
| Progress certificate | «مستخلص» | The monthly bill to the client for the work done so far. |
| Retention | «المحتجزات» | Part of each certificate the client keeps until handover. |
| Letter of guarantee | «خطاب ضمان» | A bank's promise to pay the client if you fail. |
| Subcontractor | «مقاول باطن» | Another contractor who does part of your work. |
| Site store | «مستودع موقع» | A warehouse on the building site. |

## The order of work

1. Create the project.
2. Create the contract and enter its bill of quantities.
3. Activate the contract.
4. If needed: a site store, letters of guarantee, subcontracts.
5. Every month: a progress certificate.
6. At month end: revenue recognition.
7. At handover: release the retention.

## Before you start: one person or many?

Mezan does not let the same person prepare **and** approve a certificate. This protects the company.

If your company has only one person doing this work, your system administrator must switch on **Single-operator mode** («وضع المشغّل الواحد»). It is in **Setup & permissions** › **General** › **Policies** › **Contracting** («المقاولات»). See the "Company setup" chapter.

## How to create a project

Who does this: the technical office or the contracting accountant.

1. In the left column, click **Contracting** («المقاولات»). At the top, click **Contracting** («المقاولات»), the first item.
2. Click **New project** («مشروع جديد»).
3. In **Project code \*** («كود المشروع \*»), type a short code, for example `TOWER1`. Mezan uses it to make the project's cost centre, `PRJ-TOWER1`.
4. In **Project name \*** («اسم المشروع \*»), type the name.
5. Choose the **Customer** («العميل»).
6. Choose the **Project manager** («مدير المشروع»).
7. Type the **Budget (EGP)** («الميزانية (EGP)»).
8. Choose the **Start date** («تاريخ البدء») and the **End date** («تاريخ الانتهاء»).
9. Type the **Site address** («عنوان الموقع»).
10. Click **Save** («حفظ»).

**You should see:** the project in the list with the status **Planned** («مخطط»). To change it, open the project and click **Change status** («تغيير الحالة»).

Creating a project posts nothing to the books. It only makes a cost centre, so the project's costs and income can be seen apart.

![Projects list](../images/en/screens/projects.jpg)

**If something goes wrong:**

- **The project code is required.** («كود المشروع مطلوب.») Type a code.
- **The project name is required.** («اسم المشروع مطلوب.») Type a name.
- **Code "…" is already in use — choose another.** («الكود "…" مستخدم بالفعل — اختر كوداً آخر.») Type a different code.

## How to create a contract and its bill of quantities

Who does this: the technical office or contracts administration.

1. In the **Contracting** row, click **Contracts** («العقود»).
2. Click **New contract** («عقد جديد»).
3. Under **Contract details** («بيانات العقد»), choose the **Project** («المشروع»).
4. Choose the **Customer** («العميل»).
5. Choose the type: **Private sector** («قطاع خاص») or **Public works (Law 182)** («أشغال عامة (قانون ١٨٢)»).
6. Type the **Contract title** («اسم العقد») and the dates.
7. Under **Commercial terms** («الشروط التجارية»), type the percentages from the signed contract: retention, advance payment, and the others. Ask your contracts manager if you are not sure. Each percentage applies to this contract only.
8. In **Revenue recognition policy** («سياسة الاعتراف بالإيراد»), choose what your accountant tells you.
9. Click **Save as draft** («حفظ كمسودة»).
10. Open the **Bill of quantities** («جدول الكميات») tab.
11. Click **Add a line** («إضافة بند») for each work item. Type its code, description, unit, **Quantity** («الكمية») and price.
12. Or click **Import from Excel** («استيراد من Excel»). Check the **Import review** («مراجعة الاستيراد»). Then click **Commit the import** («اعتماد الاستيراد»).
13. Click **Save the BOQ** («حفظ جدول الكميات»).

**You should see:** the contract with the status **Draft** («مسودة») and its lines in the bill of quantities.

![Construction contracts](../images/en/screens/contracting-contracts.jpg)

**If something goes wrong:**

- **Project, customer and contract title are required.** («المشروع والعميل واسم العقد مطلوبة.») Fill those three.

## How to activate, complete or end a contract

Who does this: contracts administration.

1. Open the contract.
2. Click **Activate contract** («تفعيل العقد»). Choose the **Action date** («تاريخ الإجراء»). The status becomes **Active** («ساري»).
3. When all work is done and the final certificate is approved, click **Complete contract** («إنهاء العقد»). The status becomes **Completed** («منتهٍ»).
4. If the contract is cancelled, click **Terminate contract** («فسخ العقد») instead.

You can make certificates and variation orders only on an **active** contract. A contract itself posts nothing to the books.

**If something goes wrong:**

- **The contract cannot be completed before the final certificate that locks the quantities is approved.** («لا يمكن إنهاء العقد قبل اعتماد المستخلص الختامي الذي يقفل الكميات.») Make and approve the final certificate first.

## How to record a variation order

Who does this: the technical office.

1. In the **Contracting** row, click **Variation orders** («أوامر التغيير»).
2. Click **New variation order** («أمر تغيير جديد»).
3. Choose the **Contract** («العقد»). Only active contracts are listed.
4. Type the **Title** («العنوان»).
5. In **Requested by** («الجهة الطالبة»), choose **Employer** («جهة الإسناد»), **Consultant** («الاستشاري») or **Contractor** («المقاول»).
6. Type the **Reason** («السبب»).
7. To change an existing item, click **Change an existing line** («تعديل بند قائم»). Choose the line and type the **Quantity delta** («فرق الكمية»). Type a minus number to reduce, for example `-20`.
8. To add a new item, click **Add a new item** («إضافة بند جديد»).
9. Click **Save as draft** («حفظ كمسودة»).
10. When the client signs, click **Approve** («اعتماد»). Type the **Approval date** («تاريخ الاعتماد») written on the signed order.

**You should see:** the status **Approved** («معتمد»). From that date the new quantities count in certificates. If the client refuses, click **Reject** («رفض») and type the **Reason for rejection** («سبب الرفض»).

**If something goes wrong:**

- **Contract, title and reason are required.** («العقد والعنوان والسبب مطلوبة.») Fill those three.

## How to make a monthly progress certificate

Who does this: the technical office prepares it. Other people approve it.

A certificate is **cumulative**: it shows all work done from the start until today. Mezan works out this month's part by itself.

### Prepare the certificate

1. In the **Contracting** row, click **Progress certificates** («المستخلصات»).
2. Click **New certificate** («مستخلص جديد»).
3. Choose the **Contract** («العقد»).
4. Choose **From** («من تاريخ») and **To** («إلى تاريخ»), the period of the work.
5. Choose the **Execution date** («تاريخ التنفيذ»). Variation orders approved up to this date count.
6. For the last certificate of the contract only, tick **Final certificate** («مستخلص ختامي»). It locks the quantities.
7. Under **Work lines** («بنود الأعمال»), type the quantity done in **This certificate** («هذا المستخلص») for each line. Mezan fills the other columns.
8. If there are deductions, type them. **Type the total to date, not this month's amount.**
9. Check the **Deductions block** («كتلة الخصومات»). VAT is added, never deducted.
10. Click **Save as draft** («حفظ كمسودة»).

### Approve it, step by step

Each step asks for a date. Two steps need a **different person** from the one who prepared the certificate: **Consultant certifies** and **Clear for payment**. The person who certifies also cannot clear it for payment.

| Button | Arabic | New status |
|---|---|---|
| Approve the measurement | «اعتماد الحصر» | Measured («حصر معتمد») |
| Consultant certifies | «اعتماد الاستشاري» | Certified by the consultant («معتمد من الاستشاري») |
| Clear for payment | «اعتماد للصرف» | Invoiced («مفوتر») |

11. Click **Approve the measurement** («اعتماد الحصر»). Choose the **Measurement date** («تاريخ الحصر»).
12. When the consultant signs, click **Consultant certifies** («اعتماد الاستشاري»). Choose the **Consultant certification date** («تاريخ اعتماد الاستشاري»). From now on the lines cannot change.
13. When the client approves payment, click **Clear for payment** («اعتماد للصرف»). Choose the **Payment-clearance date** («تاريخ اعتماد الصرف»).

**You should see:** the status **Invoiced** («مفوتر»). Mezan made and confirmed a **sales invoice** for the certificate by itself. It records that the client owes you the money, less retention and the other deductions. The **Collection** («التحصيل») tab shows that invoice.

When the client pays, record the money on that invoice, as the "Customers and sales" chapter shows. When it is fully paid, the certificate shows **Collected** («محصّل») by itself. There is no button for it.

![Progress certificates](../images/en/screens/certificates.jpg)

**If something goes wrong:**

- **A certificate cannot be certified by the person who prepared it. If the business is a single person, turn on single-operator mode under General settings > Contracting.** («لا يجوز اعتماد المستخلص من نفس الشخص الذي أعدّه…») Ask a colleague to do this step. In a one-person company, ask your administrator for single-operator mode.
- **Enter the contract's BOQ first — the certificate measures against it.** («أدخل جدول الكميات على العقد أولًا — المستخلص يقيس عليه.») Add the bill of quantities to the contract.
- The certificate shows that a later certificate is built on it. You cannot change it. Fix the difference in the next certificate.

## How to cancel or reverse a certificate

Who does this: your contracts manager.

- **Draft or Measured:** click **Cancel the certificate** («إلغاء المستخلص»). Type the **Reason for cancelling** («سبب الإلغاء»). Nothing was posted.
- **Invoiced:** click **Void the approved certificate** («عكس المستخلص المعتمد»). Type the date and the **Reason for voiding** («سبب عكس المستخلص»). Mezan reverses what it posted.

## The internal certificate

The **Internal certificate** («مستخلص تنفيذي») shows your own margin on each work item: estimated cost, sale value and margin. It is for managers only. **Never print it for the client.**

## How to manage a subcontract

Who does this: the subcontracts manager.

1. In the **Contracting** row, click **Subcontracts** («مقاولو الباطن»).
2. Click **New subcontract** («عقد باطن جديد»).
3. Click **Pick the main contract** («اختر العقد الرئيسي»). It must be active.
4. Choose the subcontractor (a supplier) and the **Subcontract kind** («نوع عقد الباطن»).
5. Type the **Retention** («المحتجزات الضمانية») and **Advance payment** («نسبة الدفعة المقدمة») percentages.
6. Add the lines. Each line is tied to a line of the main bill of quantities.
7. Click **Save as draft** («حفظ كمسودة»).
8. Click **Activate** («تفعيل»). Later click **Complete** («إنهاء»), or **Terminate** («فسخ») if it ends early.

A labour-only subcontract asks for extra checks before it can be activated. Read each one and answer it.

## How to make a subcontractor certificate

Who does this: the technical office. Different people approve each step.

It works like the client certificate, on the purchase side.

1. In the **Contracting** row, click **Subcontractor certificates** («مستخلصات الباطن»).
2. Create it and type the quantities done.
3. Click **Measure** («حصر»), then **Certify** («اعتماد فني»), then **Approve for payment** («اعتماد للصرف»).

**You should see:** the status **Invoiced** («مفوتر»). Mezan made a **purchase invoice** for the subcontractor. When that invoice is paid, the certificate shows **Paid** («مدفوع») by itself.

**Good to know:** you cannot certify more work for a subcontractor than the client certified for you. The **Client ceiling** («سقف الاعتماد للعميل») column shows the limit.

## How to record a letter of guarantee

Who does this: the contracting accountant. You also need permission to see cash vouchers.

1. In the **Contracting** row, click **Letters of guarantee** («خطابات الضمان»).
2. Click **New letter of guarantee** («خطاب ضمان جديد»).
3. Choose the **Type** («النوع»): **Bid bond** («ابتدائي»), **Performance bond** («حسن تنفيذ»), **Advance payment guarantee** («دفعة مقدمة») or **Maintenance bond** («صيانة»).
4. Type the **Beneficiary** («المستفيد»).
5. Choose the **Project** («المشروع»). For a bid bond, type the **Tender reference** («مرجع المناقصة») instead.
6. Choose the **Bank** («البنك»).
7. Type the **Face value** («القيمة الاسمية»), the **Issue date** («تاريخ الإصدار») and the **Expiry date** («تاريخ الانتهاء»).
8. Type the **Cash margin %** («نسبة الغطاء النقدي») the bank holds, if any.
9. Click **Save** («حفظ»). The letter is a draft. Nothing is posted yet.
10. When the bank issues it, click **Issue** («إصدار»).

**You should see:** the status **Outstanding** («قائم»). The face value is noted outside the balance sheet, because it is only a promise. The cash margin moves from the bank to restricted cash.

Later you can click **Reduce** («تخفيض»), **Release** («إفراج») when the bank frees it, or **Call** («مطالبة») if the client cashes it. To undo the last step, click the **⋮** button and **Undo last posting** («التراجع عن آخر ترحيل»).

![Letters of guarantee](../images/en/screens/guarantees.jpg)

**If something goes wrong:**

- **The beneficiary's name is required.** («اسم المستفيد مطلوب.») Type the beneficiary.
- **Choose the bank account the letter was issued from.** («اختر الحساب البنكي الذي صدر عنه الخطاب.») Choose the bank.
- **The face value must be greater than zero.** («القيمة الاسمية يجب أن تكون أكبر من صفر.») Type the amount.
- **Attach the letter to a project or to a tender reference.** («اربط الخطاب بمشروع أو بمرجع مناقصة.») Choose a project, or type the tender reference.

## How to run revenue recognition at month end

Who does this: the contracting accountant.

Revenue recognition puts the right share of each contract's income into the month. The share follows how much of the cost is done.

1. In the **Contracting** row, click **Revenue recognition** («الاعتراف بالإيراد»).
2. Choose the **Period end** («نهاية الفترة»), the last day of the month.
3. Find the contracts marked **Due** («مستحق»).
4. Click **Run** («تشغيل») on each one.
5. Click **View run** («عرض التشغيل») to see the entry it posted.

**You should see:** the status **Posted** («مُرحّل»). A month with no movement posts nothing. To undo a wrong run, click **Reverse run** («عكس التشغيل»).

## How to release retention at handover

Who does this: the contracting accountant.

1. In the **Contracting** row, click **Retention** («المحتجزات»).
2. On the contract's row, click **Record handover** («تسجيل التسليم»). Type the handover dates.
3. Click **New release** («إفراج جديد»).
4. Choose the **Contract** («العقد»).
5. In **Release type** («نوع الإفراج»), choose **Released at provisional handover** («إفراج عند التسليم الابتدائي»), **Released at the end of the defects-liability period** («إفراج عند انتهاء فترة الضمان») or **Exceptional release** («إفراج استثنائي»).
6. Choose the **Release date** («تاريخ الإفراج») and type the **Amount released** («قيمة الإفراج»).
7. Click **Save** («حفظ»). The release is a draft.
8. Click **Release** («إفراج»).

**You should see:** the status **Released** («مُفرج عنه»). This is not a new sale. It moves the kept money back into what the client owes you now, so you can collect it.

Releasing before the handover date needs a **Second-user approval** («اعتماد مستخدم ثانٍ»).

**If something goes wrong:**

- **The contract is required.** («العقد مطلوب.») Choose the contract.
- **The amount released must be greater than zero.** («قيمة الإفراج مطلوبة وأكبر من صفر.») Type the amount.

## Site screens

Who does this: the site engineer and the site storekeeper.

All four site screens need a **site store** first. Your administrator makes it in **Setup & permissions** › **Warehouses**, with the type **Site store** («مستودع موقع») and the project. Until then the screens say **"No site store yet — create one under Warehouses"** («لا يوجد مستودع موقع بعد…»).

### How to send material to the site

1. In the **Contracting** row, click **Site issues & receipts** («أذونات الصرف والاستلام»).
2. Click **New issue** («إذن صرف جديد»).
3. Choose **From warehouse** («من مستودع») and **To site store** («إلى مستودع الموقع»).
4. Add the items and quantities.
5. Click **Save and issue** («حفظ وصرف»).
6. **A different person** on site opens the issue and clicks **Receive on site** («استلام بالموقع»).
7. They type the quantities that really arrived and click **Save and confirm** («حفظ واعتماد»).

**You should see:** **Fully received** («مستلم بالكامل»). This posts nothing to the books. It only moves the goods between warehouses.

### How to record material used on site

1. Click **Material consumption** («استهلاك المواد»).
2. Click **New consumption** («استهلاك جديد»).
3. Choose the site store, the **BOQ line** («بند جدول الكميات»), and the items and quantities.
4. Click **Save and confirm** («حفظ واعتماد»).

This moves the cost of the material out of stock and into the project's work in progress.

### How to lend tools to the site

Use **Custody register** («عهدة المواد») for formwork, scaffolding and other tools that come back. Click **Issue custody** («صرف عهدة»). When they come back, click **Return** («ارتجاع») and type the **Quantity returned** («الكمية المرتجعة»). This posts nothing.

### How to record plant hours

1. Click **Plant hours** («تشغيل المعدات»).
2. Click **New log** («سجل تشغيل جديد»).
3. Choose the **Plant** («المعدة») and the **BOQ line** («بند جدول الكميات»).
4. Type the **Hours** («الساعات») and the **Hourly rate** («سعر الساعة»).
5. Click **Save and confirm** («حفظ واعتماد»).

This charges the machine's cost to the project's work in progress. To undo a wrong log, click the **⋮** button and **Reverse equipment log** («عكس سجل التشغيل»).

## Contracting reports

Who does this: managers.

In the **Contracting** row, click **Contracting exception reports** («تقارير المقاولات»). In **Choose a report** («اختر التقرير»), pick one of the seven reports. Each one lists problems to check, for example:

- **Contracted quantity exceeded** («تجاوز الكميات التعاقدية»)
- **Issued but not received** («مواد مصروفة لم تُستلم»)
- **Plant hours without a certificate** («ساعات معدات بلا مستخلص»)
- **Retention released early** («إفراج مبكر عن المحتجزات»)
- **Cost ahead of estimate** («تجاوز التكلفة للتقدير»)

![Contracting exception reports](../images/en/screens/contracting-reports.jpg)
