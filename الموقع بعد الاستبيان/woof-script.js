/* ===== الوفينع هومز - JavaScript ===== */

(function() {
  'use strict';

  // ===== الإعدادات =====
  const settings = {
    lang:          localStorage.getItem('language')      || 'ar',
    theme:         localStorage.getItem('darkMode')      === 'true',
    font:          localStorage.getItem('fontSize')      || 'medium',
    accessibility: localStorage.getItem('accessibility') === 'true',
    simpleView:    localStorage.getItem('simpleView')    === 'true'
  };

  // ===== تطبيق الإعدادات عند التحميل =====
  function applySettings() {
    // اللغة
    document.documentElement.lang = settings.lang;
    document.documentElement.dir = settings.lang === 'ar' ? 'rtl' : 'ltr';

    // تحديث الـ select للغة
    const langSelect = document.getElementById('language-select');
    if (langSelect) langSelect.value = settings.lang;

    // حجم الخط
    document.body.classList.remove('small-font', 'medium-font', 'large-font');
    document.body.classList.add(settings.font + '-font');

    // تحديث أزرار الخط (التعديل الجديد)
    document.querySelectorAll('.font-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.getElementById('font-' + settings.font);
    if (activeBtn) activeBtn.classList.add('active');

    // تحديث الـ select المخفي للخط
    const fontSelect = document.getElementById('font-size-select');
    if (fontSelect) fontSelect.value = settings.font;

    // الوضع الداكن
    document.body.classList.toggle('dark-mode', settings.theme);
    const darkToggle = document.getElementById('dark-mode-toggle');
    if (darkToggle) darkToggle.checked = settings.theme;

    // إمكانية الوصول
    document.body.classList.toggle('accessibility-mode', settings.accessibility);
    const accessToggle = document.getElementById('accessibility-toggle');
    if (accessToggle) accessToggle.checked = settings.accessibility;

    // الوضع البسيط (التعديل الجديد)
    document.body.classList.toggle('simple-view', settings.simpleView);
    const simpleToggle = document.getElementById('simple-view-toggle');
    if (simpleToggle) simpleToggle.checked = settings.simpleView;
  }

  // ===== التنقل بين الصفحات =====
  function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
      page.style.display = 'none';
    });

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
      targetPage.style.display = 'block';
      setTimeout(() => targetPage.classList.add('active'), 10);

      document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`[data-target="${pageId}"]`);
      if (activeLink) activeLink.classList.add('active');

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // ===== معالجات الأحداث =====
  function initEventHandlers() {

    // ── روابط التنقل ──
    document.querySelectorAll('[data-target]').forEach(element => {
      element.addEventListener('click', function(e) {
        e.preventDefault();
        showPage(this.getAttribute('data-target'));
      });
    });

    // ── نموذج التواصل (متوافق مع الحقول المخفية الجديدة) ──
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // قراءة الحقول الظاهرة فقط - الحقول المخفية تُقرأ بـ value مباشرة
        const getVal = id => {
          const el = document.getElementById(id);
          if (!el) return '';
          if (el.type === 'checkbox') return el.checked;
          return el.value || '';
        };

        const formData = {
          name:          getVal('name'),
          phone:         getVal('phone'),
          inquiryType:   getVal('inquiry-type'),
          // الحقول التالية مخفية في التصميم الجديد - تُحفظ فارغة
          email:         getVal('email'),
          dogName:       getVal('dog-name'),
          preferredDate: getVal('preferred-date'),
          message:       getVal('message'),
          newsletter:    getVal('newsletter')
        };

        console.log('Form submitted:', formData);

        // إخفاء النموذج وعرض رسالة النجاح
        contactForm.style.display = 'none';
        const successMsg = document.getElementById('form-success');
        if (successMsg) successMsg.style.display = 'block';

        // إعادة تعيين النموذج بعد 5 ثوانٍ
        setTimeout(() => {
          contactForm.reset();
          contactForm.style.display = 'block';
          if (successMsg) successMsg.style.display = 'none';
        }, 5000);
      });
    }

    // ── زر زيارة الفندق ──
    const visitBtn = document.querySelector('.cta-visit-btn');
    if (visitBtn) {
      visitBtn.addEventListener('click', function() {
        showPage('contact');
        setTimeout(() => {
          const inquirySelect = document.getElementById('inquiry-type');
          if (inquirySelect) inquirySelect.value = 'visit';
        }, 100);
      });
    }

    // ── اللغة (مع التحويل للملف الصحيح) ──
    const langSelect = document.getElementById('language-select');
    if (langSelect) {
      langSelect.value = settings.lang;
      langSelect.addEventListener('change', function() {
        const lang = this.value;
        localStorage.setItem('language', lang);
        if      (lang === 'en') window.location.href = 'woof_homes_en.html';
        else if (lang === 'zh') window.location.href = 'woof_homes_zh.html';
        else if (lang === 'ar') window.location.href = 'index.html';
      });
    }

    // ── حجم الخط عبر الـ select المخفي (للتوافق) ──
    const fontSelect = document.getElementById('font-size-select');
    if (fontSelect) {
      fontSelect.value = settings.font;
      fontSelect.addEventListener('change', function() {
        setFont(this.value);
      });
    }

    // ── الوضع الداكن ──
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (darkModeToggle) {
      darkModeToggle.checked = settings.theme;
      darkModeToggle.addEventListener('change', function() {
        settings.theme = this.checked;
        localStorage.setItem('darkMode', settings.theme);
        document.body.classList.toggle('dark-mode', settings.theme);
      });
    }

    // ── إمكانية الوصول ──
    const accessibilityToggle = document.getElementById('accessibility-toggle');
    if (accessibilityToggle) {
      accessibilityToggle.checked = settings.accessibility;
      accessibilityToggle.addEventListener('change', function() {
        settings.accessibility = this.checked;
        localStorage.setItem('accessibility', settings.accessibility);
        document.body.classList.toggle('accessibility-mode', settings.accessibility);
      });
    }

    // ── الوضع البسيط (التعديل الجديد) ──
    const simpleViewToggle = document.getElementById('simple-view-toggle');
    if (simpleViewToggle) {
      simpleViewToggle.checked = settings.simpleView;
      simpleViewToggle.addEventListener('change', function() {
        settings.simpleView = this.checked;
        localStorage.setItem('simpleView', settings.simpleView);
        document.body.classList.toggle('simple-view', settings.simpleView);
      });
    }
  }

  // ===== دالة تغيير الخط (تُستدعى من أزرار HTML أيضاً) =====
  window.setFont = function(size) {
    settings.font = size;
    localStorage.setItem('fontSize', size);
    document.body.classList.remove('small-font', 'medium-font', 'large-font');
    document.body.classList.add(size + '-font');

    // تحديث الأزرار
    document.querySelectorAll('.font-btn').forEach(btn => btn.classList.remove('active'));
    const btn = document.getElementById('font-' + size);
    if (btn) btn.classList.add('active');

    // تحديث الـ select المخفي
    const sel = document.getElementById('font-size-select');
    if (sel) sel.value = size;
  };

  // ===== تهيئة عند تحميل الصفحة =====
  function init() {
    applySettings();
    initEventHandlers();
    showPage('home');

    // Lazy loading للصور
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('loaded');
            observer.unobserve(entry.target);
          }
        });
      });
      lazyImages.forEach(img => observer.observe(img));
    } else {
      lazyImages.forEach(img => img.classList.add('loaded'));
    }

    console.log('🐕 الوفينع هومز - الموقع جاهز!');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();