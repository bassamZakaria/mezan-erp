# People and payroll

This chapter shows how to keep employee files, record attendance and leave, and run the monthly payroll. HR staff and the payroll accountant use it. Employees use the "My services" part at the end.

You find these screens in the **People** («الأشخاص») workspace in the left column. If you do not see it, scroll the left column down.

## Before you start: what Mezan calculates

Mezan prepares the payroll **from each employee's contract**. It uses the salary, the contract's allowances and deductions, advance instalments and court orders.

**Salary tax and social insurance are switched off at the start.** Only your system administrator can switch them on (see "How to switch on tax and insurance"). When they are on, every tax and insurance figure is marked **Unverified** («غير مُتحقَّق منه»).

So:

- **Always have your accountant check the net pay before you approve a run.**
- Never promise an employee an exact net figure from Mezan before that check.
- Some totals say **Before tax, social insurance and other statutory items** («قبل الضريبة والتأمينات وبنود قانونية أخرى»). Tax and insurance are not in those totals.

**Good to know:** your company may have only some parts of People in its plan. A missing screen is not an error. Ask your manager.

## The order of work

1. Departments, then job titles.
2. Employees.
3. A contract for each employee. **No contract means no salary.**
4. Every day: attendance. When needed: leave.
5. Every month: the payroll run.

## How to add a department

Who does this: HR staff.

1. In the left column, click **People** («الأشخاص»). At the top, open **Employees** («الموظفون») and click **Departments** («الأقسام»).
2. Click **Add department** («إضافة قسم»).
3. In **Department code \*** («كود القسم \*»), type a short code, for example `DEP-700`.
4. In **Department name \*** («اسم القسم \*»), type the name. This box is required.
5. In **Department name (Arabic)** («اسم القسم (عربي)»), type the Arabic name.
6. Leave **Department manager (employee id)** («مدير القسم (معرّف الموظف)») empty.
7. Click **Add** («إضافة»).

**You should see:** the department in the list.

![Departments](../images/en/screens/departments.jpg)

**If something goes wrong:**

- **A department code and name are both required.** («كود القسم والاسم مطلوبان.») Fill both boxes.

## How to add a job title

Who does this: HR staff.

Each job title belongs to one department. Add the department first.

1. In **People** («الأشخاص») › **Employees** («الموظفون»), click **Job titles** («المسميات الوظيفية»).
2. Click **Add job title** («إضافة مسمى وظيفي»).
3. In **Department \*** («القسم \*»), choose the department.
4. In **Job title \*** («اسم المسمى الوظيفي \*»), type the title, for example "Accountant".
5. In **Name (Arabic)** («الاسم (عربي)»), type the Arabic title.
6. Click **Add** («إضافة»).

**If something goes wrong:**

- **A department and a job title name are both required.** («القسم واسم المسمى الوظيفي مطلوبان.») Fill both boxes.

## How to add an employee

Who does this: HR staff.

1. In **People** («الأشخاص») › **Employees** («الموظفون»), click **Employees** («الموظفون»).
2. Click **Add employee** («إضافة موظف»). The panel **New employee** («موظف جديد») opens.
3. Type the **First name \*** («الاسم الأول \*») and **Last name \*** («اسم العائلة \*»). These two are required.
4. Type the Arabic first name and last name in the boxes marked "(Arabic)".
5. Type the email, phone and national ID if you have them.
6. In **Department** («القسم»), choose the department.
7. In **Job title** («المسمى الوظيفي»), choose the title. The list shows only the titles of that department.
8. In **Direct manager** («المدير المباشر»), choose the manager, if any.
9. In **Branch \*** («الفرع \*»), choose the branch.
10. In **Hire date \*** («تاريخ التعيين \*»), choose the first working day.
11. In **Worker category \*** («فئة العامل \*»), choose the category.
12. Click **Save** («حفظ»).

**You should see:** the employee in the list with the status **Active** («نشط»). The **Contract** column shows that there is no active contract yet. Add one now (next task).

![Employees list](../images/en/screens/employees.jpg)

**If something goes wrong:**

- **First name, last name, branch and hire date are required.** («الاسم الأول واسم العائلة والفرع وتاريخ التعيين مطلوبة.») Fill the four boxes with a star.

## How to add an employment contract

Who does this: HR staff.

Payroll reads the salary **only** from an active contract.

