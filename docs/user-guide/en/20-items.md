# Items

This chapter shows how to add the things you buy, sell and make. The storekeeper or the accountant usually does this work.

An **item** («صنف») is one product or service. Every invoice, receipt and stock movement uses items. A good item card saves many mistakes later.

Adding an item does not change the books. It only creates a card. Money and stock move later, when you buy, sell or adjust.

## Where to find the Items screens

In the left column, click **Items** («الأصناف»). A row of tabs appears at the top of the page:

| Tab | Arabic | What it is for |
|---|---|---|
| **Overview** | «نظرة عامة» | Counts of your items, at a glance. |
| **Items** | «الأصناف» | The list of all items. You add and edit items here. |
| **Product templates** | «قوالب المنتجات» | One product in many sizes or colours. |
| **Configurable products** | «منتجات قابلة للتهيئة» | Products made to the customer's measurements. |
| **Specifications** | «المواصفات» | A list of properties, such as size or country of origin. |
| **Bills of materials** | «قوائم المواد» | The recipe of a product you make. Shows only if your company has Manufacturing. |

If a tab is missing, you do not have permission for it. Ask your manager.

![The items overview](../images/en/screens/items-hub.jpg)

## How to read the Items overview

Who does this: anyone who works with items.

1. In the left column, click **Items** («الأصناف»).
2. At the top, click **Overview** («نظرة عامة»).
3. Read the four boxes: **Total items** («إجمالي الأصناف»), **Active** («نشط»), **Stock items** («أصناف مخزنية») and **Services** («خدمات»).
4. Under **What the catalogue is made of** («مِمَّ يتكوّن الكتالوج»), click any counter to open that screen.

**You should see:** the numbers of items of each kind. A counter shows **—** for a moment while it loads.

**If something goes wrong:**

- **Item data could not be loaded.** («تعذّر تحميل بيانات الأصناف.») The page did not load. Press **F5** to reload. If it stays, tell your manager.

## How to find an item

Who does this: anyone.

1. In the left column, click **Items** («الأصناف»).
2. At the top, click **Items** («الأصناف»).
3. Click the box **Search by name or code…** («بحث بالاسم أو الكود...»).
4. Type a few letters of the name, or the code. You can also scan or type the barcode.
5. Click the item in the list to open its page.

![The items list](../images/en/screens/items.jpg)

**You should see:** the item's page with its type, unit, prices and stock.

Useful things on the list:

- The **Stock** («الرصيد») column shows how much you hold. **Out of stock** («نفد») or **Low** («منخفض») appears beside it when you are running short.
- A line at the top tells you how many items **are out of stock** or **are below their reorder point**.
- The chips above the list filter it. For example, click **Low stock** («مخزون منخفض») to see only items that are running short.

## Before you add an item: choose the right type

The **Item type** («نوع الصنف») decides what Mezan does with the item. Choose it carefully. Ask your manager if you are not sure.

| Type | Arabic | Use it for |
|---|---|---|
| **Stock product** | «منتج مخزون» | Goods you keep on shelves and sell. This is the usual choice. |
| **Service** | «خدمة» | Work you charge for, such as delivery. No stock. |
| **Raw material** | «مادة خام» | Materials you use to make products. |
| **Finished good** | «منتج تام» | Products you make in your workshop. |
| **Consumable** | «مستهلك» | Things you use up, such as packing bags. |
| **Recipe** | «وصفة» | A mixed product built from a recipe. |

**Important:** only **Stock product** shows the **Stock policy** («سياسة المخزون») section. That section holds batch tracking, expiry dates and the reorder point. If you need any of these for an item, choose **Stock product**.

## How to add an item

Who does this: the storekeeper or the accountant.

1. In the left column, click **Items** («الأصناف»).
2. At the top, click **Items** («الأصناف»).
3. At the top right, click **Add item** («إضافة صنف»). The page **Add item** («إضافة صنف») opens.

**Part 1: Identity and naming** («الهوية والتصنيف»)

