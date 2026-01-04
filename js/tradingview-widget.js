// داده‌های جفت ارزها
const forexPairs = {
  EURUSD: {
    name: "EUR/USD",
    price: 1.08542,
    change: 0.25,
    high: 1.08712,
    low: 1.08234,
    spread: "1.2",
    description: "یورو / دلار آمریکا",
  },
  GBPUSD: {
    name: "GBP/USD",
    price: 1.2658,
    change: 0.18,
    high: 1.2689,
    low: 1.2621,
    spread: "1.5",
    description: "پوند / دلار آمریکا",
  },
  USDJPY: {
    name: "USD/JPY",
    price: 148.356,
    change: -0.12,
    high: 148.89,
    low: 147.95,
    spread: "1.8",
    description: "دلار آمریکا / ین ژاپن",
  },
  AUDUSD: {
    name: "AUD/USD",
    price: 0.65892,
    change: 0.35,
    high: 0.6601,
    low: 0.6564,
    spread: "1.3",
    description: "دلار استرالیا / دلار آمریکا",
  },
};

let currentPair = "EURUSD";
let currentTradeType = "buy";
let currentChartType = "standard";

// تولید دفتر سفارشات
function generateOrderBook(price) {
  const sellOrders = [];
  const buyOrders = [];

  // سفارشات فروش
  for (let i = 1; i <= 5; i++) {
    const sellPrice = price + i * 0.0003;
    const amount = (Math.random() * 3 + 0.5).toFixed(2);
    const total = (sellPrice * amount * 100000).toFixed(2);
    const volumePercent = Math.min(parseFloat(amount) * 25, 100);

    sellOrders.push({
      price: sellPrice.toFixed(5),
      amount: amount,
      total: total,
      volumePercent: volumePercent,
    });
  }

  // سفارشات خرید
  for (let i = 1; i <= 5; i++) {
    const buyPrice = price - i * 0.0003;
    const amount = (Math.random() * 3 + 0.5).toFixed(2);
    const total = (buyPrice * amount * 100000).toFixed(2);
    const volumePercent = Math.min(parseFloat(amount) * 25, 100);

    buyOrders.push({
      price: buyPrice.toFixed(5),
      amount: amount,
      total: total,
      volumePercent: volumePercent,
    });
  }

  renderOrders(sellOrders, "ask");
  renderOrders(buyOrders.reverse(), "bid");
}

// رندر سفارشات
function renderOrders(orders, type) {
  const container =
    type === "ask"
      ? document.getElementById("sellOrders")
      : document.getElementById("buyOrders");
  container.innerHTML = "";

  orders.forEach((order) => {
    const row = document.createElement("div");
    row.className = `order-row ${
      type === "ask" ? "ask" : "bid"
    } grid grid-cols-3 text-xs py-2 px-3 rounded-lg cursor-pointer fade-in`;

    row.innerHTML = `
                    <div class="text-right font-medium ${
                      type === "ask" ? "text-red-600" : "text-green-600"
                    }">${order.price}</div>
                    <div class="text-center">${order.amount}</div>
                    <div class="text-left font-medium">${parseFloat(
                      order.total
                    ).toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}</div>
                    <div class="depth-bar" style="width: ${
                      order.volumePercent
                    }%"></div>
                `;

    // کلیک روی ردیف برای پر کردن قیمت
    row.addEventListener("click", () => {
      document.getElementById("orderPrice").value = order.price;
      calculateOrder();
    });

    container.appendChild(row);
  });
}

// به‌روزرسانی اطلاعات بازار
function updateMarketData(pairData) {
  // به‌روزرسانی هدر
  document.getElementById("activePairName").textContent = pairData.name;
  document.getElementById("activePairPrice").textContent =
    pairData.price.toFixed(5);
  document.getElementById("activePairChange").textContent = `${
    pairData.change >= 0 ? "+" : ""
  }${pairData.change.toFixed(2)}%`;

  // به‌روزرسانی قیمت لحظه‌ای
  document.getElementById("spotPrice").textContent = pairData.price.toFixed(5);

  // به‌روزرسانی زمان
  const now = new Date();
  document.getElementById("updateTime").textContent = now.toLocaleTimeString(
    "fa-IR",
    { hour: "2-digit", minute: "2-digit" }
  );

  // به‌روزرسانی دکمه‌های جفت ارز
  document.querySelectorAll(".pair-btn").forEach((btn) => {
    if (btn.dataset.pair === currentPair) {
      btn.classList.add("border-blue-500", "bg-blue-50", "dark:bg-blue-900/20");
      btn.querySelector(".text-gray-500").textContent =
        pairData.price.toFixed(4);
    } else {
      btn.classList.remove(
        "border-blue-500",
        "bg-blue-50",
        "dark:bg-blue-900/20"
      );
    }
  });

  // تولید دفتر سفارشات
  generateOrderBook(pairData.price);

  // محاسبه سفارش
  calculateOrder();
}

