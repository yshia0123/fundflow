# FundFlow — Requirements (v2)

FundFlow helps a student organization's Treasurer and Auditor keep the org's money records clean all year, so the year-end financial statements are ready for external audit without retyping anything.

It replaces the Automated Fund Tracker spreadsheet, the hand-built liquidation forms, and the manual year-end FS. It is built for USL Tuguegarao orgs and follows the JPIA Audit Team's *Aninaw: Tenedurìa* guide and the OSAS Liquidation Form (FM-SAS-033).

## Scope

**In (v1)**
- One organization per install, with each record tied to an org so more can be added later
- Treasurer, Assistant Treasurer, and Auditor accounts
- Cash on Hand and Cash in Accounting Office tracking
- Events, income, expenses with receipts, per-member collections
- Supplies, merchandise, and equipment tracking
- Liquidation per event, with Auditor review
- Year-end financial statements and notes
- Closing the year and carrying balances forward

**Out (for now)**
- Accounting Office confirming deposits and withdrawals in the app
- OSAS, Dean, and Adviser approvals in the app
- Member and officer logins other than Treasurer, Assistant Treasurer, and Auditor

## Terms

| Term | Meaning |
|---|---|
| **COH** | Cash on Hand: physical cash the Treasurer holds |
| **CIA** | Cash in Accounting Office: org funds held by the university |
| **Withdrawal** | Moving money from CIA to COH. Not income. |
| **Deposit** | Moving money from COH to CIA. Not an expense. |
| **School year** | The org's federation year, e.g. A.Y. 2025–2026, ending on a set date like May 31 |
| **SRD** | Statement of Receipts and Disbursements from the Office of the VP for Finance |
| **Proof** | The document backing a line: OR/SI number, receipt with owner's signature, or acknowledgement receipt |
| **SFP** | Statement of Financial Position (Statement of Assets and Liabilities) |

---

## R1. Accounts and roles

As a Treasurer, I want my Assistant Treasurer and Auditor to have their own logins, so the right people can record and the right person can check.

1. Users log in with email and password.
2. Roles:
   - **Treasurer**: records everything, manages the school year, submits liquidations.
   - **Assistant Treasurer**: same rights as Treasurer.
   - **Auditor**: can view everything, review and certify liquidations, and confirm the year-end FS. Cannot create or edit financial entries.
3. The Treasurer invites the Assistant Treasurer and Auditor by email.
4. Pages that need a login redirect to the login page.
5. After 3 wrong passwords in 30 minutes, the account locks for 15 minutes. The error never says which field was wrong.

## R2. Organization profile and setup

As a Treasurer, I want to set up the org once, so names and titles fill in on every document.

1. Org profile: name, chapter, school or department, university, logo.
2. Signatories: Treasurer, Assistant Treasurer, Auditor, President, Adviser, Academic Dean, Dean of Student Affairs and Services. Each has a name, title, and suffix (e.g. "MIT", "JD").
3. Income and expense categories, editable like the fund tracker's Setup sheet. They start with the fund tracker's defaults: Collections, Donations, Merchandise Sales, Rent Income / Food, Design, Event, Rent, Merchandise Purchases, Convenience Fees.
4. Deposits, withdrawals, and reimbursements are built-in movement types, not categories, so they can't be picked as income or expense.

## R3. Starting a school year

As a Treasurer, I want to start the year from last year's audited figures, so my statements continue where the last ones ended.

1. A school year has a label (e.g. "2025–2026"), a start date, and a year-end date.
2. Opening balances come from the previous SFP:
   - CIA, beginning
   - COH turned over by the previous Treasurer
   - Supplies inventory (item list with cost)
   - Merchandise inventory (item list with cost)
   - Equipment (each item with cost, purchase date, useful life, accumulated depreciation)
   - Due to Officers
