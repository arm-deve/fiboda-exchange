// داده‌های تریدرها
let traders = [
  {
    id: 1,
    name: "AutoProfit",
    type: "ai",
    winRate: 72.0,
    profit: 103.16,
    copiers: 744,
    country: "tr",
    rank: 1,
    description: "ربات AI با استراتژی اسکالپینگ",
  },
  {
    id: 2,
    name: "Auto Bull",
    type: "ai",
    winRate: 69.0,
    profit: 90.05,
    copiers: 4,
    country: "gm",
    rank: 1,
    description: "سیستم معاملاتی مبتنی بر روند",
  },
  {
    id: 3,
    name: "LucaBot AI",
    type: "ai",
    winRate: 67.0,
    profit: 73.78,
    copiers: 93,
    country: "pk",
    rank: 1,
    description: "الگوریتم یادگیری ماشین پیشرفته",
  },
  {
    id: 4,
    name: "Daniel Morgan",
    type: "human",
    winRate: 92.0,
    profit: 52.0,
    copiers: 9,
    country: "de",
    rank: 1,
    description: "تریدر حرفه‌ای با ۵ سال سابقه",
  },
  {
    id: 5,
    name: "Leverage X",
    type: "ai",
    winRate: 88.0,
    profit: 50.12,
    copiers: 0,
    country: "gn",
    rank: 1,
    description: "سیستم معاملاتی با اهرم متغیر",
  },
  {
    id: 6,
    name: "King AI",
    type: "ai",
    winRate: 70.0,
    profit: 39.72,
    copiers: 13,
    country: "ru",
    rank: 1,
    description: "ربات هوش مصنوعی چند استراتژی",
  },
  {
    id: 7,
    name: "Deep TradeAI",
    type: "ai",
    winRate: 84.0,
    profit: 38.45,
    copiers: 9,
    country: "pk",
    rank: 1,
    description: "شبکه عصبی عمیق برای تحلیل بازار",
  },
  {
    id: 8,
    name: "Signals Pro",
    type: "ai",
    winRate: 62.0,
    profit: 37.46,
    copiers: 0,
    country: "br",
    rank: 1,
    description: "تولید سیگنال‌های معاملاتی",
  },
  {
    id: 9,
    name: "Collins Crypto",
    type: "human",
    winRate: 71.0,
    profit: 36.75,
    copiers: 86,
    country: "ru",
    rank: 1,
    description: "متخصص بازار ارزهای دیجیتال",
  },
  {
    id: 10,
    name: "Sophia Bennett",
    type: "human",
    winRate: 60.0,
    profit: 33.86,
    copiers: 1,
    country: "tr",
    rank: 1,
    description: "تریدر نوسان‌گیر بازار فارکس",
  },
  {
    id: 11,
    name: "Hyper Coin AI",
    type: "ai",
    winRate: 85.0,
    profit: 32.49,
    copiers: 56,
    country: "in",
    rank: 1,
    description: "ربات معامله‌گر ارز دیجیتال",
  },
  {
    id: 12,
    name: "Profit Hunter",
    type: "ai",
    winRate: 93.0,
    profit: 30.39,
    copiers: 0,
    country: "ru",
    rank: 1,
    description: "شکارچی موقعیت‌های سودآور",
  },
  {
    id: 13,
    name: "Quantum Trade",
    type: "ai",
    winRate: 71.0,
    profit: 25.97,
    copiers: 7,
    country: "pk",
    rank: 1,
    description: "الگوریتم کوانتومی پیشرفته",
  },
  {
    id: 14,
    name: "Algo Vision",
    type: "ai",
    winRate: 64.0,
    profit: 18.98,
    copiers: 5,
    country: "aw",
    rank: 1,
    description: "بینایی کامپیوتری برای تحلیل چارت",
  },
  {
    id: 15,
    name: "Gold AI",
    type: "ai",
    winRate: 83.0,
    profit: 14.42,
    copiers: 4,
    country: "in",
    rank: 1,
    description: "تخصص در طلا و فلزات گرانبها",
  },
  {
    id: 16,
    name: "Crypto Sentinel",
    type: "ai",
    winRate: 0.0,
    profit: 0.0,
    copiers: 0,
    country: "er",
    rank: 1,
    description: "سیستم نظارت بر بازار کریپتو",
  },
  {
    id: 17,
    name: "Neural PK",
    type: "ai",
    winRate: 63.0,
    profit: -76.49,
    copiers: 0,
    country: "nz",
    rank: 8,
    description: "شبکه عصبی با یادگیری تقویتی",
  },
];