1. In **People** («الأشخاص») › **Employees** («الموظفون»), click **Contracts** («العقود»).
2. Click **Add contract** («إضافة عقد»).
3. In **Employee \*** («اسم الموظف \*»), choose the employee.
4. In **Contract type \*** («نوع العقد \*»), choose the type, for example **Open-ended** («غير محدد المدة») or **Fixed-term** («محدد المدة»).
5. In **Pay basis \*** («أساس الدفع \*»), choose, for example, **Monthly salary** («راتب شهري»).
6. In **Pay frequency \*** («تكرار الدفع \*»), choose how often you pay.
7. In **Start date \*** («تاريخ البداية \*»), choose the date.
8. In **End date** («تاريخ الانتهاء»), choose the date. Leave it empty only for an open-ended contract.
9. In **Monthly salary \*** («الراتب الشهري \*»), type the basic salary.
10. In **Currency \*** («العملة \*»), choose the currency.
11. To add an allowance or a deduction, go to **Allowances and deductions** («البدلات والاستقطاعات»). Click **Add line** («إضافة بند»). Choose the **Component** («المكوّن») and type the amount.
12. Click **Save** («حفظ»).

**You should see:** the contract with the status **Active** («ساري»).

![Contracts](../images/en/screens/contracts.jpg)

**If something goes wrong:**

- **The employee, the start date and the monthly salary are all required.** («الموظف وتاريخ البداية والراتب الشهري مطلوبة.») Fill those boxes.
- **An end date is required for fixed-term, seasonal and probationary contracts.** («تاريخ الانتهاء مطلوب للعقود محددة المدة/الموسمية/التجريبية.») Choose an end date.
- The component you need is not in the list. Your payroll manager must add it first (see "Payroll settings").

**Do not confuse** this screen with **Contracts** («العقود») in the **Contracting** workspace. That one is for building contracts.

## How to change an employee's status or end their service

Who does this: HR staff.

1. Open **Employees** («الموظفون») and click the employee's name.
2. To put them on leave or suspend them, click the button with the new status: **On leave** («في إجازة») or **Suspended** («موقوف»). To bring them back, click **Active** («نشط»).
3. To end their service, click **Terminate** («إنهاء الخدمة»).
4. In **Last working day** («آخر يوم عمل»), choose the date.
5. Click **Confirm termination** («تأكيد إنهاء الخدمة»).

**You should see:** the status **Terminated** («منتهية خدمته»). If the person comes back later, open the file and click **Re-hire** («إعادة تعيين»).

**Good to know:** the **End-of-service settlement** («مستحقات نهاية الخدمة») tab is a statement for review only. It posts nothing. Money moves only when the accountant makes a payment voucher.

## How to record how an employee is paid

Who does this: HR staff or the payroll accountant.

1. Open the employee's file.
2. Click the tab **Salary payment and bank account** («صرف الراتب والحساب البنكي»).
3. In **Salary payment method** («طريقة صرف الراتب»), choose bank transfer, cash or cheque.
4. For a bank transfer, type the IBAN. An Egyptian IBAN starts with `EG` and has 29 characters.
5. Save.

**Good to know:** an employee with no payment method recorded is left out of the bank transfer file.

## How to record attendance by hand

Who does this: HR staff.

1. In **People** («الأشخاص»), open **Attendance & leave** («الحضور والإجازات») and click **Attendance** («الحضور والانصراف»).
2. Click **Record attendance** («تسجيل حضور»).
3. In **Employee \*** («الموظف \*»), choose the employee.
4. In **Date \*** («التاريخ \*»), choose the day.
5. Type **Time in** («وقت الحضور») and **Time out** («وقت الانصراف»).
6. If you know it, type **Shift start** («بداية الوردية»). Mezan uses it to find late arrivals.
7. Click **Record** («تسجيل»).

**You can also** click **Monthly grid** («الشبكة الشهرية») and click an empty day to record it.

**Overtime** is paid only when you type **Approved overtime (minutes)** («إضافي معتمد (دقيقة)»), and only when tax and insurance calculation is switched on.

![Attendance](../images/en/screens/attendance.jpg)

**If something goes wrong:**

- **An employee and a date are both required.** («الموظف والتاريخ مطلوبان.») Fill both.

## How to import attendance from a fingerprint device

Who does this: HR staff.

Each employee needs their device code in **Device badge/code** («شارة/كود جهاز البصمة») on their file.

1. Open **Attendance** («الحضور والانصراف»).
2. Click **Import from device** («استيراد من جهاز البصمة»).
3. Click **Choose a CSV file** («اختر ملف CSV») and pick the file from the device.
4. Click **Preview** («معاينة»).
5. Read the status of each row. Only rows marked **Ready** («جاهز») are good. Fix the others on the device or by hand.
6. Click **Commit import** («تأكيد الاستيراد»).

