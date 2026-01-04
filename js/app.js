document.addEventListener("DOMContentLoaded", function () {
  // Preloader
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.style.opacity = "0";
    preloader.style.visibility = "hidden";
  }, 1000);

  // Theme Toggle
  const themeToggle = document.getElementById("theme-toggle");
  const mobileThemeToggle = document.getElementById("mobile-theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const mobileThemeIcon = document.getElementById("mobile-theme-icon");

  function setTheme(isDark) {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
      mobileThemeIcon.classList.remove("fa-moon");
      mobileThemeIcon.classList.add("fa-sun");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
      mobileThemeIcon.classList.remove("fa-sun");
      mobileThemeIcon.classList.add("fa-moon");
    }
  }

  // Check for saved theme preference or system preference
  const savedTheme = localStorage.getItem("theme");
  if (
    savedTheme === "dark" ||
    (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    setTheme(true);
  }

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(!isDark);
  });

  mobileThemeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(!isDark);
  });

  // Mobile Sidebar
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileSidebar = document.getElementById("mobile-sidebar");
  const sidebarOverlay = document.getElementById("sidebar-overlay");
  const closeSidebar = document.getElementById("close-sidebar");
  const hamburger = document.querySelector(".hamburger");

  function openSidebar() {
    mobileSidebar.style.transform = "translateX(0)";
    document.body.style.overflow = "hidden";
  }

  function closeSidebarFunc() {
    mobileSidebar.style.transform = "translateX(100%)";
    sidebarOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  mobileMenuButton.addEventListener("click", openSidebar);
  closeSidebar.addEventListener("click", closeSidebarFunc);
  sidebarOverlay.addEventListener("click", closeSidebarFunc);

  // Mobile Support Toggle
  const mobileSupportToggle = document.getElementById("mobile-support-toggle");
  const mobileSupportMenu = document.getElementById("mobile-support-menu");
  const mobileSupportIcon =
    mobileSupportToggle.querySelector("i.fa-chevron-down");

  mobileSupportToggle.addEventListener("click", () => {
    const isOpen =
      mobileSupportMenu.style.maxHeight &&
      mobileSupportMenu.style.maxHeight !== "0px";
    mobileSupportMenu.style.maxHeight = isOpen
      ? "0px"
      : mobileSupportMenu.scrollHeight + "px";
    mobileSupportIcon.style.transform = isOpen
      ? "rotate(0deg)"
      : "rotate(180deg)";
  });

  // Close sidebar when clicking links
  document.querySelectorAll("#mobile-sidebar a").forEach((link) => {
    link.addEventListener("click", () => {
      setTimeout(closeSidebarFunc, 300);
    });
  });

  // Back to Top
  const backToTop = document.getElementById("backToTop");

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      backToTop.classList.remove("opacity-0", "invisible");
      backToTop.classList.add("opacity-100", "visible");
    } else {
      backToTop.classList.remove("opacity-100", "visible");
      backToTop.classList.add("opacity-0", "invisible");
    }
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId !== "#") {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: "smooth",
          });
        }
      }
    });
  });

  // Card hover effects
  const cards = document.querySelectorAll(".card-hover");
  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0) scale(1)";
    });
  });

  // Performance optimization
  window.addEventListener("load", () => {
    // Lazy load images
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach((img) => {
      if (img.complete) {
        img.classList.add("loaded");
      } else {
        img.addEventListener("load", () => {
          img.classList.add("loaded");
        });
      }
    });
  });

  // Error handling
  window.addEventListener("error", function (e) {
    console.error("Error occurred:", e.error);
  });

  window.addEventListener("unhandledrejection", function (e) {
    console.error("Unhandled promise rejection:", e.reason);
  });
});