// متغیرهای حالت
let currentEditId = null;
let currentFilter = "all";
let currentSearch = "";
let currentSort = "profit-high";
let traderToDelete = null;
let traderToCopy = null;

// تابع رندر کارت تریدر
function renderTraderCard(trader) {
  const profitClass = trader.profit >= 0 ? "positive" : "negative";
  const profitSign = trader.profit >= 0 ? "+" : "";
  const countryFlag = `https://flagcdn.com/24x18/${trader.country}.png`;
  const typeIcon = trader.type === "ai" ? "robot" : "user";
  const typeText = trader.type === "ai" ? "ربات AI" : "تریدر انسانی";

  return `
                <div class="glass-card rounded-2xl overflow-hidden card-hover smooth-transition" data-id="${
                  trader.id
                }" data-type="${trader.type}">
                    <div class="p-5">
                        <!-- هدر کارت -->
                        <div class="flex justify-between items-start mb-5">
                            <div class="flex items-start">
                                <div class="relative ml-3">
                                    <img src="https://fiboda.exchange/storage/images/users/user_avatar_${
                                      trader.id
                                    }.png?v=1767338421" 
                                         class="w-12 h-12 rounded-full border-2 border-gray-300 dark:border-gray-700" 
                                         alt="${trader.name}"
                                         onerror="this.src='https://fiboda.exchange/storage/images/users/avatar.jpg?v=1767338421'">
                                    <div class="absolute -bottom-1 -right-1 w-5 h-5 rounded-full ${
                                      trader.type === "ai"
                                        ? "bg-blue-500"
                                        : "bg-green-500"
                                    } flex items-center justify-center">
                                        <i class="fas fa-${typeIcon} text-xs text-white"></i>
                                    </div>
                                </div>
                                <div>
                                    <div class="flex items-center mb-1">
                                        <h3 class="font-bold text-base text-gray-900 dark:text-white trader-name cursor-pointer hover:text-blue-600 dark:hover:text-blue-300 smooth-transition">${
                                          trader.name
                                        }</h3>
                                    </div>
                                    <div class="flex items-center text-xs text-gray-600 dark:text-gray-400">
                                        <img src="${countryFlag}" alt="Flag" class="w-4 h-3 rounded ml-1" title="کشور">
                                        <span class="mr-1">${typeText}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- رتبه -->
                            <div class="rank-badge px-3 py-1 rounded-full text-xs">
                                RANK ${trader.rank}
                            </div>
                        </div>
                        
                        <!-- آمار -->
                        <div class="grid grid-cols-3 gap-3 mb-5">
                            <div class="text-center">
                                <div class="text-gray-600 dark:text-gray-400 text-xs mb-1">کپی‌کنندگان</div>
                                <div class="font-bold text-lg text-gray-900 dark:text-white trader-copiers cursor-pointer hover:text-blue-600 dark:hover:text-blue-300 smooth-transition">${trader.copiers.toLocaleString(
                                  "fa-IR"
                                )}</div>
                            </div>
                            
                            <div class="text-center">
                                <div class="text-gray-600 dark:text-gray-400 text-xs mb-1">Win Rate</div>
                                <div class="font-bold text-lg text-gray-900 dark:text-white trader-winrate cursor-pointer hover:text-blue-600 dark:hover:text-blue-300 smooth-transition">${
                                  trader.winRate
                                }%</div>
                            </div>
                            
                            <div class="text-center">
                                <div class="text-gray-600 dark:text-gray-400 text-xs mb-1">سود کل</div>
                                <div class="font-bold text-lg ${profitClass} trader-profit cursor-pointer hover:opacity-80 smooth-transition">${profitSign}${
    trader.profit
  }%</div>
                            </div>
                        </div>
                        
                        <!-- نمودار -->
                        <div class="mb-5">
                            <div class="chart-container" style="height: 60px;">
                                <canvas id="chart-${
                                  trader.id
                                }" height="60"></canvas>
                            </div>
                        </div>
                    </div>
                    
                    <!-- دکمه‌های اقدام -->
                    <div class="border-t border-gray-200 dark:border-gray-800/50 p-4 flex justify-between">
                        <button class="edit-btn text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium smooth-transition" data-id="${
                          trader.id
                        }">
                            <i class="fas fa-edit ml-1"></i>ویرایش
                        </button>
                        <button class="copy-btn text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 text-sm font-medium smooth-transition" data-id="${
                          trader.id
                        }">
                            <i class="fas fa-copy ml-1"></i>کپی ترید
                        </button>
                        <button class="delete-btn text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 text-sm font-medium smooth-transition" data-id="${
                          trader.id
                        }">
                            <i class="fas fa-trash-alt ml-1"></i>حذف
                        </button>
                    </div>
                </div>
            `;
}

