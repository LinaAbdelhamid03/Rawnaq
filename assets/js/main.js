/* رونق للمشغولات اليدوية — التفاعل العام */
document.addEventListener('DOMContentLoaded', function () {
  var C = window.RONAQ_CONFIG || {};

  // 0. تطبيق الإعدادات المركزية على كل الصفحات
  document.querySelectorAll('[data-config]').forEach(function (el) {
    var v = C[el.getAttribute('data-config')];
    if (v) el.textContent = v;
  });
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) {
    var q = a.getAttribute('href').split('?')[1];
    a.setAttribute('href', 'https://wa.me/' + C.whatsapp + (q ? '?' + q : ''));
  });
  document.querySelectorAll('a[href^="tel:"]').forEach(function (a) { a.setAttribute('href', 'tel:' + C.phoneTel); });
  document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) { a.setAttribute('href', 'mailto:' + C.email); });
  var map = document.getElementById('ronaq-map');
  if (map && C.mapQuery) map.src = 'https://www.google.com/maps?q=' + encodeURIComponent(C.mapQuery) + '&hl=ar&output=embed';

  // 1. تصفية المنتجات أو معرض الأعمال حسب التصنيف
  var filterButtons = document.querySelectorAll('[data-filter]');
  var filterItems = document.querySelectorAll('[data-category]');
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterButtons.forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      filterItems.forEach(function (item) {
        item.classList.toggle('d-none', !(filter === 'all' || item.getAttribute('data-category') === filter));
      });
    });
  });

  // 2. نافذة تكبير الصور مع التنقل بالأسهم
  var lbEl = document.getElementById('galleryLightboxModal');
  if (lbEl && window.bootstrap) {
    var lbModal = new window.bootstrap.Modal(lbEl);
    var lbImg = document.getElementById('lightbox-img');
    var lbTitle = document.getElementById('lightbox-title');
    var current = 0, list = [];

    function visibleCards() {
      return Array.prototype.filter.call(document.querySelectorAll('.gallery-item'), function (c) {
        var holder = c.closest('[data-category]');
        return !(holder && holder.classList.contains('d-none'));
      });
    }
    function show(i) {
      if (!list.length) return;
      current = (i + list.length) % list.length;
      var card = list[current], img = card.querySelector('img');
      lbImg.src = img.src; lbImg.alt = img.alt;
      lbTitle.textContent = card.getAttribute('data-title') || img.alt;
    }
    document.querySelectorAll('.gallery-item').forEach(function (card) {
      card.addEventListener('click', function () {
        list = visibleCards();
        show(list.indexOf(card));
        lbModal.show();
      });
    });
    document.getElementById('lb-prev').addEventListener('click', function () { show(current - 1); });
    document.getElementById('lb-next').addEventListener('click', function () { show(current + 1); });
    // في الاتجاه RTL: السهم الأيمن = السابق، والأيسر = التالي
    lbEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { show(current - 1); }
      if (e.key === 'ArrowLeft') { show(current + 1); }
    });
  }

  // 3. التحقق من نموذج التواصل والإرسال عبر واتساب
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('c-name').value.trim();
      var phone = document.getElementById('c-phone').value.trim();
      var type = document.getElementById('c-type').value;
      var msg = document.getElementById('c-msg').value.trim();
      var phoneOk = /^\+?\d{8,15}$/.test(phone.replace(/[\s-]/g, ''));
      document.getElementById('err-name').classList.toggle('d-none', Boolean(name));
      document.getElementById('err-phone').classList.toggle('d-none', phoneOk);
      document.getElementById('err-msg').classList.toggle('d-none', Boolean(msg));
      var ok = name && phoneOk && msg;
      if (!ok) return;
      var text = 'مرحبًا رونق\nالاسم: ' + name + '\nالهاتف: ' + phone + '\nنوع الطلب: ' + type + '\nالرسالة: ' + msg;
      var w = window.open('https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
      if (w) document.getElementById('form-success').classList.remove('d-none');
      else window.location.href = 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(text);
    });
  }

  // 4. زر العودة للأعلى
  var top = document.getElementById('backToTop');
  if (top) {
    window.addEventListener('scroll', function () { top.hidden = window.scrollY < 400; }, { passive: true });
    top.addEventListener('click', function () { window.scrollTo({ top: 0 }); });
  }
});