4. Click **Item type** («نوع الصنف») and choose the type. See the table above.
5. Leave **Item code** («كود الصنف») alone. It is grey and says **Generated automatically** («يُنشأ تلقائياً»). Mezan gives the code when you save.
6. Click **Item name** («اسم الصنف») and type the name in Arabic. Example: `أرز أبيض 5 كجم`.
7. Click **Name in English** («الاسم بالإنجليزي») and type the English name, if you have one. Example: `White Rice 5kg`.

**Part 2: Classification and source** («التصنيف والمصدر»)

8. Click **Category** («التصنيف») and choose a group, if your company uses groups.
9. Click **Default supplier** («المورد الافتراضي») and choose the supplier you usually buy from. This is optional.
10. Fill **Brand** («الماركة»), **Season** («الموسم») and **Description** («الوصف») only if your company uses them.

**Part 3: Units of measure** («وحدات القياس»)

11. Check **Base unit** («الوحدة الأساسية»). This is the smallest unit you count, such as a piece. It starts as **PCS**.
12. If you also buy or sell in a bigger pack, click **+ Add unit** («+ إضافة وحدة»).
13. In **Unit code** («كود الوحدة»), type a short code in English capitals. Example: `CTN`.
14. In **Unit name** («اسم الوحدة»), type the name. Example: `كرتونة`.
15. In **Conversion factor** («عامل التحويل»), type how many base units are in one pack. Example: `12`.

**Part 4: Barcodes** («الباركود»)

16. Click the barcode box and type the barcode. Or scan it with the barcode reader.
17. If the item has more than one barcode, click **+ Add another barcode** («+ إضافة باركود آخر») and add the next one.

**Part 5: Pricing and tax** («التسعير والضريبة»)

18. Click **Sale price** («سعر البيع») and type the price you sell one base unit for. Example: `180`.
19. Click **Cost price** («سعر التكلفة») and type what one unit costs you. Example: `140`. You only see this box if you may see costs.
20. Check **Tax rate %** («نسبة الضريبة %»). It starts at **14**. Change it only if your accountant tells you the item has another rate.

**Part 6: Stock policy** («سياسة المخزون») — only for **Stock product**

21. Leave **Track stock** («تتبع المخزون») switched on. Mezan then takes stock out when you sell and adds stock when you buy.
22. **Costing method** («طريقة التكلفة») shows **Weighted average (WAC)**. Leave it. This means each unit's cost is the average of what you paid.
23. If the item has expiry dates (food, medicine), switch on **Track batches and expiry dates** («تتبع الدفعات وتواريخ الصلاحية»).
24. In **Reorder point** («نقطة إعادة الطلب»), type the quantity at which you want a warning. Example: `60`.
25. In **Reorder quantity** («كمية إعادة الطلب»), type how much you usually order. Example: `100`.

**Part 7: The last sections**

26. Leave **GL accounts** («الحسابات المحاسبية») on **Default for the item type** («الافتراضي حسب نوع الصنف»). Change them only if your accountant asks you to.
27. Fill **E-invoicing** («الفاتورة الإلكترونية») only if your accountant gives you the item's code with the tax authority.
28. Click **Add** («إضافة») at the bottom of the page.

**You should see:** the items list again, with your new item in it. It now has a code.

To add a picture of the item, open the item, click the **Attachments** («المرفقات») tab and attach the image. Then edit the item and choose the picture under **Item image** («صورة الصنف»).

**If something goes wrong:**