// تابع تولید داده‌های نمودار با اطلاعات بیشتر برای تولتیپ
function generateChartData(traderId, profit) {
  const isPositive = profit >= 0;
  const baseValue = isPositive ? 50 : 150;
  const volatility = isPositive ? 20 : 40;
  const dates = [];

  // تولید تاریخ‌های نمونه برای ۱۰ روز گذشته
  const today = new Date();
  for (let i = 9; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dates.push(
      date.toLocaleDateString("fa-IR", { month: "short", day: "numeric" })
    );
  }

  let data = [];
  let current = baseValue;

  for (let i = 0; i < 10; i++) {
    const change = (Math.random() - 0.5) * volatility;
    current += change;
    current = Math.max(10, Math.min(200, current));
    data.push(current);
  }

  // نرمالایز کردن داده‌ها
  const min = Math.min(...data);
  const max = Math.max(...data);
  data = data.map((value) => ((value - min) / (max - min)) * 100);

  return { labels: dates, data: data };
}

// تابع رندر نمودارها با تولتیپ
function renderCharts() {
  traders.forEach((trader) => {
    const canvasId = `chart-${trader.id}`;
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const chartInfo = generateChartData(trader.id, trader.profit);
    const isPositive = trader.profit >= 0;

    // پاک کردن نمودار قبلی اگر وجود دارد
    if (canvas.chart) {
      canvas.chart.destroy();
    }

    // ایجاد نمودار جدید
    const gradient = ctx.createLinearGradient(0, 0, 0, 60);
    if (isPositive) {
      gradient.addColorStop(0, "rgba(5, 150, 105, 0.4)");
      gradient.addColorStop(1, "rgba(5, 150, 105, 0.05)");
    } else {
      gradient.addColorStop(0, "rgba(220, 38, 38, 0.4)");
      gradient.addColorStop(1, "rgba(220, 38, 38, 0.05)");
    }

    canvas.chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: chartInfo.labels,
        datasets: [
          {
            data: chartInfo.data,
            borderColor: isPositive ? "#059669" : "#dc2626",
            backgroundColor: gradient,
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 5,
            pointHoverBackgroundColor: isPositive ? "#059669" : "#dc2626",
            pointHoverBorderColor: "#ffffff",
            pointHoverBorderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            enabled: true,
            mode: "index",
            intersect: false,
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            titleColor: "#1f2937",
            bodyColor: "#4b5563",
            borderColor: "rgba(59, 130, 246, 0.3)",
            borderWidth: 1,
            cornerRadius: 8,
            padding: 12,
            displayColors: false,
            callbacks: {
              title: function (tooltipItems) {
                return `تاریخ: ${tooltipItems[0].label}`;
              },
              label: function (context) {
                return `عملکرد: ${context.parsed.y.toFixed(1)}%`;
              },
            },
          },
        },
        scales: {
          x: { display: false },
          y: {
            display: false,
            suggestedMin: 0,
            suggestedMax: 100,
          },
        },
        interaction: {
          intersect: false,
          mode: "nearest",
        },
        hover: {
          mode: "nearest",
          intersect: false,
        },
      },
    });

    // اضافه کردن استایل دارک برای نمودار
   
  });
}

