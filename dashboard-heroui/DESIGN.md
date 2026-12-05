---
name: COD HERO
description: "لكل تاجر بطل — compact RTL commerce operations with a warm public identity"
colors:
  primary: "#D7393A"
  primary-ink: "#B52D30"
  cream: "#F3EEE8"
  charcoal: "#1F1B1A"
  surface: "#FFFFFF"
  field: "#FAF7F3"
  muted: "#6C625D"
  border: "#E3DAD3"
  accent-soft: "#FBE9E7"
  auth-field: "#FAF8F5"
  auth-field-border: "#D8CDC3"
  dark-background: "#151211"
  dark-surface: "#1F1B1A"
  dark-secondary: "#292321"
  dark-border: "#4B403B"
  dark-muted: "#BEB2A9"
  workspace-muted: "#C5B9B1"
  workspace-line: "#49403B"
  workspace-hover: "#342D2A"
  workspace-copy: "#E2D8D1"
  workspace-panel: "#2B2522"
  workspace-field-border: "#61534B"
  workspace-accent-soft: "#44302D"
  workspace-accent-ink: "#FFAAA4"
  workspace-scrollbar: "#776B63"
  merchant-red-hover: "#BD2E30"
  wallet-muted-red: "#A66060"
  wallet-warm-gray: "#81736B"
  wallet-dark-muted-red: "#D18C87"
  wallet-dark-warm-gray: "#AFA099"
typography:
  body:
    fontFamily: "IBM Plex Sans Arabic, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
  title:
    fontFamily: "IBM Plex Sans Arabic, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.4
  label:
    fontFamily: "IBM Plex Sans Arabic, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
  latin:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  field: "8px"
  navigation: "6px"
  filter: "10px"
  section: "12px"
spacing:
  small: "8px"
  field-inline: "10px"
  content-inline: "20px"
  section-gap: "18px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
  input-filter:
    backgroundColor: "{colors.field}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.field}"
    height: "34px"
  navigation-current:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.navigation}"
  auth-input:
    backgroundColor: "{colors.auth-field}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.field}"
    height: "46px"
  auth-submit:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.field}"
    height: "46px"
  section-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.section}"
---

# COD HERO — Current design authority · 28 November 2026

## Merchant system extension · 3 December 2026

The approved dashboard palette now applies across the merchant workspace: orders and drafts, shipments, catalog, wallet, integrations, imports, affiliate, settings, help and supporting tools. `src/styles/22-system-brand.css` loads after the mascot layer and is the final merchant presentation layer. It overrides the historical semantic rainbow described below: red indicates actions and attention, charcoal/cream indicate ordinary and completed states. Status labels and distinct symbols preserve meaning without relying on color.

Shared `Icon` colors resolve through merchant-scoped tokens. Merchant chart rendering uses red, foreground and neutral tones; wallet expense categories add muted red and warm gray. Public surfaces retain their existing tokens. Product imagery, option swatches, country flags and third-party platform marks retain their original colors. Dark mode uses the same hierarchy with readable light red ink. Shared cards, tabs, form alerts and tracking steps follow the compact dashboard vocabulary.

Validation: production build passed; rendered orders, shipments, products, wallet, settings, affiliate, integrations (including its setup dialog), imports and marketing fund were reviewed in desktop views. The new-order form was checked at 390px in dark mode without horizontal page overflow.

## Overview

The user's supplied COD HERO identity replaces Hala Kommers across the current application: shared shell, public home, blog, authentication, merchant tools, and platform branding in storefront previews and exports. The approved compact HeroUI layout of 23 October remains the operational baseline. The tagline is **لكل تاجر بطل**. This is an explicitly selected identity; future work should extend it without reopening concept selection.

**Current authority rule.** This preface supersedes all older identity, palette, logo, and English-font instructions below, including the earlier merchant-only color update and its public-page exception. The complete earlier document is retained as historical and functional context. Its route behavior, data meanings and density rules remain useful where current code agrees; its Hala visual rules are not current design authority.

Implementation: [brand identity](src/styles/19-cod-hero-brand.css), [merchant theme](src/styles/19-cod-hero-theme.css), [ordered imports](src/styles.css), and shared components under `src/components/`. Merchant theme loads before full-brand styling; preserve that cascade. The scoped [merchant workspace](src/styles/20-merchant-workspace.css) and [authentication](src/styles/20-auth.css) overrides follow the brand layer. [Mascot styling](src/styles/21-brand-mascot.css) loads last and is scoped to the public character. Product facts and preview limits are in [PRODUCT.md](PRODUCT.md).

## Colors

Primary red marks actions, selection and brand accents. Cream is the light canvas; charcoal is primary text and the public hero/final-section ground. White cards and warm fields retain readable operational grouping. The frontmatter records final full-brand light primitives; semantic status colors continue to communicate success, danger, information and waiting separately from brand red.

Merchant dark mode uses the warm background, surfaces, borders and muted text above. It keeps cream text, red actions and light red interactive ink. Exact scoped state values live in the two final CSS files; selector specificity can override the general primitives. The legacy `--purple` variable is a compatibility alias for the red identity, never permission to reintroduce purple.

Light remains the initial mode. Dark is a manual choice during the current visit, with reduced-motion preferences respected.

## Typography

Arabic uses local IBM Plex Sans Arabic (400/500/600); English uses local Montserrat. The body stack places Montserrat first with IBM Arabic fallback. Preserve RTL, Arabic shaping, compact labels and tabular numeric treatments. Keep amounts, identifiers and dates directionally isolated with `bdi` where required. The supplied wordmark is artwork, never a recreation in either font.

## Layout

**Operate and persuade rule.** Merchant pages retain compact controls, dense useful tables, shared right sidebar/header and responsive drawers. The public homepage uses a charcoal hero, cream sections, red actions and more generous editorial spacing. Do not spread public hero sizing into merchant workflows.

Merchant content has an existing maximum width (1760px), desktop inline padding (20px), section rhythm (18px), four-column metric groups and two columns on mobile. At the established mobile breakpoint (760px), sidebar becomes drawer and controls reflow; filter heights increase from 34px to 40px. Preserve route-specific adaptations and horizontal table access.

### Public platform introduction — 28 November 2026

In `HomePage.jsx`, `#platform` keeps its original descriptive copy and login link on the right and adds a charcoal semantic diagram on the left, titled **من الطلب إلى التحصيل.** The ordered list describes four existing service stages: order confirmation, stock preparation, shipping/follow-up, and collection/settlement. Cream text, restrained red icon tiles, connecting rules and the supplied bolt express the brand without a dashboard screenshot, invented metrics or new animation.

The final platform block in `19-cod-hero-brand.css` defines equal desktop columns with a 64px gap, reduced to 30px at 1000px and below. At 760px and below, the section stacks in one column with a 27px gap. The diagram keeps 16px corners and uses semantic `figure`, `ol` and `figcaption` elements. This is a public-section pattern; it does not change merchant data surfaces.

## Homepage brand palette — 28 November 2026

The merchant homepage (`.dashboard-home`) uses red and charcoal for all metric icons, donut segments, reason bars and product figures. Icons keep their distinct shapes and the original Arabic state labels; values and percentages are unchanged. Confirmation and shipping charts use brand red, cancellation uses foreground charcoal (cream in dark mode), and reason bars alternate the same two colors. Product thumbnails are displayed in grayscale. Other operational pages retain their semantic status palettes; the shared charts apply the brand palette only inside the homepage wrapper.

## Merchant navigation reduction — 28 November 2026

At the user's request, the dashboard no longer renders the illustrative “مهام اليوم” section. The shared desktop sidebar, collapsed navigation and mobile drawer omit “الأسعار والخدمات”, “الحاسبة”, “عروض كود هيرو” and “كود هيرو لاند”. Account tools now begin at Settings. Existing route definitions, stored content and business data remain compatible; this is a removal from the displayed dashboard and navigation.

## Merchant UI refresh — 28 November 2026

The user requested a visibly different UI and selected the bolder direction with larger charcoal regions and clearer red. `src/styles/20-merchant-workspace.css` loads after both identity files and is the current merchant presentation authority. It changes presentation while keeping the existing route, data, controls and compact RTL workflow.

The right sidebar and solid 58px toolbar use charcoal `#1F1B1A`, cream text, and a red current navigation item. The original white transparent wordmark (`src/assets/brand/cod-hero-english-dark.png`) appears directly on charcoal navigation and dark surfaces, without a cream plate. The dark-letter original remains on light surfaces. Sidebar collapse and the mobile drawer remain available, with visible keyboard focus and readable account controls. Desktop page titles are 24px in a 70px heading row, dropping to 22px on mobile.

The dashboard's task area is a single charcoal workspace with four direct task links on wide screens and two columns at 1150px and below. It preserves each existing destination and the explicit illustrative-count label. Summary groups use plain headings followed by one ruled data surface; the old tinted outer frames are removed. Cards use a 12px radius, a fine border and no shadow, filters use 10px, and navigation/actions use 6px. Order tabs use a red underline and retain their counts and interactions. Charts, status colors, source values, fonts and restricted motion remain unchanged. On mobile, tables scroll inside their own containers and the task links remain touch accessible. Public home, authentication and customer storefront styling do not inherit these merchant overrides.

### Authentication refresh — 28 November 2026

The user requested a different authentication UI with the same data. [AuthPage](src/pages/AuthPage.jsx) and [20-auth.css](src/styles/20-auth.css) now use a centered white form on the cream page, with the supplied logo in a simple header (148px desktop, 120px mobile). The login form is at most 520px wide and registration at most 680px; desktop panel padding is 28px 32px 24px with 16px corners. Route links form understated underline tabs, with a red active rule. Warm fields and the red submit action are 46px high. Inputs retain labels, visible red focus outlines and password-visibility controls.

A compact charcoal story panel sits below the form, with illustrative packing photography beside cream text. At 760px and below, registration fields stack, panel corners become 14px, and only the story image is hidden; its text remains visible. Mobile inputs use 16px text without changing control height. This centered flow supersedes earlier split-screen authentication compositions and does not change merchant or storefront layouts.

Login retains email and password. Registration retains full name, email, phone, country, business name, password and confirmation. Native required/email validation, confirmation matching, field autocomplete and visibility toggles remain. Submission and password recovery expose honest local-preview notices; no account is created, credentials sent or data persisted. Captures are recorded under `.impeccable/review/auth-*.png`.

## Elevation & Depth

Use warm tonal layers, fine boundaries and the existing restrained card shadow (`0 3px 16px #3F121306`). Avoid decorative depth on operational information. Existing overlay shadows remain appropriate for menus and dialogs. Metrics use the shared `AnimatedNumber` entrance count (400ms); reduced motion shows final values immediately. Do not add looping or card movement to merchant UI. The explicitly requested public journey mascot below is the scoped motion exception.

## Shapes

Reuse the incumbent shape vocabulary: softly curved fields, selected navigation, filter bars and section cards defined above. The public offer banner uses its existing larger container. The red bolt is a brand signature, not a repeating decoration around every card.

## Components

- **Logo:** use shared `BrandLogo` with [the supplied transparent wordmark](src/assets/brand/cod-hero-english-light.png), preserving the original 472:102 aspect ratio. Standard shell/drawer width is 148px; mobile public width is 120px. Dark surfaces use the cream holding shape; collapsed navigation uses the bolt. Keep accessible naming. Invoice and map branding reuse the same artwork.
- **Navigation and controls:** reuse `AdminLayout`, sidebar, header, shared Gravity `Icon`/`IconButton`, HeroUI controls and `AppModal`. Preserve active states, keyboard focus, disabled states and clear icon-button names. Status needs text as well as color.
- **Data surfaces:** preserve compact filters, section cards, metric rows and meaningful empty/unavailable states. Brand changes must not alter recorded values or table semantics.
- **Brand mascot:** [BrandMascot](src/components/ui/BrandMascot.jsx) uses transparent PNG artwork generated from the user's COD HERO character sheet: a red helmet with white bolt, black/red outfit and friendly courier silhouette. The current parcel artwork is `src/assets/mascot/cod-hero-parcel-happy.png`: the user-requested laughing edit has curved smiling eyes, an open mouth and a slightly lowered red mask, preserving costume, parcel and pose. The original `cod-hero-parcel.png` is retained unused; layout, placement and motion are unchanged. At the user’s latest correction, the original `cod-hero-team.jpg` figure and caption are restored in the homepage hero, retaining its existing 545px desktop minimum height. The animated parcel pose sits lower in `#journey`, after services, beside the existing four steps; the compact laptop pose remains static above the platform diagram. The journey uses desktop columns of 1.25fr/1fr with a 55px gap and two-column steps; tablet columns become 1.2fr/1fr with a 30px gap. At 760px and below, steps precede the mascot in a single column with a 30px gap. Caption and play/pause controls use dark ink on the cream journey surface. Exact prompts, source image origins and processing are recorded in [PROVENANCE.json](src/assets/mascot/PROVENANCE.json). These are 3D-rendered raster illustrations animated with CSS and perspective, not a rigged 3D mesh or WebGL scene.
- **Mascot motion:** only the parcel character in the journey has a 5s ease-in-out loop, rising by at most 9px and rotating between −1° and +1°. A visible play/pause button controls it. `IntersectionObserver` and document visibility stop motion offscreen or in a hidden tab. Pointer tilt spans 12° around Y and 8° around X (±6°/±4°); it is disabled for touch, pause and reduced motion. Reduced motion defaults to a static character; the explicit play button can opt into the loop while perspective remains disabled. The laptop pose never animates. Parcel character image height is 475px desktop, 420px tablet and 335px mobile; compact image height is 160px desktop and 145px mobile. The separately authorized faint lightning backdrop below shares this control; do not extend these exceptions to other content or merchant cards.
- **Subtle lightning backdrops:** the user requested a faint animated bolt behind the original hero photo/text and behind the lower parcel mascot. Both use decorative `BrandBolt` layers hidden from assistive technology with pointer events disabled. The hero bolt plays one 4s entrance (opacity .03 → .16 → .10, settling after a 24px vertical arrival); it never loops and is static under reduced motion. The parcel backdrop combines a faint red radial tint with a 6s bolt cycle (opacity .07–.17 and 10px vertical travel). Its loop follows the existing mascot `data-moving` state, including pause, offscreen/document visibility and explicit reduced-motion opt-in. The compact laptop has no lightning effect. Keep these layers behind content and preserve legibility; the restored hero photo and lower journey composition remain unchanged.
- **Public imagery:** local `src/assets/brand/cod-hero-packing.jpg`, `cod-hero-team.jpg` and `cod-hero-delivery.jpg` are generated illustrations of operations, not evidence of actual facilities, personnel or delivery performance. The user removed the dashboard screenshot from the public platform introduction on 28 November 2026; a semantic order-flow diagram now fills the adjacent area. Preserve truthful surrounding copy.

## Do's and Don'ts

- Do apply COD HERO consistently to user-facing platform names, artwork and exports.
- Do preserve routes, storage compatibility, recorded SKUs, business data, RTL and operational density.
- Do keep customer-authored storefront content and configurable customer branding meaningful.
- Don't invent a production domain, backend integration, financial action or verified service claim.
- Don't redraw the exact supplied wordmark or restore historical Hala/purple/orange branding.
- Don't edit archived release snapshots; they document the prior approval.

---

<details>
<summary>Historical design and functional record — superseded visual identity</summary>

# Hala Kommers — نظام التصميم الدائم 2.1

## الشعار الأصلي COD HERO — 28 نوفمبر 2026

يستخدم `BrandLogo` ملف المستخدم الشفاف الأصلي `src/assets/brand/cod-hero-english-light.png` بدل كتابة الاسم بخط بديل. يحافظ على نسبة 472:102، بعرض 148px داخل القائمة ودرج الهاتف، وبعرض 120px في هيدر الموبايل. في الوضع الداكن يظهر على أرضية كريمية صغيرة لحفظ وضوح النص الفحمي والبرق الأحمر دون تغيير ألوان الصورة. القائمة المصغرة تستخدم رمز البرق وحده، مع اسم وصول واضح. كل مواضع المكوّن المشترك تستخدم نفس الأصل.

## ألوان لوحة التاجر COD HERO — 28 نوفمبر 2026

بطلب المستخدم تُستخدم ألوان المرجع المرفق في لوحة التاجر: الأحمر `#D7393A` للأزرار والإجراءات، الأوف وايت `#F3EEE8` لخلفية الموقع، والفحمي `#1F1B1A` للنصوص ولأسطح الوضع الداكن. الأسطح الفاتحة بيضاء، والتحديد أحمر خفيف `#FAE8E5` مع نص أحمر أغمق `#B92B2D` للحفاظ على التباين. في الداكن الخلفية `#151211` والبطاقات `#1F1B1A` والنص `#F3EEE8`، مع نص تفاعلي `#FFAAA4`. هذا التحديث يحل محل ألوان لوحة التاجر البنفسجية والمحايدة السابقة فقط؛ تبقى ألوان الحالات الدلالية، IBM وRTL والكثافة والتخطيط والشعار الحالي والبيانات كما هي. الفاتح هو الافتراضي. صفحات هلا العامة ومتاجر العملاء تحتفظ بألوانها الخاصة.

التنفيذ: `src/styles/19-cod-hero-theme.css` بعد ملفات الستايل الحالية؛ المتغير `--purple` اسم توافق قديم يتبع الأحمر الآن. القيم الجاهزة القديمة لدرجات البنفسجي داخل صفحات اللوحة تتبع المتغيرات المشتركة، والرسم المالي يقرأ متغيرات المظهر. هذه هي مرجعية الألوان الحالية عند إضافة صفحات للوحة.

## الوضع الداكن الأسود — 24 أكتوبر 2026

الوضع **الفاتح هو الافتراضي والأساسي دائمًا عند فتح الموقع أو إعادة تحميله**. الداكن اختيار يدوي أثناء الزيارة الحالية فقط، ولا يُستعاد من تخزين المتصفح أو إعداد النظام. تبقى أزرار التبديل متاحة. معاينة هلا لاند تتبع مظهر الزيارة الحالية عند التنقل إليها، وتبدأ فاتحة عند فتحها مباشرة.

بطلب المستخدم أصبح وضع لوحة التاجر الداكن محايدًا: خلفية `#0D0D0F`، قائمة `#0B0B0D`، بطاقات `#171719`، حقول وأسطح ثانوية `#202022`، حدود `#303033`، نص أساسي أبيض `#F5F5F5` ونص مساعد رمادي فاتح `#AEADB5`. يشمل الرئيسية والرئيسية ٢ والجداول والنماذج والنوافذ. لا تستخدم خلفيات بنفسجية أو زرقاء كبيرة في هذا الوضع؛ تحفظ ألوان الحالات والجرافات الدلالية. مسارات الدوائر والمحاور تتغير فور تبديل المظهر، والشعار يظهر أحادي اللون على الخلفية السوداء. تبقى أبعاد المكونات وIBM وRTL ونظام الوضع الفاتح المعتمد كما هي.

