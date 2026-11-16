# Stock

This chapter shows how to see your stock, move it between warehouses, correct it and count it. The storekeeper does most of this work. The accountant checks the reports.

Goods come into stock when you receive a purchase. They leave when you sell. The chapters "Suppliers and purchases" and "Customers and sales" show those steps. This chapter covers everything else.

## Where to find the Stock screens

In the left column, click **Stock** («المخزون»). A row of tabs appears at the top of the page:

| Tab | Arabic | What it is for |
|---|---|---|
| **Overview** | «نظرة عامة» | Items that are running out. |
| **Stock balances** | «أرصدة المخزون» | How much you hold of each item. |
| **Stock transfers** | «تحويلات المخزون» | Moving goods from one warehouse to another. |
| **Stock adjustments** | «تسويات المخزون» | Correcting stock: damage, theft, expiry, opening balance. |
| **Physical counts** | «الجرد الفعلي» | Counting the shelves and posting the difference. |
| **Inventory write-downs** | «هبوط قيمة المخزون» | A monthly provision for old, unsold stock. |

The reports are at the end of the row of tabs, under **Reports** («التقارير»). The row is long. If you cannot see a tab, scroll the row to the right. You can also click **All screens** («كل الشاشات») in the left column and type the screen's name.

## Three rules for stock

1. **Stock cannot go below zero.** Mezan refuses to take out more than the warehouse holds. Receive or transfer the goods in first.
2. **Some buttons post at once.** **Save** on a transfer and **Approve adjustment** on an adjustment go straight into the books. There is no draft step. Check every line before you click.
3. **Dates are typed by hand** in stock documents. Type them as year-month-day, for example `2026-08-31`.

## How to see which items are running out

Who does this: the storekeeper.

1. In the left column, click **Stock** («المخزون»).
2. At the top, click **Overview** («نظرة عامة»).
3. Look at the list **Items needing attention** («أصناف تحتاج انتباه»).

![The stock overview](../images/en/screens/inventory-hub.jpg)

**You should see:** each item that needs buying, with how much is **left** («متبقي»). A tag says **Out** («نافد») or **Low** («منخفض»). If nothing is short, you see **Nothing needs attention right now.** («لا توجد أصناف تحتاج انتباهاً حالياً.»)

The **Stock value** («قيمة المخزون») box shows what all your stock cost. You only see it if you may see costs.

## How to see how much stock you hold

Who does this: anyone.

1. In the left column, click **Stock** («المخزون»).
2. At the top, click **Stock balances** («أرصدة المخزون»).
3. To find one item, type its name or code in **Search by name or code…** («بحث بالاسم أو الكود...»).
4. To see one warehouse only, click **Warehouse** («المستودع») and choose it.
5. To see where an item is kept, click **Show warehouse breakdown** («عرض التوزيع على المستودعات») on its row.

![Stock balances](../images/en/screens/stock-balance.jpg)

**You should see:** one row per item. How to read the columns:

- **Total on hand** («إجمالي المخزون»): everything in all warehouses.
- **Reserved** («محجوز»): promised to customers but not delivered yet.
- **Available** («متاح»): what you can still sell. This is on hand minus reserved.
- **Reorder point** («حد إعادة الطلب»): below this number, the item shows as low.
- **Average cost** («متوسط التكلفة») and **Total value** («القيمة الإجمالية»): what the stock cost you. Only people allowed to see costs see these.

This screen is for reading only. You cannot change a number here. To correct a number, make a stock adjustment.

## How to move goods to another warehouse

Who does this: the storekeeper.

A **stock transfer** («تحويل مخزني») moves goods between two of your warehouses. The goods keep their cost. The books do not change, because the goods still belong to you.