// تابع رندر همه تریدرها
function renderTraders() {
  const container = document.getElementById("tradersContainer");
  if (!container) return;

  // فیلتر و مرتب‌سازی
  let filteredTraders = traders.filter((trader) => {
    if (currentFilter === "ai" && trader.type !== "ai") return false;
    if (currentFilter === "human" && trader.type !== "human") return false;
    if (currentFilter === "profit-high" && trader.profit < 30) return false;

    if (currentSearch) {
      const searchLower = currentSearch.toLowerCase();
      return (
        trader.name.toLowerCase().includes(searchLower) ||
        trader.description.toLowerCase().includes(searchLower)
      );
    }

    return true;
  });

  // مرتب‌سازی
  filteredTraders.sort((a, b) => {
    switch (currentSort) {
      case "profit-high":
        return b.profit - a.profit;
      case "profit-low":
        return a.profit - b.profit;
      case "copiers-high":
        return b.copiers - a.copiers;
      case "copiers-low":
        return a.copiers - b.copiers;
      case "winrate-high":
        return b.winRate - a.winRate;
      default:
        return b.profit - a.profit;
    }
  });

  // رندر کارت‌ها
  container.innerHTML = filteredTraders
    .map((trader) => renderTraderCard(trader))
    .join("");

  // بروزرسانی تعداد نتایج
  document.getElementById(
    "resultsCount"
  ).innerHTML = `نمایش <span class="font-medium text-gray-900 dark:text-white">${filteredTraders.length}</span> تریدر`;

  // بروزرسانی آمار کلی
  updateStats();

  // رندر نمودارها
  setTimeout(renderCharts, 100);

  // اضافه کردن event listener به دکمه‌ها
  addEventListeners();
}

// تابع بروزرسانی آمار کلی
function updateStats() {
  if (traders.length === 0) return;

  const totalTraders = traders.length;
  const totalCopiers = traders.reduce((sum, trader) => sum + trader.copiers, 0);
  const avgProfit =
    traders.reduce((sum, trader) => sum + trader.profit, 0) / totalTraders;
  const avgWinRate =
    traders.reduce((sum, trader) => sum + trader.winRate, 0) / totalTraders;

  document.getElementById("totalTraders").textContent = totalTraders;
  document.getElementById("totalCopiers").textContent =
    totalCopiers.toLocaleString("fa-IR");
  document.getElementById("avgProfit").textContent = avgProfit.toFixed(1) + "%";
  document.getElementById("avgWinRate").textContent =
    avgWinRate.toFixed(1) + "%";
}

// تابع اضافه کردن event listener
function addEventListeners() {
  document.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const id = parseInt(this.getAttribute("data-id"));
      editTrader(id);
    });
  });

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const id = parseInt(this.getAttribute("data-id"));
      showConfirmDelete(id);
    });
  });

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const id = parseInt(this.getAttribute("data-id"));
      showCopyModal(id);
    });
  });

  document.querySelectorAll(".trader-name").forEach((nameEl) => {
    nameEl.addEventListener("click", function (e) {
      e.stopPropagation();
      const card = this.closest(".glass-card");
      const id = parseInt(card.getAttribute("data-id"));
      quickEditField(id, "name", this);
    });
  });

  document.querySelectorAll(".trader-winrate").forEach((winrateEl) => {
    winrateEl.addEventListener("click", function (e) {
      e.stopPropagation();
      const card = this.closest(".glass-card");
      const id = parseInt(card.getAttribute("data-id"));
      quickEditField(id, "winRate", this);
    });
  });

  document.querySelectorAll(".trader-profit").forEach((profitEl) => {
    profitEl.addEventListener("click", function (e) {
      e.stopPropagation();
      const card = this.closest(".glass-card");
      const id = parseInt(card.getAttribute("data-id"));
      quickEditField(id, "profit", this);
    });
  });

  document.querySelectorAll(".trader-copiers").forEach((copiersEl) => {
    copiersEl.addEventListener("click", function (e) {
      e.stopPropagation();
      const card = this.closest(".glass-card");
      const id = parseInt(card.getAttribute("data-id"));
      quickEditField(id, "copiers", this);
    });
  });
}

// تابع ویرایش سریع فیلد
function quickEditField(id, field, element) {
  const trader = traders.find((t) => t.id === id);
  if (!trader) return;

  const originalValue = trader[field];
  const originalText = element.textContent;

  // ایجاد input برای ویرایش
  const input = document.createElement("input");
  input.type =
    field === "winRate" || field === "profit"
      ? "number"
      : field === "copiers"
      ? "number"
      : "text";
  input.value = field === "copiers" ? trader[field] : originalValue;
  input.className =
    "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white px-2 py-1 rounded text-center w-full text-lg font-bold";
  input.style.minWidth = "60px";

  // جایگزینی متن با input
  element.textContent = "";
  element.appendChild(input);
  element.classList.add("bg-gray-100", "dark:bg-gray-800", "rounded");
  input.focus();
  input.select();

  // ذخیره با زدن Enter
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      saveQuickEdit(id, field, input.value, element, originalText);
    } else if (e.key === "Escape") {
      cancelQuickEdit(element, originalText, field);
    }
  });

  // ذخیره با از دست دادن فوکوس
  input.addEventListener("blur", function () {
    saveQuickEdit(id, field, input.value, element, originalText);
  });
}

