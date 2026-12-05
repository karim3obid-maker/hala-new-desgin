# COD HERO

منصة تجارة إلكترونية عربية RTL لإدارة الطلبات والمخزون والشحن والتحصيل، مع صفحة تعريفية ومدونة ومعاينات المتجر وتسجيل الدخول. التطبيق الحالي مبني بـ React + Vite + HeroUI + Tailwind داخل [`dashboard-heroui/`](dashboard-heroui/README.md).

الهوية الحالية: الأحمر والكريمي والفحمي، شعار COD HERO الأصلي، خط IBM Plex Sans Arabic للعربية وMontserrat للإنجليزية. الصور والشخصيات والخطوط محلية داخل المشروع.

## التشغيل

يتطلب Node.js 20.19+ أو 22.12+ وpnpm.

```sh
cd dashboard-heroui
pnpm install --frozen-lockfile
pnpm dev
```

افتح [الصفحة الرئيسية](http://127.0.0.1:4181/#/home) أو [لوحة التاجر](http://127.0.0.1:4181/#/). يستخدم التطبيق HashRouter لتوافق المسارات مع الاستضافة الثابتة.

## البناء

```sh
cd dashboard-heroui
pnpm build
pnpm preview
```

ناتج البناء في `dashboard-heroui/dist/`. يمكن استخدام npm أيضًا كما يوضح دليل التطبيق.

## تصدير HTML مستقل

```sh
cd dashboard-heroui
pnpm export:html
node scripts/export-standalone.mjs --home
```

التصدير يضم الخطوط والصور داخل HTML. ملفات `hala-dashboard.html` و`hala-dashboard-heroui.html` و`hala-home.html` في الجذر أسماء تاريخية للتوافق وتعرض الهوية الحالية.

## بنية المشروع

- `dashboard-heroui/src/`: التطبيق الحالي والصفحات والمكونات والبيانات والأصول.
- `dashboard-heroui/public/`: الأصول العامة.
- `dashboard-heroui/DESIGN.md`: نظام التصميم الحالي.
- `dashboard-heroui/PRODUCT.md`: الوظائف وحدود المعاينة.
- `dashboard-heroui/src/assets/brand/` و`src/assets/mascot/`: أصول الهوية والشخصية مع ملفات المصدر والبرومبتات `PROVENANCE.json`.
- `DESIGN_LOCK.md` و`AGENTS.md`: قواعد التصميم والتطوير.
- `dashboard/` و`design-system/archive/`: مراجع ومصادر تاريخية محفوظة؛ التطوير الحالي داخل `dashboard-heroui/`.

## حدود النسخة الحالية

هذه واجهة ومعاينة محلية؛ لا يوجد API إنتاجي متصل. النماذج لا تنفذ تسجيل حسابات أو مدفوعات أو شحنات فعلية. البيانات التوضيحية والصور المولدة لا تثبت نتائج تشغيل أو منشآت حقيقية. تُحفظ إعدادات وبيانات بعض المعاينات محليًا حسب الميزة.

ملفات الاعتماديات ونتائج البناء والأسرار المحلية مستبعدة من Git. صور مراجعة التصميم المؤقتة مستبعدة أيضًا، مع حفظ مصدر التطبيق والأصول والتوثيق والنسخ التاريخية.
