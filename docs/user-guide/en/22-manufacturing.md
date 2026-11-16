# Manufacturing

This chapter shows how to make products in your workshop and record their real cost. The production manager and the storekeeper do this work. The accountant checks the cost.

You only see this chapter's screens if your company has the Manufacturing part of Mezan.

## How manufacturing works in Mezan

Making a product has three parts:

1. **The recipe.** A **bill of materials** («قائمة المواد») lists the materials for one product, and how much of each. You write it once.
2. **The order.** A **manufacturing order** («أمر تصنيع») says: make this many, from this recipe, using these warehouses.
3. **The build.** When you build, Mezan takes the materials out of stock. It puts the finished product into stock. The product's cost is the materials plus labour and overhead.

**Overhead** («مصاريف غير مباشرة») means running costs that are not materials or wages, such as electricity for the machines.

The screens call an order a **manufacturing order** in some places and a **work order** in others. They are the same thing.

## Where to find the Manufacturing screens

In the left column, click **Manufacturing** («التصنيع»). A row of tabs appears at the top of the page:

| Tab | Arabic | What it is for |
|---|---|---|
| **Overview** | «نظرة عامة» | The orders running now, at a glance. |
| **Manufacturing orders** | «أوامر التصنيع» | Create and run orders. |
| **Production dashboard** | «لوحة الإنتاج» | Every active order by stage. Work stations are set up here. |
| **Custom manufacturing** | «التصنيع المخصص» | Orders made to a customer's measurements. |
| **Make vs buy** | «التصنيع أم الشراء» | Is it cheaper to make an item or to buy it? |

The recipes (bills of materials) are under **Items** («الأصناف») › **Bills of materials** («قوائم المواد»).

## Before you start

Check these with your manager first:

- The materials and the product exist as items. See the chapter "Items". Ask your manager which item type to use. Choose **Stock product** if you need batches, expiry dates or a reorder point.
- Your company has three warehouses for production: one for materials, one for **work in process**, and one for finished products. **Work in process** («التشغيل») means goods that are being made and are not finished yet. Your system administrator sets up warehouses.
- The materials are in stock in the materials warehouse.

## How to write a recipe (bill of materials)

Who does this: the production manager.

1. In the left column, click **Items** («الأصناف»).
2. At the top, click **Bills of materials** («قوائم المواد»).
3. Click **New bill of materials** («قائمة مواد جديدة»).
4. Click **Assembly item \*** («الصنف المجمَّع *») and choose the product you make. Example: `خليط شاي بالسكر 1 كجم`.
5. In **Standard quantity** («الكمية القياسية»), type how many products this recipe makes. Example: `1`.
6. In **Version notes** («ملاحظات الإصدار»), type a short note, if you want. Example: `First recipe`.
7. Under **Component lines** («بنود المكونات»), click **Choose an item…** («اختر صنفاً…») and choose the first material.
8. Type the quantity of this material needed for the standard quantity.
9. In **Scrap rate %** («نسبة الهالك %»), type the normal waste, if any. Example: `2` means 2% is usually lost. Mezan adds this to the quantity it takes from stock.
10. Click **Add item** («إضافة صنف») and repeat steps 7 to 9 for each material.
11. Under **Added costs** («التكاليف الإضافية»), type the **Labour cost** («تكلفة العمالة») and **Overhead cost** («تكلفة المصاريف الإضافية»), if your accountant gave you these numbers.
12. Check every line.
13. Click **Save bill of materials** («حفظ قائمة المواد»).

![Bills of materials](../images/en/screens/boms.jpg)

**You should see:** the recipe's page, with its new number, its **Material cost** («تكلفة المواد»), **Total cost** («إجمالي التكلفة») and **Unit cost** («تكلفة الوحدة»).

A recipe does not move stock or money. It is only a list.

**Save bill of materials** stays grey until you choose the product and at least one material with a quantity.