## How to add public holidays

Who does this: HR staff.

1. Open **Attendance & leave** («الحضور والإجازات») › **Public holidays** («الإجازات الرسمية»).
2. Click **Add holiday** («إضافة إجازة»).
3. In **Date \*** («التاريخ \*»), choose the day.
4. In **English name \*** («الاسم بالإنجليزية \*»), type the name in English. This box is required, even on the Arabic screen.
5. In **Arabic name** («الاسم بالعربية»), type the Arabic name.
6. Tick **Repeats every year** («إجازة سنوية متكررة») for fixed holidays.
7. Click **Add** («إضافة»).

**If something goes wrong:**

- **A date and an English name are both required.** («التاريخ والاسم بالإنجليزية مطلوبان.») Type the English name too.

## How to set up leave for the first time

Who does this: your HR manager, once.

1. Open **People** («الأشخاص») › **Settings** («الإعدادات») › **Leave policies** («سياسات الإجازات»).
2. Click **Apply a preset** («تطبيق إعداد جاهز»).
3. In **Choose a preset…** («اختر إعداداً...»), choose the Egyptian labour-law preset.
4. Confirm.
5. Open **Attendance & leave** («الحضور والإجازات») › **Leave accruals** («استحقاقات الإجازات»).
6. Click **Run accrual now** («تشغيل استحقاق الآن»).
7. Choose the **Run date \*** («تاريخ التشغيل \*») and the **Accrual frequency \*** («وتيرة الاستحقاق \*»).
8. Click **Run** («تشغيل»).

**You should see:** each employee's days in **Leave balances** («أرصدة الإجازات»). Running the accrual again for the same period adds nothing twice. It is safe.

## How to enter a leave request for an employee

Who does this: HR staff.

1. Open **Attendance & leave** («الحضور والإجازات») › **Leave requests** («طلبات الإجازات»).
2. Click **New leave request** («طلب إجازة جديد»).
3. Click **Search for an employee…** («ابحث عن موظف…») and choose the employee.
4. Choose the **Leave type \*** («نوع الإجازة \*»).
5. Tick **Half day** («نصف يوم») if it is half a day.
6. Choose the start date.
7. Choose the end date.
8. Type the **Reason** («السبب»).
9. Click **Submit request** («حفظ الطلب»).

**You should see:** the request with the status **Awaiting approval** («بانتظار الموافقة»).

![Leave requests](../images/en/screens/leave-requests.jpg)

## How to approve or reject leave

Who does this: the employee's manager or HR manager.

1. Open **Leave requests** («طلبات الإجازات»).
2. Find the request that is **Awaiting approval** («بانتظار الموافقة»).
3. Click **Approve** («موافقة») or **Reject** («رفض»).

**You should see:** **Approved** («موافق عليه») or **Rejected** («مرفوض»). Approving takes the days from the employee's balance. It posts nothing to the books.

**If something goes wrong:**

- **The available balance of … day(s) does not cover the request (… day(s)). Adjust the request or increase the balance before approving.** («الرصيد المتاح … لا يغطي الطلب (…). عدّل الطلب أو زد الرصيد قبل الاعتماد.») The employee does not have enough days. Shorten the request, or ask your HR manager to adjust the balance with **Adjust balance** («تسوية رصيد») in **Leave balances**.

## How to run the monthly payroll

Who does this: the payroll accountant. Approving and paying need a manager's permission.

A payroll run goes through these steps:

| Status | Arabic | What it means |
|---|---|---|
| Draft | «مسودة» | The run exists. Nothing is calculated. |
| Calculated | «محتسب» | Payslips are ready to check. You can calculate again. |
| Approved | «معتمد» | The run is in the books. |
| Paid out | «مصروف» | The money left the cash box or bank. Final. |
| Cancelled | «ملغى» | The run was dropped before approval. |

### Step 1: create the run

1. Open **People** («الأشخاص») › **Payroll** («الرواتب») › **Payroll** («الرواتب»).
2. Click **New payroll run** («تشغيل رواتب جديد»).
3. Choose the **Year \*** («السنة \*») and the **Month \*** («الشهر \*»).
4. Click **Create** («إنشاء»).

### Step 2: calculate