3. Net Assets, beginning is computed from the opening balances and shown for the Treasurer to compare against last year's SFP.
4. If last year was closed in the app (R18), opening balances fill in automatically. Otherwise the Treasurer types them in.
5. Opening balances can be edited until the Auditor confirms them. After that they are locked.

## R4. Cash on Hand and Cash in Accounting

As a Treasurer, I want both balances tracked separately, so I always know where the money is.

1. The dashboard shows live COH and CIA balances, with a timestamp for the last entry.
2. Every entry affects exactly one of these:
   - **Income to COH**: collections, sales, donations received in cash
   - **Income to CIA**: e.g. membership fees credited directly. These never touch COH.
   - **Expense from COH**
   - **Withdrawal**: CIA down, COH up
   - **Deposit**: COH down, CIA up
3. COH can't go below zero. If an officer paid out of pocket, it is recorded under R9 instead.
4. A withdrawal is blocked if it is more than the current CIA balance.
5. Amounts are in PHP, from ₱0.01 to ₱999,999,999.99, stored as exact decimals and shown with two decimal places.
6. Every entry has a date. Dates show as DD/MM/YYYY.

## R5. Events

As a Treasurer, I want every peso tied to an event, so each liquidation and the Statement of Activities come straight from the records.

1. An event has a name, start and end dates, and a type: **Regular** or **Profit-making** (e.g. Advocacy Fair, org shirt).
2. A built-in **General** event holds entries that don't belong to an activity (equipment purchases, donations, deposits of leftover balances).
3. Each event page shows COH at start, withdrawals, income, expenses, and balance.
4. An event can't be deleted once it has entries.

## R6. Recording income

As a Treasurer, I want to record collections, sales, and donations with proof, so the auditor can trace every peso received.

1. An income entry has: date, event, category, amount, description (1–200 characters), where the money went (COH or CIA), and proof.
2. Proof for income is an acknowledgement receipt number, with an optional photo.
3. Sales for profit-making events are entered per product (product, units sold, selling price), so R12 and R13 can use them.

## R7. Recording expenses with line items

As a Treasurer, I want to enter each receipt once, so it feeds the liquidation, inventory, and FS without retyping.

1. An expense entry has: date, event, category, and one or more line items.
2. Each line item has: item name, quantity, unit (pcs, kg, liters, …), unit cost, amount, and proof.
   - Amount defaults to quantity × unit cost and can be edited to match the receipt.
3. Proof type is one of: OR/SI number, receipt with owner's signature, or none.
   - "None" is allowed but flagged (R17).
   - Receipt photos are optional: JPG, PNG, or PDF, up to 5 MB each, several per line.
4. Each line is tagged as one of:
   - **Consumed**: used up during the event (food, decorations)
   - **Supplies**: bought but not fully used, so it goes to supplies inventory (R10)
   - **Merchandise**: bought to resell, so it goes to merchandise inventory (R11)
   - **Equipment**: lasts more than a year, so it goes to the equipment register (R12)
5. Each expense is paid from COH or by an officer (R9).
6. The app warns when the same OR/SI number appears in a different event or on a different date. Repeats within one receipt are normal.
7. Receipt photos can be uploaded from a phone camera.

## R8. Per-member collections

As a Treasurer, I want to track who has paid for contributions like org shirts or pinning, so I don't chase people with a spreadsheet.

1. A collection drive belongs to an event and has an amount per member and a member list. The list can be typed in or imported from CSV.
2. Partial payments are allowed. Each member shows Unpaid, Partially Paid, or Fully Paid.
3. A payment that would go over the member's amount is blocked, and the remaining balance is shown.
4. Each payment can have an acknowledgement receipt number.
5. Payments count as income to COH for that event.
6. The drive shows target, collected, and remaining.

## R9. Officer reimbursements (Due to Officers)

As a Treasurer, I want to record when an officer paid first, so the debt appears until it's paid back.

