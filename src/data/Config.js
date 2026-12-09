/**
 * ============================================================================
 *  ملف إعدادات العميل  |  CLIENT SETTINGS
 * ============================================================================
 *
 *  ده الملف الوحيد اللي محتاج تغيّر فيه حاجة. غيّر القيمة اللي بين علامتي " "
 *  بس، وما تمسحش الفواصل أو الأقواس.
 *  This is the only file you need to edit. Change the value between the
 *  quotes only; do not delete commas or brackets.
 *
 *  لو قيمة لسه مش جاهزة سيبها فاضية "" والموقع هيخفي الجزء ده لوحده.
 *  If a value is not ready yet, leave it empty "" and the site hides that
 *  part on its own. Values still waiting for the client are marked
 *  [PLACEHOLDER] in the comment.
 * ============================================================================
 */

export const config = {
  // رقم الواتساب بالصيغة الدولية: أرقام بس، من غير + ومن غير صفر في الأول ومن غير مسافات
  // WhatsApp number, international format: digits only, no +, no leading zero, no spaces
  // Example: 201001234567
  // فاضي = زرار الواتساب يكتب "غير متاح حاليًا"
  // Empty = the WhatsApp buttons say "not available yet"
  whatsapp: "201278765948",

  // نفس الرقم بالشكل اللي يظهر للناس على الموقع
  // The same number, written the way visitors should read it
  whatsappDisplay: "+20 127 876 5948",

  // لينك صفحة الإنستجرام كامل، واسم الحساب اللي يظهر جنبه
  // Full Instagram profile link, and the handle shown next to it
  // فاضي = أيقونة الإنستجرام تختفي | Empty = the Instagram link is hidden
  instagram: "https://www.instagram.com/byyomnaelhadad",
  instagramHandle: "@byyomnaelhadad",

  // [PLACEHOLDER] الإيميل. فاضي = سطر الإيميل يختفي
  // [PLACEHOLDER] Email address. Empty = the email row is hidden
  email: "",

  // لغة الموقع لأول زيارة: "ar" عربي، "en" إنجليزي، "auto" حسب لغة موبايل الزائر
  // Language on a visitor's first visit: "ar", "en", or "auto" (follows the device)
  defaultLanguage: "auto",

  // شكل الموقع لأول زيارة: "light" فاتح، "dark" غامق، "system" حسب إعدادات موبايل الزائر
  // Theme on a visitor's first visit: "light", "dark", or "system" (follows the device)
  // الزائر يقدر يغيّره بالزرار اللي جنب اللغة | Visitors can still switch with the button
  defaultTheme: "system",

  /**
   * آراء العملاء | Client reviews
   *
   * [PLACEHOLDER] لسه مفيش آراء. القسم كله مخفي لحد ما تضيف رأي واحد على الأقل.
   * [PLACEHOLDER] No reviews yet. The whole section stays hidden until at
   * least one is added. Only real reviews, with the couple's permission.
   *
   * لإضافة رأي، انسخ الشكل ده جوه القوسين [ ]:
   * To add a review, copy this shape inside the [ ] brackets:
   *
   *   {
   *     quoteAr: "الرأي بالعربي",              // the review in Arabic
   *     quoteEn: "The review in English",      // the review in English
   *     nameAr: "اسم العروسين",                 // who said it, in Arabic
   *     nameEn: "The couple's names",          // who said it, in English
   *   },
   */
  reviews: [],
};

export default config;