1. In the left column, click **Stock** («المخزون»).
2. At the top, click **Stock transfers** («تحويلات المخزون»).
3. At the top right, click **New transfer** («تحويل جديد»). The page **New stock transfer** («تحويل مخزون جديد») opens.
4. Click **Date \*** («التاريخ *»). It shows today. Change it only if the goods moved on another day. Type it as `2026-08-31`.
5. Click **From warehouse \*** («المستودع المصدر *») and choose where the goods leave from.
6. Click **To warehouse \*** («المستودع الوجهة *») and choose where the goods arrive.
7. In **Notes** («ملاحظات»), type a short reason, if you want. Example: `For the Giza branch`.
8. In the first line, click **Item** («الصنف») and type a few letters of the item's name or code.
9. Click the item in the list.
10. In **Transfer quantity** («كمية التحويل»), type how many you are moving, in the item's base unit.
11. For each extra item, click **Add line** («إضافة بند») and repeat steps 8 to 10.
12. Check the warehouses, items and quantities once more.
13. Click **Save** («حفظ»).

![Stock transfers](../images/en/screens/stock-transfers.jpg)

**You should see:** the list of transfers. Your transfer has a number such as **TRF-000003** and the status **Confirmed** («مؤكد»). The goods have already left the first warehouse and arrived in the second.

**How to read the Route column** («المسار»): the **first** warehouse is where the goods left. The **second** is where they arrived. Read the names, not the arrow. Example: **Main Warehouse ← Giza Branch Warehouse** means from Main to Giza.

**If something goes wrong:**

- **The source and destination warehouses must be different.** («يجب أن يختلف المستودع المصدر عن مستودع الوجهة.») You chose the same warehouse twice. Change one of them.
- **There is no second warehouse to transfer to** («لا يوجد مستودع ثانٍ للتحويل إليه») Your company has only one warehouse. Ask your system administrator to add one.
- **A transfer needs at least one line.** («التحويل يتطلب بنداً واحداً على الأقل.») Add an item.
- **Line …: the quantity must be positive.** («بند …: الكمية يجب أن تكون موجبة.») Type a quantity bigger than zero.
- **Issuing … of item "…" from warehouse "…" would make the available balance (…) negative, and negative stock is not allowed.** («صرف … من الصنف "…" من المستودع "…" سيجعل الرصيد المتاح (…) سالباً، والرصيد السالب غير مسموح به.») The first warehouse does not hold that many. Check the quantity on **Stock balances**. Move less, or receive the goods first.
- **Fiscal period … is … and does not accept postings.** («… ولا تسمح بالترحيل.») The date is in a closed month. Check the date. If it is right, ask your manager.

### If a transfer is in Draft

Sometimes a transfer is saved but not confirmed. It shows as **Draft** («مسودة»), and its number shows as **—**. The goods have not moved yet.

1. In the list, find the transfer with the status **Draft** («مسودة»).
2. At the end of its row, click **⋮**.
3. Click **Confirm transfer** («تأكيد التحويل»).

### If you made a mistake on a transfer

A confirmed transfer cannot be cancelled. Make a **new transfer in the opposite direction**, with the same items and quantities. Write the old transfer's number in **Notes**.

### Goods on the road between branches

If the goods take time to arrive, use the transit warehouse. In the demo company it is called **Goods in Transit** («مخزون بالطريق»).

1. When the truck leaves, transfer from your warehouse to **Goods in Transit**.
2. When the truck arrives, make a second transfer from **Goods in Transit** to the receiving warehouse.

Mezan does not remind you to do step 2. Check the report **Goods in transit** («بضاعة قيد التحويل») every week. Anything listed there is still on the road.

## How to record a stock adjustment

Who does this: the storekeeper. Your manager may need to approve it.

A **stock adjustment** («تسوية مخزون») corrects the quantity in one warehouse. Use it for damaged, stolen or expired goods, an unexplained shortage, or your starting stock.

Unlike a transfer, an adjustment changes the books. Mezan writes the journal entry for you.