## إلغاء الرئيسية ٢ — 24 أكتوبر 2026
أزيلت صفحة الرئيسية الثانية ورابطها من قائمة الكمبيوتر ودرج الهاتف. المسار القديم `/dashboard-2` يحوّل إلى الرئيسية الأساسية `/` باستبدال سجل التنقل. المصدر الحالي لا يستورد أو يعرض المكوّن القديم. الرئيسية الأساسية وبياناتها محفوظة.

اعتمد المستخدم التصميم الحالي يوم 23 أكتوبر 2026 ليكون أساس باقي الموقع. يشمل الاعتماد النسخة المضغوطة بعد تحسين الخط والقائمة والأيقونات ومعرّف البائع، وحركة الأرقام البسيطة المطلوبة لاحقًا في اليوم نفسه.

## المرجع والتنفيذ

- المصدر الأساسي: `src/styles.css`، وهو يستورد ملفات الصفحات المرتبة داخل `src/styles/`، والمكونات المشتركة داخل `src/components/`. هذا تنظيم للمصدر فقط؛ ترتيب القواعد وملف CSS الناتج لم يتغيرا.
- التقنية الحالية: React + HeroUI 3.2.6 + Tailwind، وأيقونات Gravity عبر مكوّن `Icon` المشترك. تُعاد الاستفادة من هذه المكونات في كل صفحة.
- الصورة المرجعية: `../hala-dashboard-refined.jpg`، وهي لقطة ثابتة للستايل؛ الحركة موصوفة أدناه.
- النسخة المؤرشفة: `../dashboard/releases/2026-10-23-heroui-approved-v2.1/`، مع HTML مستقل ونسخة مصدر وبصمات SHA-256.
- كل صفحة جديدة تتبع نفس الهوية والكثافة والحقول والأزرار والأيقونات. يختلف محتواها وترتيب عناصرها حسب وظيفتها؛ لا تُنسخ مؤشرات لوحة التحكم إلى صفحات لا تحتاجها.
- طلبات المستخدم اللاحقة لتعديل التصميم تُطبّق ويُحدّث هذا المرجع معها؛ الاعتماد يثبت نقطة البداية ولا يمنع التطوير المطلوب.

## الألوان والخط

| العنصر | القيمة الحالية |
|---|---|
| البنفسجي الأساسي / التركيز | `#270A5E` |
| خلفية البنفسجي الخفيف | `#F1EBFC` |
| برتقالي الهوية | `#FB6B12`، لمسات محدودة والشعار الأصلي |
| خلفية الموقع | `#F7F8FB` |
| الأسطح | `#FFFFFF` |
| النص الأساسي | `#15132B` |
| النص الثانوي | `#626B82` |
| الحدود | `#E5E7EF`، والفواصل `#EBEDF3` |
| خلفية الحقول | `#F7F8FC` |
| نجاح / خطر / معلومة | `#13B857` / `#F21E35` / `#0965F5` |
| انتظار / تنبيه / مخزون | `#FB8500` / `#E9B000` / `#09B8D9` |
| الخط المحلي | IBM Plex Sans Arabic، الأوزان 400 و500 و600 |

العربية وRTL افتراضيًا. الأرقام والعملات والتواريخ داخل `bdi` باتجاه LTR. وزن 400 للنصوص والتسميات، و500 للتأكيد الخفيف، و600 للعناوين والأرقام المهمة؛ لا تُصطنع أوزان أخرى. الخط الأساسي 14px، عنوان الصفحة 22px، عناوين الأقسام 17px على سطح المكتب، أرقام المؤشرات 25px، والنصوص المساعدة 10–12px حسب المكوّن. مصدر القيم الدقيقة واستثناءات أحجام العرض هو CSS الحالي.

## التوزيع والكثافة

- تمييز قسمي الرئيسية: غلاف خفيف حول الطلبات ببنفسجي فاتح `#F5F0FC` وحد `#D8CAEF`، وحول الشحنات بأزرق فاتح `#EFF5FF` وحد `#C9DDFC`. عنوان وأيقونة الشحنات بالأزرق، والطلبات بالبنفسجي. الأسطح الداخلية بيضاء وألوان الحالات والبيانات والترتيب محفوظة. التمييز محصور في ملخصي الرئيسية داخل `#sections` ولا يغيّر صفحات التفاصيل.

- غلاف `AdminLayout` مشترك لصفحات لوحة التاجر: قائمة بيضاء يمينًا وشريط علوي أبيض ومحتوى بخلفية فاتحة.
- عرض القائمة `clamp(176px,15vw,216px)`؛ تقسيم «إدارة المتجر» و«أدوات الحساب»، وعنصر نشط بخلفية بنفسجية فاتحة ومؤشر جانبي رفيع. بطاقة مدير الحساب والتواصل عبر واتساب أسفل القائمة.
- ارتفاع الشريط العلوي 50px على الكمبيوتر و54px على الموبايل. معرّف البائع ظاهر بجانب زر نسخه؛ بياناته من `src/config/account.js` حاليًا، ثم من الحساب الفعلي عند الربط.
- منطقة عنوان الصفحة 46px على الكمبيوتر؛ حشو المحتوى الأفقي 20px والمسافة بين الأقسام 18px.
- الفلاتر داخل سطح واحد بحشو 8×12px، عناوين مستقلة وحقول 34px على الكمبيوتر و40px على الموبايل. النص والأيقونة في منتصف الحقل رأسيًا.
- أسطح بيضاء بظلال خفيفة جدًا وفواصل رفيعة. نصف قطر بطاقة الفلاتر 13px، الأقسام 18px، والحقول 8px.
- المؤشرات داخل سطح مشترك بأربعة أعمدة على الكمبيوتر وعمودين على الموبايل. أقل ارتفاع للخلية 72px على الكمبيوتر و80px على الموبايل. الملخص المالي يحتفظ بمساحة للنص المساعد.
- الصفحة الرئيسية تجمع الطلبات ثم الشحنات ثم أفضل ٥ منتجات ثم المالية في أقسام منفصلة بوضوح. لا يعاد شريط التبويبات القديم. صفحات التفاصيل لها مسارات مستقلة داخل الغلاف نفسه.
- تحت 760px تتحول القائمة إلى درج، والفلاتر إلى صفوف، والرسوم إلى عمود واحد. يبقى زر نسخ المعرّف متاحًا. اتبع نقاط التكيّف الحالية في CSS عند إضافة المحتوى.

## المكونات والتفاعل

أعد استخدام `AdminLayout` و`Sidebar` و`Account` و`DashboardFilters` و`Section` و`MetricRows` و`AppModal` و`IconButton`، ومكونات HeroUI الموجودة. أضف الأنماط المشتركة مرة واحدة في المصدر الأساسي بدل نسخها لكل صفحة. الأيقونات 18–20px عادة، وتكون دلالاتها وألوان الحالات متسقة. حافظ على الشعار الأصلي.

الأزرار والحقول تدعم التركيز بلوحة المفاتيح والتعطيل والأسماء الواضحة لأزرار الأيقونات. الحالات تعتمد على النص مع اللون. المحتوى الجديد يمكن أن يضيف الجداول والنماذج المناسبة لوظيفته بنفس المقاسات والألوان والكثافة.

## الحركة المعتمدة

- أرقام المؤشرات فقط تتحرك بعدّ خفيف من الصفر إلى القيمة خلال **400ms** بمنحنى تهدئة في النهاية.
- تبدأ عند أول ظهور للمؤشر في الشاشة، مرة واحدة لكل تركيب للمكوّن أو تغيير فعلي للقيمة، ولا تتكرر مع التمرير.
- تبقى الكسور والعملات والقيمة النهائية مطابقة للمصدر. الأصفار لا تتحرك، ولا يتغير حجم أو مكان البطاقات.
- النسب والرسوم لا تحصل على حركات إضافية. لا توجد حركة مستمرة أو ارتداد أو تكبير للبطاقات.
- مع `prefers-reduced-motion: reduce` تظهر القيمة النهائية مباشرة. قارئ الشاشة يحصل على القيمة النهائية دائمًا، والعدّ البصري مخفي عنه.
- المكوّن المعتمد: `src/components/ui/AnimatedNumber.jsx`؛ استخدمه لأرقام المؤشرات الجديدة بدل إنشاء تنفيذ آخر.

## التعامل مع صور الصفحات القادمة

الصور التي يرسلها المستخدم مرجع للبيانات والمحتوى والوظائف المطلوبة فقط. يعاد تصميم كل صفحة بأسلوب هلا الحالي؛ لا تنسخ ألوان الصورة أو خطها أو توزيعها القديم. احتفظ بالقيم والروابط والحقول والأعمدة والحالات، واجمع التكرار عندما يكون ذلك أوضح. لا تضف بيانات لملء الفراغ.

## إضافة كفاءة الشحن — 23 أكتوبر 2026

كل محتوى الشحنات داخل كارت أبيض واحد بخلفية موحّدة: المؤشرات في الأعلى، وتحتها دائرة نسبة الشحن أولًا على اليمين بعرض عمود واحد، ثم أسباب فشل الشحنات في المساحة المتبقية بعرض ثلاثة أعمدة. أزيلت دائرة نسبة التسليم بطلب المستخدم؛ مؤشر «تم التسليم» وبياناته الأصلية محفوظان. فوق دائرة الشحن العنوان وشارة الإجمالي 84 بخط صغير، ثم عدد الشحنات 75، والنسبة داخل الدائرة. قيمة نسبة الشحن **50%** اختارها المستخدم لهذا التصميم وتأتي من `src/config/chartPresentation.js`؛ لا تُحسب من أعداد الشحنات الأصلية. تفصل خطوط رفيعة بين المؤشرات والرسوم وبين الدائرة والأسباب. على الموبايل تتراص دائرة الشحن ثم أسباب الفشل داخل نفس الكارت. يظهر هذا المكوّن المشترك في الرئيسية وصفحة الشحنات.

## البيانات والتحقق

نفس البيانات والتعريفات الأصلية. لا تُنشأ سجلات أو نسب أو أرصدة لتزيين الشاشة. حالات غياب البيانات توضّح عدم توافرها ولا تستبدلها بأصفار. منحنى الإيرادات الحالي توضيحي، ولا يوجد API حتى الآن.

عند تنفيذ صفحة: أعد استخدام المصدر المشترك، راجع RTL والخط وعدم قص البيانات على الكمبيوتر والموبايل، واختبر التفاعل الذي تغير، ثم شغّل البناء. لا تُستبدل مكتبة الواجهة أو الخط أو الهوية أو كثافة التصميم من تلقاء التنفيذ. النسخ داخل `dashboard/releases/` ومقترحات 22 أكتوبر محفوظات تاريخية وليست أساس العمل الجديد.

## تصميم إدارة الطلبات — 23 أكتوبر 2026

صفحة `/orders` تعيد تقديم محتوى صورة إدارة الطلبات المرسلة بهوية هلا المعتمدة: ستة مؤشرات داخل سطح مشترك، شريط بحث، حالات قابلة للتمرير، فلاتر مضغوطة وجدول RTL. المؤشرات والأعداد مأخوذة من صورة الطلبات (336 إجماليًا)، وهي لقطة مستقلة عن لقطة إحصائيات الرئيسية السابقة (211)؛ لا تغيّر بيانات الرئيسية أو توحي بأن اللقطتين لنفس الفترة. الجدول يحتوي على الصفوف العشرة الظاهرة فقط، ويحفظ النصوص المختصرة ولا يكمل البيانات الغائبة. على الهاتف يبقى الجدول داخل منطقة تمرير أفقي مع مؤشرين في الصف.

طلب المستخدم التركيز على التصميم أولًا. لذلك إجراءات الإضافة والاستيراد والتصدير والتفاصيل وفلاتر التاريخ والدولة والمنتج والتنقل بين الصفحات غير مفعّلة حاليًا. البحث في الصفوف الظاهرة وتبديل الحالات والأعمدة يعمل محليًا لمعاينة التصميم فقط، دون API أو تخزين أو تعديل سجلات.

أسباب الفشل مصدرها `src/data/shipping-failures.json`، وهي لقطة الصورة الجديدة المستقلة عن إحصاءات الشحنات الأصلية. تُعرض الأعداد والنسب كما وردت دون جمعها أو إعادة حسابها أو مزامنتها افتراضيًا مع الإجمالي 84. تسمية «المنطقة خارج التغ…» مختصرة كما ظهرت في المصدر. لا يوجد API لهذه القيم حتى الآن.

## أسباب إلغاء الطلبات — 23 أكتوبر 2026

صف نسب الطلبات بالترتيب من اليمين: دائرة التأكيد، دائرة الإلغاء، ثم أسباب إلغاء الطلبات بعرض العمودين المتبقيين. أزيلت دائرتا التأجيل والوهمي فقط؛ مؤشرات أعداد الطلبات المؤجلة والوهمية وبياناتها الأصلية لا تتغير. أسباب الإلغاء تعرض النص والعدد والنسبة وشريطًا أفقيًا بنفس سطح قسم الطلبات. على الهاتف تبقى الدائرتان في الصف الأول وأسباب الإلغاء بعرض الصف التالي. البيانات من `src/data/order-cancellations.json`، لقطة مستقلة من الصورة، دون إعادة حساب أو تعديل للإجمالي الأصلي. يعاد استخدام `ReasonsList` لأسباب الإلغاء وأسباب فشل الشحنات.

تعديل لاحق لصفحة الطلبات: أُزيل عمود السبب من الجدول وخيارات الأعمدة بطلب المستخدم. ارتفاع صفوف الجدول المدمج 46px على الكمبيوتر و48px على الهاتف، مع حشو رأسي 6px وإبقاء اسم العميل ورقم الهاتف واضحين.

عمود «المصدر» يعرض أيقونة منصة الطلب مع اسمها عند الوقوف أو التركيز. لقطات «سوق الحرمين» تستخدم شعار EasyOrders لأن بيانات المتاجر المرجعية تربط المتجر بهذه المنصة. تُستخدم شعارات YouCan وLightfunnels وShopify الموجودة في المشروع عند ورود مصادرها، وأيقونة جدول خضراء لطلبات Excel. الإضافة اليدوية وهلا لاند والمصادر غير المحددة لها رموز منفصلة دون افتراض منصة غير مسجلة. العمود قابل للإظهار والإخفاء من «عرض الأعمدة» ويمرر أفقيًا على الهاتف.

## أفضل ٥ منتجات — 23 أكتوبر 2026

كارت مستقل في الرئيسية بين الشحنات والمالية، بجدول RTL مضغوط. الأعمدة: صورة توضيحية واسم المنتج، الطلبات، المؤكد، المشحون، NDR، AOV، والإيراد بالدولار. النسب بجوار المؤكد والمشحون فقط، من مجموع عمود كل منهما للمنتجات الخمسة المعروضة، مع صف إجمالي. NDR عدد تجريبي لحالات عدم التسليم. AOV = الإيراد ÷ كل طلبات المنتج حسب اختيار المستخدم، وإجمالي AOV = إجمالي الإيراد ÷ إجمالي الطلبات؛ لا يجمع أو يؤخذ متوسط متوسطات الصفوف. مع انعدام الطلبات يظهر — بدل قيمة مختلقة. الصور 30px دون شارة دولة، وحشو الخلايا 6×10px لتقليل الارتفاع. النسب مقربة إلى منزلة عشرية وقد يختلف مجموعها قليلًا عن 100% بسبب التقريب. الترتيب تنازلي حسب عدد الطلبات.

سمح المستخدم صراحة بإضافة أي خمسة منتجات للتجربة؛ مصدرها `src/data/top-products.json` ومعلّمة بوضوح «بيانات تجريبية». لا تربط هذه القيم بمؤشرات الرئيسية الأصلية. صور SVG المحلية داخل `src/assets/products/` توضيحية. على الهاتف يتمرر الجدول أفقيًا داخل الكارت دون توسعة الصفحة.

## طلبات الدرافت وتفاصيل الطلب — 23 أكتوبر 2026

- أُضيف المسار `/orders/drafts` تحت الطلبات، مع رابط «كل الطلبات» ورابط «طلبات الدرافت» داخل القائمة المشتركة على الكمبيوتر ودرج الهاتف.
- صفحة الدرافت تعيد استخدام واجهة الطلبات وصفوفها المضغوطة. تعرض 31 طلبًا غير مكتمل حسب الصورة الجديدة، وتحتوي فقط على السجلات التسعة المكتملة الظهور؛ الصف العاشر المقطوع لم تُستكمل بياناته. سبب عدم الاكتمال يظهر هنا لأنه جزء أساسي من وظيفة الدرافت، بينما يظل عمود السبب محذوفًا من كل الطلبات. طريقة الدفع والقطع والإجراءات موجودة كما في المرجع.
- العدد 31 في لقطة الدرافت مستقل عن 29 مسودة في لقطة كل الطلبات السابقة. لا تُعدّل القيم المنقولة لافتراض تطابق اللقطتين.
- أُضيف مسار `/orders/:orderId` وزر العرض في صفوف الجدولين. تصميم التفاصيل يستخدم عمودًا لبيانات العميل والدفع والملاحظات وآخر للمؤشرات والمراحل والمنتجات وسجل المكالمات، ويتحول إلى عمود واحد على الهاتف.
- `/orders/ORD-LGZM` هو الطلب المرجعي من صورة التفاصيل: إجمالي 208.50 SAR، ثلاثة من شماغ 58، SKU Hala0002074، تسع مكالمات و13 نشاطًا. بياناته وسجله مستقلان عن صفوف القائمتين. رابط معاينته متاح أعلى قائمة الطلبات. تفاصيل باقي الطلبات تعرض بيانات الصف نفسه وتوضح غياب المنتجات والمكالمات والمراحل السابقة، دون إكمالها ببيانات الطلب المرجعي.
- صورة المنتج الأصلية غير متوفرة منفصلة، لذا يستخدم التصميم أيقونة المنتج المشتركة. معلومات الملاحظات غير الظاهرة لا تُستبدل بمحتوى مختلق.
- العمل ما زال مرحلة تصميم ومعاينة. زر تعديل الدرافت فُعّل لاحقًا للمعاينة المحلية الموضحة أدناه؛ الحذف والإضافة العامة والاستيراد والتصدير غير مفعلة، ولا توجد كتابة إلى API أو تعديل حالة طلب حقيقي.

مراحل الطلب تعرض الآن أيقونات مترابطة مع تمييز المرحلة الحالية بلون الحالة وحلقة ووسم «الحالة الحالية» و`aria-current=step` لجميع الطلبات. لا تُعرض مراحل سابقة كمكتملة دون سجل مؤكد. أُضيف زر نسخ بجوار رقم الطلب يستخدم إشعار التأكيد المشترك ويعرض الرقم عند تعذّر الوصول للحافظة.

## استكشاف المنتجات — 23 أكتوبر 2026

المسار `/products` يعرض المنتجات الاثني عشر الظاهرة في الصورة المرجعية داخل كروت بهوية هلا. الصور مقتصة من المرجع نفسه ومحفوظة في `src/assets/catalog/`؛ أسماء المنتجات والمخزون والتكلفة والسعر المقترح من الصورة، دون اختلاق SKU أو تفاصيل إضافية. التصنيفات تجمع نفس أنواع المصدر: الصحة والعناية، مستلزمات الأطفال، الإلكترونيات، ومنتجات متنوعة. تعرض التصنيفات أعدادًا مشتقة من السجلات المتاحة، ولا تمثل إجمالي كتالوج المنصة.

