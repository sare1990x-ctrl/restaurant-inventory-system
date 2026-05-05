# Use Cases - نظام إدارة مخزون المطعم

## Overview
This document describes the three most critical use cases for the restaurant inventory management system, directly addressing the main problems outlined in the BRD:
1. Tracking material theft and preventing unauthorized usage.
2. Managing low stock alerts and preventing shortages.
3. Comparing suppliers and optimizing purchase decisions.

---

## Use Case 1: Track Stock Movement and Record Material Usage

### Name
تتبع حركة المخزون وتسجيل استخدام المواد
**Track Stock Movement and Record Material Usage**

### Actor
- **Primary Actor:** Chef (الطباخ)
- **Secondary Actor:** Store Manager / Owner

### Pre-conditions
1. Chef is authenticated in the mobile application.
2. Chef has access to the branch's inventory.
3. The item exists in the system and is linked to the branch.
4. Current stock quantity is known and recorded in the system.

### Main Steps
1. Chef opens the mobile app and navigates to "Stock Movements" or "Use Material" screen.
2. Chef selects the branch (if managing multiple branches).
3. Chef searches for the item to be used (e.g., "دجاج مجمد").
4. Chef enters the quantity being used/consumed (e.g., 2.5 kg).
5. Chef selects the movement type: "Consumption", "Waste", "Adjustment", or "Damage".
6. Chef optionally adds notes (e.g., "استخدام لدجاج المشوي" - Used for grilled chicken).
7. System validates:
   - Quantity entered does not exceed current stock.
   - User has permission to record consumption.
8. Chef submits the form.
9. System:
   - Records the stock movement with timestamp and user ID (creates audit trail).
   - Updates the branch stock quantity in real-time.
   - Generates a log entry for reporting purposes.
   - Checks if stock falls below reorder level and triggers an alert if needed.
10. System displays success message: "تم تسجيل الحركة بنجاح" (Movement recorded successfully).

### Post-conditions
1. Stock movement is recorded in the database with complete audit trail (user, time, quantity, type).
2. Branch item stock quantity is updated immediately.
3. If stock < reorder_level, a low-stock alert is triggered.
4. The movement appears in daily reports and analytics.
5. Chef receives confirmation notification.

