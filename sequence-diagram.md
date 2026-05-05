# Sequence Diagram - Track Stock Movement

```mermaid
sequenceDiagram
    autonumber
    participant Chef as الطباخ
    participant MobileApp as تطبيق الموبايل
    participant API as واجهة الـ API
    participant InventoryService as خدمة الجرد
    participant Database as قاعدة البيانات
    participant AlertService as خدمة التنبيهات

    Chef->>MobileApp: يفتح شاشة حركة المخزون
    MobileApp->>API: طلب قائمة الأصناف المتاحة
    API->>Database: استعلام عن أصناف الفرع ومستويات المخزون
    Database-->>API: يعيد بيانات الأصناف
    API-->>MobileApp: يعرض قائمة الأصناف
    Chef->>MobileApp: يحدد الصنف ويدخل كمية الاستخدام ونوع الحركة
    MobileApp->>API: يرسل طلب تسجيل حركة مخزون
    API->>InventoryService: يتحقق من الكمية والصلاحيات
    InventoryService->>Database: يقرأ الكمية الحالية للصنف
    Database-->>InventoryService: يعيد الكمية الحالية
    alt الكمية صالحة
        InventoryService->>Database: يسجل حركة المخزون ويحدث الكمية
        Database-->>InventoryService: تأكيد التسجيل
        InventoryService->>AlertService: يتحقق إذا انخفض المخزون تحت الحد
        alt مستوى المخزون أقل من مستوى إعادة الطلب
            AlertService->>Database: يسجل تنبيه نقص مخزون
            Database-->>AlertService: تأكيد تسجيل التنبيه
        end
        InventoryService-->>API: يرجع نجاح العملية
        API-->>MobileApp: يعرض رسالة نجاح
        MobileApp-->>Chef: "تم تسجيل الحركة بنجاح"
    else الكمية غير صالحة
        InventoryService-->>API: يرجع خطأ الكمية
        API-->>MobileApp: يعرض رسالة خطأ
        MobileApp-->>Chef: "الكمية المدخلة أكثر من المتاح"
    end
```