البحث بالاسم والتصنيف والترتيب بالاسم أو المخزون تعمل محليًا، مع صفحة تفاصيل مستقلة وإضافة إلى «قائمتي» عبر إعداد العروض خلال الجلسة فقط. الأقسام التي لا تتوفر لها بيانات تعرض حالة توضيحية. تبقى الدولة السعودية كما في المرجع. لا يوجد API أو حفظ إلى حساب فعلي. الشبكة أربعة أعمدة على الكمبيوتر وخمسة على الشاشات الواسعة وثلاثة على المتوسطة وعمودان على الهاتف؛ التصنيفات والتبويبات تتمرر أفقيًا دون توسيع الصفحة.

## إصلاح الدرافت وإعادة الإرسال — 23 أكتوبر 2026

صفحة `/orders/drafts/:orderId/edit` متاحة من أيقونة القلم في قائمة الدرافت وزر تعديل البيانات في تفاصيله. يعاد ترتيب محتوى الصورة في ثلاثة أقسام قصيرة: بيانات العميل، عنوان الشحن، والمنتجات؛ الرقم البديل والملاحظات داخل قسم إضافي مطوي. المشكلة المسجلة تظهر أعلى الصفحة مع انتقال مباشر للحقل، والأخطاء تظهر بجوار حقولها مع ملخص قابل للتنقل بعد محاولة الإرسال.

ملخص الطلب ثابت بجانب النموذج على الكمبيوتر، وينتقل أسفله على الهاتف. يعرض الكمية وسعر الوحدة، الربح قبل الرسوم، وإجمالي المنتجات المستحق من العميل؛ لا تُضاف رسوم شحن أو ضرائب غير موجودة بالمصدر. منتج صورة تعديل ORD-ZH62 هو شماغ 58، SKU Hala0002074، الكمية 2، سعر البيع 89 SAR وتكلفة الوحدة 15 SAR، فيكون الإجمالي 178 والربح قبل الرسوم 148 SAR. منتجات باقي الدرافت غير ظاهرة، فلا يُفترض أنها نفس المنتج؛ يمكن إضافة منتج المرجع يدويًا للمعاينة.

للتحقق المحلي: يقبل الهاتف السعودي بصيغ 05 أو +966 أو 966 أو الرقم المحلي من 9 أرقام، ويحوّل الأرقام العربية وتنسيقات المسافات دون حذف أي رقم لتصحيح رقم مجهول. لا تُحوّل صحة التنسيق إلى ادعاء بصحة الرقم الفعلية. المنطقة والمدينة والحي والعنوان الكامل مطلوبة؛ تبقى البيانات الناقصة فارغة، ولا يمر عنوان مختصر بنقاط الحذف. يتحقق من كمية صحيحة موجبة وسعر موجب حتى منزلتين عشريتين ومنتج واحد على الأقل. السعر والربح يتحدثان فورًا.

«إرسال كطلب جديد» ينفّذ **معاينة محلية في الذاكرة فقط**: ينشئ رقمًا يبدأ بـLOCAL، يحفظ مرجع الدرافت، ينقله من قائمة الدرافت المحلية إلى تبويب جديد ويحدّث عدادات المعاينة ويمنع إرسال الدرافت نفسه مرتين في الجلسة. الواجهة توضّح عدم إرسال طلب فعلي وأن إعادة تحميل الصفحة تمسح التغييرات. لا يوجد API أو تخزين دائم أو ادعاء نجاح إرسال إلى المنصة؛ هذه الخطوة تحتاج الربط لاحقًا. التعديل والحذف الشاملان والإضافة العامة والاستيراد والتصدير يظلان خارج نطاق المرحلة الحالية.

إضافة المنتجات في محرر الدرافت أصبحت من زر «إضافة منتج» الدائم داخل عنوان القسم. يفتح نافذة اختيار ببحث عربي/إنجليزي باسم المنتج أو SKU، وتحديد عدة منتجات مع زر «إضافة المحدد». المنتجات المضافة محددة وغير قابلة للتكرار، وإلغاء النافذة لا يغيّر الطلب. تضيف الاختيارات بكمية 1 وسعر البيع المقترح المتاح، ثم يمكن تعديل السعر والكمية، ويتحدّث الملخص فورًا. مصدر القائمة بيانات كتالوج المشروع الحالية بالإضافة إلى شماغ 58 من صورة الدرافت. البحث بالكود يعتمد على الأكواد المتاحة فعلًا؛ المنتجات التي لا يتوافر SKU لها تظهر «SKU غير متاح في المصدر» وتبقى قابلة للبحث بالاسم، دون اختلاق أكواد. هوية أسطر الطلب تعتمد على معرّف المنتج الداخلي لتجنب الخلط بين منتجات ذات كود غائب.

### أقسام المنتجات — تحديث 23 أكتوبر 2026

استُبدل «استكشف المنتجات» باسم «هلا شير» وحُذف «مقترحة عليك». الأقسام الأربعة متاحة كتَبويبات وروابط فرعية تحت المنتجات في قائمة الكمبيوتر والهاتف: هلا شير `/products`، قائمتي `/products/saved`، المنتجات الخاصة `/products/private`، ومنتجات الاختبار `/products/testing`. يظهر وصف صغير عند المرور أو التركيز على التبويب، ويظل وصف القسم المختار ظاهرًا على الهاتف والكمبيوتر. هلا شير منتجات متاحة للعمل مباشرة؛ الخاصة مشتراة أو مملوكة للتاجر وحده؛ الاختبار للتجربة دون مخزون مع خصم رسوم التأكيد، حسب تعريف المستخدم دون اختلاق قيمة رسوم. الخاصة والاختبار يعرضان غياب بيانات المعاينة بدل منتجات أو مخزون مختلق. يحافظ التنقل بين أقسام المنتجات على قائمتي في الذاكرة، وتظل المعاينة محلية دون خصم رسوم فعلي.

### Draft pricing modes — 2026-10-23
The draft product section offers «سعر الوحدة» (default) and «إجمالي COD». Unit pricing multiplies each price by quantity. COD is a single explicit collection amount for the entire order; editing products or quantities leaves that amount fixed. The summary uses the chosen mode and calculates profit before fees from that amount minus product costs. COD mode hides per-unit sale prices rather than inventing an allocation across products. Validate a positive amount with at most two decimal places. The local preview transfer carries the selected pricing mode and collection amount; it remains in-memory only.


## تفاصيل المنتج وعروض الأب سيل — 23 أكتوبر 2026

تفتح صورة المنتج أو اسمه المسار `/products/item/:productId` داخل غلاف هلا المعتمد. التفاصيل تجمع صورة المنتج والتصنيف والاسم والوصف المتاح وبلد البيع والمخزون وتكلفة القطعة والسعر المقترح والإضافة ونسخ رابط المعاينة في سطح واحد، ثم معلومات المنتج والشحن وعروض البيع في قسمين. تتراص الأقسام على الهاتف دون تمدد أفقي. بيانات Magic Book الظاهرة في الصورة الجديدة تتضمن رمز المنتج وقياسات 1×1×1 سم ووزن 1 كجم، وتوصف بأنها من المرجع؛ لا تُعمم على باقي المنتجات ولا تُختلق أوصاف أو مواصفات لها.

أزرار إضافة المنتج من الكتالوج والتفاصيل تفتح نفس نموذج العروض. يظهر شرح أعلى الحقول بأن الكول سنتر يستخدم العروض أثناء التأكيد لاقتراح كمية أكبر، وأن أسعارًا فعلية قابلة للالتزام تساعد الأب سيل دون ضمان نتيجة رقمية. يبدأ النموذج بثلاثة عروض بعدد قطع 1 و2 و3 وأسعار فارغة لإدخال المستخدم؛ يضيف «إضافة عرض» صفًا حتى خمسة عروض كحد أقصى، ويمكن حذف الصفين الإضافيين. كل عرض يطلب عدد القطع وإجمالي سعر بيع العرض بالريال، مع توضيح أن السعر يشمل جميع القطع وإظهار سعر القطعة المحسوب بعد إدخال صحيح.

التحقق يمنع عدد القطع غير الصحيح أو غير الموجب أو المكرر، والأسعار الفارغة أو غير الموجبة أو التي تتجاوز منزلتين عشريتين، وإجمالي بيع أقل من تكلفة عدد القطع. يقبل الأرقام العربية ويحوّلها للتحقق دون اختلاق أسعار افتراضية. تظهر الأخطاء عند الحقول وينتقل التركيز لأول حقل خاطئ. الحفظ يضيف المنتج محليًا إلى قائمتي ويظهر جدول العروض في التفاصيل، وإعادة الفتح تسمح بالتعديل. الإلغاء لا يغيّر العروض المحفوظة. لا يوجد إرسال فعلي للكول سنتر أو API أو خصم رسوم، وإعادة تحميل الصفحة تمسح بيانات الجلسة. نافذة العروض تتمرر داخليًا عند زيادة الصفوف مع بقاء أزرار الحفظ والرجوع متاحة على الهاتف.

## إدارة الشحنات — 23 أكتوبر 2026
أصبحت `/shipments` صفحة إدارة مستقلة بهوية هلا المضغوطة: عشرة مؤشرات في سطح واحد (خمسة أعمدة على الكمبيوتر وعمودان على الهاتف)، حالات قابلة للتمرير، جدول متقارب، بحث بالشحنة والعميل والهاتف، رقم الطلب والتتبع، نطاق تاريخ، الدولة والمدينة وفلتر المنتج. يظل ملخص كفاءة الشحن السابق في الرئيسية؛ صفحة الإدارة تستخدم بيانات لقطة الشحنات الجديدة ذات الإجمالي 89، مستقلة عن إجمالي 84 في الرئيسية.

تحتوي المعاينة على الصفوف الاثني عشر الظاهرة فقط، جميعها في الانتظار؛ لا تُنشأ صفوف لبقية الحالات من الأعداد الإجمالية. بيانات التتبع والتسليم المتوقع والدولة والمدينة وربط المنتجات غير متاحة في المصدر، فتظهر بوضوح دون افتراضات. خيارات المنتج من الكتالوج الحالي والمنتج المرجعي، وتصفّي وفق `productIds` دون اختلاق ارتباط؛ الاختيار حاليًا يعرض حالة عدم توافر شحنات مرتبطة. خيار المنتج غير المحدد يعرض الصفوف الحالية. العدادات الإجمالية من المرجع ولا تتغير بالفلاتر؛ عدد النتائج يتغير محليًا. يتاح اختيار الأعمدة وعرض بيانات الشحنة في النافذة المشتركة، وتظل بلاغاتي والتصدير معطلين لعدم وجود ربط فعلي. الجدول يتمرر أفقيًا داخل الكارت على الهاتف، ولا يتمدد عرض الصفحة.

## المالية — التنفيذ المختار، 23 أكتوبر 2026

المسار `/wallet` يتبع آخر تصور اختاره المستخدم: مؤشرات الرصيد والدخل والمصروفات والأرباح وقيد المعالجة داخل سطح مشترك، ثم إجراءات الحساب وزر «أسعار الرسوم». الزر يفتح `AppModal` بعنوان «أسعار الخدمات»، بعمودي الخدمة وتكلفتها، مقسم لخدمات التأكيد والشحن. الأسعار من نفس مصدر الملخص، ورسوم COD نسبة من قيمة الطلب.

التبويبات المعتمدة: الملخص، الفواتير، طلبات السحب، طلبات الإيداع، مصاريف أخرى. أعاد المستخدم الفواتير والتبويبات صراحة بعد طلب إزالتها في التصميم الأول. تتبدل محليًا مع دعم الأسهم في RTL وHome/End. الملخص يعرض ثلاثة أقسام تحت بعض: خدمات التأكيد، خدمات الشحن، ثم المصاريف الإضافية. جداول الخدمات تعرض الخدمة والسعر وعدد الطلبات والإجمالي. المصاريف تعرض منتجات هلا شير 8 USD، الإعلانات 0، والمصاريف الخاصة «غير متاحة» دون افتراض صفر. الإجمالي من المصدر 221.87 USD. تبويب المصاريف الأخرى يعيد استخدام المصاريف الإضافية بإجمالي المتاح 8 USD دون احتساب تكلفة خاصة مجهولة. أزيلت مؤشرات الأداء.

مصدر الأرقام `src/data/wallet.js`: المتاح 44.29، الدخل 56.47، المصروفات 221.87، الأرباح 0، وقيد المعالجة 225 USD. اللقطة مستقلة عن الرئيسية ولا تغيّر بياناتها. الفترة غير محددة بالمصدر، فلا تربط بفترة الرئيسية. الفواتير وطلبات الإيداع تعرض غياب البيانات، والسحب يعرض عدم وجود طلبات حسب الصورة الأصلية؛ لا تستخدم سجلات المعاملات والفواتير المختلقة داخل صور الاستكشاف. لا يوجد API. أزرار السحب والإيداع والحسابات البنكية معطلة مع توضيح أنها تحتاج الربط، بينما التبويبات ونافذة الأسعار تعمل. على الهاتف المؤشرات بعمودين مع إبراز الرصيد بعرض الصف، والتبويبات تتمرر أفقيًا والجداول داخل حدود الصفحة. هوية هلا وخط IBM والكثافة والغلاف المشترك ثابتة.

### تفاصيل الشحنة ومسار المتابعة — 23 أكتوبر 2026
زر العرض يفتح `/shipments/:shipmentId` داخل غلاف هلا بدل النافذة المختصرة. يظهر مسار بخمس أيقونات متصلة: الانتظار، التجهيز، الشحن، الطريق، والتسليم. تميَّز الحالة الحالية بلون انتظار و`aria-current=step`، وتظهر المراحل الأخرى كقادمة دون اختلاق تواريخ أو أحداث مكتملة. المسار أفقي على الكمبيوتر ورأسي على الهاتف. تتوزع بيانات العميل وعناصر الشحنة والتسليم بجوار بيانات الشحنة والتحصيل والإرجاع، مع زر نسخ الرقم والرجوع للقائمة.

تفاصيل الصورة تخص ORD-YTDJ-S1 وحدها: مدينة جدة، حي المروة، العنوان الوطني JDMB5380، شماغ 58 بكود Hala0002074 وكمية 5 بحالة reserved ومستودع الرياض. عدد العناصر 1 يعني سطر منتج واحد منفصل عن كمية القطع. رُبطت هذه الشحنة فقط بالمنتج ليعمل فلتره على البيانات المتاحة؛ باقي الشحنات تظل دون ربط مفترض. الدولة والمدينة المهيكلة والتتبع والتسليم المتوقع والإرجاع غير متاحة في المرجع. تاريخ الإنشاء وآخر تحديث معروضان بدقة اليوم فقط، دون اختلاق أوقات. لا توجد متابعة حية أو API حاليًا.


تعديل لاحق لتفاصيل المنتج: أُزيل زر «نسخ الرابط» وكارت «عروض البيع والأب سيل» بطلب المستخدم. معلومات المنتج والشحن تمتد بعرض المساحة المتاحة. إعداد العروض وتعديلها يظلان من زر الإضافة/التعديل الرئيسي ونموذج العروض نفسه.

تعديل تسمية بلد البيع في تفاصيل المنتج: يظهر علم السعودية وبجواره «السعودية» بدل أيقونة الكرة الأرضية وعبارة «متاح في المملكة العربية السعودية».

## رفع المنتج إلى المتجر — 23 أكتوبر 2026

عندما يكون المنتج مضافًا إلى قائمتي بعروض محفوظة، يظهر زر «رفع المنتج إلى متجرك» في تفاصيله بجوار «تعديل عروض البيع». المنتج غير المحفوظ يظل يعرض زر الإضافة فقط. يحتفظ فتح المنتج من قائمتي بمرجع العودة إليها في مسار التصفح. نافذة الرفع تعرض المنتج ومنصات EasyOrder وLightFunnels وYouCan للاختيار بهوية هلا، مع توضيح أن الرفع يحتاج متجرًا مرتبطًا بالحساب.

لا يتوفر مصدر لحسابات المتاجر أو تكامل فعلي في المشروع؛ `connectedStores` في `src/config/storePlatforms.js` فارغة ولا تُملأ بمتاجر تجريبية تدعي الاتصال. اختيار المنصة يعرض غياب بيانات الربط وزر الرفع معطل؛ لا توجد نتيجة نجاح وهمية أو رفع خارجي. الواجهة جاهزة لمرحلة الربط اللاحقة، والمعاينة الحالية لا تربط حسابات أو ترسل المنتج أو عروضه لمنصة خارجية.

### فورم الطلب الجديد وتنبيه منتجات الاختبار — 23 أكتوبر 2026
زر «طلب جديد» مفعّل من الطلبات والدرافت، ويفتح `/orders/new`. يعيد استخدام نموذج العميل والشحن والمنتجات والتسعير المعتمد ببيانات فارغة، دون تنبيه أخطاء قبل محاولة الإضافة. الهاتف البديل والعنوان الوطني والملاحظات داخل بيانات إضافية مطوية، والملخص يحدّث الإجمالي. الإضافة محلية فقط وتظهر كطلب جديد برقم LOCAL ولا تؤثر على عدد الدرافت؛ يُحفظ مصدر الإضافة اليدوية دون مرجع درافت.

تبويب منتجات الاختبار مميز بخلفية كهرمانية هادئة وأيقونة تنبيه وشارة «بدون مخزون». داخل القسم رسالة بارزة: المنتجات غير متوفرة في المخزون وسيتم خصم تكاليف تأكيد الطلب (الكونفرميشن) عند إنشاء طلب عليها. لا تُضاف قيمة رسوم غير محددة أو منتجات اختبار غير متاحة في المصدر، ولا ينفذ الخصم في المعاينة.

### اختيار دولة المنتجات — 23 أكتوبر 2026
تحوّل اسم الدولة أعلى صفحات المنتجات إلى قائمة منسدلة بالدول الخليجية الست: السعودية (الافتراضية)، الإمارات، الكويت، قطر، البحرين، وعُمان. الاختيار يستخدم حقلًا واضح الاسم مع أيقونة العالم والسهم بهوية هلا، ويستمر عند التنقل بين تبويبات المنتجات خلال الجلسة. بيانات كتالوج المعاينة تخص السعودية فقط؛ اختيار دولة أخرى لا ينسب لها مخزون السعودية، ويعرض غياب البيانات مع إمكانية العودة للسعودية. لا يوجد جلب بيانات أو حفظ حساب فعلي.

### منتجات الاختبار والبلدان — تحديث لاحق 23 أكتوبر 2026
بطلب المستخدم، يعرض قسم الاختبار نسخًا اختبارية من منتجات هلا شير الاثني عشر، بنفس الصور والأسعار والتصنيفات ومسار التفاصيل وعروض البيع وقائمتي. لكل نسخة معرّف مستقل يبدأ بـtesting لتفصل عروضها عن النسخة المتاحة، ولا يُنقل مخزون هلا شير إليها. شارة بدون مخزون وتنبيه خصم الكونفرميشن ظاهران في الكارت والتفاصيل ونافذة العروض. لا تُفترض قيمة رسوم ولا يُنفّذ خصم فعلي. قسم الاختبار أصبح قبل المنتجات الخاصة في التبويبات والقائمة، مع البحث والتصنيفات بأعداد مشتقة من المنتجات وترتيب الاسم. التصنيف لا يختلق منتجات أو مخزونًا؛ المحتوى المعروض هو النسخ التي طلب المستخدم إضافتها صراحة. يظل اختيار الخليج الافتراضي السعودية، وتُعرض حالة غياب بيانات للدول الأخرى.