### Error Cases
| Error Scenario | Error Message | Recovery Action |
|---|---|---|
| Quantity exceeds available stock | "الكمية المدخلة أكثر من المتاح. المتاح: 5 كيلو" (Entered quantity exceeds available. Available: 5 kg) | Chef re-enters correct quantity or cancels. |
| Item not found in branch inventory | "الصنف غير متوفر في هذا الفرع" (Item not available in this branch) | Chef searches with item code or selects from filtered list. |
| Network connection lost | "فشل الاتصال. سيتم إعادة المحاولة تلقائياً" (Connection failed. Retrying automatically) | App retries; if persistent, stores locally and syncs when online. |
| User lacks permission | "ليس لديك صلاحية لتسجيل هذه الحركة" (You don't have permission for this action) | Only Chef or Manager roles can proceed; Owner is notified. |
| Negative or zero quantity entered | "يجب إدخال كمية أكبر من صفر" (Quantity must be greater than zero) | Chef enters valid quantity. |
| Item marked as inactive | "هذا الصنف غير مفعّل" (This item is inactive) | Owner must activate item before use. |

### Priority
**High** - Directly solves the problem of theft and improper quantity registration, ensuring accountability and traceability.

---

## Use Case 2: Receive and Verify Purchase Orders

### Name
استقبال والتحقق من طلبات الشراء
**Receive and Verify Purchase Orders**

### Actor
- **Primary Actor:** Delivery Person / Warehouse Manager (موصل الطلبية)
- **Secondary Actor:** Owner / Chef

### Pre-conditions
1. Delivery person is authenticated in the mobile application.
2. A purchase order has been created and approved by the owner.
3. Expected delivery date has arrived or is today.
4. The delivery person has access to the branch's purchase order list.
5. The supplier has arrived with goods.

### Main Steps
1. Delivery person opens the mobile app and navigates to "Purchase Orders" → "Pending Deliveries".
2. System displays list of purchase orders with status "approved" or "pending_delivery".
3. Delivery person searches for the expected purchase order (by supplier name, order ID, or date).
4. Delivery person taps on the purchase order to view details:
   - Supplier name
   - Expected items and quantities
   - Order date and expected delivery date
   - Total amount
5. Delivery person verifies physical goods match the order:
   - Scans item barcode (if available) or manually selects item.
   - Enters received quantity.
   - Notes any discrepancies (damaged, missing items, etc.).
6. For each item received, system checks:
   - Received quantity matches ordered quantity (within tolerance).
   - Item condition is acceptable.
7. After verifying all items, delivery person:
   - Uploads receipt/invoice image (optional).
   - Adds notes (e.g., "One box damaged, replaced by supplier").
   - Marks order as "delivered".
8. System:
   - Records the delivery with timestamp.
   - Updates branch stock by adding received quantities.
   - Automatically generates stock movements for audit trail.
   - Recalculates stock levels and triggers low-stock alerts if necessary.
9. System sends notifications to Owner and Chef confirming receipt.
10. Delivery person receives confirmation: "تم تحديث المخزون بنجاح" (Stock updated successfully).

### Post-conditions
1. Purchase order status changes from "approved" to "delivered".
2. Branch item stock quantities are updated with received goods.
3. Stock movements are recorded for each item received.
4. Receipt/invoice is stored in the system for audit purposes.
5. Delivery data is included in daily reports.
6. Owner receives summary notification of received order.
7. Any discrepancies are flagged for Owner review.

### Error Cases
| Error Scenario | Error Message | Recovery Action |
|---|---|---|
| Received quantity < 90% of ordered | "الكمية المستقبلة أقل من المتوقع بنسبة كبيرة" (Received quantity significantly less than expected) | Delivery person must confirm discrepancy; Owner is alerted. Contact supplier. |
| Received quantity > 110% of ordered | "تم استقبال كمية أكبر من المطلوب" (Received more than ordered) | Delivery person documents excess; Owner decides to accept or return. |
| Item received is not in purchase order | "هذا الصنف غير موجود في الطلب" (This item is not in the order) | Delivery person confirms with supplier and documents separately. |
| Purchase order not found | "لم يتم العثور على الطلب" (Order not found) | Delivery person searches by supplier or order number; Owner creates emergency entry if needed. |
| Network connection lost during verification | "فشل الاتصال. تم حفظ البيانات محلياً" (Connection lost. Data saved locally) | App syncs automatically when online. |
| Receiving exceeds branch storage capacity | "المخزن امتلأ. الرجاء تفريغ مساحة" (Storage full. Please free up space) | Owner must prioritize usage or transfer stock to second branch. |

### Priority
**High** - Ensures accurate inventory updates, prevents discrepancies with suppliers, and maintains data integrity across branches.

---

## Use Case 3: View and Act on Low Stock Alerts

### Name
عرض والتصرف في تنبيهات نقص المخزون
**View and Act on Low Stock Alerts**

### Actor
- **Primary Actor:** Owner / Manager (صاحب المطعم)
- **Secondary Actor:** Chef, Delivery Person

### Pre-conditions
1. Owner is authenticated in the mobile application.
2. Stock levels for items have been defined with reorder thresholds.
3. A stock movement or consumption has occurred that brings stock below the reorder level.
4. System has generated a low-stock alert.

### Main Steps
1. Owner opens the mobile app and navigates to "Alerts" dashboard.
2. System displays:
   - Count of active (unresolved) low-stock alerts.
   - List of items with status badges:
     - 🔴 Red: Critical (stock < 25% of reorder level)
     - 🟠 Orange: Low (stock < reorder level)
     - 🟡 Yellow: Monitor (stock approaching threshold)
3. Owner can filter alerts by:
   - Branch (فرع)
   - Item category (فئة المادة)
   - Alert severity
   - Date range
4. Owner taps on an alert to view details:
   - Item name and code
   - Current stock quantity
   - Reorder level
   - Last received date
   - Linked suppliers and pricing
5. Owner reviews supplier options:
   - System displays "Compare Suppliers" panel with:
     - Supplier name
     - Price per unit
     - Lead time (days)
     - Previous order history
     - Reliability rating
6. Owner selects preferred supplier and quantity to order.
7. Owner creates purchase order:
   - Confirms item, quantity, supplier, and total cost.
   - Adds notes if needed (e.g., "Urgent - needed for weekend").
   - Submits purchase order (transitions to "pending" status).
8. System:
   - Records the purchase order.
   - Sends order confirmation to selected supplier (email/SMS).
   - Notifies delivery person of incoming order.
9. Owner marks the alert as "actioned" / "ordered":
   - Alert status changes to "in_progress".
   - Alert is hidden from critical list but remains visible in history.
10. After goods are received (via Use Case 2), the alert automatically transitions to "resolved".
11. Owner receives confirmation: "تم إنشاء الطلب بنجاح. سيتم استقبال المواد في تاريخ: 2026-05-07" (Order created successfully. Goods expected on: 2026-05-07).

### Post-conditions
1. Alert status is updated to "in_progress" or "resolved".
2. Purchase order is created and sent to supplier.
3. Delivery person and Owner receive notifications.
4. Alert is tracked and included in daily reports.
5. Once goods arrive and are received, alert transitions to "resolved".
6. Historical alerts are retained for analytics and compliance.
7. If no action is taken on critical alert for 24 hours, escalation notification is sent to Owner.

### Error Cases
| Error Scenario | Error Message | Recovery Action |
|---|---|---|
| No suppliers available for item | "لا توجد موردين متاحين لهذا الصنف" (No suppliers available for this item) | Owner manually adds supplier or uses alternative item. Contact supplier to add them to system. |
| Supplier out of stock | "المورد غير متوفر لديه هذا الصنف حالياً" (Supplier currently out of stock) | Owner selects alternative supplier from list. |
| Budget limit exceeded | "الطلب يتجاوز الميزانية المتاحة" (Order exceeds available budget) | Owner reduces quantity or gets approval to exceed budget. Finance approval workflow. |
| Insufficient permissions | "ليس لديك صلاحية لإنشاء طلبات الشراء" (You lack permission to create purchase orders) | Only Owner or Manager can create POs; Chef is notified instead. |
| Item marked inactive | "الصنف معطّل. تفعيله أولاً" (Item is inactive. Activate it first) | Owner must activate item before ordering. |
| System unable to calculate lead time | "لا يمكن حساب موعد الوصول. يرجى التحديد يدوياً" (Cannot calculate delivery date. Please enter manually) | Owner manually enters expected delivery date. |
| Multiple alerts for same item | "هناك تنبيهات أخرى نشطة لنفس الصنف" (Other active alerts exist for this item) | Owner decides whether to consolidate orders or manage separately. |

### Priority
**High** - Prevents stockouts, ensures smooth operations, reduces downtime, and enables proactive supplier comparison for cost optimization.

---

## Use Case Relationships and Flow

```
Use Case 1: Track Stock Movement
    ↓ (When stock drops below threshold)
    ↓
Use Case 3: View and Act on Low Stock Alerts
    ↓ (Owner creates purchase order)
    ↓
Use Case 2: Receive and Verify Purchase Orders
    ↓ (Stock updated)
    ↓
Back to Use Case 1 (Cycle repeats)
```

---

## Additional Use Case Context

### Supporting Requirements Met by These Use Cases
✅ **Address: سرقة المواد وعدم التسجيل الكميات** (Theft Prevention)
- Use Case 1 creates audit trails for all stock movements.
- Every consumption is tied to a user (Chef) with timestamp, ensuring accountability.

✅ **Address: عدم وجود تنبيه عند نقص المواد** (Low Stock Alerts)
- Use Case 3 provides real-time alerts with visual severity indicators.
- Enables proactive ordering before stockouts occur.

✅ **Address: عدم معرفة الموردين الأرخص** (Supplier Comparison)
- Use Case 3 displays supplier pricing comparison in alert details.
- Facilitates cost-effective purchasing decisions.

✅ **Support for Multiple Roles:**
- Chef: Records consumption (Use Case 1)
- Delivery Person: Verifies receipts (Use Case 2)
- Owner: Creates orders and monitors alerts (Use Case 3)

✅ **Support for Multiple Branches:**
- All use cases include branch selection and filtering.
- Stock levels are tracked per branch independently.

✅ **Daily Reporting:**
- All transactions are logged for daily report generation.

---

## Actor Capabilities Summary

| Role | Use Case 1 | Use Case 2 | Use Case 3 |
|------|-----------|-----------|-----------|
| Chef (الطباخ) | ✅ Can record consumption | ❌ View only | ❌ Notified only |
| Delivery Person (موصل الطلبية) | ❌ View only | ✅ Can verify and receive | ❌ Notified only |
| Owner (صاحب المطعم) | ✅ Full access | ✅ Can review/override | ✅ Full access |