1. In the left column, click **Stock** («المخزون»).
2. At the top, click **Stock adjustments** («تسويات المخزون»).
3. At the top right, click **New adjustment** («تسوية جديدة»). The page **Choose the adjustment reason** («اختر سبب التسوية») opens.
4. Click the card that matches what happened. See the table below.
5. Click **Adjustment date \*** («تاريخ التسوية *»). It shows today. Change it only if it happened on another day. Type it as `2026-08-31`.
6. Click **Warehouse \*** («المستودع *») and choose the warehouse. One adjustment covers one warehouse.
7. In **Notes** («ملاحظات»), type what happened. Example: `5 bags torn in the store`.
8. In the first line, click **Item** («الصنف») and type a few letters of the item's name or code.
9. Click the item in the list.
10. Check **Direction** («الاتجاه»): **Increase** («زيادة») adds stock, **Decrease** («نقصان») removes it. For most reasons Mezan sets it for you.
11. In **Quantity** («الكمية»), type the quantity, in the item's base unit.
12. For an **Increase** line, type the **Cost price** («سعر التكلفة») of one unit. For a **Decrease** line, Mezan uses the current average cost. The box says **Calculated at the current average cost** («يُحسب بمتوسط التكلفة الحالي»).
13. If the item tracks batches, type the **Batch no.** («رقم التشغيلة») and the **Expiry date** («تاريخ انتهاء الصلاحية») on increase lines.
14. For each extra item, click **Add line** («إضافة بند») and repeat steps 8 to 13.
15. Read the box **What this adjustment did** («تأثيرات هذه التسوية»). It says whether stock value went up or down.
16. Check every line once more. The next click posts to the books.
17. Click **Approve adjustment** («اعتماد التسوية»).

![Stock adjustments](../images/en/screens/stock-adjustments.jpg)

**Which reason to choose:**

| Card | Arabic | Use it when | Direction | Mezan records the difference in |
|---|---|---|---|---|
| **Opening balance** | «رصيد افتتاحي» | You enter the stock you had on your first day in Mezan. | Increase | 3100 Capital |
| **Count correction** | «تصحيح جرد» | A count found more or less than the system shows. | Either | 5074 Physical count variance |
| **Damage** | «تلف» | Goods are broken or spoiled. | Decrease | 5070 Inventory damage expense |
| **Theft** | «سرقة» | Goods were stolen. | Decrease | 5071 Inventory theft loss |
| **Expiry** | «انتهاء صلاحية» | Goods passed their expiry date. | Decrease | 5072 Inventory expiry expense |
| **Shortage or loss** | «نقص / فقدان» | Goods are missing and nobody knows why. | Decrease | 5073 Inventory shrinkage |
| **Return to supplier** | «مرتجع للمورد» | Ask your accountant first. | Decrease | 2110 Supplier returns clearing |
| **Other** | «أخرى» | None of the above fits. Ask your manager first. | Either | 5075 Other inventory adjustments |

**Return to supplier:** this card does not reduce what you owe the supplier. To send goods back to a supplier, use a **purchase return** instead. See the chapter "Suppliers and purchases".

**You should see:** the list of adjustments. Yours has a number such as **ADJ-000005** and the status **Confirmed** («مؤكد»). The stock has changed.

**What happens in the books:** a decrease moves the cost out of stock (account 1200) and into the reason's account. Example: 5 bags of rice are damaged. The average cost is 140. Mezan records a 700 damage expense and lowers stock by 700. An increase does the opposite.

To see the entry, open the adjustment and click the **Accounting** («المحاسبة») tab.

**If something goes wrong:**

- **An adjustment needs at least one line.** («التسوية تتطلب بنداً واحداً على الأقل.») Add an item.
- **Line …: the quantity must be positive.** («بند …: الكمية يجب أن تكون موجبة.») Type a quantity bigger than zero. Use **Direction** to show it is a decrease.
- **Line …: an increase line requires a unit cost.** («بند …: بند الزيادة يتطلب سعر تكلفة.») Type the **Cost price** for the increase line.
- **A cost category requires a project to be selected.** («فئة التكلفة تتطلب اختيار مشروع.») You chose a cost category without a project. Choose the project, or clear the cost category.
- **Issuing … would make the available balance (…) negative, and negative stock is not allowed.** («… والرصيد السالب غير مسموح به.») You are removing more than the warehouse holds. Check **Stock balances** and lower the quantity.
- **Item "…" in warehouse "…" has expired stock …** («الصنف "…" في المستودع "…" له رصيد منتهي الصلاحية …») The goods are expired. Use the reason **Expiry** to remove them.
- **Fiscal period … is … and does not accept postings.** («… ولا تسمح بالترحيل.») The date is in a closed month. Check the date. If it is right, ask your manager.
- **The adjustment could not be approved.** («تعذر اعتماد التسوية.») You may be allowed to create adjustments but not approve them. The adjustment is saved as **Draft** («مسودة»). Ask your manager to confirm it.