## ربط متجرك — 23 أكتوبر 2026

أضيفت صفحة `/integrations` وربطها في القائمة باسم «ربط متجرك» الذي أكده المستخدم. تعيد تقديم محتوى صور التكاملات بهوية هلا المضغوطة: متجران في صف واحد على الكمبيوتر، ثم منصات EasyOrders وLightfunnels وYouCan وShopify، وWooCommerce بحالة «قريبًا» وزر معطل. البيانات المرجعية في `src/data/integrations.js`: hala على Lightfunnels بعدد 0 طلب، وسوق الحرمين على EasyOrders بعدد 239، وكلاهما للسعودية كما في الصورة. تستخدم شعارات EasyOrders وLightfunnels وYouCan وShopify الأصلية التي أرفقها المستخدم، محفوظة محليًا داخل `src/assets/integrations/` دون تعديل، مع `object-fit: contain` في الكروت والمتاجر ونافذة الربط. تبقى علامة WooCommerce النصية حتى يتوفر شعارها. على الهاتف تتراص المتاجر، والمنصات بعمودين دون تمدد الصفحة.

نافذة إضافة الربط تعيد استخدام `AppModal` وحقول HeroUI: الدولة واسم المتجر، مع التحقق من الحقول ومنع تكرار نفس الاسم على نفس المنصة. السعودية هي الدولة الوحيدة المثبتة بالمصدر الحالي؛ لا تضاف دول أخرى افتراضيًا. الحفظ محلي للجلسة ويضيف إعدادًا بحالة «بانتظار التفعيل» وعدد طلبات غير متاح (—). الفصل يحتاج تأكيدًا ويزيل البطاقة من المعاينة فقط. توجد ملاحظة واضحة بأن البيانات لقطة مرجعية والتفاعلات لا تنشئ أو تفصل اتصالًا حقيقيًا؛ لا توجد OAuth أو مزامنة أو API. لا تُمرر لقطة المتاجر هذه إلى `connectedStores` الخاصة برفع المنتجات، التي تظل فارغة حتى تتوفر بيانات حساب موثقة.

## طلبات الاستيراد — 23 أكتوبر 2026
المسار `/import-orders` مرتبط بالقائمة بجوار ربط المتجر، بتصميم هلا المضغوط. الصورة المرجعية تحتوي صفر طلبات؛ لا تُضاف سجلات وهمية. القائمة تدعم البحث، الحالة وحالة الدفع، الأعمدة القابلة للاختيار، وعدد الصفوف والتنقل بين الصفحات. حالة الفراغ وزر أول طلب في عرض الكارت نفسه حتى لا ينزاح المحتوى داخل الجدول الأفقي.

«طلب استيراد جديد» يفتح صفحة كاملة `/import-orders/new` بدل النافذة. يبدأ الفهرس ببطاقات أعلام الدول، ويمكن بدء النموذج ببلد محدد عبر `?origin=CN|SA|EG`. النموذج مقسم إلى بلد المصدر، بيانات المنتج والصور، الشحن والوجهة، وتفاصيل اختيارية، مع ملخص جانبي ثابت على الكمبيوتر يتراص بعد الحقول على الهاتف. الخيارات من المرجع: الصين (جوي 10–15 يوم عمل وبحري 35–45)، السعودية (شحن محلي 1–3)، ومصر (بري 10–15). تتغير وسائل الشحن حسب البلد ويُمسح الاختيار غير الملائم عند تغييره، مع الاحتفاظ ببقية البيانات. الحقول الأساسية: الاسم والرابط والصور والكمية ودولة الوجهة والفئة ووسيلة الشحن. الوصف والملاحظات والمقاسات اختيارية داخل قسم مطوي. التصنيفات من كتالوج هلا الحالي؛ مدد النقل حسب المرجع وليست ضمانًا أو تتبعًا حيًا.

الصور JPG/PNG/WebP حتى خمس صور و5 ميجابايت للصورة مع معاينة وإزالة محلية؛ لا تُرفع إلى خادم. يتحقق النموذج من الرابط والكمية والحقول المطلوبة والوسيلة والمقاسات الاختيارية. الإضافة تنشئ سجل IMPORT-LOCAL للمعاينة داخل الجلسة مع صفحة تفاصيل وصور، دون API أو دفع أو حالة تشغيلية مفترضة. حالة الدفع غير محددة وحالة الطلب «معاينة محلية». إعادة التحميل تمسح السجلات والصور. على الهاتف تتراص بطاقات الدول والحقول، ويتمرر الجدول داخل الكارت.

## التواصل مع مدير الحساب — 23 أكتوبر 2026

استُبدلت بطاقة المساعدة العامة أسفل القائمة وبدرج الهاتف ببطاقة «مدير حسابك» بالعربية، تعرض كريم عبيد ورقمه وزر «تواصل عبر واتساب» مع أيقونة واتساب. أرسل المستخدم الرقم 01113336908؛ حُوّل إلى الصيغة المصرية الدولية `+20 111 333 6908` ورابط `https://wa.me/201113336908`. تظهر تحت الاسم عبارة «موجود طوال أوقات العمل لمساعدتك ودعمك في كل خطوة.» بطلب المستخدم. البيانات مركزية في `src/config/account.js` لتغيير مدير الحساب لاحقًا دون تعديل المكوّن. يفتح الرابط محادثة واتساب في تبويب جديد، دون إرسال رسالة تلقائية. التصميم مضغوط بخلفية بنفسجية خفيفة وزر أخضر ذي تباين واضح، مع اسم وصول وتركيز للوحة المفاتيح. لا يُعرض ادعاء حضور مباشر أو حالة اتصال غير موثّقة.

## تصغير الشعار وإخفاء القائمة — 23 أكتوبر 2026

صُغّر شعار هلا بحوالي 23% مع الحفاظ على الصورة ونسبها: مساحة العرض 88×50px ومنطقة العلامة بارتفاع 64px في القائمة ودرج الهاتف. في الشريط العلوي على الكمبيوتر زر «إخفاء القائمة الجانبية» يطوي القائمة بالكامل ويوسع المحتوى، ويتحول اسمه إلى «إظهار القائمة الجانبية» عند إخفائها. يدعم `aria-expanded` و`aria-controls`، ويُحفظ الاختيار محليًا بالمفتاح `hala-sidebar-hidden`؛ يعمل دون تخزين إذا لم يتوفر. على الموبايل يبقى زر الدرج وسلوكه المعتادان مستقلين عن حالة قائمة الكمبيوتر، والشعار أصغر بنفس النسبة. لا تضاف حركة جديدة عند الطي.

### صفحة تفاصيل الاستيراد والتتبّع — 23 أكتوبر 2026
زر عرض طلب الاستيراد يفتح صفحة كاملة `/import-orders/:importId` بدل النافذة المختصرة، داخل غلاف هلا مع زر نسخ الرقم والعودة للقائمة. التتبّع ست مراحل بأيقونات وخط متصل: تم استلام الطلب، جاري العمل عليه، تم الرد بالسعر، انتظار الدفع، جاري الاستيراد، وصل للمخزن. الحالة الحالية مميزة بنفسجيًا و`aria-current=step`؛ المراحل التالية رمادية ولا تحمل تواريخ مختلقة. المسار أفقي على الكمبيوتر ورأسي على الهاتف.

تجمع الصفحة تفاصيل المنتج والصور والرابط والوجهة، عرض السعر (الوحدة والمنتجات والشحن والرسوم والإجمالي)، حالة الدفع، سجل المتابعة، ملخص الطلب، وسيلة الشحن ومدتها، التتبع والوصول والمخزن والكمية المستلمة، المقاسات والملاحظات. حقول السعر والدفع والمخزن التي لا توجد لها بيانات تعرض عدم توفرها، دون مبالغ صفرية أو زر دفع وهمي. الطلب الجديد يبدأ باستلام محلي موسوم صراحة بأنه معاينة؛ لا يدّعي استلام الفريق الفعلي. السجل يحتوي حدث الإضافة المحلية فقط بتوقيته في القاهرة.

نُقلت سجلات الاستيراد إلى سياق مشترك بالذاكرة لتستمر عند التنقل من القائمة للتفاصيل والعودة خلال الجلسة. إعادة تحميل الصفحة تمسحها، والمسار غير المتاح يعرض حالة واضحة ورابط الرجوع. لا يوجد API أو دفع أو تغيير مراحل فعلي في هذه المرحلة.

### بنود المصاريف الأخرى — 23 أكتوبر 2026
بطلب المستخدم أضيفت بنود نقل بضاعة إلى المخزن، استيراد بضاعة من الصين، نقل بضاعة من مصر إلى السعودية، وتكاليف إعلانات تيك توك. تعرض في تبويب المصاريف الأخرى والملخص من `additionalExpenses` المشترك في `src/data/wallet.js`. لم يحدد المستخدم مبالغها، فتظل `null` وتظهر «غير متاحة» دون افتراض صفر أو إضافتها إلى الإجمالي. بند الإعلانات العام 0 USD من المصدر محفوظ ولا ينسب إلى تيك توك؛ الإجماليات المعروضة تظل قيم اللقطة المتاحة، مع توضيح عدم احتساب البنود المجهولة.

### أسعار الخدمات الحالية والفواتير — 23 أكتوبر 2026
نافذة «أسعار الرسوم» أصبحت تعرض الشحن أولًا بأيقونة شاحنة، ثم الكول سنتر بأيقونة سماعة، وبخط وأرقام أوضح. مصدر الأسعار الحالية `currentServicePrices`: 3 USD لكل طلب مشحون، 2 USD لكل طلب موصّل، المرتجع 0، والكول سنتر 1.50 USD لكل طلب مرفوع. هذه الأسعار الجديدة مستقلة عن رسوم لقطة الملخص القديمة؛ تظهر ملاحظة بذلك ولا يعاد حساب إجماليات تاريخية أو أعداد طلبات مرفوعة غير متاحة. تبويب الفواتير يعرض نموذجًا بلوجو هلا، رقم الفاتورة، الجهة المصدرة والمستلم، تاريخ الإصدار وموعد الاستحقاق بالتاريخ والوقت، بنود الفاتورة وإجماليها. لا تتوفر فواتير فعلية أو تواريخ محددة، فالنموذج معلّم بوضوح كمعاينة غير صادرة والقيم غير المتاحة لا تختلق.

### نماذج السحب والإيداع وحسابات التحويل — 23 أكتوبر 2026
فُعّلت الأزرار كمعاينة محلية في الذاكرة فقط. الإيداع يحتوي المبلغ بالدولار والطريقة والغرض وإيصال صورة وملاحظات. طرق التحويل الثلاث المطلوبة فقط: إنستا باي، بايونير، حساب بنكي سعودي. بيانات حساب التحويل الفعلية غير متاحة، ولا تنقل عناوين وأرقام الصورة المرجعية التي تبدو أمثلة إلى واجهة تحويل حقيقية. نافذة الحسابات تعرض الأنواع، وتتيح حفظ حساب استلام محلي باسم صاحبه وبياناته. بايونير يتحقق من تنسيق البريد، والسعودي من شكل SA و22 رقمًا، دون ادعاء صحة الحساب الفعلية. لا يوجد API أو ربط أو تسجيل خارجي.

السحب يقبل حساب استلام محليًا ويحتفظ بمبلغ النموذج عند إضافة طريقة جديدة، ويمنع المبلغ الذي يتجاوز 44.29 USD ناقص طلبات السحب المحلية السابقة. الحسابات والطلبات لا تُحفظ في localStorage ولا تُرسل، ولا تغيّر مؤشرات الرصيد التاريخية. الطلب المحفوظ يظهر في تبويبه برقم LOCAL ووقت القاهرة ووسم «معاينة محلية». إعادة التحميل تمسح هذه المعاينة. الإيصال يقبل PNG/JPEG/WebP حتى 5MB ويُحتفظ باسمه فقط ضمن الطلب، دون رفعه أو تخزين محتواه. المبلغ يتحقق بالسنت، يقبل الأرقام العربية وفاصلها العشري، ويرفض الأصفار والسالب والكسور الزائدة والتدوين العلمي. يلزم ربط حساب موثّق وخادم قبل تحويل هذه المعاينة إلى معاملات حقيقية.

### حاسبة التسعير والأرباح — 23 أكتوبر 2026
المسار `/calculator` مرتبط بالقائمة. طريقتان: سعر مقترح حسب هامش الربح من الإيراد، وتجربة COD لحساب الربح أو الخسارة. المدخلات: تكلفة الوحدة والقطع والإعلانات لكل طلب مرفوع وعدد الطلبات ونسب التأكيد والتوصيل ورسوم قابلة للتعديل. التوصيل نسبة من المؤكد. النتائج تشمل التحويل للريال والتكلفة والربح لكل موصّل والتعادل وتوقعات الحملة وتفصيل التكلفة ومقارنة الهوامش. سطح بنفسجي للنتيجة وأحمر للخسارة، بنفس الخط والكثافة؛ عمودان على الكمبيوتر وعمود على الهاتف.
لا يوجد API أو توقع إحصائي فعلي. تكلفة المنتج تبدأ فارغة؛ الافتراضات المعلنة: CPP6، التأكيد55%، التوصيل35%، الهامش30%، COD5% والتحويل3.75 ريال. أسعار هلا الحالية: كول سنتر1.5 لكل مرفوع وشحن3 لكل مؤكد وتوصيل2 لكل موصّل ومرتجع0. كلها قابلة للتعديل ولا تتحدث تلقائيًا. يفترض شحن كل مؤكد وتكلفة المنتج على الموصّل فقط وإعادة بيع المرتجع؛ التلف والضرائب لا تحتسب إلا بإدخالها. توزع الإعلانات والكول سنتر على التأكيد×التوصيل، والشحن على التوصيل. السعر=التكاليف قبلCOD/(1−COD−الهامش). تمنع القسمة على صفر أو هامش+COD≥100. لا تُحفظ المدخلات بعد إعادة التحميل.

### منتجات قائمتي للمعاينة — 23 أكتوبر 2026
بطلب المستخدم أضيفت ستة منتجات موجودة من هلا شير إلى الحالة الابتدائية لقائمتي: Magic Book، لومبار كير، ساعة OLEVS، بخاخ الأسنان، مطحنة القهوة، وقهوة بلوم. الصور والمخزون والتصنيفات والتكلفة والسعر من الكتالوج الحالي دون تغيير. لكل منتج عرض قطعة واحدة بالسعر المقترح نفسه في المصدر، دون اختراع خصومات أو أسعار باقات. تعرض القائمة أنها منتجات مضافة للمعاينة وأسعارها من الكتالوج؛ يمكن تعديل العروض وفتح التفاصيل ونافذة الرفع بنفس المسار الحالي. لا يمثل هذا حفظًا بحساب فعلي، والتعديلات للجلسة فقط.

## الإعدادات — 23 أكتوبر 2026

أضيفت صفحة `/settings` بواجهة هلا المشتركة وخمسة أقسام عبر روابط داخلية: الحساب والشركة، المتاجر `/settings/stores`، الأدوار `/settings/roles`، الأعضاء `/settings/members`، وطرق الدفع `/settings/payments`. المعلومات الشخصية وكلمة المرور وبيانات الشركة تظهر معًا في قسم الحساب؛ الشخصية والشركة في عمود، والأمان في العمود المقابل، ثم تتراص على الهاتف. لا تعاد القوائم الفرعية الثلاث القديمة للحساب.

مصدر اللقطات `src/data/settings.js`: اسم karim obide والبريد والهاتف كما بالصورة، ونوع المستخدم غير محدد؛ الشركة «كريم عبيد»، الوصف «هلا»، والدولة غير محددة فلا تفترض دولة. البريد ونوع المستخدم للعرض فقط. الاسم والهاتف وبيانات الشركة قابلة للتعديل والحفظ المحلي مع التحقق من الحقول المطلوبة والتراجع. البيانات المحلية لا تغير الحساب المشترك أو بيانات مرجع أخرى. حقول كلمة المرور الثلاث بها إظهار/إخفاء؛ إجراء تغيير كلمة المرور معطل إلى حين توفر خدمة حساب فعلية، دون حفظ كلمات المرور أو إرسالها.

المتاجر الثلاثة من الصورة: Hosted Store - morba، سوق الحرمين، hala؛ كلها غير نشطة، وتاريخ الإنشاء الغائب —. البحث والحالة والأعمدة تعمل محليًا. الأدوار تعرض Owner فقط، والأعضاء هما karim obide وHussien mustafa وبريداهما كما في المرجع، كلاهما Owner. الإضافة والتعديل والحذف مع التراجع تجري داخل الذاكرة فقط؛ لا ربط متجر فعلي أو دعوة عضو أو منح صلاحيات. لا تحذف دورًا مستخدمًا، ولا آخر عضو Owner أو تغير دوره. أسماء الأدوار قابلة للتعديل للمعاينة دون اختلاق صلاحيات لم يعرضها المصدر. عدادات الجداول مشتقة من الصفوف المتاحة بدل عداد الترقيم المتناقض بالصورة. جداول الهاتف تتمرر داخل الكارت دون توسيع الصفحة.

طرق الدفع تعرض حالة خالية كما بالصورة، وزر الإضافة يوضح عدم وجود خدمة حساب/دفع مرتبطة، دون اختلاق بيانات بطاقات أو حسابات أو ادعاء تشفير/تحقق. كل الحفظ للمعاينة خلال تركيب الصفحة، وإعادة تحميل الصفحة تعيد المصدر. لا تكتب الصفحة إلى API أو تخزين دائم. التبويبات أفقية قابلة للتمرير على الهاتف والحقول 40px، و34px على الكمبيوتر.

### عروض هلا — 23 أكتوبر 2026
أضيف «عروض هلا» بأيقونة هدية للقائمة قبل أدوات الحساب، والمسار `/offers` يعرض بطاقتي «100 بروكت» وHala Partner بروابط تفاصيل مستقلة. عرض 100 بروكت له حالة تفاصيل غير متاحة، دون اختلاق سعر أو شروط. `/offers/hala-partner` يعرض محتوى المستخدم: 60% من أرباح المنتجات، بونص ريال لكل طلب مؤكد، المنتجات والبراند والدعم التسويقي والتشغيل والسيستم. رسوم البرنامج مستقلة عن المالية والحاسبة: شحن3 دولار حتى5كيلو، توصيل2، مرتجع مجاني، كول سنتر1.5 لكل مرفوع، COD15% من قيمة الطلب المسلّم. رابط التسجيل المرسل «om» غير مكتمل، فلا يفتح كرابط أو يدّعي تسجيلًا. يظهر عدم توفره ورابط استفسار لواتساب مدير الحساب الحالي، دون إرسال تلقائي. الصفحات تستخدم IBM وRTL والألوان والأيقونات والكثافة المشتركة؛ بطاقتان للعرض وست مزايا على الكمبيوتر، عمود واحد على الهاتف.

