# API Endpoints - نظام إدارة مخزون المطعم

## ملاحظة عامة
جميع واجهات الـ API تعتمد على مصادقة JWT أو جلسة ثابتة بعد تسجيل الدخول. يتم إرسال التوكن في رأس الطلب `Authorization: Bearer <token>`.

---

## 1. Authentication

### 1.1 تسجيل الدخول
- Path: `/api/auth/login`
- Method: `POST`
- Request Body:
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- Response:
  ```json
  {
    "token": "<jwt_token>",
    "user": {
      "user_id": 1,
      "name": "أحمد",
      "email": "user@example.com",
      "role": "owner",
      "branch_id": 1
    }
  }
  ```
- Authorization: `None`

### 1.2 تسجيل الخروج
- Path: `/api/auth/logout`
- Method: `POST`
- Request Body: `None`
- Response:
  ```json
  {
    "message": "Logged out successfully"
  }
  ```
- Authorization: `Bearer token`

---

## 2. Branches

### 2.1 قائمة الفروع
- Path: `/api/branches`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  [{
    "branch_id": 1,
    "name": "فرع المدينة",
    "address": "شارع الملك",
    "phone": "0123456789",
    "is_active": true
  }]
  ```
- Authorization: `owner`

### 2.2 فرع محدد
- Path: `/api/branches/{branch_id}`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  {
    "branch_id": 1,
    "name": "فرع المدينة",
    "address": "شارع الملك",
    "phone": "0123456789",
    "is_active": true
  }
  ```
- Authorization: `owner`

### 2.3 إنشاء فرع
- Path: `/api/branches`
- Method: `POST`
- Request Body:
  ```json
  {
    "name": "فرع المدينة",
    "address": "شارع الملك",
    "phone": "0123456789",
    "is_active": true
  }
  ```
- Response:
  ```json
  {
    "branch_id": 2,
    "name": "فرع المدينة",
    "address": "شارع الملك",
    "phone": "0123456789",
    "is_active": true
  }
  ```
- Authorization: `owner`

### 2.4 تحديث فرع
- Path: `/api/branches/{branch_id}`
- Method: `PUT`
- Request Body:
  ```json
  {
    "name": "فرع المدينة",
    "address": "شارع الملك",
    "phone": "0123456789",
    "is_active": true
  }
  ```
- Response:
  ```json
  {
    "branch_id": 1,
    "name": "فرع المدينة",
    "address": "شارع الملك",
    "phone": "0123456789",
    "is_active": true
  }
  ```
- Authorization: `owner`

---

## 3. Users

### 3.1 قائمة المستخدمين
- Path: `/api/users`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  [{
    "user_id": 1,
    "name": "أحمد",
    "email": "user@example.com",
    "role": "owner",
    "branch_id": 1,
    "is_active": true
  }]
  ```
- Authorization: `owner`

### 3.2 مستخدم محدد
- Path: `/api/users/{user_id}`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  {
    "user_id": 1,
    "name": "أحمد",
    "email": "user@example.com",
    "role": "owner",
    "branch_id": 1,
    "is_active": true
  }
  ```
- Authorization: `owner`

### 3.3 إنشاء مستخدم
- Path: `/api/users`
- Method: `POST`
- Request Body:
  ```json
  {
    "name": "محمد",
    "email": "mohamed@example.com",
    "password": "password123",
    "role_id": 2,
    "branch_id": 1,
    "phone": "0123456789"
  }
  ```
- Response:
  ```json
  {
    "user_id": 3,
    "name": "محمد",
    "email": "mohamed@example.com",
    "role_id": 2,
    "branch_id": 1,
    "is_active": true
  }
  ```
- Authorization: `owner`

### 3.4 تحديث مستخدم
- Path: `/api/users/{user_id}`
- Method: `PUT`
- Request Body:
  ```json
  {
    "name": "محمد",
    "role_id": 2,
    "branch_id": 1,
    "phone": "0123456789",
    "is_active": true
  }
  ```
- Response:
  ```json
  {
    "user_id": 3,
    "name": "محمد",
    "role_id": 2,
    "branch_id": 1,
    "is_active": true
  }
  ```
- Authorization: `owner`

### 3.5 تغيير كلمة المرور
- Path: `/api/users/{user_id}/password`
- Method: `PUT`
- Request Body:
  ```json
  {
    "old_password": "oldpass",
    "new_password": "newpass123"
  }
  ```
- Response:
  ```json
  {
    "message": "Password updated successfully"
  }
  ```
- Authorization: `owner` أو `self`

---

## 4. Items and Categories