### How a manager confirms a draft adjustment

Who does this: your manager.

1. In the list of adjustments, find the one with the status **Draft** («مسودة»).
2. At the end of its row, click **⋮**.
3. Click **Confirm adjustment** («تأكيد التسوية»).

### How to undo a wrong adjustment

Who does this: the storekeeper, with the manager's permission.

A confirmed adjustment cannot be edited or deleted. You reverse it, then enter the right one.

1. In the list of adjustments, find the wrong one.
2. At the end of its row, click **⋮**.
3. Click **Reverse adjustment** («عكس التسوية»). A window opens: **Reverse this stock adjustment?** («عكس تسوية المخزون؟»)
4. In **Reason for reversal** («سبب العكس»), type why. Example: `Wrong quantity, should be 5 not 50`.
5. Leave **Reversal date** («تاريخ العكس») empty to use today's date.
6. Click **Reverse adjustment** («عكس التسوية») in the window.
7. Make a new, correct adjustment.

**You should see:** a new adjustment that says **Reverses …** («تعكس المستند …»). The old one says **Reversed by …** («عُكست بالمستند …»).

**If something goes wrong:** Mezan refuses to reverse an increase if those goods were already sold or moved. Ask your manager.

## How to count the stock (physical count)

Who does this: the storekeeper, with a helper. The manager decides the day.

A **physical count** («جرد») compares what is really on the shelves with what Mezan shows. Mezan then posts the difference.

### Before you start: four rules

1. **Count in one sitting.** Start and finish the count on the same screen, without leaving the page. The button **Save and continue later** («حفظ ومتابعة لاحقاً») does **not** keep the numbers you typed. If you leave, they are lost.
2. **Stop all movement in that warehouse.** No sales, no receipts and no transfers in or out until the count is finished. Mezan takes a picture of the stock when you start. Anything that moves after that will make the count wrong.
3. **Count on paper first.** Write every item and its quantity on a count sheet. Then type the numbers into Mezan in one go.
4. **Type every row.** The **Counted** («المعدود») boxes are already filled in. In a normal count they show the system quantity. In a blind count they show `0`. Replace every number with what you counted.

### How to start the count

1. In the left column, click **Stock** («المخزون»).
2. At the top, click **Physical counts** («الجرد الفعلي»).
3. At the top right, click **New count** («جرد جديد»).
4. Click **Warehouse \*** («المستودع *») and choose the warehouse you are counting.
5. Click **Date \*** («التاريخ *») and type today's date, for example `2026-08-31`.
6. In **Notes** («ملاحظات»), type who is counting. Example: `Count by Ahmed and Sara`.
7. If the counters must not see the system numbers, switch on **Blind count** («جرد أعمى»).
8. Read the line under it. It says how many items will be loaded.
9. Click **Add** («إضافة»).

![Physical counts](../images/en/screens/physical-counts.jpg)

**You should see:** the count sheet, with one row per item. The status is **In progress** («قيد التنفيذ»).

### How to enter the counted quantities

1. For the first item, click the **Counted** («المعدود») box.
2. Delete the number in it.
3. Type the quantity from your paper sheet.
4. Press **Tab** to go to the next row.
5. Repeat steps 2 to 4 for every row. Do not skip a row.
6. Check each row against your paper once more.
7. Click **Finish count** («إنهاء الجرد»).

**You should see:** the status **Completed** («مكتمل»). In a normal count, the **Variance** («الفرق») column shows the difference for each item. Plus means more on the shelf than in Mezan. Minus means less.

**Goods that are not on the sheet:** the sheet only lists items that Mezan thinks are in stock. If you find goods of an item that Mezan shows as zero, write them down. After the count, add them with a stock adjustment. Use the reason **Count correction** («تصحيح جرد»).

### How to post the difference

Who does this: the manager, after checking the count.

1. On the count page, read the summary: **Value of overages** («قيمة الزيادة») and **Value of shortages** («قيمة العجز»).
2. If a big difference looks wrong, count that item again before you go on.
3. Click **Generate adjustment** («توليد تسوية»).