### How to change a recipe

A saved recipe cannot be edited. To change it:

1. Open the old recipe.
2. Click **Deactivate** («تعطيل»).
3. Write a new recipe with the correct lines. See the steps above.

Only **Active** («نشط») recipes can be used on new orders.

## How to create a manufacturing order

Who does this: the production manager.

1. In the left column, click **Manufacturing** («التصنيع»).
2. At the top, click **Manufacturing orders** («أوامر التصنيع»).
3. Click **New manufacturing order** («أمر تصنيع جديد»). A panel opens on the side.
4. Click **Bill of materials \*** («قائمة المواد *») and choose the recipe.
5. In **Planned quantity** («الكمية المخططة»), type how many products you plan to make.
6. Click **Components warehouse (input) \*** («مستودع المكونات (مدخلات) *») and choose where the materials are.
7. Check **Work-in-process warehouse \*** («مستودع التشغيل *»). Mezan often fills it for you.
8. Click **Finished goods warehouse (output) \*** («مستودع المنتج التام (مخرجات) *») and choose where the products will go.
9. Click **Priority** («الأولوية») and choose **Low** («منخفضة»), **Normal** («عادية») or **High** («عالية»).
10. Check **Start date** («تاريخ البدء»). Fill **Expected finish** («تاريخ الانتهاء المتوقع») if you know it.
11. Click **Save manufacturing order** («حفظ أمر التصنيع»).

![Manufacturing orders](../images/en/screens/work-orders.jpg)

**You should see:** the list of orders. Yours has a number such as **WO-0006** and the status **Planned** («مخطط»).

A planned order does not move stock or money yet.

**If something goes wrong:**

- **Save manufacturing order** is grey. Choose the recipe and all three warehouses, and type a quantity bigger than zero.
- **The manufacturing order could not be created.** («تعذّر إنشاء أمر التصنيع.») Check the boxes and try again. If it repeats, tell your manager.
- Your recipe is not in the list. It is not active. Check it under **Items** › **Bills of materials**.

## How to make the product (start and build)

Who does this: the production manager or the storekeeper.

The everyday path has two clicks: **Start**, then **Build assembly**.

1. In the list of manufacturing orders, click the order.
2. Look at **Current stage** («المرحلة الحالية»). It shows four steps: **Start** («بدء التصنيع»), **Issue components** («صرف المكونات»), **Receive assembly** («استلام المنتج المجمَّع») and **Close the order** («إقفال الأمر»).
3. Click **Start** («بدء التصنيع»). The status becomes **In progress** («جارٍ التنفيذ»).
4. When the work is done, click **Build assembly** («تجميع المنتج»). A panel opens.
5. Check **Quantity to build** («الكمية المطلوب تجميعها»). It shows the planned quantity.
6. Choose the **Work station** («محطة العمل») and **Operator** («المشغّل»), if your company records them.
7. If the product tracks batches, type the batch number and expiry date.
8. Read the table of materials. **Required** («المطلوبة») must not be more than **Available** («المتاح»).
9. Click **Save the build** («احفظ التجميع»).

**You should see:** the status **Completed** («مكتمل»). The materials have left stock. The finished products are in the finished goods warehouse.

**What happens in the books:**

- The materials move out of stock at their average cost. They become part of the product's cost.
- Labour and overhead recorded on the order are added to the product's cost.
- The product enters stock at materials plus labour plus overhead.
- Open the **Journal entries** («القيود المحاسبية») tab on the order to see the entries.

**If something goes wrong:**

- **Not enough components to build this quantity.** («المكونات غير كافية لتجميع هذه الكمية.») Some materials are short. Receive or transfer the missing materials into the components warehouse first. The order stays **In progress** until then. Ask your manager before you build less than planned.
- **Issuing … would make the available balance (…) negative, and negative stock is not allowed.** («… والرصيد السالب غير مسموح به.») A material is short in the warehouse. Check **Stock** › **Stock balances**.
- **That action could not be completed.** («تعذّر تنفيذ العملية.») Read the message under it, if any. Try again. If it repeats, tell your manager.

