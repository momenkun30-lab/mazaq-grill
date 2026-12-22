/**
 * ============================================================================
 * بيانات مطعم شواية مذاق (Mazaq Grill) — ملف تعديل مركزي سهل للمالك
 * Centralized Editable Restaurant Configuration & Menu Array
 * ============================================================================
 *
 * تنبيه مهم:
 * جميع الأسعار أدناه هي أسعار نموذجية/تقديرية بالجنيه السوداني (ج.س)
 * بانتظار اعتمادها وتأكيدها النهائي من مالك المطعم.
 * NOTE: All prices below are sample/estimated SDG placeholders pending
 * final owner confirmation. Edit values here to update the entire site.
 */

export type MenuCategoryId =
  | 'all'
  | 'mandi'
  | 'grill'
  | 'family'
  | 'sides';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  categoryLabel: string;
  description: string;
  /** السعر النموذجي بالجنيه السوداني — يُعدَّل حسب القائمة المعتمدة */
  priceSdg: number;
  /** مسار صورة الطبق (إن وجد) */
  imageUrl?: string;
  /** تخصيص موضع قص الصورة لإبراز الطبق بأفضل شكل */
  imageClassName?: string;
  /** رسم توضيحي أنيق بديل للأطباق الجانبية والعصائر */
  visualKind?: 'salad' | 'juice';
  /** علامة نصية هادئة ومختصرة للأكثر طلباً (اختياري) */
  featuredNote?: string;
}

export const RESTAURANT_CONFIG = {
  brandNameAr: 'شواية مذاق',
  brandNameEn: 'Mazaq Grill',
  tagline: 'أفخم المشويات والمندي الأصيل في قلب الأميرية',
  heroSubtitle: 'اختر طلبك وأرسله فوراً عبر واتساب برسالة منظمة',
  /** رقم الواتساب بصيغة دولية بدون علامة + أو مسافات */
  whatsappPhone: '249915179589',
  /** رقم الاتصال المباشر داخل السودان */
  callPhone: '0915179589',
  /** العنوان الكامل */
  address: 'القضارف - حي الأميرية الأم',
  /** ساعات العمل */
  hoursFull: 'يومياً 9:15 ص – 11:30 م',
  hoursShort: '9:15 ص – 11:30 م',
  /** تقييم خرائط جوجل */
  googleRating: '4.6',
  /** رابط خرائط جوجل — يُستبدل بالرابط المباشر للمطعم عند التحديث */
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Al+Qadarif+Hay+Al-Amiriya+Al-Umm+Sudan',
  /** العملة */
  currency: 'ج.س',
  /**
   * رسوم التوصيل النموذجية داخل مدينة القضارف (ج.س)
   * Editable placeholder delivery fee pending owner confirmation
   */
  deliveryFeeSdg: 3000,
  /**
   * بيانات الدفع عبر تطبيق بنكك — بدون أرقام حسابات وهمية
   * Bankak placeholder note (update with the restaurant's verified account)
   */
  bankakAccountPlaceholder: 'يُحدَّث برقم حساب المطعم الفعلي',
  /** تنويه الأسعار النموذجية */
  samplePricesFootnote:
    'الأسعار المعروضة نموذجية وقابلة للتعديل حسب قائمة المطعم المعتمدة',
  /** صورة البانر الرئيسية */
  heroImageUrl: '/src/assets/images/hero_mazaq_platter_1797940219790.jpg',
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'all', label: 'الكل' },
  { id: 'mandi', label: 'المندي' },
  { id: 'grill', label: 'المشويات على الفحم' },
  { id: 'family', label: 'الوجبات العائلية' },
  { id: 'sides', label: 'السلطات والعصائر' },
];

/**
 * قائمة الطعام النموذجية (قابلة للتعديل السريع)
 * Sample editable menu items — all prices in SDG (ج.س) are placeholders.
 */