5. Open the run.
6. Click **Calculate payroll** («احتساب الرواتب»).
7. Open the **Payslips** («القسائم») tab. Check each employee.
8. Open the **Calculation and notes** («الاحتساب والملاحظات») tab. Read **What was calculated — items this run left out** («نطاق الاحتساب — بنود لم تُحتسب في هذه الدورة»). It tells you what is not in the figures, for example tax.
9. If something is wrong, fix the contract or attendance. Then click **Calculate payroll** again.
10. Send the totals to your accountant to check.

### Step 3: approve

11. When the accountant agrees, click **Approve and post the entry** («اعتماد وترحيل القيد»).

This records the salary expense and that the company owes the net salaries to the staff. It also records the deductions it keeps back: advances, court orders, and tax and insurance when they are on.

Employees can now see their payslips in **My payslips**.

### Step 4: pay out

12. Open the **Payment** («الصرف») tab.
13. In **Treasury account \*** («الخزينة \*»), choose the cash box or bank that pays.
14. In **Branch \*** («الفرع \*»), choose the branch.
15. Click **Pay out** («صرف»).

This records that the cash or bank went down and the salaries are no longer owed.

For bank transfers, open the **Bank transfer file** («ملف التحويل البنكي») tab. It holds the list for your bank.

![Payroll runs](../images/en/screens/payroll.jpg)

**If something goes wrong:**

- **A payroll run already exists for YYYY-MM.** («يوجد بالفعل مسير رواتب للفترة YYYY-MM.») This month already has a run. Open that run instead.
- **Payroll run "…" produced no payslips.** («مسير الرواتب "…" لم ينتج عنه أي إيصال راتب.») No employee has an active contract for this month. Add the contracts, then calculate again.
- **Choose the treasury account and branch before paying out.** («اختر الخزينة والفرع قبل الصرف.») Fill both boxes.
- The month is closed. Mezan refuses to post into a closed month. Ask your manager.

## How to fix a payroll run

Who does this: your payroll manager.

- **Before approval:** click **Calculate payroll** again after you fix the data. Or click **Cancel run** («إلغاء الدورة») to drop it.
- **After approval, before pay-out:** click the **⋮** button on the run in the list. Click **Un-approve run** («إلغاء اعتماد المسير»). Type the reason and the date. Mezan reverses the entry and the run goes back to **Calculated**.
- **After pay-out:** the run cannot be changed. **Pay out only when you are sure.** If a paid run is wrong, ask your accountant. Correct the difference in next month's run or with a journal entry.

## How to give an employee an advance

Who does this: HR staff request it. A manager approves it. The cashier pays it.

1. Open **People** («الأشخاص») › **Payroll** («الرواتب») › **Employee advances** («سلف الموظفين»).
2. Click **Request an advance** («طلب سلفة»).
3. Choose the **Employee \*** («الموظف \*»).
4. Type the **Amount \*** («المبلغ \*»).
5. In **Number of instalments \*** («عدد الأقساط \*»), type how many months to take it back.
6. In **First deduction \*** («أول خصم \*»), choose the month of the first deduction.
7. Type the **Reason** («السبب»).
8. Click **Add** («إضافة»). The status is **Awaiting approval** («في انتظار الاعتماد»).
9. Your manager clicks the **⋮** button and **Approve** («اعتماد»), or **Reject** («رفض»).
10. The cashier clicks **Pay out** («صرف»).
11. In **Treasury account \*** («الخزينة \*»), the cashier chooses the cash box or bank.
12. In **Branch \*** («الفرع \*»), the cashier chooses the branch, and confirms.

**You should see:** the status **Paid out** («مصروفة»). This records that the employee owes the company the advance, and the cash went down.

Each month the payroll takes back one instalment by itself. Mezan limits how much it takes from one month's wage. Some months it may take less, and the payslip says so. When all is back, the status is **Repaid** («مسددة»).

If the employee pays back in cash, click **Cash repayment** («سداد نقدي») on the advance.

To cancel a wrong advance, click the **⋮** button and **Cancel advance** («إلغاء السلفة»). This works only while nothing has been repaid.

![Employee advances](../images/en/screens/advances.jpg)

**If something goes wrong:**

- **The employee, the amount and the first deduction date are all required.** («الموظف والمبلغ وتاريخ أول خصم مطلوبة.») Fill those boxes.
- **The number of instalments must be a whole number greater than zero.** («عدد الأقساط يجب أن يكون رقماً صحيحاً أكبر من صفر.») Type 1, 2, 3 and so on.

## My services: screens for every employee

Who does this: every employee who has a Mezan account.

These screens are under **People** («الأشخاص») › **My services** («خدماتي»). They work only when your account is linked to your employee file.

