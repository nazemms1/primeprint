# Prime Print | برايم برنت

موقع تعريفي (Landing page) لمطبعة برايم برنت، بالعربية والإنجليزية، بالوضع الفاتح، ومتجاوب مع جميع الشاشات.

## 🔗 رابط الموقع

**<https://primeprint.nazem-msouti.workers.dev>**

- العربية: <https://primeprint.nazem-msouti.workers.dev/ar>
- English: <https://primeprint.nazem-msouti.workers.dev/en>

إنستغرام: [@primeprint2026](https://www.instagram.com/primeprint2026/)

## التقنيات

- Next.js 16 (App Router) مع تصدير ثابت
- Tailwind CSS v4 و shadcn/ui مع دعم RTL
- ترجمة مدمجة بدون مكتبات إضافية
- Cloudflare Workers لاستضافة الملفات

## محتوى الصفحة

الواجهة الرئيسية، المنتجات، آلية العمل، التشطيبات، نموذج طلب عرض السعر، الأسئلة الشائعة، والتواصل.

## التشغيل المحلي

يتطلب Node.js 22 وما فوق و pnpm.

```bash
pnpm install
pnpm dev
```

ثم افتح `http://localhost:3000`.

| الأمر | الوظيفة |
| --- | --- |
| `pnpm dev` | تشغيل نسخة التطوير |
| `pnpm test` | تشغيل الاختبارات |
| `pnpm lint` | فحص الكود |
| `pnpm typecheck` | فحص الأنواع |
| `pnpm preview` | بناء الموقع وتجربته محلياً كما سيعمل على Cloudflare |
| `pnpm run deploy` | بناء الموقع ونشره على Cloudflare |

## النشر

الموقع منشور على Cloudflare Workers باسم `primeprint`. رفع الكود إلى GitHub لا ينشره تلقائياً، لذلك بعد أي تعديل نفّذ:

```bash
pnpm run deploy
```

## تعديل المعلومات

| ما تريد تعديله | الملف |
| --- | --- |
| واتساب، الهاتف، البريد، العنوان، رابط الموقع | `src/lib/site.ts` |
| النصوص العربية | `src/i18n/dictionaries/ar.ts` |
| النصوص الإنجليزية | `src/i18n/dictionaries/en.ts` |
| رسومات المنتجات | `src/components/art/product-art.tsx` |
| الشعار المؤقت | `src/components/brand/marks.tsx` و `src/app/icon.svg` |
| الألوان | `src/app/globals.css` |

الحقول الفارغة في `site.ts` لا تظهر في الموقع. عند إضافة رقم واتساب يتحول إرسال طلبات السعر من إنستغرام إلى واتساب تلقائياً.

أي نص يضاف بالإنجليزية يجب أن يضاف بالعربية أيضاً، والاختبارات تتحقق من ذلك.

## ملاحظة

الشعار والألوان ورسومات المنتجات وقائمة المنتجات والتشطيبات **مؤقتة** إلى أن يتم اعتماد المعلومات الرسمية للمطبعة.