export const MENU_ITEMS: MenuItem[] = [
  // ---- المندي ----
  {
    id: 'half-mandi-chicken',
    name: 'نص مندي دجاج',
    category: 'mandi',
    categoryLabel: 'المندي',
    description:
      'نصف دجاجة متبلة بتوابل المندي الأصيلة مع أرز بسمتي مبهر بالزعفران والمكسرات والدقوس.',
    priceSdg: 24000,
    imageUrl: '/src/assets/images/dish_mandi_chicken_1797940216348.jpg',
    imageClassName: 'object-center',
    featuredNote: 'الأكثر طلباً',
  },
  {
    id: 'mandi-lamb-portion',
    name: 'نفر مندي لحم',
    category: 'mandi',
    categoryLabel: 'المندي',
    description:
      'قطعة لحم بلدي طرية مطهوة على نار هادئة حتى الذوبان مع أرز مندي فاخر وصلصة دقوس طازجة.',
    priceSdg: 35000,
    imageUrl: '/src/assets/images/dish_mandi_lamb_1797940220819.jpg',
    imageClassName: 'object-center',
    featuredNote: 'طبق فاخر',
  },
  {
    id: 'whole-grill-chicken-mandi',
    name: 'دجاج شواية كامل مع أرز مندي',
    category: 'mandi',
    categoryLabel: 'المندي',
    description:
      'دجاجة شواية كاملة محمرة بعناية فوق طبقة سخية من أرز المندي المفلفل بالهيل والزعفران.',
    priceSdg: 32000,
    imageUrl: '/src/assets/images/hero_mazaq_platter_1797940219790.jpg',
    imageClassName: 'object-[18%_72%]',
  },

  // ---- المشويات على الفحم ----
  {
    id: 'mazaq-mixed-grill',
    name: 'مشاوي مشكلة مذاق',
    category: 'grill',
    categoryLabel: 'المشويات على الفحم',
    description:
      'تشكيلة متكاملة من الكباب والشيش طاووق وأوصال اللحم المشوية على الفحم مع خضار مشوية.',
    priceSdg: 28000,
    imageUrl: '/src/assets/images/dish_mixed_grill_1797940220288.jpg',
    imageClassName: 'object-center',
    featuredNote: 'توصية الشيف',
  },
  {
    id: 'charcoal-kebab',
    name: 'كباب مشوي',
    category: 'grill',
    categoryLabel: 'المشويات على الفحم',
    description:
      'أسياخ كباب طازجة متبلة بالبقدونس والسماق ومشوية على الجمر مع طماطم مشوية وثومية.',
    priceSdg: 25000,
    imageUrl: '/src/assets/images/dish_kebab_skewers_1797940218116.jpg',
    imageClassName: 'object-center',
  },
  {
    id: 'charcoal-shish-tawook',
    name: 'شيش طاووق على الفحم',
    category: 'grill',
    categoryLabel: 'المشويات على الفحم',
    description:
      'مكعبات صدر دجاج متبلة بالثوم واللبن والبهارات الدافئة مشوية على الفحم حتى الكرملة.',
    priceSdg: 22000,
    imageUrl: '/src/assets/images/dish_mixed_grill_1797940220288.jpg',
    imageClassName: 'object-[68%_48%]',
  },

  // ---- الوجبات العائلية ----
  {
    id: 'family-mandi-grill-tray',
    name: 'صينية مندي ومشاوي عائلية',
    category: 'family',
    categoryLabel: 'الوجبات العائلية',
    description:
      'صينية ضيافة كبيرة تجمع أرز المندي مع دجاج مشوي كامل ولحم مندي وأسياخ كباب وطاووق وسلطات.',
    priceSdg: 85000,
    imageUrl: '/src/assets/images/dish_family_feast_1797940219243.jpg',
    imageClassName: 'object-center',
    featuredNote: 'تكفي 4–5 أشخاص',
  },

  // ---- السلطات والعصائر ----
  {
    id: 'fresh-salad-dakous',
    name: 'سلطة طازجة / دقوس',
    category: 'sides',
    categoryLabel: 'السلطات والعصائر',
    description:
      'سلطة خضراء يومية مقرمشة تقدم مع الدقوس الحار بالطماطم الطازجة والثوم والكزبرة.',
    priceSdg: 4000,
    visualKind: 'salad',
  },
  {
    id: 'natural-juice',
    name: 'عصير طبيعي',
    category: 'sides',
    categoryLabel: 'السلطات والعصائر',
    description:
      'عصائر موسمية طازجة ومبردة يومياً بنكهات طبيعية منعشة تناسب المشويات والمندي.',
    priceSdg: 5000,
    visualKind: 'juice',
  },
];