If you see **Your account is not linked to an employee** («حسابك غير مرتبط بملف موظف»), ask HR. Your system administrator links it in **Users** with **Linked employee (optional)** («الموظف المرتبط (اختياري)»).

### How to clock in and out

1. Click **My attendance** («حضوري»).
2. Click **Clock in** («تسجيل الحضور») when you arrive.
3. Click **Clock out** («تسجيل الانصراف») when you leave.

Some companies ask for a photo or **Attach my location** («إرفاق موقعي الجغرافي»). Follow what the screen asks.

### How to ask for leave

1. Click **My leave** («إجازاتي»).
2. Click **Request leave** («طلب إجازة»).
3. Choose the **Leave type \*** («نوع الإجازة \*»). Tick **Half day** («نصف يوم») if needed.
4. Choose the **Start date \*** («تاريخ البداية \*») and the **End date \*** («تاريخ النهاية \*»).
5. Type the **Reason** («السبب»).
6. Click **Submit request** («إرسال الطلب»).

To take back a request that is still waiting, click **Cancel** («إلغاء») on it.

### How to see your payslip

1. Click **My payslips** («كشوف رواتبي»).
2. Click **Print** («طباعة») to print one.

A payslip appears only after the payroll run is approved.

### How to ask for an advance

1. Click **My advances** («سلفي»).
2. Click **Request an advance** («طلب سلفة»).
3. Type the **Advance amount** («مبلغ السلفة»).
4. Type the number of instalments.
5. Choose the **First deduction date** («تاريخ أول خصم»).
6. Type the reason.
7. Click **Send request** («إرسال الطلب»).

**If something goes wrong:**

- **Both a start and an end date are required.** («تاريخ البداية والنهاية مطلوبان.») Choose both dates.
- **The amount and the first deduction date are required.** («المبلغ وتاريخ أول خصم مطلوبان.») Fill both.

## Payroll settings

Who does this: your payroll manager.

These are under **People** («الأشخاص») › **Settings** («الإعدادات»).

- **Payroll components** («مكوّنات الرواتب»): the allowances and deductions you use on contracts. Click **Add component** («إضافة مكوّن»). Fill **Code** («الكود»), the Arabic and English names, and the type: **Earning** («استحقاق»), **Deduction** («استقطاع») or **Employer contribution** («مساهمة صاحب العمل»). Leave **GL account** («الحساب المحاسبي») as it is unless your accountant tells you otherwise.
- **Wage garnishments** («الحجز على الأجر»): court orders that take part of a wage. Click **Add order** («إضافة سند حجز»). Click **Release** («رفع الحجز») when the order ends.
- **Leave policies** («سياسات الإجازات»): how many leave days each type gives.

## How to switch on tax and insurance

Who does this: **your system administrator only.**

1. Open **People** («الأشخاص») › **Settings** («الإعدادات») › **Statutory tables** («الجداول القانونية»).
2. Read the card **Statutory payroll computation** («احتساب الضريبة والتأمينات»).
3. Check that the tables below have this year's figures, from the official decisions.
4. Tick **I acknowledge these figures are unverified and accept responsibility for using them** («أُقر بأن هذه الأرقام غير مُتحقَّق منها وأتحمل مسؤولية استخدامها»).
5. Click **Turn statutory computation on** («تفعيل الاحتساب القانوني»).

**You should see:** the switch is on. The next payroll calculation includes tax and insurance, each marked **Unverified** («غير مُتحقَّق منه»). Have a tax accountant check the first run carefully.

**Good to know:** each new year needs its new insurance limits. Without them, payroll for that year cannot be calculated.

![Statutory tables](../images/en/screens/payroll-statutory.jpg)

## Payroll and HR reports

Who does this: HR and payroll staff.

These are under **People** («الأشخاص») › **Reports** («التقارير»). They only show information.

- **Payroll register** («سجل الرواتب»): every payslip in a run.
- **Social insurance return** («أساس نموذج التأمينات»): the base for the insurance form. Empty while tax and insurance are switched off.
- **Salary tax return** («أساس نموذج 4 الضريبي»): the base for the salary tax form. Empty while tax and insurance are switched off.
- **Attendance summary** («ملخص الحضور»): days present, late and absent.
- **Leave liability** («التزام رصيد الإجازات»): the value of leave days the company still owes.
- **Headcount movement** («حركة العمالة»): hires and leavers.

![Payroll register](../images/en/screens/report-payroll-register.jpg)
