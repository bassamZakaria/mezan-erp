# Accounting in plain words

This chapter explains the few accounting ideas you need for Mezan. It uses everyday examples. Read it once slowly. Come back to it when something in Mezan is not clear.

## The books

"The books" are the company's record of money. Every time money or goods move, the books get one more record. In Mezan this record is called a **journal entry** («قيد»).

**Good news: Mezan writes most entries for you.** When you confirm a sales invoice, a supplier payment or a cash voucher, Mezan makes the journal entry by itself. You only write entries by hand for special cases (Chapter "Journal entries").

## Accounts

An **account** («حساب») is a named box that holds one kind of money. Examples:

- **Main cash box** (cash in the drawer)
- **Bank account**
- **Customers** (money customers still owe us)
- **Suppliers** (money we still owe suppliers)
- **Sales revenue** (what we earned by selling)
- **Rent expense** (what we paid for rent)

The full list of accounts is the **chart of accounts** («دليل الحسابات»). Each account has a number. The first digit tells you the kind of account:

| First digit | Kind | Arabic | Simple meaning | Examples in Mezan |
|---|---|---|---|---|
| **1** | Assets | «أصول» | What the company **has** | Cash, bank, 1105 Customers, 1200 Stock, 1400 Input VAT |
| **2** | Liabilities | «التزامات» | What the company **owes** | 2100 Suppliers, 2200 VAT payable, 2210 Withholding tax payable |
| **3** | Equity | «حقوق ملكية» | What belongs to the **owners** | 3100 Capital, 3200 Partner drawings, 3210 Opening balances |
| **4** | Revenue | «إيرادات» | What the company **earns** | 4100 Sales revenue, 4910 Other income |
| **5** | Expenses | «مصروفات» | What the company **spends** to work | 5100 Cost of goods sold, 5910 Other expenses |

**Parent and detail accounts.** Some accounts only group others, for example "Current assets". These are **parent accounts** («حساب رئيسي»). You cannot post money to them. Error messages call them header accounts («حساب تجميعي»). You always choose a **detail account** («حساب تفصيلي»), the lowest level in the tree.

## Debit and credit

Every journal entry has two sides:

- **Debit** («مدين»)
- **Credit** («دائن»)

On the screen they are two columns with these names. Read the column title. Do not go by left or right: the side changes with the screen language.

**The golden rule: total debit always equals total credit.** If they are not equal, Mezan will not let you post the entry. It shows **Out of balance** («غير متوازن»).

You do not need to understand debit and credit deeply. Remember this table:

| When this account… | goes **up**, write it on the | goes **down**, write it on the |
|---|---|---|
| Asset (1) — cash, bank, customers, stock | **Debit** | Credit |
| Expense (5) | **Debit** | Credit |
| Liability (2) — suppliers, taxes owed | **Credit** | Debit |
| Equity (3) | **Credit** | Debit |
| Revenue (4) | **Credit** | Debit |

### Example 1: we pay 2,000 EGP rent in cash

- Rent expense goes **up** → **Debit** rent expense 2,000
- Cash goes **down** → **Credit** cash 2,000

Debit 2,000 = Credit 2,000. Balanced.

### Example 2: we sell goods to a customer for 1,000 EGP + 14% VAT, on credit (to be paid later)

Mezan writes this for you when you confirm the sales invoice:

| Account | Debit | Credit |
|---|---|---|
| 1105 Customers (the customer now owes us) | 1,140 | |
| 4100 Sales revenue (we earned) | | 1,000 |
| 2200 VAT payable (we owe the tax office) | | 140 |

If the goods came from stock, Mezan also moves their cost: **Debit** 5100 Cost of goods sold, **Credit** 1200 Stock.

### Example 3: the customer pays the 1,140 EGP in cash

Mezan writes this when you record the collection:

| Account | Debit | Credit |
|---|---|---|
| Main cash box (cash goes up) | 1,140 | |
| 1105 Customers (they owe less) | | 1,140 |

Now the customer owes nothing.

## VAT in one minute

- **Output VAT** («ضريبة المخرجات»): the 14% you add to your **sales**. You collect it from customers and owe it to the tax office. It goes to **2200**.
- **Input VAT** («ضريبة المدخلات»): the VAT you pay on your **purchases**. You can deduct it. It goes to **1400**.
- Each month: **output − input = what you pay** the tax office. Mezan shows this in the **VAT return** report.
- **Ask your manager before you pay VAT.** Paying VAT lowers only account 2200. Your manager first posts a manual journal entry that clears the input VAT (1400) against 2200. Then you pay the net amount from the VAT return.

## Withholding tax in one minute

When you pay some suppliers, the law asks you to **keep back a small percentage** and pay it to the tax office instead. Mezan calls this **withholding tax** («ضريبة الخصم والتحصيل»). The tax is worked out only on the amount **before VAT**. Type a rate on the supplier payment **only for a supplier who charges no VAT**. If the supplier charges VAT, do not type a rate. Ask your manager. See "Suppliers and purchases", "How to pay a supplier". The supplier receives the rest. The withheld amount goes to **2210** until you pay it to the tax office.

**Paying it to the tax office:** do not use the **Payment to the tax authority** («دفع لمصلحة الضرائب») voucher. That voucher is only for VAT: it always reduces account 2200, and Mezan does not clear 1400 against 2200 by itself. The same goes for salary tax (2191) and social insurance (2192). Ask your manager to record these payments.

## Periods: months that are open or closed

Mezan divides the year into **fiscal periods**, one per month.

- **Open** («مفتوحة»): you can post documents dated in this month.
- **Closed** («مغلقة»): no posting. A manager can reopen it.
- **Locked** («مقفلة»): no posting, **forever**. It cannot be reopened.

If Mezan refuses to save because "the period is closed", the date of your document is in a closed month. Check the date. If it is right, ask your manager.

## Sub-ledgers and control accounts

There is only **one** account 1105 Customers in the chart of accounts. But you need to know how much **each** customer owes. So Mezan also keeps a small book per customer: the **customer statement** («كشف حساب عميل»). The same goes for suppliers (2100).

The total of all customer statements must equal account 1105. Mezan checks this for you in **Balance reconciliation** («مطابقة الأرصدة»). If you write a journal entry on 1105 or 2100 by hand, Mezan **asks you which customer or supplier**. You must choose one.

## Posted means permanent

Once an entry is **posted** («مرحل»), nobody can edit or delete it. This protects the company: every number can be traced. To fix a mistake you post the **opposite** entry. This is called **reversing** («عكس»). Then you post the correct one. See the "Fixing mistakes" chapter.