1. An expense marked "paid by officer" records the officer's name and adds the amount to **Due to Officers**.
2. Paying the officer back reduces COH and Due to Officers.
3. Any amount still unpaid at year-end appears as a liability in the SFP.

## R10. Supplies inventory

As a Treasurer, I want a running supplies list, so Note 4 builds itself.

1. Lines tagged Supplies are added to the list with item, unit, quantity, and cost.
2. Each item has a status: **Unused**, **In use**, or **Used**.
3. The Treasurer can mark items Used, with a date and a note.
4. Year-end supplies inventory is the total cost of items not marked Used.
5. Before closing the year, the Treasurer must confirm a year-end count.

## R11. Merchandise inventory

As a Treasurer, I want merch bought vs. sold tracked, so cost of goods sold and Note 3 are correct.

1. Lines tagged Merchandise add stock (product, units, cost).
2. Sales entered per product (R6.3) reduce stock at cost.
3. Ending merchandise inventory is the cost of units not yet sold.
4. A movement log shows date, reference, item, amount, and running balance, in the same layout as Note 3.

## R12. Equipment and depreciation

As a Treasurer, I want depreciation computed one way everywhere, so the Statement of Activities and the notes always match.

1. Lines tagged Equipment, and opening equipment from R3, go into the register with cost, purchase date, useful life (years), and residual value.
2. Annual depreciation = (cost − residual value) ÷ useful life.
3. The org picks one method in setup:
   - **Half-year** (JPIA guide default): half of a year's depreciation in the year of purchase, then a full year's after that.
   - **By month**: depreciation for the months owned in the school year.
4. The same computed figure is used in the Statement of Activities, the SFP, and the equipment note. It can't be typed in by hand.
5. Each item shows cost, accumulated depreciation, and net book value.

## R13. Income statement for profit-making events

As a Treasurer, I want an income statement per profit event, so I don't build it by hand.

1. For profit-making events, the app produces: sales per product, cost of goods sold per product, gross profit, overhead expenses (Consumed lines in the event), and net income.
2. A breakdown of merchandise expenses lists each item's supporting OR/SI.
3. Exportable as PDF.

## R14. Liquidation per event

As a Treasurer, I want the liquidation built from what I already recorded, so it matches the ledger every time.

1. Each event has one liquidation, built from its entries, with the FM-SAS-033 fields:
   - Activity (event name and date)
   - Cash on Hand, beginning
   - Collection / income
   - Amount received from the Accounting Office (withdrawals for the event)
   - Item lines: "(qty) (unit) (item) @ (unit cost)", OR/SI number, amount
   - Total expenses
   - Excess cash / balance
2. The liquidation's balance is shown beside the app's COH balance on the liquidation date. A mismatch is flagged.
3. Status flow: **Draft → Submitted → Certified**, plus **Returned** if the Auditor flags lines.
   - Returned goes back to Draft for fixes, then is resubmitted.
4. A Certified liquidation and its entries are locked. Only the Auditor can reopen it, with a reason.
5. Exports as PDF and DOCX in the FM-SAS-033 layout, with signatories from R2 and blank date and signature lines.

## R15. Auditor review

As an Auditor, I want to check each line in the app, so I can certify without marking up paper copies.

1. The Auditor sees submitted liquidations with every line, its proof, and its photos.
2. Each line can be marked **Verified** or **Flagged**. Flagged needs a comment.
3. If any line is flagged, the liquidation goes back to the Treasurer as Returned.
4. When every line is Verified, the Auditor can certify.
5. The Treasurer sees flagged lines and comments, and can reply.

## R16. Audit log

As an Auditor, I want to see every change made to the records, so nothing can be quietly edited.

1. Every create, edit, and delete records who did it, when, and the old and new values.
2. The log can be filtered by event, user, and date, and can't be edited.
3. Deleting an entry hides it from totals but keeps it in the log.

## R17. Year-end readiness checklist

As a Treasurer, I want a checklist of what's missing, so nothing surprises me at audit.