// تابع ذخیره ویرایش سریع
function saveQuickEdit(id, field, newValue, element, originalText) {
  const trader = traders.find((t) => t.id === id);
  if (!trader) return;

  let processedValue = newValue;
  if (field === "winRate" || field === "profit") {
    processedValue = parseFloat(newValue);
    if (isNaN(processedValue)) {
      element.textContent = originalText;
      element.classList.remove("bg-gray-100", "dark:bg-gray-800", "rounded");
      return;
    }
  } else if (field === "copiers") {
    processedValue = parseInt(newValue);
    if (isNaN(processedValue)) {
      element.textContent = originalText;
      element.classList.remove("bg-gray-100", "dark:bg-gray-800", "rounded");
      return;
    }
  }

  // ذخیره مقدار جدید
  trader[field] = processedValue;

  // به‌روزرسانی نمایش
  if (field === "profit") {
    const profitClass = processedValue >= 0 ? "positive" : "negative";
    const profitSign = processedValue >= 0 ? "+" : "";
    element.textContent = `${profitSign}${processedValue}%`;
    element.className = `font-bold text-lg ${profitClass} trader-profit cursor-pointer hover:opacity-80 smooth-transition`;
  } else if (field === "copiers") {
    element.textContent = processedValue.toLocaleString("fa-IR");
    element.className =
      "font-bold text-lg text-gray-900 dark:text-white trader-copiers cursor-pointer hover:text-blue-600 dark:hover:text-blue-300 smooth-transition";
  } else if (field === "winRate") {
    element.textContent = `${processedValue}%`;
    element.className =
      "font-bold text-lg text-gray-900 dark:text-white trader-winrate cursor-pointer hover:text-blue-600 dark:hover:text-blue-300 smooth-transition";
  } else if (field === "name") {
    element.textContent = processedValue;
    element.className =
      "font-bold text-base text-gray-900 dark:text-white trader-name cursor-pointer hover:text-blue-600 dark:hover:text-blue-300 smooth-transition";
  }

  // به‌روزرسانی آمار کلی
  updateStats();

  // به‌روزرسانی نمودار
  setTimeout(() => {
    if (field === "profit") {
      const canvas = document.getElementById(`chart-${id}`);
      if (canvas && canvas.chart) {
        canvas.chart.destroy();
        renderCharts();
      }
    }
  }, 50);
}

// تابع لغو ویرایش سریع
function cancelQuickEdit(element, originalText, field) {
  element.textContent = originalText;
  element.classList.remove("bg-gray-100", "dark:bg-gray-800", "rounded");
}

// نمایش مودال ویرایش
function editTrader(id) {
  const trader = traders.find((t) => t.id === id);
  if (!trader) return;

  currentEditId = id;

  // پر کردن فرم مودال
  document.getElementById("modalTitle").textContent = "ویرایش تریدر";
  document.getElementById("modalSubtitle").textContent =
    trader.description || "ویرایش اطلاعات تریدر";
  document.getElementById("editName").value = trader.name;
  document.getElementById("editType").value = trader.type;
  document.getElementById("editWinRate").value = trader.winRate;
  document.getElementById("editProfit").value = trader.profit;
  document.getElementById("editCopiers").value = trader.copiers;
  document.getElementById("editCountry").value = trader.country;
  document.getElementById("editDescription").value = trader.description || "";

  // نمایش مودال
  document.getElementById("editModal").classList.remove("hidden");
}

// نمایش مودال تأیید حذف
function showConfirmDelete(id) {
  const trader = traders.find((t) => t.id === id);
  if (!trader) return;

  traderToDelete = id;
  document.getElementById(
    "confirmMessage"
  ).textContent = `آیا از حذف تریدر "${trader.name}" با ${trader.copiers} کپی‌کننده مطمئن هستید؟`;

  document.getElementById("confirmModal").classList.remove("hidden");
}

// نمایش مودال کپی ترید
function showCopyModal(id) {
  const trader = traders.find((t) => t.id === id);
  if (!trader) return;

  traderToCopy = id;
  document.getElementById("copyTraderName").textContent = `${trader.name} (${
    trader.type === "ai" ? "ربات AI" : "تریدر انسانی"
  })`;

  document.getElementById("copyModal").classList.remove("hidden");
}