### 4.1 قائمة الأصناف
- Path: `/api/items`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  [{
    "item_id": 1,
    "code": "ING-001",
    "name": "دجاج مجمد",
    "category_id": 1,
    "unit_of_measure": "كيلو",
    "default_reorder_level": 5,
    "default_reorder_quantity": 20,
    "is_active": true
  }]
  ```
- Authorization: `owner`, `chef`

### 4.2 إنشاء صنف
- Path: `/api/items`
- Method: `POST`
- Request Body:
  ```json
  {
    "code": "ING-001",
    "name": "دجاج مجمد",
    "category_id": 1,
    "unit_of_measure": "كيلو",
    "default_reorder_level": 5,
    "default_reorder_quantity": 20
  }
  ```
- Response:
  ```json
  {
    "item_id": 1,
    "code": "ING-001",
    "name": "دجاج مجمد",
    "category_id": 1
  }
  ```
- Authorization: `owner`

### 4.3 تحديث صنف
- Path: `/api/items/{item_id}`
- Method: `PUT`
- Request Body:
  ```json
  {
    "name": "دجاج مجمد",
    "category_id": 1,
    "unit_of_measure": "كيلو",
    "default_reorder_level": 5,
    "default_reorder_quantity": 20,
    "is_active": true
  }
  ```
- Response:
  ```json
  {
    "item_id": 1,
    "name": "دجاج مجمد",
    "category_id": 1,
    "is_active": true
  }
  ```
- Authorization: `owner`

### 4.4 قائمة الفئات
- Path: `/api/categories`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  [{
    "category_id": 1,
    "name": "لحوم",
    "description": "مواد لحمية"
  }]
  ```
- Authorization: `owner`, `chef`

### 4.5 إنشاء فئة
- Path: `/api/categories`
- Method: `POST`
- Request Body:
  ```json
  {
    "name": "لحوم",
    "description": "مواد لحمية"
  }
  ```
- Response:
  ```json
  {
    "category_id": 1,
    "name": "لحوم"
  }
  ```
- Authorization: `owner`

---

## 5. Inventory Stock

### 5.1 حالة مخزون فرع
- Path: `/api/branches/{branch_id}/stocks`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  [{
    "branch_item_stock_id": 1,
    "item_id": 1,
    "item_name": "دجاج مجمد",
    "quantity_on_hand": 12.5,
    "reorder_level": 5,
    "reorder_quantity": 20
  }]
  ```
- Authorization: `owner`, `chef`

### 5.2 تحديث مستوى إعادة الطلب أو كمية المخزون
- Path: `/api/branches/{branch_id}/stocks/{item_id}`
- Method: `PUT`
- Request Body:
  ```json
  {
    "quantity_on_hand": 11.2,
    "reorder_level": 5,
    "reorder_quantity": 20
  }
  ```
- Response:
  ```json
  {
    "branch_item_stock_id": 1,
    "branch_id": 1,
    "item_id": 1,
    "quantity_on_hand": 11.2,
    "reorder_level": 5,
    "reorder_quantity": 20
  }
  ```
- Authorization: `owner`, `chef`

### 5.3 حركة مخزون جديدة
- Path: `/api/stock-movements`
- Method: `POST`
- Request Body:
  ```json
  {
    "branch_id": 1,
    "item_id": 1,
    "movement_type": "consumption",
    "quantity": 2.5,
    "reference_type": "recipe_use",
    "reference_id": 101,
    "notes": "استخدام لدجاج المشوي"
  }
  ```
- Response:
  ```json
  {
    "stock_movement_id": 1,
    "branch_id": 1,
    "item_id": 1,
    "movement_type": "consumption",
    "quantity": 2.5,
    "movement_date": "2026-05-05T12:00:00Z"
  }
  ```
- Authorization: `owner`, `chef`

### 5.4 قائمة حركات المخزون
- Path: `/api/stock-movements?branch_id=1&item_id=1`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  [{
    "stock_movement_id": 1,
    "branch_id": 1,
    "item_id": 1,
    "movement_type": "purchase",
    "quantity": 20,
    "movement_date": "2026-05-05T09:00:00Z",
    "created_by": 2
  }]
  ```
- Authorization: `owner`, `chef`

---

## 6. Suppliers and Pricing

### 6.1 قائمة الموردين
- Path: `/api/suppliers`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  [{
    "supplier_id": 1,
    "name": "المورد السريع",
    "phone": "0123456789",
    "email": "supplier@example.com",
    "is_active": true
  }]
  ```
- Authorization: `owner`, `chef`

### 6.2 إنشاء مورد
- Path: `/api/suppliers`
- Method: `POST`
- Request Body:
  ```json
  {
    "name": "المورد السريع",
    "contact_person": "عمر",
    "phone": "0123456789",
    "email": "supplier@example.com",
    "address": "شارع الصناعات"
  }
  ```
- Response:
  ```json
  {
    "supplier_id": 1,
    "name": "المورد السريع"
  }
  ```
- Authorization: `owner`

### 6.3 إضافة سعر صنف لمورد
- Path: `/api/suppliers/{supplier_id}/items`
- Method: `POST`
- Request Body:
  ```json
  {
    "item_id": 1,
    "purchase_unit": "كيلو",
    "price": 15.50,
    "currency": "SAR",
    "minimum_order_quantity": 5,
    "lead_time_days": 2
  }
  ```
- Response:
  ```json
  {
    "supplier_item_id": 1,
    "supplier_id": 1,
    "item_id": 1,
    "price": 15.50
  }
  ```
- Authorization: `owner`

### 6.4 مقارنة الموردين لمنتج
- Path: `/api/items/{item_id}/suppliers`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  [{
    "supplier_item_id": 1,
    "supplier_id": 1,
    "supplier_name": "المورد السريع",
    "price": 15.50,
    "currency": "SAR",
    "lead_time_days": 2
  }]
  ```