The checklist shows pass or fail, with a link to each problem, for:
1. Entries with no date or no category
2. Lines with no proof, or with duplicate OR/SI warnings (R7.6)
3. Events whose liquidation is not Certified
4. Liquidation balances that don't match COH (R14.2)
5. Supplies count not confirmed (R10.5)
6. COH not zero: all cash on hand should be deposited before the FS
7. CIA not reconciled with the SRD (R18.1)
8. Unpaid Due to Officers (shown as a warning, not a fail)
9. Net Assets, ending ≠ Organization's Net Assets in the SFP

## R18. Year-end financial statements

As a Treasurer, I want the FS generated from the year's records, so they balance and match the notes.

1. The Treasurer enters the SRD's ending CIA balance (and optionally its lines). The app shows any difference from its own CIA balance.
2. The app generates these, in this order, all using the same year-end date:
   1. **Statement of Financial Position**: COH, CIA, merchandise inventory, supplies inventory, equipment (net), Due to Officers, Organization's Net Assets
   2. **Statement of Activities**: revenue per event, expenses per event, Net Assets current and beginning, capitalizable expenditures added, depreciation deducted, Net Assets ending
   3. **Statement of Cash Flows**: CIA beginning, deposits and withdrawals by event, CIA ending, COH to be deposited, Cash ending
   4. **Notes**: 1 COH, 2 CIA, 3 Merchandise Inventory, 4 Supplies Inventory, 5 Equipment
3. The statements can't be finalized unless Net Assets, ending = Organization's Net Assets.
4. Each page has the prepared-by, audited-by, and noted-by blocks from R2.
5. Exports as PDF and Excel. Excel is for the external auditors.
6. The Auditor confirms the FS in the app. After that, the year's records are read-only.

## R19. Closing the year

As a Treasurer, I want to close the year after the audit, so next year starts clean without losing anything.

1. A year can be closed only after the FS is confirmed (R18.6).
2. Closing archives the year. It stays viewable and exportable, never cleared.
3. Closing creates the next school year with opening balances from this year's SFP (R3.4).
4. The app produces a turnover summary for the incoming Treasurer: balances, open Due to Officers, the supplies and equipment lists, and where the exported documents are.

## R20. Dashboard and monthly overview

As a Treasurer, I want a quick view of where things stand.

1. Dashboard: COH, CIA, Due to Officers, number of liquidations by status, readiness checklist score, and recent entries.
2. Monthly overview (like the fund tracker's Overview sheet): income and expenses per category for a chosen month, month-end COH, and the cumulative totals for the year.

---

## Non-functional

- Works on phone and desktop browsers. Receipt upload and expense entry must be usable on a phone.
- All money math uses exact decimals. No floating point.
- One org's data is never visible to another org's users.
- Daily database backup. The Treasurer can export the whole year (entries + receipts) as a ZIP.

## Later

- Budget proposal per event, and budget vs. actual
- Printable OSAS withdrawal form from a budget
- Mid-year financial statements
- Import an existing Automated Fund Tracker .xlsx
- Read-only view for President and Adviser
- Multiple orgs, and switching between them
- Accounting Office and OSAS approval workflows

## Open decisions

| Decision | Assumed for now |
|---|---|
| One org or any USL org from launch | One org; data model ready for more |
| Assistant Treasurer access | Same rights as Treasurer |
| Default depreciation method | Half-year, per the JPIA guide |
| Who can reopen a certified liquidation | Auditor only |

## References

- OSAS Liquidation Form for Student Organizations, FM-SAS-033, Rev. 00, effective Nov 3, 2020
- *Aninaw: Tenedurìa OSAS Forms and FS Guide*, JPIA–USL Audit Team 2025–2026
- Automated Fund Tracker (AFT), JPIA–USL Audit Team 2025–2026
- AWSLC Financial Statements, A.Y. 2025–2026 (sample output)