// حذف تریدر
function deleteTrader(id) {
  traders = traders.filter((trader) => trader.id !== id);
  renderTraders();
  showToast("تریدر با موفقیت حذف شد", "success");
}

// کپی ترید
function copyTrader(id, amount, ratio) {
  const trader = traders.find((t) => t.id === id);
  if (!trader) return;

  showToast(`کپی‌تریدینگ از ${trader.name} با موفقیت آغاز شد`, "success");
}

// نمایش پیام (Toast)
function showToast(message, type = "info") {
  const existingToast = document.querySelector(".toast-message");
  if (existingToast) existingToast.remove();

  const toast = document.createElement("div");
  toast.className = `toast-message fixed top-6 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-xl flex items-center shadow-lg ${
    type === "success"
      ? "border-green-200 dark:border-green-700"
      : type === "error"
      ? "border-red-200 dark:border-red-700"
      : "border-blue-200 dark:border-blue-700"
  }`;

  const icon =
    type === "success"
      ? "fa-check-circle"
      : type === "error"
      ? "fa-exclamation-circle"
      : "fa-info-circle";

  toast.innerHTML = `
                <i class="fas ${icon} ml-2 ${
    type === "success"
      ? "text-green-600 dark:text-green-300"
      : type === "error"
      ? "text-red-600 dark:text-red-300"
      : "text-blue-600 dark:text-blue-300"
  }"></i>
                <span class="text-gray-900 dark:text-gray-100">${message}</span>
            `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translate(-50%, -20px)";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// رویدادهای اصلی
document.addEventListener("DOMContentLoaded", function () {
  // مخفی کردن preloader
  setTimeout(() => {
    document.getElementById("preloader").style.opacity = "0";
    setTimeout(() => {
      document.getElementById("preloader").style.display = "none";
    }, 300);
  }, 1000);

  // رندر اولیه تریدرها
  renderTraders();

  // جستجو
  document.getElementById("searchInput").addEventListener("input", function () {
    currentSearch = this.value.toLowerCase();
    renderTraders();
  });

  // فیلترها
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("filter-active");
      });

      this.classList.add("filter-active");
      currentFilter = this.getAttribute("data-filter");
      renderTraders();
    });
  });

  // مرتب‌سازی
  document.getElementById("sortSelect").addEventListener("change", function () {
    currentSort = this.value;
    renderTraders();
  });

  // دکمه افزودن تریدر جدید
  document
    .getElementById("addTraderBtn")
    .addEventListener("click", function () {
      currentEditId = null;

      document.getElementById("modalTitle").textContent = "افزودن تریدر جدید";
      document.getElementById("modalSubtitle").textContent =
        "اطلاعات تریدر جدید را وارد کنید";
      document.getElementById("editName").value = "";
      document.getElementById("editType").value = "ai";
      document.getElementById("editWinRate").value = "75.0";
      document.getElementById("editProfit").value = "0.00";
      document.getElementById("editCopiers").value = "0";
      document.getElementById("editCountry").value = "ir";
      document.getElementById("editDescription").value = "";

      document.getElementById("editModal").classList.remove("hidden");
    });

  // بستن مودال ویرایش
  document.getElementById("closeModal").addEventListener("click", function () {
    document.getElementById("editModal").classList.add("hidden");
  });

  document.getElementById("cancelEdit").addEventListener("click", function () {
    document.getElementById("editModal").classList.add("hidden");
  });

  // ذخیره تریدر
  document.getElementById("saveTrader").addEventListener("click", function () {
    const name = document.getElementById("editName").value.trim();
    const type = document.getElementById("editType").value;
    const winRate = parseFloat(document.getElementById("editWinRate").value);
    const profit = parseFloat(document.getElementById("editProfit").value);
    const copiers = parseInt(document.getElementById("editCopiers").value);
    const country = document
      .getElementById("editCountry")
      .value.trim()
      .toLowerCase();
    const description = document.getElementById("editDescription").value.trim();

    if (!name) {
      showToast("لطفاً نام تریدر را وارد کنید", "error");
      return;
    }

    if (currentEditId) {
      const trader = traders.find((t) => t.id === currentEditId);
      if (trader) {
        trader.name = name;
        trader.type = type;
        trader.winRate = winRate;
        trader.profit = profit;
        trader.copiers = copiers;
        trader.country = country;
        trader.description = description;
        showToast("تریدر با موفقیت ویرایش شد", "success");
      }
    } else {
      const newId =
        traders.length > 0 ? Math.max(...traders.map((t) => t.id)) + 1 : 1;
      const newTrader = {
        id: newId,
        name: name,
        type: type,
        winRate: winRate,
        profit: profit,
        copiers: copiers,
        country: country,
        rank: 1,
        description: description,
      };

      traders.push(newTrader);
      showToast("تریدر جدید با موفقیت اضافه شد", "success");
    }

    document.getElementById("editModal").classList.add("hidden");
    renderTraders();
  });

  // مدیریت مودال تأیید حذف
  document
    .getElementById("cancelDelete")
    .addEventListener("click", function () {
      document.getElementById("confirmModal").classList.add("hidden");
      traderToDelete = null;
    });

  document
    .getElementById("confirmDelete")
    .addEventListener("click", function () {
      if (traderToDelete) {
        deleteTrader(traderToDelete);
        document.getElementById("confirmModal").classList.add("hidden");
        traderToDelete = null;
      }
    });

  // مدیریت مودال کپی ترید
  document.getElementById("cancelCopy").addEventListener("click", function () {
    document.getElementById("copyModal").classList.add("hidden");
    traderToCopy = null;
  });

  // تغییر مقدار اسلایدر نسبت کپی
  document.getElementById("copyRatio").addEventListener("input", function () {
    document.getElementById("copyRatioValue").textContent = this.value + "%";
  });

  document.getElementById("confirmCopy").addEventListener("click", function () {
    const amount = parseFloat(document.getElementById("copyAmount").value);
    const ratio = parseInt(document.getElementById("copyRatio").value);
    const stopLoss = document.getElementById("copyStopLoss").checked;

    if (traderToCopy) {
      copyTrader(traderToCopy, amount, ratio);
      document.getElementById("copyModal").classList.add("hidden");
      traderToCopy = null;
    }
  });

  // کلیک خارج از مودال‌ها برای بستن
  [
    document.getElementById("editModal"),
    document.getElementById("confirmModal"),
    document.getElementById("copyModal"),
  ].forEach((modal) => {
    modal.addEventListener("click", function (e) {
      if (e.target === this) {
        this.classList.add("hidden");
      }
    });
  });

  // فعال کردن اولین فیلتر
  document
    .querySelector('.filter-btn[data-filter="all"]')
    .classList.add("filter-active");

  // Back to Top
  document.getElementById("backToTop").addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});