تحديث التقديم: استبدل الرابط المفقود بزر «التقديم لبرنامج Hala Partner» حسب توضيح المستخدم. يفتح AppModal بالاسم بالكامل، ومتوسط الطلبات اليومي (صفر مسموح وأرقام عربية مقبولة)، والخبرة بالتفصيل. الحقول مطلوبة مع أخطاء مرتبطة وتركيز أول حقل غير صالح. إتمام النموذج يعرض تأكيد معاينة صريحًا بأنه لم يرسل للفريق، مع رابط التواصل الحالي. البيانات في الذاكرة فقط وتُمسح عند الإغلاق؛ لا تسجيل فعلي أو تخزين أو API. لا يزال عرض100بروكت ينتظر المحتوى.

## الصفحة الرئيسية العامة — 23 أكتوبر 2026
طلب المستخدم إعادة تصميم الرئيسية التسويقية halakommers.com بنفس هوية هلا مع صور وحركة مناسبة. أضيف المسار المستقل `/#/home` داخل React بدون غلاف التاجر، مع الحفاظ على مسارات لوحة التحكم الحالية. يستخدم IBM وRTL وبنفسجي #270A5E وبرتقالي #FB6B12 والأسطح والحدود والأيقونات المشتركة، مع أحجام عناوين تسويقية أكبر تناسب الرئيسية.

المحتوى مستمد من الموقع العام: التوريد والتخزين والتأكيد والشحن والتحصيل والمنصة والفئات المستهدفة والأسئلة الشائعة. روابط التسجيل والدخول وحجز المكالمة والمدونة والمساعدة هي روابط الموقع الأصلي. معاينة المنصة تفتح لوحة التحكم المحلية، وصورتها لقطة التصميم المعتمد وليست بيانات تشغيل حية. لم تُضف أرقام أداء أو شهادات عملاء أو أسعار غير موثقة.

صورة التجهيز `src/assets/home/fulfillment.webp` مولّدة بـImageGen وموسومة كصورة توضيحية، وليست تصويرًا لمستودع فعلي لهلا. صورة المنصة dashboard-preview.jpg مأخوذة من مرجع التصميم الحالي. يسمح طلب الحركة الجديد بدخول خفيف للأقسام في الرئيسية العامة فقط: إزاحة 12px وتلاشي خلال 500ms عند الظهور مرة واحدة، دون حركة مستمرة. يحترم reduced motion، ولا يتغير سلوك لوحة التاجر. قائمة الهاتف والأسئلة والتنقل الداخلي تعمل؛ لا يوجد إرسال نماذج أو تغيير في الموقع الإنتاجي.


تعديل سلوك زر القائمة الجانبية: على الكمبيوتر يصغّر القائمة إلى شريط بعرض 68px مع أيقونات الروابط وأسمائها لقارئ الشاشة وتلميح عند المرور، بدل إخفائها بالكامل. يبقى الشعار ورابط واتساب مدير الحساب في الشريط المصغّر، وتتسع مساحة المحتوى مع احتساب عرضه. التوسيع يعيد أسماء الأقسام والقوائم الفرعية وبطاقة المدير كاملة. تفضيل التصغير محفوظ محليًا بمفتاح hala-sidebar-collapsed، مع قراءة التفضيل القديم كتصغير بدل الإخفاء. على الهاتف يبقى درج القائمة كاملًا ولا يتأثر بتفضيل الكمبيوتر.

### تحديث هدف الرئيسية وصفحات الحساب
بطلب المستخدم أزيل حجز الاجتماعات وكل روابط cal.com ونصوص الاستشارة من الرئيسية. الدعوة الأساسية في الهيدر والهيرو ورحلة التشغيل والخاتمة والزر الثابت هي «تسجيل الدخول»، إلى `/auth/login`. يوجد زر ثابت أسفل الصفحة طوال التمرير على الكمبيوتر والهاتف مع مساحة أسفل الفوتر تمنع حجب آخر محتواه. رابط إنشاء الحساب ثانوي إلى `/auth/register`، و`/auth/signup` يحيل إليه. روابط معاينة المنصة في الرئيسية أصبحت تفتح الدخول أيضًا.

صفحتا الدخول والتسجيل مستقلتان عن غلاف التاجر، بنفس IBM وRTL والهوية وحقول 43–44px وأزرار HeroUI. صورة توضيحية جانبية على الكمبيوتر، ونموذج واضح وحده على الهاتف. حُفظت حقول الأصل: البريد وكلمة المرور للدخول؛ الاسم والبريد والهاتف والدولة والنشاط وكلمة المرور وتأكيدها للتسجيل. قائمة الدول 250 قيمة من القائمة الظاهرة في صفحة التسجيل العامة الأصلية، وليست دول تغطية الخدمة. إظهار وإخفاء كلمة المرور والتحقق من الحقول والتطابق تعمل محليًا. نسيت كلمة المرور يفتح رابط الاستعادة الأصلي.

لا توجد خدمة مصادقة بالمشروع. النموذجان لا يرسلان البيانات ولا يحفظانها أو يمنحان جلسة أو يفتحان الداشبورد باعتبار المستخدم مسجلًا. الإرسال الصحيح يمسح الحقول ويظهر تنبيه معاينة واضحًا. يبقى الربط بالخدمة الفعلية مرحلة مستقلة.

### Hala Partner promotional artwork — 23 أكتوبر 2026
بطلب المستخدم أضيف البنر الأصلي كاملًا أعلى تفاصيل البرنامج مع الحفاظ على نسبته دون قص. يمكن فتحه بالحجم الكامل بالضغط عليه. محتواه الإعلاني من الصورة المقدمة، وليس شروطًا مستنتجة. أضيف أطلس3D شفاف مولد بهوية البنفسجي والأبيض ولمسات البرتقالي، بست أيقونات للمنتجات والبراند والمواد التسويقية والإعلانات والتوصيل والمتابعة. تستخدمه بطاقات المزايا وبطاقتا قائمة العروض، ولا تتغير أيقونات القائمة أو بقية الموقع. قسم المقدمة مضغوط بلمسة برتقالية ومزايا الربح، والتقديم سطح بنفسجي وزر أبيض. الهاتف يعرض الميزة والأيقونة جنبًا لجنب. النصوص والرسوم ونموذج التقديم محفوظة دون تغيير، مع احترام تقليل الحركة ودون حركة تلقائية جديدة. الأصول النهائية وبيان التوليد في `src/assets/offers/`.

### محتوى الرئيسية وصور البراند والحركة — 23 أكتوبر 2026
بناءً على طلب المستخدم، روجع المحتوى بمهارة Ibrahim Copywriting: عربية خليجية خفيفة، فائدة تشغيلية محددة لكل خدمة، تقليل التكرار وإزالة التعبيرات المصرية، دون اختلاق أرقام أو نتائج أو شهادات. تسجيل الدخول يظل هدف الرئيسية والزر الثابت، ولا تعود روابط حجز المواعيد. وحّدت عبارتا البداية والجديد في صفحة الحساب بنفس النبرة.

أضيفت صورتان مولدتان بمهارة ImageGen باستخدام الشعار الأصلي مرجعًا: طرود هلا للهيرو، وتسليم طرد يحمل شعار هلا لقسم تجربة العميل الجديد، بجانب صورة التجهيز السابقة. كلها تصورات براند موسومة توضيحية وليست مرافق أو عملاء فعليين. ملفات WebP محلية داخل src/assets/home. أضيفت ست أيقونات 3D للتوريد والتغليف والتأكيد والشحن والتحصيل والمنصة، من sprite شفاف 3×2 بنفس البنفسجي والبرتقالي؛ تعرض زخرفيًا دون تكرار نص الوصول. لا تتغير أيقونات Gravity أو غلاف لوحة التاجر.

طلب الحركة الإضافي يخص الرئيسية: دخول الأقسام 600ms مرة واحدة عند الظهور، تأخير كروت الخدمات 0/75/150ms على الكمبيوتر دون تأخير على الهاتف، ظهور بطاقة الهيرو والدعوة خلال 550–650ms، امتداد موصلات رحلة التشغيل بالتتابع، وميل خفيف لأيقونة 3D عند hover على أجهزة المؤشر فقط. لا حلقات مستمرة. reduced-motion يوقف الحركة كلها، وتغيير التفضيل أثناء التصفح يكشف الأقسام فورًا. الحركة لا تنشئ بيانات أو توحي بنشاط حي. زر الدخول الثابت لا يتحرك.

تصدير الرئيسية عبر `node scripts/export-standalone.mjs --home` ينشئ ../hala-home.html ويبدأ /home؛ الخيار الجديد لا يكتب فوق تصديرات لوحة التاجر أو النسخ المعتمدة. السلوك الافتراضي السابق للسكربت محفوظ.

أضيف زر التقديم لبرنامج Hala Partner أسفل البنر مباشرة، مع الإبقاء على زر نهاية الصفحة. كلا الزرين يفتح نفس النموذج المشترك الواحد دون تكرار معرّفات الحقول أو تغيير وظيفة التقديم. الزر العلوي بعرض كامل على الهاتف.

### بنر100%بروفت — 23 أكتوبر 2026
أضيف البنر المرسل من المستخدم إلى أعلى `/offers/100-products` كاملًا دون قص مع فتح بالحجم الكامل، وصُحح اسم العرض في القائمة والعناوين إلى «100% بروفت». مسار الصفحة محفوظ للتوافق. لا تزال الشروط التفصيلية غير متاحة؛ لا تُختلق من العنوان الإعلاني. الأصل في `src/assets/offers/hala-100-profit-banner.png`.

### تفاصيل100%PROFIT — 23 أكتوبر 2026
حلت تفاصيل المستخدم محل الحالة الخالية: استثمار1500دولار للمخزون، تمويل هلا1500للمخزون و3000للإعلانات، إجمالي6000 وإضافة4500. بطاقات التمويل تستخدم أصول3D الحالية. التسوية توضح خصم تكلفة الإعلانات من المبيعات المحصلة وتسوية المخزون وفق الاتفاق وتقارير المبيعات والتكلفة وصافي الأرباح. الشروط: حد أدنى1500،3شهور، للمسوقين المصريين بالسوق الخليجي،10مسوقين بعد القبول،14يوم أقصى تخزين دون طلبات. لا تضيف الصفحة ضمان أرباح أو شروطًا مالية خارج نص المستخدم. زر التقديم أعلى وأسفل يفتح نفس نموذج المعاينة المحلي باسم البرنامج؛ لا دفع أو تمويل فعلي. تحديث وصف بطاقة العرض بالقائمة، والمسار محفوظ.

