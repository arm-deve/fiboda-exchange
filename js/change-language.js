// ==== 1. تگ‌هایی که میخوای ترجمه بشن ====
const tagsToTranslate = ['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span', 'li', 'a', 'button', 'div'];

// ==== 2. اضافه کردن data-i18n به تگ‌ها ====
let i18nCounter = 1;
function addI18nAttributes(root = document) {
  tagsToTranslate.forEach(tag => {
    const elements = root.querySelectorAll(tag);
    elements.forEach(el => {
      if (el.innerText.trim() && !el.hasAttribute('data-i18n')) {
        el.setAttribute('data-i18n', `text_${i18nCounter}`);
        i18nCounter++;
      }
    });
  });
}

// ==== 3. تبدیل اعداد فارسی به انگلیسی ====
function convertNumbersToEnglish(text) {
  const persianNumbers = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
  const englishNumbers = ['0','1','2','3','4','5','6','7','8','9'];
  let newText = text;
  persianNumbers.forEach((num, i) => {
    const regex = new RegExp(num, 'g');
    newText = newText.replace(regex, englishNumbers[i]);
  });
  return newText;
}

// ==== 4. اعمال ترجمه روی همه المان‌ها ====
let currentTranslations = {};
function applyTranslations(translations, lang, root = document) {
  addI18nAttributes(root); // اول اطمینان از اینکه همه المان‌ها data-i18n دارند

  const elements = root.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[key]) {
      let value = translations[key];
      if (lang === 'en') value = convertNumbersToEnglish(value);
      el.innerText = value;
    }

    // ست کردن data-lang و جهت متن
    el.dataset.lang = lang;
    el.style.direction = lang === 'fa' ? 'rtl' : 'ltr';
  });
}

// ==== 5. تغییر زبان با fetch ====
function changeLanguage(lang) {
  fetch(`${lang}.json`)
    .then(res => res.json())
    .then(data => {
      currentTranslations = data;
      applyTranslations(currentTranslations, lang);
      localStorage.setItem('preferredLanguage', lang);

      // تغییر جهت و lang صفحه
      document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;

      // نمایش زبان فعلی اگر المان وجود داشته باشه
      const currentLangElement = document.getElementById('current-language');
      if (currentLangElement) currentLangElement.textContent = lang === 'fa' ? 'فارسی' : 'English';
    })
    .catch(err => console.error('خطا در بارگذاری ترجمه:', err));
}

// ==== 6. ترجمه المان‌های داینامیک جدید با MutationObserver ====
const observer = new MutationObserver(mutations => {
  mutations.forEach(mutation => {
    mutation.addedNodes.forEach(node => {
      if (node.nodeType === 1) { // فقط المنت‌ها
        applyTranslations(currentTranslations, document.documentElement.lang, node);
      }
    });
  });
});
observer.observe(document.body, { childList: true, subtree: true });

// ==== 7. اجرای اولیه ====
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('preferredLanguage') || 'fa';
  changeLanguage(savedLang);

  // دکمه‌های تغییر زبان
  document.querySelectorAll('.lang-option').forEach(button => {
    button.addEventListener('click', () => {
      const lang = button.getAttribute('data-lang');
      changeLanguage(lang);
    });
  });
});