If the order stops at **Receive assembly**, the button says **Close the order** («إقفال الأمر»). Click it to finish.

### If an order will not be made

There is no button to cancel a manufacturing order. Leave it as **Planned**. A planned order does not move stock or money. Tell your manager, so it is not built by mistake.

## How to record extra work on an order

Who does this: the production manager.

While an order is running, the panel **Shop-floor actions** («إجراءات التشغيل») lets you record what really happened. Use it only when the normal build is not enough.

1. Open the order.
2. In **Shop-floor actions** («إجراءات التشغيل»), choose the **Item** («الصنف») and type the **Quantity** («الكمية»).
3. Choose **Work station** and **Operator** if your company uses them.
4. Click the right button:
   - **Issue extra** («صرف إضافي»): you took more material than the recipe says.
   - **Return components** («إرجاع مكونات»): you send unused material back to the store.
   - **Record scrap** («تسجيل هالك»): material was wasted.

**To add labour or overhead to the order:**

1. Under **Cost type** («نوع التكلفة»), choose **Labour** («عمالة»), **Overhead** («مصاريف غير مباشرة») or **Other** («أخرى»).
2. In **Amount** («المبلغ»), type the amount. Example: `500`.
3. Click **Record a cost** («تسجيل تكلفة»).

**What happens with scrap:** waste within the recipe's scrap rate stays in the product's cost. It shows as **Within the BOM allowance** («ضمن نسبة الهالك»). Waste above that is **Abnormal scrap** («فاقد غير طبيعي»). Mezan records it as a loss in account 5220, not in the product's cost.

## How to read an order's page

Who does this: anyone.

Open the order and click a tab:

- **Components** («المكونات»): each material, with **Required**, **Issued** («الصادرة»), **Returned** («المرجعة») and **Shortage** («النقص»).
- **Costs** («التكاليف»): **Component cost** («تكلفة المكونات»), **Labour** («العمالة»), **Overhead** («المصاريف») and **Total work in progress** («إجمالي الإنتاج تحت التشغيل»).
- **Stock movements** («حركات المخزون»): every movement of material and product.
- **Product receipts** («استلام الإنتاج»): the finished products received.
- **Journal entries** («القيود المحاسبية»): the entries in the books.
- **Audit trail** («سجل التدقيق»): who did what and when.

## How to read the Manufacturing overview

Who does this: the production manager and the owner.

1. In the left column, click **Manufacturing** («التصنيع»).
2. At the top, click **Overview** («نظرة عامة»).

![Manufacturing overview](../images/en/screens/manufacturing-hub.jpg)

**You should see:**

- **Active work orders** («أوامر تصنيع نشطة»): orders running now.
- **Work in progress value** («قيمة الإنتاج تحت التشغيل»): the cost of half-made products. Only people allowed to see costs see it.
- **Units produced this month** («الوحدات المنتجة هذا الشهر»).
- **Average unit cost** («متوسط تكلفة الوحدة»).
- A list of active orders. **Overdue** («متأخر») means the order passed its expected finish date.

Click **Open the full production dashboard** («عرض لوحة الإنتاج الكاملة») for more.

## How to use the Production dashboard

Who does this: the production manager.

1. In the left column, click **Manufacturing** («التصنيع»).
2. At the top, click **Production dashboard** («لوحة الإنتاج»).
3. Read the four columns. Each shows the orders at one stage: **Start production** («بدء الإنتاج»), **Waiting on materials** («بانتظار صرف المواد»), **Waiting on the product** («بانتظار استلام المنتج») and **Ready to close** («جاهزة للإنهاء»).
4. In the table **Every active order** («جميع الأوامر النشطة»), read **Next step** («الإجراء التالي») for each order.
5. To act on an order, open it from **Manufacturing orders**. Then follow "How to make the product".