- Authorization: `owner`, `chef`

---

## 7. Purchase Orders

### 7.1 إنشاء طلب شراء
- Path: `/api/purchase-orders`
- Method: `POST`
- Request Body:
  ```json
  {
    "branch_id": 1,
    "supplier_id": 1,
    "created_by": 1,
    "order_date": "2026-05-05",
    "expected_delivery_date": "2026-05-07",
    "items": [
      {
        "item_id": 1,
        "quantity": 20,
        "unit_cost": 15.50,
        "notes": "طلب رئيسي"
      }
    ]
  }
  ```
- Response:
  ```json
  {
    "purchase_order_id": 1,
    "status": "pending",
    "total_amount": 310.00
  }
  ```
- Authorization: `owner`, `chef`

### 7.2 استعراض طلبات الشراء
- Path: `/api/purchase-orders?branch_id=1&status=pending`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  [{
    "purchase_order_id": 1,
    "branch_id": 1,
    "supplier_id": 1,
    "status": "pending",
    "order_date": "2026-05-05",
    "total_amount": 310.00
  }]
  ```
- Authorization: `owner`, `chef`, `delivery`

### 7.3 تفاصيل طلب شراء
- Path: `/api/purchase-orders/{purchase_order_id}`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  {
    "purchase_order_id": 1,
    "branch_id": 1,
    "supplier_id": 1,
    "status": "pending",
    "items": [
      {
        "item_id": 1,
        "quantity": 20,
        "unit_cost": 15.50,
        "total_cost": 310.00
      }
    ]
  }
  ```
- Authorization: `owner`, `chef`, `delivery`

### 7.4 اعتماد طلب الشراء
- Path: `/api/purchase-orders/{purchase_order_id}/approve`
- Method: `POST`
- Request Body:
  ```json
  {
    "approved_by": 1
  }
  ```
- Response:
  ```json
  {
    "purchase_order_id": 1,
    "status": "approved"
  }
  ```
- Authorization: `owner`

### 7.5 تحديث حالة الطلب
- Path: `/api/purchase-orders/{purchase_order_id}/status`
- Method: `PUT`
- Request Body:
  ```json
  {
    "status": "delivered"
  }
  ```
- Response:
  ```json
  {
    "purchase_order_id": 1,
    "status": "delivered"
  }
  ```
- Authorization: `owner`, `delivery`

---

## 8. Alerts

### 8.1 قائمة التنبيهات
- Path: `/api/alerts`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  [{
    "alert_id": 1,
    "branch_id": 1,
    "item_id": 1,
    "alert_type": "low_stock",
    "threshold": 5,
    "current_quantity": 3,
    "status": "new",
    "triggered_at": "2026-05-05T12:00:00Z"
  }]
  ```
- Authorization: `owner`, `chef`

### 8.2 تحويل تنبيه إلى محلول
- Path: `/api/alerts/{alert_id}/resolve`
- Method: `POST`
- Request Body:
  ```json
  {
    "resolved_at": "2026-05-05T13:00:00Z",
    "notes": "تم طلب مواد جديدة"
  }
  ```
- Response:
  ```json
  {
    "alert_id": 1,
    "status": "resolved"
  }
  ```
- Authorization: `owner`, `chef`

---

## 9. Daily Reports

### 9.1 إنشاء تقرير يومي
- Path: `/api/daily-reports`
- Method: `POST`
- Request Body:
  ```json
  {
    "branch_id": 1,
    "report_date": "2026-05-05",
    "generated_by": 1,
    "total_received": 310.00,
    "total_consumed": 150.00,
    "total_adjustments": 0,
    "low_stock_count": 3
  }
  ```
- Response:
  ```json
  {
    "report_id": 1,
    "branch_id": 1,
    "report_date": "2026-05-05"
  }
  ```
- Authorization: `owner`, `chef`

### 9.2 استعراض التقارير اليومية
- Path: `/api/daily-reports?branch_id=1&date=2026-05-05`
- Method: `GET`
- Request Body: `None`
- Response:
  ```json
  [{
    "report_id": 1,
    "branch_id": 1,
    "report_date": "2026-05-05",
    "total_received": 310.00,
    "total_consumed": 150.00,
    "low_stock_count": 3
  }]
  ```
- Authorization: `owner`, `chef`

---

## 10. Authorization Summary
- `owner`: وصول كامل لجميع الموارد والإدارة.
- `chef`: يمكنه استعراض وتحديث مخزون الفروع، إضافة حركات المخزون، استعراض الموردين والطلبات، عرض التقارير والتنبيهات.
- `delivery`: يمكنه استعراض الطلبات، تحديث حالة الشحن أو التسليم، وعرض التقارير البسيطة المتعلقة بالطلبات.
