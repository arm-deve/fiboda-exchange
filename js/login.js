// Preloader
window.addEventListener("load", function () {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.style.opacity = "0";
    setTimeout(() => {
      preloader.style.display = "none";
    }, 500);
  }, 1000);
});



// مدیریت سایدبار موبایل
const mobileMenuButton = document.getElementById("mobile-menu-button");
const closeSidebar = document.getElementById("close-sidebar");
const mobileSidebar = document.getElementById("mobile-sidebar");
const sidebarOverlay = document.getElementById("sidebar-overlay");

function openSidebar() {
  mobileSidebar.style.transform = "translateX(0)";
  sidebarOverlay.style.opacity = "1";
  sidebarOverlay.style.visibility = "visible";
}

function closeSidebarFunc() {
  mobileSidebar.style.transform = "translateX(100%)";
  sidebarOverlay.style.opacity = "0";
  sidebarOverlay.style.visibility = "hidden";
}

mobileMenuButton.addEventListener("click", openSidebar);
closeSidebar.addEventListener("click", closeSidebarFunc);
sidebarOverlay.addEventListener("click", closeSidebarFunc);

// مدیریت سوییچ بین لاگین و ثبت‌نام
const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const switchToRegister = document.getElementById("switch-to-register");
const switchToLogin = document.getElementById("switch-to-login");

function showLogin() {
  loginTab.classList.add("tab-active");
  loginTab.classList.remove(
    "text-gray-600",
    "dark:text-gray-400",
    "bg-gray-50",
    "dark:bg-gray-900"
  );
  registerTab.classList.remove("tab-active");
  registerTab.classList.add(
    "text-gray-600",
    "dark:text-gray-400",
    "bg-gray-50",
    "dark:bg-gray-900"
  );
  loginForm.classList.remove("hidden");
  registerForm.classList.add("hidden");
}

function showRegister() {
  registerTab.classList.add("tab-active");
  registerTab.classList.remove(
    "text-gray-600",
    "dark:text-gray-400",
    "bg-gray-50",
    "dark:bg-gray-900"
  );
  loginTab.classList.remove("tab-active");
  loginTab.classList.add(
    "text-gray-600",
    "dark:text-gray-400",
    "bg-gray-50",
    "dark:bg-gray-900"
  );
  registerForm.classList.remove("hidden");
  loginForm.classList.add("hidden");
}

loginTab.addEventListener("click", showLogin);
registerTab.addEventListener("click", showRegister);
switchToRegister.addEventListener("click", function (e) {
  e.preventDefault();
  showRegister();
});
switchToLogin.addEventListener("click", function (e) {
  e.preventDefault();
  showLogin();
});

// مدیریت هش در URL
window.addEventListener("hashchange", function () {
  if (window.location.hash === "#register") {
    showRegister();
  } else if (window.location.hash === "#login") {
    showLogin();
  }
});

// بررسی هش اولیه
if (window.location.hash === "#register") {
  showRegister();
}

// مدیریت فرم‌ها
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  // شبیه‌سازی لاگین (در واقعیت باید به سرور ارسال شود)
  console.log("ورود با:", { email, password });

  // نمایش پیام موفقیت
  alert("ورود با موفقیت انجام شد! (این یک شبیه‌سازی است)");
  // در واقعیت، کاربر به داشبورد هدایت می‌شود
  // window.location.href = 'https://fiboda.exchange/dashboard';
});

registerForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const firstname = document.getElementById("register-firstname").value;
  const lastname = document.getElementById("register-lastname").value;
  const email = document.getElementById("register-email").value;
  const phone = document.getElementById("register-phone").value;
  const password = document.getElementById("register-password").value;
  const confirmPassword = document.getElementById(
    "register-confirm-password"
  ).value;

  // اعتبارسنجی ساده
  if (password !== confirmPassword) {
    alert("رمز عبور و تأیید رمز عبور مطابقت ندارند!");
    return;
  }

  if (password.length < 8) {
    alert("رمز عبور باید حداقل ۸ کاراکتر باشد!");
    return;
  }

  // شبیه‌سازی ثبت‌نام (در واقعیت باید به سرور ارسال شود)
  console.log("ثبت‌نام با:", { firstname, lastname, email, phone, password });

  // نمایش پیام موفقیت
  alert(
    "ثبت‌نام با موفقیت انجام شد! لطفا ایمیل خود را تأیید کنید. (این یک شبیه‌سازی است)"
  );
  // در واقعیت، کاربر به صفحه تأیید ایمیل هدایت می‌شود
});

// Back to Top
const backToTop = document.getElementById("backToTop");
backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// مدیریت منوهای کشویی در موبایل
const mobileSupportToggle = document.getElementById("mobile-support-toggle");
const mobileSupportMenu = document.getElementById("mobile-support-menu");
const mobileSupportIcon = document.getElementById("mobile-support-icon");
const mobileLanguageToggle = document.getElementById("mobile-language-toggle");
const mobileLanguageMenu = document.getElementById("mobile-language-menu");
const mobileLanguageIcon = document.getElementById("mobile-language-icon");

mobileSupportToggle.addEventListener("click", function () {
  const isOpen =
    mobileSupportMenu.style.maxHeight &&
    mobileSupportMenu.style.maxHeight !== "0px";
  mobileSupportMenu.style.maxHeight = isOpen ? "0px" : "200px";
  mobileSupportIcon.style.transform = isOpen
    ? "rotate(0deg)"
    : "rotate(180deg)";
});

mobileLanguageToggle.addEventListener("click", function () {
  const isOpen =
    mobileLanguageMenu.style.maxHeight &&
    mobileLanguageMenu.style.maxHeight !== "0px";
  mobileLanguageMenu.style.maxHeight = isOpen ? "0px" : "200px";
  mobileLanguageIcon.style.transform = isOpen
    ? "rotate(0deg)"
    : "rotate(180deg)";
});

// مدیریت تغییر زبان
const langOptions = document.querySelectorAll(
  ".lang-option, .mobile-lang-option"
);
const currentLanguage = document.getElementById("current-language");

langOptions.forEach((option) => {
  option.addEventListener("click", function () {
    const lang = this.getAttribute("data-lang");
    if (lang === "fa") {
      currentLanguage.textContent = "فارسی";
      // در واقعیت، کد تغییر زبان اینجا اجرا می‌شود
    } else if (lang === "en") {
      currentLanguage.textContent = "English";
      // در واقعیت، کد تغییر زبان اینجا اجرا می‌شود
    }

    // بستن منوهای کشویی
    mobileLanguageMenu.style.maxHeight = "0px";
    mobileLanguageIcon.style.transform = "rotate(0deg)";

    // نمایش پیام (در واقعیت این کار انجام نمی‌شود)
    alert(
      `زبان به ${
        lang === "fa" ? "فارسی" : "انگلیسی"
      } تغییر کرد. (این یک شبیه‌سازی است)`
    );
  });
});

// مدیریت هامبورگر منو
const hamburger = document.querySelector(".hamburger");
mobileMenuButton.addEventListener("click", function () {
  hamburger.classList.toggle("active");
});

// انیمیشن‌های اسکرول
const animateOnScroll = function () {
  const elements = document.querySelectorAll(".animate-fade-in");
  elements.forEach((element) => {
    const elementPosition = element.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;

    if (elementPosition < screenPosition) {
      element.style.opacity = "1";
      element.style.transform = "translateY(0)";
    }
  });
};

// تنظیم اولیه برای عناصر انیمیشنی
document.querySelectorAll(".animate-fade-in").forEach((element) => {
  element.style.opacity = "0";
  element.style.transform = "translateY(20px)";
  element.style.transition = "opacity 0.8s ease, transform 0.8s ease";
});

window.addEventListener("scroll", animateOnScroll);
window.addEventListener("load", animateOnScroll);