function openSidebar() {
  mobileSidebar.style.transform = "translateX(0)";
  sidebarOverlay.style.opacity = "1";
  sidebarOverlay.style.visibility = "visible";
  document.body.style.overflow = "hidden";
}

function closeSidebar() {
  mobileSidebar.style.transform = "translateX(100%)";
  sidebarOverlay.style.opacity = "0";
  sidebarOverlay.style.visibility = "hidden";
  document.body.style.overflow = "";
}



// Mobile accordion
const mobileSupportToggle = document.getElementById("mobile-support-toggle");
const mobileLanguageToggle = document.getElementById("mobile-language-toggle");
const mobileSupportMenu = document.getElementById("mobile-support-menu");
const mobileLanguageMenu = document.getElementById("mobile-language-menu");
const mobileSupportIcon = document.getElementById("mobile-support-icon");
const mobileLanguageIcon = document.getElementById("mobile-language-icon");

mobileSupportToggle.addEventListener("click", () => {
  const isOpen =
    mobileSupportMenu.style.maxHeight !== "0px" &&
    mobileSupportMenu.style.maxHeight !== "";
  mobileSupportMenu.style.maxHeight = isOpen
    ? "0px"
    : mobileSupportMenu.scrollHeight + "px";
  mobileSupportIcon.style.transform = isOpen
    ? "rotate(0deg)"
    : "rotate(180deg)";
});

mobileLanguageToggle.addEventListener("click", () => {
  const isOpen =
    mobileLanguageMenu.style.maxHeight !== "0px" &&
    mobileLanguageMenu.style.maxHeight !== "";
  mobileLanguageMenu.style.maxHeight = isOpen
    ? "0px"
    : mobileLanguageMenu.scrollHeight + "px";
  mobileLanguageIcon.style.transform = isOpen
    ? "rotate(0deg)"
    : "rotate(180deg)";
});