![Production dashboard](../images/en/screens/production-dashboard.jpg)

### How to add a work station

Who does this: the production manager.

A **work station** («محطة العمل») is a place on the shop floor, such as a packing line. This is the only screen where you add one.

1. On the **Production dashboard**, scroll down to **Work stations** («محطات العمل»).
2. In **Code** («الكود»), type a short code. Example: `PACK`.
3. In **Name** («الاسم»), type the name. Example: `Packing line`.
4. Click **Add station** («إضافة محطة»).

**You should see:** the station in the list, marked **Active** («مفعّلة»). To stop using it, click **Deactivate** («إيقاف»).

**If something goes wrong:**

- **Enter the station’s code and name.** («أدخل كود المحطة واسمها.») Fill both boxes.

## How to make a custom order for a customer

Who does this: the sales or production manager.

**Custom manufacturing** («التصنيع المخصص») is for products made to the customer's measurements, such as a curtain of a given width. Your manager first sets up the product under **Items** › **Configurable products**. Mezan then works out the materials and price from the measurements.

1. In the left column, click **Manufacturing** («التصنيع»).
2. At the top, click **Custom manufacturing** («التصنيع المخصص»).
3. Click **New custom order** («أمر تصنيع مخصص جديد»).
4. Click **Product \*** («المنتج *») and choose the product.
5. Click **Customer** («العميل») and choose the customer. Leave **No customer** («بدون عميل») if there is none.
6. Fill the product's measurement boxes. These differ for each product.
7. In **Quantity \*** («الكمية *»), type how many.
8. Choose **Raw materials warehouse \*** («مستودع الخامات *»), **Work-in-process warehouse \*** («مستودع التشغيل *») and **Finished goods warehouse \*** («مستودع المنتجات *»).
9. Check the box **Preview requirements and cost** («معاينة الاحتياجات والتكلفة»). It shows the materials, the **Unit cost** («تكلفة الوحدة») and the **Suggested price (per unit)** («السعر المقترح (للوحدة)»).
10. Click **Save** («حفظ»).

![Custom manufacturing](../images/en/screens/custom-manufacturing.jpg)

**You should see:** the custom order in the list. Mezan also creates a linked manufacturing order. Open the **Work order** («أمر التشغيل») link on the custom order's page to reach it.

**Next:** make the product with the linked manufacturing order. See "How to make the product".

**When the product is made:** open the custom order and click **Close order** («إغلاق الأمر»). Mezan saves the real cost from the linked manufacturing order. Close it only after the build is completed.

**If the customer cancels:** click **Cancel** («إلغاء») on the custom order. This does not stop the linked manufacturing order. Tell your manager, so nobody builds it.

**If something goes wrong:**

- **Complete the specification to see the preview.** («أكمل المواصفات لعرض المعاينة.») Fill every measurement box.
- **The custom order could not be created.** («تعذّر إنشاء أمر التصنيع المخصص.») Check the boxes and try again. If it repeats, tell your manager.

## How to compare making and buying

Who does this: the owner or the accountant.

1. In the left column, click **Manufacturing** («التصنيع»).
2. At the top, click **Make vs buy** («التصنيع أم الشراء»).
3. To find one item, type in **Search** («بحث»).

![Make vs buy](../images/en/screens/report-make-vs-buy.jpg)

**You should see:** one row per product that has a recipe.

- **Cost to make** («تكلفة التصنيع»): what the recipe costs.
- **Cost to buy** («تكلفة الشراء»): what you pay a supplier for the same item.
- **Difference (buy − make)** («الفرق (الشراء − التصنيع)»): a positive number means making it is cheaper.
- **Cheaper** («الأرخص»): the answer, make or buy.

The box **Potential saving** («الوفر المحتمل») adds up what you save on the items that are cheaper to make.
