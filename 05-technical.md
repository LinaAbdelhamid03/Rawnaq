# 05 — المتطلبات التقنية

## التقنيات
- HTML5 دلالي + CSS3 (Variables, Grid, Flexbox) + JavaScript (ES6) بدون إطار عمل.
- مسموح Bootstrap 5 RTL أو Tailwind بشرط عدم الاعتماد على Backend.
- لا قاعدة بيانات، لا PHP، لا API خارجية سوى الخطوط والخرائط.

## هيكل الملفات
```
/
├── index.html, about.html, services.html, products.html
├── gallery.html, process.html, faq.html, contact.html, 404.html
├── sitemap.xml, robots.txt
└── assets/
    ├── css/ (style.css)
    ├── js/ (config.js, main.js, filter.js, lightbox.js, contact.js)
    ├── img/ (products/, gallery/, team/, icons/)
    └── CREDITS.md
```

## السلوك
- الهيدر والفوتر متطابقان في كل الصفحات (تكرار ثابت أو تحميل بالجافاسكربت من `partials`).
- `config.js` يحتوي كل بيانات التواصل وروابط السوشيال، وتُقرأ في الصفحات لتجنب التكرار.
- **فلترة المنتجات والمعرض:** عبر `data-category` على العناصر وبدون تحميل بيانات خارجية.
- **نموذج التواصل:** تحقق من الحقول في المتصفح ثم بناء رابط:
  `https://wa.me/<رقم>?text=<رسالة مرمّزة بـ encodeURIComponent>` ويُفتح في تبويب جديد، مع بديل `mailto:`.
  (لا يتم تخزين أي بيانات.)
- الخريطة: iframe من Google Maps بإحداثيات نائبة مع `loading="lazy"`.
- وسوم `target="_blank"` تحمل `rel="noopener noreferrer"`.

## التوافق
أحدث إصدارين من Chrome وSafari وFirefox وEdge، وiOS 14+ وAndroid 9+.

## النشر
استضافة ثابتة (GitHub Pages / Netlify / أي استضافة عادية) مع HTTPS.