- **The item needs a name.** («اسم الصنف مطلوب.») You left **Item name** empty. Type the name.
- **Code "…" is already in use — choose another.** («الكود "…" مستخدم بالفعل — اختر كوداً آخر.») Another item has this code. Ask your manager.
- **An alternate unit needs both a code and a name.** («كود واسم الوحدة البديلة مطلوبان.») Fill both **Unit code** and **Unit name**, or remove the unit row.
- **Alternate unit "…" cannot be the same as the base unit.** («الوحدة البديلة "…" لا يمكن أن تطابق الوحدة الأساسية.») Give the pack a different code from the base unit.
- **Alternate unit code "…" is duplicated.** («كود الوحدة البديلة "…" مكرر.») Two pack rows have the same code. Change or remove one.
- **The conversion factor for unit "…" must be a positive number.** («عامل تحويل الوحدة "…" يجب أن يكون رقماً موجباً.») Type a number bigger than zero, such as `12`.
- **A barcode cannot be left empty.** («لا يمكن ترك الباركود فارغاً.») You added a barcode row with nothing in it. Type the barcode, or remove the row.
- **Barcode "…" is duplicated.** («الباركود "…" مكرر.») You typed the same barcode twice. Remove one.
- **The reorder point cannot be negative.** («نقطة إعادة الطلب لا يمكن أن تكون سالبة.») Type zero or more. The same applies to the reorder quantity and the tax rate.
- **An item of type … cannot track inventory** («لا يمكن لصنف من نوع … أن يتتبع المخزون») A service cannot have stock. Check the item type.

**Branch staff:** if you work in a branch, your new item is saved as **Waiting to be priced** («بانتظار التسعير»). Nobody can sell it until head office sets its sale price. Tell head office after you add it.

## How to change an item

Who does this: the storekeeper or the accountant.

1. Find the item in the list. See "How to find an item".
2. At the end of its row, click the pencil (**Edit**, «تعديل»).
3. Change what you need.
4. Click **Save** («حفظ»).

**You should see:** the list, with the new details.

Some boxes become locked once the item has been used. If a box is grey, ask your manager.

## How to read an item's page

Who does this: anyone.

1. Find the item and click its row.
2. Read the summary at the top: type, category, unit, prices.
3. Click a tab to see more:
   - **Stock** («المخزون»): how much is in each warehouse. **On hand** («الرصيد») is what is there. **Reserved** («محجوز») is promised to customers. **Available** («متاح») is what you can still sell.
   - **Movement ledger** («دفتر الحركة»): every time the item came **In** («وارد») or went **Out** («صادر»), with the document.
   - **Price lists** («قوائم الأسعار»): the item's price in each price list.
   - **Audit trail** («سجل التدقيق»): who changed the item and when.

The buttons at the top are shortcuts:

- **Adjust stock** («تسوية المخزون») opens a new stock adjustment. See the chapter "Stock".
- **Stock transfer** («تحويل مخزني») opens a new transfer with this item.
- **Purchase request** («طلب شراء») opens a new **purchase order** for this item. See the chapter "Suppliers and purchases".
- **Back to the list** («رجوع للقائمة») takes you back.

## How to enter the starting stock of a new item

Who does this: the storekeeper, with the accountant.

When you start using Mezan, your shelves already hold goods. You enter them once, as an **opening balance** («رصيد افتتاحي»).

1. Find the item in the list.
2. At the end of its row, click **⋮**.
3. Click **Set opening balance** («تعيين رصيد افتتاحي»). A new stock adjustment opens, with the reason **Opening balance** already chosen.
4. Follow the steps in the chapter "Stock", "How to record a stock adjustment", from the warehouse step.

**Set opening balance** only shows for an item that has no stock yet. For any other item, use **Stock** › **Stock adjustments** › **Opening balance**. See the chapter "Stock".

## How to print barcode labels

Who does this: the storekeeper.

1. In the left column, click **Items** («الأصناف»).
2. At the top, click **Items** («الأصناف»).
3. At the top right, click **Print labels** («طباعة الملصقات»). The page **Label printing** («طباعة الملصقات») opens.
4. Click **Add an item** («إضافة صنف»).
5. Type the item's name or code in **Search for an item by name or code…** («ابحث عن صنف بالاسم أو الكود...»).
6. Click the item in the list.
7. Repeat steps 4 to 6 for every item you need.
8. Click **Label template** («قالب الملصق») and choose the label size that matches your paper.
9. In **Copies** («عدد النسخ»), type how many labels you need of each item.
10. Click **Preview and print** («معاينة وطباعة»).
11. Check the preview, then print.

![Label printing](../images/en/screens/labels.jpg)