**You should see:** the status **Adjustment created** («تم إنشاء التسوية»). The summary shows the **Resulting adjustment** («التسوية الناتجة»). It is a **Count correction** adjustment, already confirmed. If nothing differed, no adjustment is made.

**What happens in the books:** a shortage lowers stock (account 1200) and records a loss in 5074 Physical count variance. An overage does the opposite.

### If the count was wrong

- **While it is still In progress:** at the end of its row in the list, click **⋮**, then **Cancel** («إلغاء»). Start a new count.
- **After you clicked Finish count:** a finished count cannot be cancelled. Click **Generate adjustment**. Then reverse that adjustment (see "How to undo a wrong adjustment"). Then start a new count.

**If something goes wrong:**

- **The count cannot be finished before the counted quantity is entered for every item.** («لا يمكن إنهاء الجرد قبل إدخال الكميات المعدودة لكل الأصناف.») One row is empty. Type `0` if you found none.
- **Add** («إضافة») is grey when you start a count. The warehouse holds no stock, so there is nothing to count.
- **The count could not be started.** («تعذر بدء الجرد.») Try again. If it repeats, tell your manager.
- **The counted quantities could not be saved.** («تعذر حفظ الكميات المعدودة.») Do not leave the page. Click **Finish count** again. If it repeats, take a photo of the screen and tell your manager.

## How to run the monthly write-down of old stock

Who does this: the accountant. Your system administrator must switch it on first.

Some goods sit unsold for a long time. Their real value drops. A **write-down** («هبوط قيمة») records that drop as an expense, once a month. It does not change the items' cost or quantity.

**Before the first time:** your system administrator opens **General** («عام») settings, section **Stock policy** («سياسة المخزون»). They switch on **Slow-moving stock provision** («مخصص هبوط المخزون الراكد»). They fill **Stock counts as idle after (months)** («يُعدّ المخزون راكدًا بعد (شهر)») and **Provision rate (%)** («نسبة المخصص (%)»).

1. In the left column, click **Stock** («المخزون»).
2. At the top, click **Inventory write-downs** («هبوط قيمة المخزون»).
3. Click **Run a new one** («تشغيل عملية جديدة»). A panel opens on the side.
4. In **Year \*** («السنة *»), type the year. Example: `2026`.
5. In **Month \*** («الشهر *»), type the month number. Example: `8` for August.
6. Click **Warehouse** («المستودع»). Leave **All warehouses** («كل المستودعات»), unless your accountant asks for one warehouse.
7. Check the year and month. A draft run cannot be deleted.
8. Click **Run** («تشغيل»).
9. In the list, at the end of the new run's row, click **⋮**, then **View** («عرض»). Read the lines and the **Total provision value** («قيمة المخصص الإجمالية»).
10. If it looks right, close the panel. At the end of the run's row, click **⋮** again.
11. Click **Post** («ترحيل»).

![Inventory write-downs](../images/en/screens/writedown-runs.jpg)

**You should see:** the status **Posted** («مرحل»).

**What happens in the books:** an expense in 5060 Inventory write-down expense, and the same amount in 1190 Inventory provision. The entry is dated the last day of the month.

**If a draft run is wrong:** do not post it. Ask your manager. The fix is to post it and then reverse it.

**How to reverse a posted run:** at the end of its row, click **⋮**, then **Reverse write-down** («عكس تشغيل الهبوط»). Type the **Reason for reversal** («سبب العكس»). Leave **Reversal date** («تاريخ العكس») empty to use today. Click **Reverse write-down** in the window. The month becomes free for a new run.

**If something goes wrong:**

- **The slow-moving stock write-down provision is not enabled in the inventory policy settings.** («مخصص هبوط المخزون الراكد غير مُفعَّل في إعدادات سياسة المخزون.») It is switched off. Ask your system administrator.
- **An inventory write-down run already exists for period "…"** («توجد بالفعل دفعة إهلاك مخزون للفترة "…"») This month was already run. Open the existing run instead.
- **There is no slow-moving stock to which the write-down policy applies in period "…".** («لا توجد أرصدة راكدة تنطبق عليها سياسة الإهلاك في الفترة "…".») No goods are old enough. Nothing needs to be done.
- **The month must be between 1 and 12.** («الشهر يجب أن يكون بين 1 و12.») Type the month as a number, such as `8`.