### عملة وSKU تفاصيل المنتج
يظهر المكافئ التقريبي بالدولار بجانب تكلفة القطعة وسعر البيع بالريال بحجم11px، على أساس1دولار=3.75ريال وفق البنك المركزي السعودي (https://sama.gov.sa/en-US/Currency/FinExc/pages/currency.aspx). أضيف SKU أسفل العنوان مع نسخ وتأكيد نجاح أو فشل قابل للقراءة. رمز Magic Book هو TxzRIjPA من المرجع؛ بقية المنتجات تعرض عدم توفر الرمز حتى يأتي من مصدر البيانات، دون توليد رموز وهمية.

### خريطة الخليج المتحركة ومدونة هلا — 23 أكتوبر 2026
اعتمد المستخدم مقترح خريطة الخليج للهيرو وطلب حركة مستمرة. حل مكوّن `GulfMap` محل صورة الطرود في الهيرو، مع نفس النسق البنفسجي الفاتح والعنوان البرتقالي والشعار الأصلي. الخريطة SVG مبنية على حدود Natural Earth، مع مسارات زخرفية من الرياض إلى نقاط الكويت والبحرين وقطر والإمارات وعُمان. النقاط لا تمثل تتبعًا حيًا أو مواقع مستودعات. لا تتغير دعوات تسجيل الدخول أو الزر الثابت.

الاستثناء الجديد للحركة يخص الخريطة العامة فقط: تدفق الخطوط، نقاط تسير على المسارات، نبض المواقع وطفو الشعار بدرجات هادئة. تتوقف خارج الشاشة، ويمكن إيقافها أو استئنافها من زر الخريطة. مع تقليل الحركة تبدأ ثابتة؛ يسمح زر تشغيل صريح باختيار الحركة داخل الخريطة فقط. بقية حركة الموقع والداشبورد تتبع القواعد السابقة. على الهاتف تظهر الخريطة تحت النص دون تمرير أفقي.

أضيفت `/blog` و`/blog/:slug` خارج غلاف لوحة التاجر، مع رابط بالهيدر والفوتر وقسم معاينة بالرئيسية. تتضمن ثلاثة مقالات أصلية: الدفع عند الاستلام، المخزون والتجهيز، والاستعداد للتوسع في سوق خليجي. صفحة الفهرس تدعم البحث والتصفية والحالة الخالية؛ المقال له فهرس أقسام، مصادر أولية للقراءة، دعوة دخول ومقالات مرتبطة. لا أرقام سوقية أو نتائج تشغيلية أو خدمات جديدة مختلقة. الصور الثلاث مولّدة باستخدام الشعار الأصلي وتُوصف بوضوح كتوضيحية. بيانات النصوص في `src/data/blogPosts.js`، وصور WebP ومعلومات توليدها في `src/assets/blog/`. لا نشر على الموقع الإنتاجي أو CMS؛ المحتوى موجود في التطبيق المحلي وتصديره.

### جدول الفواتير — 23 أكتوبر 2026
تبويب الفواتير أصبح جدولًا واحدًا بكل الفواتير، صف لكل سجل: الرقم، تاريخ الإصدار، موعد الاستحقاق (تاريخ ووقت القاهرة)، الإجمالي، الحالة وزر عرض. الزر يفتح تفاصيل السجل نفسه في AppModal بلوجو هلا والمستلم والتواريخ والبنود والإجمالي. المصدر `walletInvoices` فارغ لعدم توفر سجلات فعلية؛ تظهر حالة خالية دون اختلاق فواتير أو تواريخ. «عرض نموذج فاتورة» إجراء مستقل يفتح القالب السابق الموسوم بوضوح كمعاينة، دون إضافته كسجل صادر. الجدول يتمرر أفقيًا داخل الكارت على الهاتف.

### خلفية هيرو الخليج المبسطة — 23 أكتوبر 2026
طلب المستخدم تبسيط خلفية خريطة الخليج الحالية. أصبحت خلفية الهيرو لونًا فاتحًا موحدًا #FAF9FD على الكمبيوتر والهاتف، وأزيل التوهج البنفسجي المحيط. ألوان الخريطة والحدود والشعار والمسارات وحركتها وأزرار التحكم محفوظة.

أضيفت ثلاث فواتير تجريبية بطلب المستخدم إلى `walletInvoices` بأرقام DEMO ومبالغ110 و45 و40USD. كل صف يحمل «تجريبية»، والتنبيه في الجدول والتفاصيل يوضح أنها ليست مطالبات فعلية ولا تغيّر الرصيد. التواريخ والحالات والبنود بيانات مثال مصرح بها للمعاينة؛ الإجماليات تطابق مجموع البنود باستخدام أسعار الخدمات الحالية. الفاتورة تفتح في نافذة أوسع مع حشو صفوف مضغوط.

تحديث بطلب المستخدم: المنتجات بدون SKU أصلي تستخدم رمز معاينة افتراضيًا فريدًا بصيغة HALA-0002 حسب ترتيب الكتالوج الحالي. يحتفظ Magic Book برمزه الأصلي، ونسخة الاختبار بنفس رمز المنتج الأصلي. هذه الرموز افتراضية للمعاينة وليست رموزًا واردة من النظام الفعلي.

### إبراز SKU وخيارات المنتج
أصبح SKU في لوحة بنفسجية فاتحة مستقلة بعنوان واضح ورمز22px وزر نسخ نصي. المكوّن ProductSku يدعم product.variants؛ كل عنصر يمثل تركيبة خيارات كاملة (options مثل اللون والمقاس) وله sku مستقل وزر نسخ وتأكيد خاص به. عند غياب رمز خيار يستخدم رمز المنتج مع لاحقة افتراضية منفصلة. تعرض كل التركيبات مباشرة حتى يمكن نسخ اللون أو المقاس الصحيح دون تغيير المنتج. الكتالوج الحالي لا يحتوي بيانات خيارات فعلية، لذا لا تُختلق ألوان أو مقاسات للمنتجات الحالية.

تصحيح حجم SKU بطلب المستخدم: شارة مدمجة بعرض المحتوى وخلفية بنفسجية خفيفة، تسمية SKU صغيرة والرمز15px وزر نسخ ملاصق. أزيل هيدر اللوحة للمنتج دون خيارات، وخُفض حشو صفوف الخيارات. التمييز بصري دون كارت كبير أو مساحة زائدة.

### الإشعارات وقائمة الحساب والوضع الداكن — 23 أكتوبر 2026
زر الحساب يفتح Popover من HeroUI فيه الاسم والمعرّف وروابط الإعدادات والمحفظة والنسخ وتبديل المظهر. الجرس يفتح قائمة الكل/غير المقروءة مع عداد وقراءة الكل. لا تتوفر إشعارات حقيقية؛ يبدأ فارغًا وزر «عرض أمثلة» يضيف ثلاثة أمثلة موسومة صراحة، لا تدعي أحداثًا فعلية. النقر يعلّم المثال مقروءًا وينقل لقسمه. الإغلاق بالخارج وEscape واستعادة التركيز من HeroUI؛ تفتح قائمة واحدة فقط. لا يوجد تسجيل خروج وهمي.
القمر/الشمس متاح بجانب الجرس وداخل الحساب، ويطبق المظهر على الجذر والبوابات والحوارات. الفاتح هو الأساس عند كل فتح أو إعادة تحميل؛ تبديل الداكن مؤقت للزيارة الحالية ولا يُحفظ في المتصفح. حيّدت ألوان الأسطح والنصوص والفواصل المشتركة بمتغيرات؛ الداكن بألوان الأسود والفحمي والنص الأبيض كما في تحديث 24 أكتوبر أعلاه، مع إبقاء ألوان الحالات والجرافات. على الهاتف تبقى الصورة والجرس والتبديل ونسخ المعرّف، ويخفى ملء الشاشة والاسم الطويل.

### صورة فريق هلا في الهيرو — 23 أكتوبر 2026
اختار المستخدم صورة فريق الفحص والتغليف المرفقة بدل خريطة الخليج في الهيرو. استُخدمت الصورة نفسها، محسنة إلى WebP، كاملة بنسبة3:2 دون قص الأشخاص أو الطرد، على الخلفية البسيطة #FAF9FD. تبقى دعوات الدخول والنصوص والزر الثابت والمدونة كما هي، ودخول الصورة مرة واحدة يحترم تقليل الحركة. مكوّن الخريطة محفوظ بالمصدر ولا يظهر في الهيرو الحالي.

### طباعة وتنزيل الفواتير — 23 أكتوبر 2026
الفاتورة أصبحت بتنسيق مستند رسمي: شعار هلا، عنوان عربي وإنجليزي، رقم وحالة، المُصدر والمستلم، تواريخ الإصدار والاستحقاق، جدول مضغوط، وإجمالي بارز. لا تُضاف أرقام ضريبية أو عنوان قانوني غير موثّق؛ فواتير المثال تحتفظ بوسمها. زرا «طباعة» و«تنزيل PDF» داخل نافذة العرض يعملان على الفاتورة المحددة فقط. المصدر `src/lib/invoiceExport.js` يرسم المستند بخط IBM والعربية على Canvas عالي الدقة ثم يحزم صفحات A4 في PDF محلي دون مكتبة أو خادم أو إرسال بيانات. الملف يحتوي صفحات مصورة واضحة للطباعة، وليس نصًا قابلاً للتحديد. الطباعة تستخدم نفس صفحات المستند داخل iframe معزول، ولا تطبع السايدبار أو قوائم الموقع. تقسيم تلقائي كل12بندًا، وتكرار ترويسة الصفحة، وإجمالي في آخر صفحة. أزرار التصدير تمنع التكرار أثناء التجهيز وتعرض خطأ عند الفشل. لا تغير الأرصدة أو حالات الدفع.

### عداد طلبات الدرافت في القائمة — 23 أكتوبر 2026
دائرة حمراء بجوار «طلبات الدرافت» تعرض إجمالي المصدر 31 ناقص الدرافت التي حُوّلت لطلبات جديدة خلال المعاينة، وتختفي عند الصفر. لا تنقص للإضافة اليدوية. خارج قسم الطلبات يظهر العداد على الرابط الرئيسي، وفي وضع الأيقونات يظهر على أيقونة الطلبات. نفس المكوّن في درج الهاتف، مع تسمية وصول للعدد. لا يوجد API؛ العدد يتبع لقطة الدرافت الحالية والتغييرات المحلية.

### تصميم مهام اليوم — 23 أكتوبر 2026
أضيف `TodayTasks` للرئيسية أسفل الفلاتر وقبل إحصائيات الطلبات، بهوية هلا وSection وHeroUI وأيقونات Gravity والعداد المشترك. كارت واحد بأربع خلايا على الكمبيوتر، واثنتين في الصف على الهاتف وخلية تحت360px. الأنواع: طلبات بياناتها ناقصة، شحنات تحتاج متابعة، متابعات مستحقة اليوم، ومنتجات مخزونها منخفض. الأعداد6 و4 و3 و2 أمثلة تصميم مستقلة عن اللقطات، موسومة بوضوح في أعلى الكارت وأسفله؛ لا تمثل مهام حساب حقيقية ولا تتغير بالفترة المختارة. تظهر المهام خارج حدود فترة الإحصائيات لأنها مفهوم للمهام الحالية. الأزرار تفتح نافذة معاينة مشتركة تشرح القائمة والإجراء المتوقعين عند الربط، دون ادعاء تصفية بيانات فعلية أو تعديل طلبات أو مخزون. لا إخفاء يدوي أو اكتمال وهمي، ولا API أو حركة إضافية. يدعم الوضع الداكن والأسطح المشتركة، وتبقى مؤشرات الرئيسية وبياناتها محفوظة.

### اختيار منتج هلا داخل الحاسبة — 23 أكتوبر 2026
زر مضغوط داخل «المنتج والإعلانات» يفتح AppModal للبحث في كتالوج المنتجات الحالي بالاسم أو SKU أو التصنيف. اختيار المنتج يعرض صورته وكوده وتصنيفه وتكلفة القطعة وسعر البيع المرجعي والمخزون، ويعبئ تكلفة الوحدة فقط دون تغيير باقي الافتراضات. يبقى تعديل التكلفة يدويًا متاحًا مع توضيح اختلافها عن سعر الكتالوج؛ «إدخال يدوي» يخفي بطاقة المنتج مع إبقاء القيمة قابلة للتعديل. إعادة التعيين تمسح اختيار المنتج أيضًا. تستخدم الواجهة المصدر المشترك products دون تكرار منتجات الاختبار أو اختلاق بيانات أو ربط API جديد. التصميم يتبع الألوان المشتركة ويدعم الوضع الداكن والهاتف.


### ضغط مهام اليوم وربط الاختصارات — 23 أكتوبر 2026
خُفض ارتفاع كارت مهام اليوم بإزالة أوصاف الخلايا وشارات الأولوية والتذييل الطويل، وجمع الأيقونة والعدد والعنوان بسطر مضغوط ثم رابط نصي مباشر. بقي التنبيه القصير «أعداد توضيحية» واضحًا. أزيلت نافذة الشرح. الدرافت يفتح /orders/drafts، والشحنات تفتح /shipments?status=failed، والمؤجل /orders?status=deferred. يدعم جدولا الطلبات والشحنات معامل status مع التحقق من القيم، وتبديل الحالات ومسح الفلاتر يحدثان الرابط. المخزون يفتح كتالوج المنتجات /products?sort=stock-asc مع ترتيب «الأقل مخزونًا»؛ لا توجد صفحة مخزون مستقلة أو حدود تنبيه محددة، فلا يفترض انخفاض كمية بعينها أو ينشئ صفحة وهمية. اختيار ترتيب آخر ومسحه يحدث الرابط أيضًا. الأعداد ما زالت أمثلة تصميم مستقلة ولا تُستخدم لتوليد سجلات مفقودة. التخطيط أربع خلايا على الكمبيوتر واثنتان على الهاتف، مع روابط فعلية قابلة للفتح والنسخ ولوحة المفاتيح.

### إبراز إضافة المنتجات — 23 أكتوبر 2026
أزرار إضافة/اختيار المنتجات تستخدم الفئة المشتركة `product-add-button`: بنفسجي أساسي ونص متباين، خط14px بوزن600، أيقونة21px، ارتفاع44px على الأقل وعرض148px على الأقل. طُبقت على الطلب الجديد وتعديل الدرافت ونافذة إضافة المحدد والكتالوج وتفاصيل المنتج وتأكيد إضافته للقائمة واختيار المنتج في الحاسبة. أزرار تعديل العروض الحالية تحتفظ بمعناها الثانوي. على الهاتف يكون زر الطلب بعرض السطر وارتفاع46px على الأقل، مع نفس قواعد التركيز والتعطيل المشتركة. لا تغيير في إجراءات حفظ أو إضافة البيانات.

### الشعار الكامل المرفق — 23 أكتوبر 2026
استُبدل أصل الشعار بالصورة الجديدة المرفقة من المستخدم. مكوّن BrandLogo مشترك في القائمة والدرج والهيدر العام وتسجيل الدخول والمدونة والفوتر ومعاينة الفاتورة. يعرض الصورة داخل إطار SVG متناسب بهامش آمن حول كامل العلامة البرتقالية وكلمتي Hala وkommers؛ يُستبعد الفراغ الأبيض الخارجي فقط. أزيل الاعتماد على صورة مزاحة بإحداثيات سالبة. الإطار104×58px،88×49px لهيدر الهاتف و46×29px للقائمة المصغرة. الفواتير المطبوعة والمنزلة تستخدم نفس الأصل ونفس حدود العرض الآمنة. الشعارات المطبوعة داخل الصور والبنرات الترويجية المرفقة محفوظة كما هي.

### هلا لاند — 23 أكتوبر 2026
قسم `/hala-land` بعد المنتجات في القائمة، بتبويبي صفحات الهبوط وإعدادات المتجر. الواجهة تستخدم غلاف هلا وIBM وGravity والأسطح والحقول المضغوطة المشتركة، مع الهاتف والوضع الداكن. المتجر الواحد يشمل الاسم والشعار ومعرّف الرابط والتواصل، COD وPaymob المركزي، معرّفات Meta وTikTok، محتوى المشاركة ورسالة النجاح وزر واتساب. الدفع الإلكتروني والنشر والبكسلات إعدادات فقط لحين ربط النظام، دون أسرار أو سكربتات تتبع أو تحصيل فعلي.

المحرر `/hala-land/pages/new` و`/hala-land/pages/:pageId/edit` يختار منتجًا من الكتالوج وعرضًا من سياق العروض المشترك مع صفحة المنتجات، أو كمية وسعر إجمالي يدويين. يرفع حتى20صورة PNG/JPEG/WebP، كل منها حتى5ميجابايت، مع فحص صلاحية الصورة وترتيب بأزرار ذات أسماء واضحة وحذف. المسودات وصورها والشعار وإعدادات المتجر محفوظة في IndexedDB عبر `src/services/halaLand.js`؛ تحديث الواجهة وإشعار النجاح يأتيان بعد إتمام معاملة التخزين. تكرار رابط الصفحة ممنوع داخل معاملة ذرية، والنسخ يولّد رابطًا جديدًا. القائمة تبدأ فارغة دون سجلات مصطنعة، وتدعم التعديل والنسخ والحذف بتأكيد. التعديلات غير المحفوظة لها تنبيه عند مغادرة روابط التطبيق أو تحديث المتصفح.

المعاينة `/hala-land/preview/:pageId` مستقلة خارج غلاف الإدارة، مع عرض هاتف أو كمبيوتر. الصور متتابعة دون فجوات، ثم فورم عنوان سعودي واختيار الدفع وإجمالي العرض وزر طلب. المعاينة توضح حدودها؛ COD ينشئ طلبًا محليًا في سياق الطلبات الحالي مرة واحدة للإرسال نفسه، بمصدر هلا لاند ومرجع الصفحة ظاهر في التفاصيل. هذه الطلبات تبقى في جلسة التطبيق فقط؛ لا تُرسل لخدمات هلا. Paymob معطّل للتحصيل، والنشر معطّل لحين الربط. يُرفض الطلب إذا تغيرت نسخة الصفحة منذ فتح المعاينة. إعدادات المشاركة محفوظة للنشر لاحقًا، دون ادعاء بطاقة مشاركة عامة. رابط المتجر الافتراضي وصفحاته تحت نطاق هلا لاحقًا؛ لا دومين عام أو Backend جديد في هذه المرحلة.

### ضغط إعدادات هلا لاند ومكان الفورم — 23 أكتوبر 2026
إعدادات المتجر أصبحت أكثف: حشو12px وفواصل8–10px وحقول34px على الكمبيوتر؛ هوية المتجر بعرض عمودين والدفع بعمود في الصف الأول، ثم التتبع والتواصل والإعدادات المتقدمة بثلاثة أعمدة عند1150px فأكثر. عند العرض المتوسط عمودان، وعلى الهاتف عمود واحد وحقول40px. تحافظ على IBM وRTL والألوان والوضع الداكن، وتعرض البيانات أكثر في نفس الشاشة.
أُضيف `formPlacement` لإعدادات المتجر، افتراضيًا `inline` للمتاجر المحفوظة السابقة، مع اختيار «في نفس صفحة المنتج» أو «في صفحة شراء مستقلة». يطبق على كل صفحات المتجر. الخيار المستقل يعرض الصور وزر اطلب الآن في صفحة المنتج، ويفتح `/hala-land/preview/:pageId/checkout` بفورم الشراء فقط وملخص العرض ورابط رجوع للمنتج. تبقى قواعد الطلب والدفع وحدود المعاينة والحفظ المحلي نفسها؛ لا تُنسخ صور صفحة المنتج إلى صفحة الشراء المستقلة.

### جدول صفحات الهبوط وإعدادات الصفحة والعروض — 23 أكتوبر 2026
قائمة هلا لاند أصبحت جدولًا RTL مضغوطًا بدل البطاقات استجابة للمرجع المرسل. أعمدته: تحديد، الصفحة/المنتج وصورة الكتالوج وSKU، حالة المسودة المحلية، مخزون الكتالوج، سعر العرض، التاريخ، ثم تعديل ومعاينة ونسخ وحذف. البحث بالاسم والكود، والترتيب بالتاريخ، والتحديد والحذف الجماعي بتأكيد ومعاملة ذرية. يظهر الجدول حتى دون صفحات مع حالة فارغة، دون نسخ منتجات المرجع كصفحات وهمية. الصفحات الجديدة تسجل createdAt حقيقيًا؛ القديمة التي لا تملك تاريخ إنشاء تعرض آخر تعديل بتسمية واضحة. على الهاتف يُمرر الجدول داخل حاويته فقط. تحفظ هوية هلا وIBM وGravity والوضع الداكن.

زر إعدادات الصفحة يفتح نافذة عريضة820px قابلة للتمرير، بعمودين على الكمبيوتر وعمود على الهاتف. الخيارات مستقلة لكل صفحة: نص زر الشراء، مكان الفورم (اتباع المتجر/نفس الصفحة/مستقلة)، تخطي السلة، الزر الثابت، شحن مجاني، الفورم قبل الصور، إخفاء الهيدر والكمية، عرض المخزون من الكتالوج، وإخفاء من قائمة المتجر عند النشر. المراجعات وعدّ الزوار يحتاجان مصادر فعلية ولا يُعرضان كبيانات افتراضية. العد التنازلي يعتمد على موعد انتهاء صريح يحدده التاجر؛ يتوقف إنشاء الطلب بعد انتهائه. المخزون موسوم بأنه من كتالوج المعاينة ولا يُختلق رقم ندرة.

حتى5عروض لكل صفحة بكميات مختلفة؛ لكل عرض كمية وإجمالي سعر بيع ونص شراء ونص مساعد ووصف مساعد وإخفاء سعر القطعة المحسوب وشحن مجاني. الفورم يعرض اختيار العرض ويغيّر الإجمالي والكمية المسجلة في الطلب بناءً عليه. تبقى quantity/price الأولى للتوافق مع المسودات السابقة، وتُقرأ المسودات ذات العرض الواحد دون فقدان بيانات. تعطيل تخطي السلة يضيف ملخص سلة على `/hala-land/preview/:pageId/cart` ثم فورم الشراء، مع حفظ العرض المختار في الرابط بين الخطوات. النشر والدفع والتتبع الفعلي لا تزال تنتظر الربط.

### مساحة تعديل اللاند والفورم المستقل والخمس مسودات — 23 أكتوبر 2026
المحرر يبدأ بمساحة عرض حية للنسخة غير المحفوظة، باختيار الهاتف أو الكمبيوتر. اختيار صورة يفتح استبدالها أو ترتيبها أو حذفها، واختيار الفورم أو زر الشراء أو العروض يتيح تعديل النصوص والأسعار مباشرة. العرض لا يرسل طلبات؛ تجربة الإرسال من المعاينة الخارجية بعد الحفظ. يدعم لوحة المفاتيح والهاتف والوضع الداكن.
لكل صفحة كائن form مستقل محفوظ مع المسودة: عنوان ووصف ونص زر الإرسال ورسالة نجاح اختيارية تتبع رسالة المتجر عند تركها فارغة، ومفاتيح إظهار الملاحظات والعنوان الوطني الاختياري. تبقى الحقول السعودية الأساسية والتحقق ثابتين. خيار نفس الصفحة/صفحة مستقلة مستقل لكل لاند. العرض داخل المحرر يُظهر تركيب الفورم للتحرير في الحالتين؛ المعاينة الخارجية تطبق مكانه الفعلي.
بطلب المستخدم تُضاف خمس لاندات تجريبية مرة واحدة من صور ومنتجات الكتالوج وأسعارها المرجعية: الكتب والساعة والمطحنة وبخاخ الأسنان وقهوة بلوم، وكلها مسودات معنونة «تجريبية» قابلة للتعديل والحذف. لا تُعد عروضًا فعلية معتمدة. علامة تخزين دائمة ومعاملة ذرية تمنع تكرارها بعد التحديث أو إعادة إنشائها بعد حذفها، وتحافظ على المسودات القائمة وإعدادات المتجر.

### تصنيف الخصومات — 23 أكتوبر 2026
أضيف «خصومات» بعد كل التصنيفات، بلون برتقالي وأيقونة هدية ولمعة تمر مع حركة قصيرة متكررة كل 3.6 ثانية بطلب المستخدم لحركة لافتة. لا توجد ومضات أو تغيير توزيع؛ تتوقف عند التحويم والتركيز، وتلغى كليًا مع prefers-reduced-motion. يدعم الوضع الداكن. الفلتر يعدّ ويعرض منتجات يكون originalCost فيها أكبر من cost؛ لا توجد أسعار قبل الخصم في المصدر الحالي، لذلك يظهر صفر وحالة «لا توجد خصومات متاحة حاليًا» دون اختراع أسعار أو خصومات. الكاتجري متاح في قوائم المنتجات التي تدعم التصنيفات.

تعديل 24 أكتوبر: خلفية تصنيف الخصومات أورنج صريح #F46A16 بنص وأيقونة أبيض، بدل الدرجة الصفراء الفاتحة، مع أورنج أغمق للتحديد والوضع الداكن.

تعديل 24 أكتوبر: أزيل الشادو من كارت فلاتر وتصنيفات المنتجات `.catalog-controls` بطلب المستخدم؛ بقية تنسيق الكارت محفوظ.

### تفاعل الكروت بالماوس — 24 أكتوبر 2026
بطلب المستخدم أضيف هايلايت خفيف مشترك لكروت HeroUI ومؤشرات الرئيسية والرئيسية٢ وبطاقات الخدمات والمدونة والتمويل: حد داخلي بنفسجي22% وظل7% دون تحريك الكارت أو تغيير أبعاده. الأيقونة الزخرفية في رأس الكارت تميل5درجات وترتفع2px وتكبر1.06 خلال220ms عند مرور الماوس، وتعود عند الخروج. لا دوران مستمر ولا حركة لأيقونات أزرار الحذف أو القوائم أو الحقول. في الكروت المتداخلة يستجيب السطح الأقرب فقط. يسري على شاشة بمؤشر دقيق يدعم hover، ويحافظ على معاني ألوان الحالات. مع تقليل الحركة يبقى الهايلايت ثابتًا دون انتقال أو حركة للأيقونة. الطباعة واللمس لا يحصلان على هذا التأثير. هذا استثناء مصرح به لقاعدة حركة الأيقونات السابقة؛ تبقى قواعد عدّ الأرقام وحركة الكروت نفسها كما هي.

تعديل لاحق 24 أكتوبر: أُلغي الهايلايت البنفسجي والظل المرتبط بمرور الماوس من كل الكروت بطلب المستخدم. بقيت حركة الأيقونات وحدها بنفس قواعد تقليل الحركة واللمس والطباعة.

### تحسين هلا لاند — 24 أكتوبر 2026
ضغط مقدمة القائمة والتبويبات وزر الإنشاء، مع تنبيه واحد قابل للفتح يشرح الحفظ المحلي وحدود النشر والطلبات التجريبية. مصدر المخزون يظل ظاهرًا. اسم الصفحة يعرض سطرين، ويظهر كاملًا عند تركيز الرابط أو فتح «الاسم كاملًا»؛ يحذف سطر المنتج الثانوي فقط عندما يكون الاسم موجودًا داخل اسم الصفحة.
عمود الإجراءات مثبت عند الطرف الأيسر في جدول RTL. «تعديل» ظاهر، والمعاينة والنسخ والحذف في قائمة HeroUI تدعم الأسهم وEscape وإعادة التركيز؛ تأكيد الحذف الفردي والجماعي محفوظ. المسودات بشارة هادئة، والأخطاء بالأحمر، دون اختراع حد لنقص المخزون.
انتقالات الألوان150ms، ومؤشر التبويبات180ms، ونوافذ هلا لاند180ms بظهور تدريجي وإزاحة4px بدل حركة حاوية HeroUI الافتراضية. دعم prefers-reduced-motion يشمل هذه الحركات والقوائم. لا حركة مستمرة أو تحريك للبطاقات.
الحفظ له حالة مستقلة عن تجهيز الصور والشعار: «جارٍ الحفظ…» ثم «تم الحفظ» مع علامة نجاح بعد إتمام التخزين فقط؛ التعديل أو الفشل يلغي النجاح. الأخطاء معلنة بـalert. بعد إنشاء مسودة تحدث قائمة المحرر قبل الانتقال لمسارها حتى لا تظهر «الصفحة غير موجودة». لا تغيير لواجهات التخزين أو البيانات.

### قالب Sitar الثابت ومحتوى الثقة — 23 أكتوبر 2026
طلب المستخدم اعتماد شكل قالب Lightfunnels Sitar على الرابط `https://www.lightfunnels.com/preview/ts_kjUv0feEi_xh5RBSA1o4k`. فُحصت الصفحة الرئيسية ثم «Product Page - COD Checkout» الملائمة لصفحات المنتج الواحد، على الكمبيوتر والهاتف. أصبح العرض الافتراضي للصفحات القديمة والجديدة قالبًا ثابتًا: هيدر أبيض وشريط إعلان اختياري، صور المنتج يمينًا والعنوان والسعر الأحمر والفورم يسارًا على الكمبيوتر، وعمود واحد على الهاتف؛ أزرار سوداء مستطيلة وفواصل رفيعة، ثم شريط خدمات وسياسات وأسئلة شائعة وتذييل داكن. يحافظ المحرر وغلاف الإدارة على هوية هلا، ويستعمل القالب IBM وGravity والأصول المحلية ويدعم الوضع الداكن. لا ينقل محتوى حقيبة المرجع أو شعار متجره أو مراجعاته أو أسعارَه إلى منتجات التاجر.
المكونات المشتركة `LandSalesTemplate.jsx` تُستخدم في المحرر والمعاينة. الصور بمعرض قابل للاختيار وصور مصغرة دون قص محتواها. قسم «المحتوى والثقة» يحرر الإعلان، عنوان المنتج والوصف القصير والتفصيلي والمميزات (سطر لكل ميزة)، تفاصيل التوصيل ورسومه والإرجاع والضمان والخصوصية وبيانات البائع، وحتى5أسئلة خاصة بالمنتج. الخانات فارغة افتراضيًا وتُحفظ في content لكل صفحة، ولا يختلق القالب ضمانًا أو مدة توصيل أو مراجعات أو شارة توثيق. اسم المنتج والسعر والكمية من الكتالوج وعروض الصفحة. الشحن المجاني لا يظهر إلا بتفعيله، وإلا يوضح أن إجمالي الطلب التجريبي للمنتجات ورسوم التوصيل لم تُحدّد. نص التوصيل وصفي ولا يحسب رسومًا. التواصل عبر واتساب يتبع إعدادات المتجر.
القالب يتبع خيارات نفس الصفحة/صفحة مستقلة/سلة، والفورم المستقل لكل لاند، ولا يغير خدمة إرسال الطلب أو يفعّل Paymob أو تتبعًا. تظهر الأسئلة العامة الصادقة عن خطوات الطلب وحدود المعاينة، والأسئلة الخاصة فقط عند اكتمال السؤال والإجابة. التنقل بين أقسام اللاند يستخدم تمريرًا داخل الصفحة دون تعديل hash الخاص بالموجّه. ضبط formBeforeImages يعمل على العرض ذي العمود الواحد؛ الكمبيوتر يحتفظ بالصورة والفورم جنبًا إلى جنب. تحسين التحويل هدف تصميمي يحتاج بيانات واختبارات بعد الربط، وليس نسبة نجاح أو تحسنًا مقاسًا في هذه المرحلة.

### شريط الشراء وحزم العروض الثابتة — 24 أكتوبر 2026
بطلب المستخدم أصبح شريط الشراء مطابقًا لتركيب المرجع: السعر الفعلي يمينًا مع حالة الدفع عند الاستلام حسب إعداد المتجر، وزر أسود عريض بحواف مستديرة وأيقونة حقيبة على اليسار. الضغط على هذا الشريط يفتح فورم نفس اللاند في AppModal فوق الصفحة، بما فيها الصفحات ذات الفورم المستقل أو السلة؛ بقية مسار الشراء يتبع إعداد الصفحة. نسخة واحدة من الفورم تُركّب في كل مرة، والبيانات والعرض المختار وقفل الإرسال محفوظة في حالة الصفحة عند إغلاق النافذة وإعادة فتحها. Escape وزر الإغلاق وإعادة التركيز من النافذة المشتركة. يعرض المحرر نفس الشريط ونافذة فورم توضيحية دون إرسال. خيار تعطيل الالتصاق يحافظ على مكان الشريط داخل الصفحة دون تغيير شكله.
حزم العروض مكون مشترك بين المعاينة والمحرر: كروت كبيرة نسبيًا، السعر يسارًا والنص والاختيار يمينًا، حد واضح للمحدد، عرض القطعتين أخضر وعرض الثلاث قطع بنفسجي مع شارة وحركة دخول واحدة متدرجة؛ تُلغى الحركة مع تقليل الحركة. تستخدم أسماء محايدة «عرض القطعتين» و«عرض الثلاث قطع»؛ لا تدّعي الأكثر مبيعًا دون بيانات. يحسب السعر المشطوب والتوفير من عرض قطعة واحدة مسجّل في الصفحة × كمية العرض، ويظهران فقط عندما يكون إجمالي الحزمة أقل فعليًا. لا تُنشأ أسعار أو عروض إضافية تلقائيًا. يحتفظ السعر بالريال والتحقق السعودي وحدود المعاينة المحلية، ولا يفعّل الدفع الحقيقي.

### فورم مضغوط وسياسات وألوان اللاند — 24 أكتوبر 2026
طلب المستخدم أن تصبح ألوان صفحات اللاند أسود وأحمر. يسري ذلك داخل قالب اللاند والمعاينة والفورم فقط: أزرار سوداء، أسعار وشارات عروض وإطار أحمر، أسطح محايدة، ووضع داكن محايد. يحل هذا محل الأخضر والبنفسجي السابقين للحزم؛ ألوان إدارة هلا محفوظة. الفورم كارت بارز بظل هادئ وهالة حمراء ثلاث دورات فقط، دون تغيير أبعاده، وتُلغى الحركة مع تقليل الحركة. حقول بأيقونات Gravity، عنوان بيانات العميل، وهوية هلا لاند والسعودية والريال وتنبيه المعاينة المحلية.
إزالة حقل المدينة بطلب المستخدم خاصة بفورم هلا لاند. يمرر مسار هلا لاند وسيط تحقق مستقل requireCity:false في الواجهة والخدمة؛ يبقى التحقق السعودي من الهاتف والمنطقة والحي والعنوان، وتبقى المدينة مطلوبة في محرر الطلبات العادي. لا تُختلق مدينة بديلة. العنوان الوطني والملاحظات تحت «بيانات إضافية (اختياري)» مع فتحها عند خطأ العنوان الوطني. حقول الاسم والهاتف والمنطقة والحي في عمودين، والعنوان كامل العرض. نافذة الشراء تعرض ملخص العرض مع «تغيير العرض» لفتح نفس كروت «اختر العرض المناسب لك»؛ الحقول الأساسية والزر تظهر معًا على390×844، مع تمرير احتياطي للشاشات الأصغر والتكبير والأخطاء. خارج النافذة تبقى كروت العروض كاملة.
بطلب المستخدم سُجلت عروض تجريبية في مسودة Magic Book الحالية في IndexedDB: قطعة15، قطعتان24، ثلاث قطع33ريال، موسومة «عرض تجريبي قابل للتعديل»، دون تعديل سعر الكتالوج. تستعاد بعد التحديث.
سياسات المستخدم المعتمدة في config/halaLandPolicies.js: شحن مجاني لكل المنتجات داخل السعودية، إرجاع مجاني خلال١٤يومًا من الاستلام، ودعم طوال أيام الأسبوع. قسم بعد الفورم يعرض سياسات قابلة للفتح ثم شبكة خدمات من4خانات مع الدفع عند الاستلام حين تفعيله. لا ضمان30يومًا دون بياناته. الشحن المجاني ينعكس في عرض المنتج والعروض وملخص الطلب ووسم الطلب المحلي؛ يتقدم على مفاتيح الشحن القديمة لكل عرض. يظل النشر والتحصيل والإرسال الفعلي خارج المرحلة الحالية.

تعديل لاحق 24 أكتوبر: العروض غير المحددة أصبحت بإطار وشارة ونص توفير أسود على خلفية محايدة؛ العرض المحدد وحده يأخذ الإطار والتوفير والشارة الحمراء. في الداكن الحدود والنصوص المحايدة فاتحة للقراءة والشارات سوداء، ويبقى المحدد أحمر. قلّت المسافات الرأسية للهيدر، مقدمة المنتج، السياسات، شبكة الخدمات، أقسام المعلومات والأسئلة والتذييل بنحو6–10px لكل قسم، مع عنوان منتج22px وأيقونات خدمات44px. لا تغيير لصور المنتج أو محتواه أو الأسعار أو ارتفاعات حقول الفورم وأزرار اللمس.

تعديل ترتيب الفورم 24 أكتوبر: الحقول عمود واحد دائمًا، بالترتيب الاسم، الجوال السعودي، المنطقة (قائمة مناطق السعودية الـ13)، العنوان التفصيلي، ملاحظات العميل الاختيارية، العنوان الوطني الاختياري. الملاحظات والعنوان الوطني ظاهران دون طي أو مفاتيح إخفاء. أزيل حقل الحي المنفصل إلى جانب المدينة؛ يطلب مثال العنوان المدينة والحي والشارع والمبنى. سياسة تحقق خاصة بهلا لاند لا تشترط حقلي المدينة/الحي المنفصلين وتتحقق من المنطقة ضمن القائمة في الواجهة والخدمة؛ بقية محرر الطلبات ما زالت تتطلبهما. تستمر قواعد الهاتف والعنوان الوطني والعنوان التفصيلي. يسمح الفورم بالتمرير عند زيادة الارتفاع بدل تصغير الحقول أو إخفاء بياناتها.

### نماذج آراء باللهجة السعودية — 24 أكتوبر 2026
أضيف قسم «وش يقولون عملاؤنا؟» في القالب المشترك بين المعاينة والمحرر، بعد معلومات المنتج وقبل الأسئلة. ستة كروت بنصوص سعودية عامة عن وضوح المعلومات والشراء والعروض، وأسماء أولى ومدن توضيحية. القسم وكل كارت موسومان بوضوح بأنهما نماذج تجريبية وليسا تقييمات حقيقية. النجوم حمراء توضيحية، دون متوسط تقييم مختلق أو عدد مراجعات حقيقي أو شارة عميل موثّق أو تاريخ شراء. كارت واحد بالهاتف وعمودان عند600px، بخط IBM وألوان اللاند المحايدة والأسود والأحمر. لا يوجد زر كتابة مراجعة وهمي أو إرسال بيانات جديد؛ لا يُنشر هذا المحتوى كتقييمات فعلية.

تعديل أزرار الشراء 24 أكتوبر: أضيف زر بعد شبكة خدمات المتجر وزر بعد كروت الآراء، مع الحفاظ على الهيدر والزر الختامي وشريط الشراء. الأزرار الجديدة والسفلية تفتح فورم نفس الصفحة في نافذة مع الاحتفاظ بالعرض المختار، وفي المحرر تفتح معاينة الفورم دون إرسال. نصوصها واضحة ومتنوعة («اطلب الآن - الدفع عند الاستلام»، «اختر عرضك واطلب الآن»)، وأزرار سوداء44pxعلى الأقل، دون إضافة روابط نشر أو دفع وهمية.

### ضغط قائمة التقييمات وملخصها — 24 أكتوبر 2026
بطلب المستخدم أصبحت نماذج الآراء الستة قائمة بعمود واحد في كل المقاسات، دون سلايدر أو طي، مع دمج الاسم والمدينة والنجوم في رأس صغير وتقليل حشو الكارت. أزيل تكرار ملاحظة المثال داخل كل كارت، وبقي تنويه واضح فوق القائمة يشمل الآراء والأرقام. أضيف فوقها ملخص «تم شراء المنتج١٥٠٠طلب» و«تقييم العملاء٤٫٩من٥نجوم» بالقيم التي طلبها المستخدم، موسوم ببيانات تجريبية للمعاينة فقط حتى ربط بيانات فعلية. لا تغيير لبيانات الطلبات أو تقييمات حقيقية أو التخزين.

### سعر الخصم والزوار والمدة التوضيحية — 24 أكتوبر 2026
بطلب المستخدم يظهر سعر العرض الحالي تحت «بعد الخصم»، وسعر سابق توضيحي مشطوب محسوب كخصم20% للمعاينة فقط (السعر الحالي÷0.8)، دون تغيير سعر العرض أو الكتالوج أو إجمالي الطلب. كتلة «بيانات تجريبية للمعاينة» تضم زوارًا بين800و1500 بقيمة مشتقة لكل منتج وثابتة، ومدة بداية من3إلى18ساعة. الموعد محفوظ محليًا لكل منتج ويستمر بعد التحديث، ولا يعاد تشغيله بعد انتهائه. عند تعذر التخزين يبقى ثابتًا في جلسة الصفحة. الموعد الفعلي الصريح في إعدادات الصفحة يتقدم على الموعد التجريبي؛ الموعد التجريبي لا يمنع طلبًا ولا يكتب إلى إعدادات العرض. لا تمثل الزوار تحليلات فعلية ولا السعر السابق سجل أسعار حقيقيًا. يظهر نفس المكوّن في المحرر والمعاينة.

تعديل إبراز الزوار والعدّاد 24 أكتوبر: عدد الزوار بشارة سوداء وأرقام23px، والعدّاد البارز بأربع خانات (أيام/ساعات/دقائق/ثوانٍ) بأرقام حمراء29px وأسماء واضحة. ترتيب الأرقام الزمني LTR مع تسميات عربية، دون ومضات أو نبض. تبقى بيانات المعاينة موسومة، وحالة انتهاء المدة والموعد السابق محفوظين. التغيير البارز خاص بكتلة الترويج؛ العدّاد العادي يحتفظ بتنسيقه السابق.

### كثافة اللاند الكاملة — 24 أكتوبر 2026
رفض المستخدم التوسع البصري للعداد وطلب ضغط اللاند كلها لإظهار معلومات أكثر. استُبدل الترويج الكبير بشريط صغير للزوار وعدّاد بخانات18px، مع تنويه المعاينة وموعد الانتهاء وتثبيت البيانات. صور المعرض كاملة دون قص، مع صور مصغرة40×34. وبتعديل لاحق من المستخدم تملأ الصورة عرض المعرض بالكامل بارتفاع تلقائي يتبع أبعادها الأصلية على الهاتف والكمبيوتر والمحرر، دون سقف ارتفاع ثابت أو تمديد أو قص. العناوين18px للهاتف، وحشو الأقسام10–12px، وتقليل مسافات المنتج والعروض والفورم والسياسات والخدمات والتقييمات والأسئلة والتذييل. تبقى الآراء الستة ظاهرة، والمحتوى والقيم وترتيب الحقول محفوظة. الحقول40px، زر الإرسال44px، وأزرار الطلب42px. أزيلت هالة وحركة الفورم في القالب المضغوط. لا حذف للبيانات أو تعديل التخزين والأسعار.

### عرض ثلاث قطع لكل لاند — 24 أكتوبر 2026
تُضاف مرة واحدة إلى صفحات هلا لاند المحفوظة باقة «اشتري ثلاث قطع»، بسعر ثلاثة أمثال سعر القطعة الحالي (أو السعر النسبي للعرض الأساسي عند غياب القطعة الواحدة)، بالتقريب لأقرب هللة. لا يضاف خصم مختلق ولا يستبدل عرض ثلاث قطع موجود. تبقى العروض الأصلية ومعرّفاتها والتعديلات اللاحقة محفوظة، والحد الأقصى خمسة عروض. الإضافة المحلية تتم في معاملة واحدة قبل تحميل الصفحات، ويُحفظ العرض للاختيار والطلب بنفس التسعير.

### تمييز طرق الدفع — 24 أكتوبر 2026
كارت الدفع عند الاستلام رمادي، وكارت الدفع أونلاين أزرق هادئ مع حدود أوضح عند التحديد، ودعم الداكن. تحت الأونلاين شارات نصية مع أيقونة محفظة لمدى وتمارا وApple Pay، موسومة كوسائل مقترحة عند الربط؛ لا تعني تكاملًا فعليًا مع Paymob أو تفعيل هذه الوسائل. يبقى التنويه وتعطيل إتمام الدفع أونلاين كما هما، وتظهر طرق الدفع حسب إعدادات المتجر.
### بيانات اللاند قبل المحرر — 24 أكتوبر 2026
تبدأ صفحة إنشاء وتعديل اللاند بقسم مستقل «بيانات اللاند والمنتج» قبل «عرض اللاند وتعديلها»: اسم اللاند ومسارها، اختيار منتج من كتالوج هلا وملخصه، ثم رفع الصور وترتيبها وحذفها. عمودان مضغوطان على الكمبيوتر، وعمود واحد بالهاتف؛ قائمة الصور تتمرر داخليًا عند زيادة العدد لتبقى المعاينة قريبة. نفس الحالة والتحقق والحفظ المحلي، والعروض متاحة في محرر المعاينة ومن زر العروض أعلى الصفحة.
زر «العروض» في شريط إجراءات صفحة اللاند بجانب إعدادات الصفحة يعرض عدد العروض، ويفتح نافذة لإضافة حتى خمسة عروض وتعديل الكمية وإجمالي السعر ونصوص العرض والشحن. يستخدم محرر العروض المشترك ونفس حالة المسودة، ويعرض أخطاء العروض تلقائيًا في النافذة عند محاولة الحفظ. لم يعد قسم العروض الكامل أسفل المعاينة؛ تظل معاينة تعديل العروض متاحة داخل المحرر.

تعديل لاحق 24 أكتوبر: استُبدلت شارات الدفع بصورة الشعارات الأصلية التي أرسلها المستخدم (ماستركارد، فيزا، مدى، تابي، تمارا وApple Pay)، مع عرض نطاق الشعارات وسط الصورة بحجم متجاوب وإبقاء توضيح انتظار التفعيل. أزيلت مجموعة السياسات القابلة للفتح (الدفع عند الاستلام، الشحن، الإرجاع، الدعم) من القالب المشترك بطلبه؛ تبقى شبكة مزايا الخدمات المختصرة.

تعديل الأسئلة 24 أكتوبر: أربعة أسئلة افتراضية لكل المنتجات عن الشحن المجاني، طلب الاستبدال بالتواصل مع الدعم دون وعد بشروط غير معتمدة، الإرجاع المجاني خلال14يومًا، وطرق الدفع مع حالة الربط. تبقى الأسئلة المخصصة. حُذف بلوك «راجع عرضك وأكمل بياناتك» وزر الشراء الختامي المصاحب له.

### طريقة عرض صور اللاند — 24 أكتوبر 2026
اختيار ظاهر داخل كارت الصور بين «معرض المنتج» (الافتراضي للصفحات السابقة) و«صور تحت بعض». العرض المتتابع يظهر جميع الصور بنفس ترتيبها بعرض اللاند دون فواصل أو قص، وبعمود واحد حتى على الكمبيوتر، مع بقاء الفورم والمحتوى وإمكانية تعديل كل صورة. ينعكس الاختيار فورًا في المحرر ويُحفظ في إعدادات الصفحة المحلية ويستخدمه عرض المعاينة المستقل. التبديل لا يغيّر الصور أو ترتيبها.

تحديث ترتيب الصور المتتابعة: أول صورة ثم اسم منتج الكتالوج، الهيدلاين من عنوان المحتوى ووصفه، زر الطلب ثم سعر العرض وتقييم٤٫٨من٥ موسوم كتوضيحي. تستكمل باقي الصور بترتيبها وبين كل صورتين زر طلب أسود، دون تكرار الصورة الأولى. أزرار هذا الوضع تفتح فورم نفس اللاند بنافذة مع العرض المختار، بصرف النظر عن موضع الفورم الأساسي. يظهر نفس الهيكل بالمحرر مع تعديل كل صورة والفورم، ويحافظ معرض المنتج على تصميمه السابق.

اعتماد كثافة ملخص المنتج لكل اللاندات المتتابعة: حشو9×12، اسم14px، هيدلاين17px، وصف11px، سعر20px، نجوم14px وزر42px. نفس المكوّن والأنماط في المحرر والمعاينة وكل المنتجات؛ لا يعني تثبيت الملخص أثناء التمرير، ويبقى شريط الشراء الثابت مستقلًا.

### تبويبات تعديل المعاينة المبسطة — 24 أكتوبر 2026
لوحة تعديل اللاند تحتوي تبويبين فقط: «المحتوى والثقة» ويشمل نص زر الشراء، و«الصور» لرفع الصور واختيارها واستبدالها وترتيبها وحذفها. أزيلت إعدادات الفورم وتبويبا زر الشراء والعروض من هذه اللوحة؛ الفورم القياسي وبياناته المحفوظة مستمران دون تعديل. إدارة العروض من زر أعلى الصفحة، وموضع الفورم من إعدادات الصفحة. الضغط على صورة يفتح إعداداتها، والضغط على زر تعديل الشراء يفتح المحتوى والثقة.

### ترتيب صور المحرر رأسيًا — 24 أكتوبر 2026
صور تبويب الصور تظهر كقائمة رأسية بعمود واحد بدل شبكة المصغرات. لكل صف صورة كاملة مصغرة ورقم واسم الملف وسهما أعلى/أسفل لتغيير الترتيب مباشرة؛ يتعطل أعلى للأولى وأسفل للأخيرة وأثناء الرفع. يبقى تحديد الصورة للاستبدال والحذف، ويظل الترتيب متزامنًا مع معاينة المسودة ومحفوظًا بزر الحفظ. أزرار الترتيب في قسم الصور الأساسي تستخدم أيضًا أسهمًا رأسية.

توحيد إدارة الصور 24 أكتوبر: أزيل قسم الصور العلوي بالكامل؛ انتقل اختيار «معرض المنتج / صور تحت بعض» وعدّاد الصور والتحقق والرفع إلى تبويب الصور بجوار المعاينة وقائمة الترتيب الرأسية. أعلى المحرر بطاقتا بيانات اللاند والمنتج فقط. التبديل مباشر في المسودة ويُحفظ بالطريقة نفسها؛ أخطاء الصور تفتح تبويب الصور تلقائيًا.

تعديل مسميات وتحكم المحرر 24 أكتوبر: أصبح «معرض المنتج» زر «صفحة منتج»، و«صور تحت بعض» زر «لاند بيج»، بعرضين متساويين وحواف7px وتحديد بنفسجي. القيم المحفوظة gallery/stacked والسلوك مستمران. أزيل كارت النشر العام من محرر اللاند. أزيل حد ارتفاع المعاينة ولوحة الإعدادات والتمرير الداخلي فيهما؛ التمرير الرئيسي يصل لآخر المحتوى.

### اسم موحد ووصف مختصر — 24 أكتوبر 2026
حقل «اسم المنتج / اللاند» في بيانات اللاند هو الاسم الموحد للقائمة وعنوان صفحة المنتج/لاند بيج. حقل «وصف قصير للمنتج» تحته في نفس البطاقة، من content.subtitle. أزيل العنوان والوصف القصير من المحتوى والثقة. page.name هو المصدر المعتمد، وcontent.title يُزامن معه للتوافق عند التطبيع والتعديل؛ اسم منتج الكتالوج وبياناته الأصلية لا تتغير. لاند بيج تعرض الاسم مرة واحدة ثم الوصف القصير، دون تكرار عنوان مستقل.

### تبسيط الثقة وفوتر المتجر — 24 أكتوبر 2026
أزيلت حقول التوصيل والإرجاع والضمان والخصوصية واسم المنشأة وبياناتها من لوحة المحتوى والثقة، دون حذف البيانات المخزنة. أضيف فوتر مشترك للمعاينة والمحرر بعبارة «متجر سعودي مضمون وموثوق» وأيقونة درع عامة (دون ختم توثيق رسمي) وصورة شعارات الدفع المرسلة، ومنها مدى وتابي وتمارا، وتنويه انتظار تفعيل الأونلاين. أزرار نصية للاسترجاع والاستبدال والشحن تفتح نافذة بالتفاصيل المعتمدة دون وعود بمدة شحن أو شروط استبدال غير محددة، مع الحفاظ على روابط المتجر الاجتماعية وواتساب.

### القسمان الثابتان لكل اللاندات — 24 أكتوبر 2026
بطلب المستخدم أصبح قسم «لماذا تختار منتجنا؟» بثلاث بطاقات (المنتج الأصلي وضمان الجودة بالنص الذي أرسله، خيارات دفع واضحة دون ادعاء تفعيل الأونلاين، شحن مجاني للمملكة)، يليه شريط أحمر «عرض لفترة محدودة» بعدّاد ساعات/دقائق/ثوانٍ. يظهران من نفس المكوّن في كل اللاندات ووضعَي صفحة المنتج ولاند بيج والمحرر. أزيل العدّاد المكرر من مقدمة صفحة المنتج؛ الزوار باقون. نفس الموعد المحفوظ لكل منتج وإعداد انتهاء الصفحة له الأولوية؛ تنويه العداد التجريبي ظاهر، لا إعادة تشغيل تلقائية عند الانتهاء. المقصود ثبات الأقسام في القالب دون تثبيتها فوق المحتوى أثناء التمرير.

نقل شريط العرض المحدود 24 أكتوبر: أصبح فوق فورم الطلب مباشرة من مكوّن LandOfferBanner المشترك، داخل فورم الصفحة أو نافذة الطلب أو صفحة إتمام الطلب وفي معاينة المحرر. أزيل من قسم المزايا ومن أعلى الصفحة لمنع التكرار، ويختفي بعد نجاح الطلب. يحتفظ بنفس الموعد المحفوظ وشكله الأحمر وتنويه المعاينة.

### صفحة طلب مستقلة ورسالة شكر — 24 أكتوبر 2026
كل أزرار الشراء في هلا لاند تفتح مسار checkout للصفحة نفسها مع الحفاظ على معرّف العرض المختار، دون نافذة طلب منبثقة أو فورم داخل اللاند، بصرف النظر عن موضع الفورم القديم. معاينة الفورم في المحرر تظهر داخل مساحة المعاينة كصفحة مع زر رجوع للاند. بعد نجاح التخزين الفعلي يظهر «شكرًا لطلبك!» وتوضيح التواصل لتأكيد التفاصيل وطلب الرد على المكالمة؛ يبقى تنويه المعاينة المحلية واضحًا ولا توجد مكالمة أو إرسال فعلي. ينتقل التركيز لرسالة النجاح، وتبقى الأخطاء قابلة للتصحيح ولا تُعرض رسالة الشكر عند الفشل.

### سحب وإفلات ترتيب الصور — 24 أكتوبر 2026
أضيف مقبض سحب واضح لكل صورة في قائمة المحرر، يعمل بالماوس واللمس عبر Pointer Events، مع تمييز الصورة ومكان الإفلات دون حركة متكررة. يُطبَّق الترتيب عند الإفلات فقط، ويمكن إلغاء السحب بـEscape أو إلغاء المؤشر. تبقى أسهم أعلى/أسفل، كما يدعم المقبض مفاتيح أعلى/أسفل مع إعلان الموضع الجديد لقارئ الشاشة. اللمس يمنع التمرير على المقبض فقط، وباقي القائمة تحتفظ بالتمرير العادي؛ التقاط المؤشر يمنع فقدان السحب، والرفع/الحفظ يعطل الترتيب. الترتيب يُحدّث نفس مسودة الصور والمعاينة ويُحفظ بزر حفظ المسودة.

## تحسين محرر عروض اللاند — 24 أكتوبر 2026
نافذة العروض بعرض أقصى 800px وتتكيف مع الهاتف، مع معاينة مباشرة للعنوان والعبارة التشجيعية وتفاصيل القيمة والسعر. تظهر نصوص سعودية تلقائية للحقول الفارغة في المحرر واختيار العرض لدى العميل؛ تحفظ النصوص المخصصة وتبقى قابلة للتحرير، ويمكن تطبيق المقترح بزر صريح. يعتمد التوفير على سعر عرض القطعة الواحدة الصحيح فقط، ولا تُولد خصومات أو ندرة أو ادعاءات عن المنتج. يتحدث المقترح مع تغيير الكمية والسعر. أزيل خيار إخفاء الصفحة وموعد انتهاء العرض من واجهة إعدادات الصفحة حسب طلب المستخدم؛ البيانات القديمة محفوظة.

### إظهار وإخفاء أقسام اللاند — 24 أكتوبر 2026
داخل «المحتوى والثقة» ثلاثة مفاتيح لآراء العملاء والأسئلة الشائعة ومعلومات المنتج. تظهر جميع الأقسام افتراضيًا للصفحات الحالية والجديدة. content.showReviews/showFaq/showInformation تحفظ الاختيار لكل لاند، وتؤثر فورًا في المحرر ثم المعاينة بعد الحفظ. الإخفاء لا يحذف النصوص أو الأسئلة؛ روابط هيدر معلومات المنتج والأسئلة تختفي مع القسم المرتبط بها.

### تنبيه انخفاض المخزون في قائمتي — 24 أكتوبر 2026
بطلب المستخدم، كل منتج في «قائمتي» له مخزون رقمي من صفر إلى أقل من 10 يظهر بكارت أحمر خفيف وحد أحمر، وعدد المخزون بالأحمر وأيقونة تنبيه ورسالة «المخزون قارب على النفاد». عند الصفر تصبح «نفد المخزون». لا يطبق على 10 أو أكثر أو مخزون مجهول أو منتجات اختبار، ولا يغيّر بيانات المخزون. الألوان متوافقة مع الداكن ولا توجد حركة أو شادو. التقييم من قيمة stock الحالية لكل منتج.

## المساعدة — 24 أكتوبر 2026
أضيف مسار /help داخل غلاف التاجر ورابط المساعدة بعد الإعدادات في القائمة المشتركة، بما فيها الأيقونات والدرج. أربعة تبويبات RTL: شرح المنصة، فيديوهات تعليمية، الشروط والأحكام، المحظورات. تبويبات تمرر أفقيًا على الهاتف وتدعم الأسهم وHome/End مع تركيز متحرك وربط aria للوحة. الحالات الخالية توضح انتظار المحتوى عند غيابه. مصدر المحتوى المستقل src/data/help.js؛ الفيديو عنوان ووصف وملخص ورابط اختياري يفتح في تبويب جديد، والمقال عنوان وأقسام بعناوين فرعية وفقرات نصية. لا API أو تحرير محتوى. الخلفيات والحدود تستخدم متغيرات الهوية المشتركة وتدعم الداكن.

### تحسين صفحة الاستيراد والنموذج والشكر — 24 أكتوبر 2026
أعلام الدول تظهر في بطاقات المصدر، دولة الوصول، الملخص والقائمة. اختيار بلد المصدر بلوحة المفاتيح يدعم الأسهم ويغيّر وسائل الشحن فقط مع الحفاظ على بقية الحقول. القائمة تعرض ستة أعمدة أساسية افتراضيًا مع الإبقاء على بقية الأعمدة في إعداد العرض. النموذج صفحة مستقلة بالكامل، وزر التأكيد يتحقق من الحقول ويركز أول خطأ. بعد الإضافة المحلية ينتقل إلى `/import-orders/:importId/thank-you` مع رسالة شكر، رقم قابل للنسخ، صورة المنتج والكمية والمصدر والوجهة، وروابط التفاصيل والقائمة وطلب آخر. لا يدّعي إرسالًا فعليًا أو دفعًا؛ البيانات والصور في الذاكرة حتى إعادة التحميل. التصاميم تستخدم متغيرات هلا لدعم الوضعين، مع الفاتح هو الافتراضي كما هو معتمد.

بطلب المستخدم أضيف مثالان لانخفاض المخزون داخل قائمتي: Magic Book بعدد 6 ولومبار كير بعدد 8، مع عبارة «مخزون تجريبي للمعاينة». القيم الأصلية في هلا شير محفوظة؛ تفاصيل المنتج عند فتحه من قائمتي تعرض نفس قيم المعاينة.

### أمثلة المحتوى في المساعدة وفورم هلا لاند — 24 أكتوبر 2026
صفحة المساعدة تعرض بطاقات فيديو تجريبية بصورة معاينة محلية وملخص خطوات قابل للفتح؛ زر مشاهدة الفيديو لا يظهر إلا عند وجود رابط فعلي. نصوص الشروط والمحظورات مسودات توضيحية معنونة صراحة بأنها ليست سياسة أو اتفاقية معتمدة، وتُستبدل بالنص المعتمد عند توفره.

في تبويب «فيديوهات تعليمية» أربع بطاقات مسارات مستقلة عن شرح أدوات هلا: الإعلانات، تيك توك، عمل لاند بيج، والعروض وتحسين المبيعات. كل بطاقة تفتح صفحة مستقلة بمسار `/help/learning/:topicId` فيها ستة دروس تجريبية وبطاقات فيديو وملخصات نصية، مع روابط للأقسام الأخرى ورجوع للمساعدة. بيانات الأقسام والفيديوهات في `src/data/help.js`، ومحتواها الحالي معاينة تعليمية بلا روابط فيديو فعلية. تبويب «شرح المنصة» يحتفظ بجولات استخدام وظائف هلا فقط.

عند تفعيل «تخطي السلة» في هلا لاند يظهر فورم الطلب داخل صفحة المنتج بعد مزايا الثقة، وينقل زر الشراء التركيز إليه داخل الصفحة. عند إيقاف الخيار تبقى السلة ثم صفحة الطلب المستقلة. محرر اللاند يعاين موضع الفورم نفسه. أزيل مفتاحا «شحن مجاني للصفحة» و«إخفاء عدد القطع»؛ عدد القطع ظاهر دائمًا، ولا تُقرأ قيمة الشحن القديمة على مستوى الصفحة. سياسة الشحن العامة المعتمدة وخيار الشحن الخاص بكل عرض يظلان مصدر عرض الشحن.

## الأسعار والخدمات — 24 أكتوبر 2026
صفحة `/pricing` داخل غلاف التاجر ورابط مستقل «الأسعار والخدمات» بعد الحاسبة. تحافظ على IBM وRTL والكثافة المعتمدة، مع مقدمة بلون هلا الخفيف. قسم الأسعار يفصل الكول سنتر في بطاقة مستقلة، ثم مجموعة للشحن والتوصيل والمرتجع والتخزين، ثم بطاقة منفصلة للتحصيل. تستخدم كل خدمة أيقونة مجسمة من أصل هلا المحلي `src/assets/home/commerce-icons.webp`. يليها مثال متدرج لطلب مُسلَّم، قاموس قابل للبحث والتصفية، أسئلة شائعة، وروابط المحفظة والحاسبة والمساعدة ومدير الحساب. تدعم متغيرات الوضع الداكن مع بقاء الفاتح هو الافتراضي.

مصدر الأرقام الوحيد هو `currentServicePrices` في `src/data/wallet.js`؛ لا تستخدم الأسعار التاريخية في `serviceFees`. الكول سنتر 1.50 USD لكل طلب مرفوع، الشحن 3.00 لكل طلب مشحون، التوصيل 2.00 لكل طلب موصّل، المرتجع 0.00، والتحصيل 5% من قيمة الطلب المُسلَّم. التخزين ظاهر كخدمة منفصلة بلا رقم لأن تعريفته غير مدرجة في المصدر الحالي؛ يُحال المستخدم إلى اتفاق حسابه ومدير الحساب. المثال لطلب واحد بقيمة 100 USD يجمع الرسوم المعلنة من نفس المصدر ديناميكيًا (11.50 USD حاليًا)، مع توضيح أنه لا يشمل المنتج والإعلانات وليس عملية مالية. المحتوى الوصفي منفصل في `src/data/servicePricing.js` دون نسخ الأسعار.

القاموس 12 مصطلحًا: الطلب المرفوع والمؤكد والشحن والتسليم وNDR والمرتجع وCOD وAOV والإيرادات وصافي الربح والرصيد المتاح وقيد المعالجة. AOV يلتزم بطلب المستخدم السابق: الإيراد ÷ كل الطلبات. البحث يطابق العربية والاختصارات الإنجليزية، والتصفية بأزرار واضحة الحالة وحالة فراغ قابلة لإعادة التعيين. لا تُستحدث نسب تشغيل أو اشتراكات أو خصومات غير موجودة في المصدر. لا حركات جديدة.

## الفاند التسويقي — 25 أكتوبر 2026

صفحة `/marketing-fund` داخل غلاف التاجر ورابط مستقل بعد المحفظة. تنقسم إلى بطاقتين: طلب حساب إعلاني جديد باختيار تيك توك أو فيسبوك أو سناب شات وبريد إلكتروني صالح، وإعادة شحن حساب حالي باختياره من قائمة وكتابة مبلغ موجب بالدولار. لا توجد حسابات إعلانية فعلية في بيانات المشروع؛ تبدأ القائمة فارغة، ويمكن إضافة حساب موجود بمعرّفه ومنصته إلى المعاينة المحلية لاختبار تدفق الشحن. تجهيز الطلبات يظهر تأكيدًا داخل الصفحة، ولا يفتح حسابًا أو يرسل طلبًا أو ينفذ دفعًا حقيقيًا. الحالة تُمسح عند إعادة التحميل. التصميم يستخدم IBM وRTL والمتغيرات المشتركة، مع عمودين على الكمبيوتر وعمود واحد على الهاتف ودعم الوضع الداكن ولوحة المفاتيح.

</details>