**You should see:** one label per copy, with the item name, barcode and **Printed price** («السعر المطبوع»).

**If something goes wrong:**

- **No barcode** («لا يوجد باركود») An item has no barcode. Add one to the item first. See "How to change an item".

## How to set up a product template (one product, many sizes)

Who does this: the storekeeper or the manager.

Use a **product template** («قالب المنتج») when you sell one product in many sizes or colours. Mezan then creates one item for each combination. Example: a T-shirt in three sizes and two colours gives six items.

1. In the left column, click **Items** («الأصناف»).
2. At the top, click **Product templates** («قوالب المنتجات»).
3. Click **New template** («قالب جديد»).
4. Fill **Product name \*** («اسم المنتج *»), **Code \*** («الكود *») and **Base unit of measure \*** («وحدة القياس الأساسية *»).
5. If you know them, fill **Default price** («السعر الافتراضي») and **Default cost** («التكلفة الافتراضية»).
6. Click **Create** («إنشاء»). The template page opens.
7. To add a property, choose one **From the specification register** («من سجل المواصفات»). Or type an **Attribute name** («اسم الخاصية»), for example `Colour`.
8. In **Values, separated by commas** («القيم مفصولة بفواصل»), type the values. Switch the keyboard to English to type the comma. Example: `Red, Blue, Green`.
9. Click **Add attribute** («إضافة خاصية»). Repeat for each property.
10. Under **Generate variants** («توليد المتغيرات»), tick the combinations you want. **New** («جديد») means not yet created. **Exists** («موجود») means already created.
11. Click **Generate (…)** («توليد (…)»).

![Product templates](../images/en/screens/product-templates.jpg)

**You should see:** the new items under the template. Each one is a separate **Stock product** in the items list. Open each one to add its barcode and prices.

**If something goes wrong:**

- **Code, name and unit of measure are all required.** («الكود والاسم ووحدة القياس مطلوبة.») Fill all three starred boxes.
- **The attribute needs a name and values, separated by commas.** («اسم الخاصية والقيم (مفصولة بفواصل) مطلوبة.») Type a name and at least one value.
- **Every possible combination has been generated.** («تم توليد كل التركيبات الممكنة.») This is not an error. All the items already exist.

## How to add a specification

Who does this: the manager.

A **specification** («مواصفة») is a property you reuse on many items. Examples: size, packing type, country of origin.

1. In the left column, click **Items** («الأصناف»).
2. At the top, click **Specifications** («المواصفات»).
3. Click **New specification** («مواصفة جديدة»).
4. In **Code \*** («الكود *»), type a short code in English capitals. Example: `SIZE`.
5. In **Arabic name \*** («الاسم بالعربية *»), type the name. Example: `الحجم`.
6. Choose the type: **Pick list** («قائمة اختيار»), **Number** («رقم») or **Text** («نص»).
7. For a pick list, type the **Allowed values \*** («القيم المسموح بها *»), separated by commas.
8. Click **Save** («حفظ»).

**Check before you save:** the type and the code cannot be changed after saving.

![Specifications](../images/en/screens/item-specifications.jpg)

**If something goes wrong:**

- **A code is required — capital letters, digits, - or _ …** («الكود مطلوب — حروف إنجليزية كبيرة أو أرقام أو - أو _ …») Use only English capitals, numbers, `-` or `_`. Use 20 characters or fewer.
- **A pick list needs at least one value.** («قائمة الاختيار تحتاج قيمة واحدة على الأقل.») Type at least one value.

## Configurable products and bills of materials

These two screens are for companies that make their own products.

- A **configurable product** («منتج قابل للتهيئة») is made to the customer's measurements. Mezan works out its materials and price from formulas. Your manager sets these up. You use them in **Manufacturing** › **Custom manufacturing**.
- A **bill of materials** («قائمة المواد») is the recipe of a product you make. It lists the materials and how much of each. It does not move stock or money by itself.

The chapter "Manufacturing" shows how to create a bill of materials and use it, step by step.

![Configurable products](../images/en/screens/configurable-products.jpg)