// محاسبه سفارش
function calculateOrder() {
  const pairData = forexPairs[currentPair];
  const price =
    parseFloat(document.getElementById("orderPrice").value) || pairData.price;
  const volume =
    parseFloat(document.getElementById("orderVolume").value) || 0.1;
  const total = price * volume * 100000; // 1 لات = 100,000 واحد
  document.getElementById("orderTotal").textContent = total.toFixed(2);
}

// نمایش مودال
function showOrderModal() {
  const modal = document.getElementById("orderModal");
  const content = document.getElementById("modalContent");
  const pairData = forexPairs[currentPair];

  // تنظیم اطلاعات مودال
  document.getElementById("modalTitle").textContent = `تایید سفارش ${
    currentTradeType === "buy" ? "خرید" : "فروش"
  }`;
  document.getElementById("modalPair").textContent = pairData.name;
  document.getElementById("modalType").textContent = `${
    currentTradeType === "buy" ? "خرید" : "فروش"
  } (${document.getElementById("orderType").selectedOptions[0].text})`;
  document.getElementById("modalPrice").textContent = `${
    document.getElementById("orderPrice").value
  } USD`;
  document.getElementById("modalVolume").textContent = `${
    document.getElementById("orderVolume").value
  } لات`;
  document.getElementById("modalTotal").textContent = `${
    document.getElementById("orderTotal").textContent
  } USD`;

  // نمایش مودال با انیمیشن
  modal.classList.remove("hidden");
  setTimeout(() => {
    content.classList.remove("scale-95", "opacity-0");
    content.classList.add("scale-100", "opacity-100");
  }, 10);

  document.body.style.overflow = "hidden";
}

// بستن مودال
function closeOrderModal() {
  const modal = document.getElementById("orderModal");
  const content = document.getElementById("modalContent");

  content.classList.remove("scale-100", "opacity-100");
  content.classList.add("scale-95", "opacity-0");

  setTimeout(() => {
    modal.classList.add("hidden");
    document.body.style.overflow = "auto";
  }, 300);
}

// تغییر تم
function toggleTheme() {
  if (document.documentElement.classList.contains("dark")) {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
    document.getElementById("themeToggle").innerHTML =
      '<i class="fas fa-moon text-gray-700"></i>';
  } else {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
    document.getElementById("themeToggle").innerHTML =
      '<i class="fas fa-sun text-yellow-400"></i>';
  }
}