## How to read the stock reports

Who does this: the accountant and the manager.

1. In the left column, click **Stock** («المخزون»).
2. At the top, scroll the row of tabs to the right and open **Reports** («التقارير»).
3. Click the report you need.

Every report has buttons at the top right to print it or export it to Excel.

**Warehouse and item filters:** in most reports, the **Warehouse** («المستودع») and **Item** («الصنف») boxes ask for an ID, not a name. Leave them empty. Where a report has a **Search** («بحث») box, use it to find an item by name. Use the **Branch** («الفرع») list to choose a branch.

![Inventory valuation report](../images/en/screens/report-inventory-valuation.jpg)

| Report | Arabic | The question it answers |
|---|---|---|
| **Stock levels** | «مستويات المخزون» | How much of each item do we have, and what is it worth? |
| **Goods in transit** | «بضاعة قيد التحويل» | What is still on the road between warehouses? |
| **Stock movement** | «حركة المخزون» | What came in and went out, and on which document? |
| **Inventory ledger** | «سجل المخزون» | The full history of one item, with the balance after each movement. |
| **Inventory valuation** | «تقييم المخزون» | What is all our stock worth today? |
| **Inventory aging** | «أعمار المخزون» | How long has each item been sitting in the warehouse? |
| **Expiring soon** | «أصناف قاربت على الانتهاء» | Which batches expire soon, or have already expired? |
| **Slow-moving items** | «أصناف بطيئة الحركة» | Which items have not sold for a long time? |
| **Inventory valuation drift** | «انحراف تقييم المخزون» | A technical check. See below. |

### How to read Stock levels

- **Total on hand** («إجمالي المخزون») is the quantity in all warehouses. **Stock value** («قيمة المخزون») is what it cost you.
- **Status** («الحالة») tells you if the item is in stock, low or out.
- Here the **Item** («الصنف») box is a search box. Type a name or code.

### How to read Stock movement

- Choose the **Period** («الفترة») at the top: the first and last day you want to see.
- Each row is one movement. **Direction** («الاتجاه») says if it came in or went out.
- **Source** («المرجع») is the document number that moved it. Use it to find the invoice or receipt.

### How to read Inventory ledger

- It lists every movement of an item, in date order.
- **Balance** («الرصيد») is the quantity left after each movement. Use it to find the day a number went wrong.

### How to read Inventory valuation

- The line **Inventory value against the inventory account in the general ledger** («قيمة المخزون مقابل حساب المخزون في دفتر الأستاذ») shows two numbers. The first is the stock value. The second is the stock account in the books. **They should be equal.** If they differ, tell your accountant.
- **On hand** («المخزون الحالي») is the quantity. **Average cost** («متوسط التكلفة») is the cost of one unit. **Total value** («القيمة الإجمالية») is quantity times cost.
- If a warning says some items' average cost differs from their cost layers, open the **Valuation drift** («فروق التقييم») tab. Tell your accountant before you rely on the numbers.

### How to read Inventory aging

- **Age (days)** («العمر (يوم)») is how long the goods have been in the warehouse.
- **Last receipt** («آخر استلام») is the last time you received this item.
- Goods older than a year are money tied up on a shelf. Show them to your manager. A discount may help sell them.

### How to read Expiring soon

- Choose the window at the top: **Expired** («منتهي الصلاحية»), **Within 30 days** («خلال 30 يوم»), **Within 60 days** («خلال 60 يوم») or **Within 90 days** («خلال 90 يوم»).
- **Days left** («الأيام المتبقية») tells you how soon each batch expires. Sell those batches first.
- Expired goods cannot be sold. Remove them with a stock adjustment, reason **Expiry** («انتهاء صلاحية»).

### How to read Slow-moving items

- **Days since last sale** («أيام منذ آخر بيع») shows how long ago the item last sold.
- **Severity** («مستوى الخطورة») is **Light** («خفيف»), **Medium** («متوسط») or **Critical** («حرج»). Look at **Critical** items first.

### Inventory valuation drift

This report is a technical check for the accountant. It should be empty. If it shows any rows, do not change anything. Take a screenshot and send it to support.