// رویدادهای پس از لود صفحه
document.addEventListener("DOMContentLoaded", function () {
  updateMarketData(forexPairs[currentPair]);

  // انتخاب جفت ارز
  document.querySelectorAll(".pair-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      currentPair = this.dataset.pair;
      updateMarketData(forexPairs[currentPair]);

      // به‌روزرسانی قیمت در فرم
      document.getElementById("orderPrice").value =
        forexPairs[currentPair].price.toFixed(5);

      // به‌روزرسانی iframe نمودار
      const iframe = document.getElementById("tradingview_iframe");
      const symbol = currentPair.replace("USD", "USD").replace("JPY", "JPY");
      iframe.src = `https://s.tradingview.com/widgetembed/?symbol=FX:${symbol}&interval=D&hidesidetoolbar=0&symboledit=1&saveimage=1&toolbarbg=f1f3f6&studies=[]&theme=dark&style=1&timezone=Asia/Tehran&studies_overrides={}&overrides={}&enabled_features=[]&disabled_features=[]&locale=en`;

      calculateOrder();
    });
  });

  // تب‌های نمودار
  document.querySelectorAll(".minimal-tab").forEach((tab) => {
    tab.addEventListener("click", function () {
      // به‌روزرسانی تب‌ها
      document
        .querySelectorAll(".minimal-tab")
        .forEach((t) => t.classList.remove("active"));
      this.classList.add("active");

      // مخفی کردن همه نمودارها
      document.querySelectorAll(".chart-content").forEach((content) => {
        content.classList.add("hidden");
      });

      // نمایش نمودار انتخاب شده
      currentChartType = this.dataset.chart;
      const chartId = `${currentChartType}_chart`;
      document.getElementById(chartId).classList.remove("hidden");
    });
  });

  // بازه‌های زمانی
  document.querySelectorAll(".time-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      // به‌روزرسانی دکمه‌ها
      document.querySelectorAll(".time-btn").forEach((b) => {
        b.classList.remove("bg-blue-500", "text-white");
        b.classList.add("hover:bg-gray-200", "dark:hover:bg-gray-700");
      });
      this.classList.remove("hover:bg-gray-200", "dark:hover:bg-gray-700");
      this.classList.add("bg-blue-500", "text-white");
    });
  });

  // تب‌های خرید/فروش
  document.querySelectorAll(".trade-tab").forEach((tab) => {
    tab.addEventListener("click", function () {
      // به‌روزرسانی تب‌ها
      document.querySelectorAll(".trade-tab").forEach((t) => {
        t.classList.remove("active", "text-blue-600", "dark:text-blue-400");
        t.classList.add("text-gray-500", "dark:text-gray-400");
      });
      this.classList.add("active");
      this.classList.remove("text-gray-500", "dark:text-gray-400");
      this.classList.add("text-blue-600", "dark:text-blue-400");

      currentTradeType = this.dataset.type;

      // تغییر دکمه ثبت سفارش
      const submitBtn = document.getElementById("submitOrderBtn");
      if (currentTradeType === "buy") {
        submitBtn.innerHTML =
          '<i class="fas fa-check-circle ml-2"></i> ثبت سفارش خرید';
        submitBtn.className =
          "btn-gradient w-full py-3 rounded-xl text-sm font-bold mt-2";
      } else {
        submitBtn.innerHTML =
          '<i class="fas fa-check-circle ml-2"></i> ثبت سفارش فروش';
        submitBtn.className =
          "bg-gradient-to-r from-red-500 to-pink-500 text-white w-full py-3 rounded-xl text-sm font-bold mt-2 hover:opacity-90 transition";
      }
    });
  });

  // تغییر نوع سفارش
  document.getElementById("orderType").addEventListener("change", function () {
    const priceInput = document.getElementById("orderPrice");
    if (this.value === "market") {
      priceInput.value = "";
      priceInput.placeholder = "قیمت بازار";
      priceInput.disabled = true;
    } else {
      priceInput.value = forexPairs[currentPair].price.toFixed(5);
      priceInput.placeholder = "";
      priceInput.disabled = false;
    }

    calculateOrder();
  });

  // تغییرات در فیلدها
  document
    .getElementById("orderPrice")
    .addEventListener("input", calculateOrder);
  document
    .getElementById("orderVolume")
    .addEventListener("input", calculateOrder);

  // ثبت سفارش
  document
    .getElementById("submitOrderBtn")
    .addEventListener("click", showOrderModal);

  // مودال
  document
    .getElementById("closeModal")
    .addEventListener("click", closeOrderModal);
  document
    .getElementById("modalOverlay")
    .addEventListener("click", closeOrderModal);
  document
    .getElementById("cancelModalBtn")
    .addEventListener("click", closeOrderModal);
  document
    .getElementById("confirmOrderBtn")
    .addEventListener("click", function () {
      closeOrderModal();

      // نمایش پیام موفقیت (می‌توانید بعداً به مودال تغییر دهید)
      setTimeout(() => {
        // نمایش اعلان زیبا به جای alert
        const alertDiv = document.createElement("div");
        alertDiv.className =
          "fixed top-6 left-1/2 transform -translate-x-1/2 glass-effect rounded-xl p-4 shadow-lg border border-green-200 dark:border-green-800 max-w-sm fade-in z-50";
        alertDiv.innerHTML = `
                        <div class="flex items-center">
                            <div class="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center ml-3">
                                <i class="fas fa-check text-green-600 dark:text-green-400"></i>
                            </div>
                            <div>
                                <div class="font-bold text-sm">سفارش ثبت شد!</div>
                                <div class="text-xs text-gray-600 dark:text-gray-400 mt-0.5">سفارش شما در حالت دمو ثبت شد.</div>
                            </div>
                        </div>
                    `;
        document.body.appendChild(alertDiv);

        setTimeout(() => {
          alertDiv.classList.add("opacity-0", "translate-y-2");
          setTimeout(() => alertDiv.remove(), 300);
        }, 3000);
      }, 300);
    });

  // تغییر تم
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);

  // بررسی تم ذخیره شده
  if (
    localStorage.getItem("theme") === "dark" ||
    (!("theme" in localStorage) &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    document.documentElement.classList.add("dark");
    document.getElementById("themeToggle").innerHTML =
      '<i class="fas fa-sun text-yellow-400"></i>';
  } else {
    document.documentElement.classList.remove("dark");
    document.getElementById("themeToggle").innerHTML =
      '<i class="fas fa-moon text-gray-700"></i>';
  }

  // شبیه‌سازی تغییر قیمت
  setInterval(() => {
    const pair = forexPairs[currentPair];
    const change = (Math.random() - 0.5) * 0.0001;
    pair.price += change;
    pair.change += (Math.random() - 0.5) * 0.01;

    // محدود کردن تغییرات
    pair.change = Math.max(Math.min(pair.change, 2), -2);

    if (pair.price > pair.high) pair.high = pair.price;
    if (pair.price < pair.low) pair.low = pair.price;

    updateMarketData(pair);
  }, 3000);

  // محاسبه اولیه
  calculateOrder();
});
