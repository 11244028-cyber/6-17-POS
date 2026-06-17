/**
 * 米斯特早晚餐中正店 - POS點餐系統 Core Logic
 */

// Global State
let currentCategory = "全部";
let searchQuery = "";
let cart = [];
let kitchenOrders = [];
let completedOrders = [];
let currentCustomizeItem = null; // Holds the item being customized in the modal

// DOM Elements
const clockEl = document.getElementById("clock");
const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const categoryListEl = document.getElementById("category-list");
const itemsGridEl = document.getElementById("items-grid");
const currentCategoryDescEl = document.getElementById("current-category-desc");
const searchInputEl = document.getElementById("search-input");

// Cart DOM Elements
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const clearCartBtn = document.getElementById("clear-cart-btn");
const summarySubtotalEl = document.getElementById("summary-subtotal");
const summaryShippingEl = document.getElementById("summary-shipping");
const summaryTotalEl = document.getElementById("summary-total");
const checkoutBtn = document.getElementById("checkout-btn");
const deliveryRowEl = document.getElementById("delivery-row");

// Order Type DOM Elements
const typeDineBtn = document.getElementById("type-dine");
const typeTakeoutBtn = document.getElementById("type-takeout");
const typeDeliveryBtn = document.getElementById("type-delivery");
const tableNoInput = document.getElementById("input-table-no");
const customerPhoneInput = document.getElementById("input-customer-phone");
const deliveryAddressInput = document.getElementById("input-delivery-address");
const orderGlobalNoteInput = document.getElementById("order-global-note");

const inputDineContainer = document.getElementById("input-dine-container");
const inputTakeoutContainer = document.getElementById("input-takeout-container");
const inputDeliveryContainer = document.getElementById("input-delivery-container");

// Kitchen DOM Elements
const ordersBoardEl = document.getElementById("orders-board");
const kCountPendingEl = document.getElementById("k-count-pending");
const kCountPreparingEl = document.getElementById("k-count-preparing");
const kCountCompletedEl = document.getElementById("k-count-completed");
const kitchenBadgeEl = document.getElementById("kitchen-badge");

// Dashboard DOM Elements
const dashTotalSalesEl = document.getElementById("dash-total-sales");
const dashTotalOrdersEl = document.getElementById("dash-total-orders");
const dashAverageSaleEl = document.getElementById("dash-average-sale");
const dashTopItemsEl = document.getElementById("dash-top-items");
const dashCategoryDistributionEl = document.getElementById("dash-category-distribution");
const resetStatsBtn = document.getElementById("reset-stats-btn");

// Modal DOM Elements
const optionsModalEl = document.getElementById("options-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const modalItemNameEl = document.getElementById("modal-item-name");
const modalItemDescEl = document.getElementById("modal-item-desc");
const modalOptionsBodyEl = document.getElementById("modal-options-body");
const modalTotalPriceEl = document.getElementById("modal-total-price");
const modalSubmitBtn = document.getElementById("modal-submit-btn");

// Print Simulator DOM Element
const receiptPrintArea = document.getElementById("receipt-print-area");

/* ==========================================================================
   Initialization & Setup
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Setup Theme
  initTheme();
  
  // 2. Setup Clock
  startClock();
  
  // 3. Load Storage Data (Orders, Kitchen, Cart)
  loadFromStorage();
  
  // 4. Render Categories & Items
  renderCategories();
  renderItems();
  renderCart();
  
  // 5. Setup View Switching Tabs
  setupViewTabs();
  
  // 6. Bind Event Listeners
  bindEvents();
  
  // 7. Seed sample data if first-time load
  seedSampleData();
});

function initTheme() {
  const savedTheme = localStorage.getItem("pos-theme") || "light";
  document.body.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
  if (theme === "dark") {
    themeIcon.className = "fa-solid fa-sun";
  } else {
    themeIcon.className = "fa-solid fa-moon";
  }
}

function startClock() {
  const updateTime = () => {
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    const secs = String(now.getSeconds()).padStart(2, '0');
    clockEl.textContent = `${hrs}:${mins}:${secs}`;
  };
  updateTime();
  setInterval(updateTime, 1000);
}

function loadFromStorage() {
  const savedKitchen = localStorage.getItem("pos-kitchen-orders");
  kitchenOrders = savedKitchen ? JSON.parse(savedKitchen) : [];
  
  const savedHistory = localStorage.getItem("pos-completed-orders");
  completedOrders = savedHistory ? JSON.parse(savedHistory) : [];
  
  const savedCart = localStorage.getItem("pos-cart");
  cart = savedCart ? JSON.parse(savedCart) : [];
}

function saveCartToStorage() {
  localStorage.setItem("pos-cart", JSON.stringify(cart));
}

function saveOrdersToStorage() {
  localStorage.setItem("pos-kitchen-orders", JSON.stringify(kitchenOrders));
  localStorage.setItem("pos-completed-orders", JSON.stringify(completedOrders));
}

/* ==========================================================================
   Tab View Router System
   ========================================================================== */

function setupViewTabs() {
  const tabs = [
    { buttonId: "tab-cashier", viewId: "cashier-view", callback: () => {} },
    { buttonId: "tab-kitchen", viewId: "kitchen-view", callback: renderKitchenQueue },
    { buttonId: "tab-dashboard", viewId: "dashboard-view", callback: renderDashboard }
  ];
  
  tabs.forEach(tab => {
    const btn = document.getElementById(tab.buttonId);
    btn.addEventListener("click", () => {
      // Remove active states
      tabs.forEach(t => {
        document.getElementById(t.buttonId).classList.remove("active");
        document.getElementById(t.buttonId).setAttribute("aria-selected", "false");
        document.getElementById(t.viewId).classList.remove("active");
      });
      
      // Set active
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById(tab.viewId).classList.add("active");
      
      // Call view callback
      tab.callback();
    });
  });
}

/* ==========================================================================
   Category & Menu Grid Rendering
   ========================================================================== */

function renderCategories() {
  categoryListEl.innerHTML = "";
  
  // Build dynamic list of categories
  const categories = ["全部", ...MENU_DATA.map(c => c.category)];
  
  // Map category keywords to beautiful emojis
  const categoryIcons = {
    "全部": "🍽️",
    "漢堡類": "🍔",
    "蛋餅類": "🥞",
    "可頌類": "🥐",
    "法式吐司": "🍞",
    "厚片焗烤": "🍕",
    "鬆餅類": "🧇",
    "乳酪餅": "🍪",
    "乳酪堡": "🥯",
    "現烤吐司": "🥪",
    "套餐類": "🍱",
    "綜合類": "🍟",
    "蔥抓餅": "🥞",
    "飲料類": "🥤"
  };

  categories.forEach(cat => {
    const activeClass = (cat === currentCategory) ? "active" : "";
    const icon = categoryIcons[cat] || "😋";
    
    const btn = document.createElement("button");
    btn.className = `category-btn ${activeClass}`;
    btn.innerHTML = `
      <span class="category-icon">${icon}</span>
      <span class="category-name">${cat}</span>
    `;
    btn.addEventListener("click", () => {
      // Toggle category active
      document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = cat;
      renderItems();
    });
    categoryListEl.appendChild(btn);
  });
}

function renderItems() {
  itemsGridEl.innerHTML = "";
  
  // Find category description
  if (currentCategory === "全部") {
    currentCategoryDescEl.textContent = "美味早晚餐系列餐點";
  } else {
    const catObj = MENU_DATA.find(c => c.category === currentCategory);
    currentCategoryDescEl.textContent = catObj ? catObj.description : "";
  }
  
  // Filter menu data
  let filteredItems = [];
  
  MENU_DATA.forEach(catGroup => {
    if (currentCategory === "全部" || catGroup.category === currentCategory) {
      catGroup.items.forEach(item => {
        // Apply search filter if any
        const matchesSearch = !searchQuery || 
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          catGroup.category.toLowerCase().includes(searchQuery.toLowerCase());
        
        if (matchesSearch) {
          filteredItems.push({
            ...item,
            categoryName: catGroup.category
          });
        }
      });
    }
  });

  if (filteredItems.length === 0) {
    itemsGridEl.innerHTML = `
      <div class="no-orders-state" style="grid-column: 1 / -1;">
        <i class="fa-solid fa-cookie-bite no-orders-icon"></i>
        <div>找不到符合的餐點...</div>
      </div>
    `;
    return;
  }

  filteredItems.forEach(item => {
    // Determine card display pricing (Drinks show standard range)
    let priceText = item.price;
    if (item.prices) {
      priceText = `${item.prices.medium} 起`;
    }

    const card = document.createElement("div");
    card.className = "item-card";
    card.innerHTML = `
      <div class="item-info">
        <div class="item-name">${item.name}</div>
        <div class="item-desc">${item.description || item.categoryName}</div>
      </div>
      <div class="item-footer">
        <span class="item-price">${priceText}</span>
        <button class="add-btn" aria-label="加到購物車">
          <i class="fa-solid fa-plus"></i>
        </button>
      </div>
    `;
    
    card.addEventListener("click", () => {
      openCustomizationModal(item);
    });
    
    itemsGridEl.appendChild(card);
  });
}

/* ==========================================================================
   Customization Options Modal Logic
   ========================================================================== */

function openCustomizationModal(item) {
  currentCustomizeItem = JSON.parse(JSON.stringify(item)); // Deep copy
  
  // Check if item has NO options at all - if so, skip modal and add straight to cart
  const hasOptions = item.hasEggOption || 
                     item.isToastSpread || 
                     item.isDrink || 
                     item.isCombo || 
                     (item.flavors && item.flavors.length > 0);
                     
  if (!hasOptions) {
    addToCart({
      id: item.id,
      name: item.name,
      basePrice: item.price,
      customizedPrice: item.price,
      quantity: 1,
      customs: [],
      note: ""
    });
    return;
  }

  // Set Modal Header details
  modalItemNameEl.textContent = item.name;
  modalItemDescEl.textContent = item.description || `類別：${item.prices ? "飲料類" : "單點餐點"}`;
  
  // Render customization controls
  renderModalOptions(item);
  
  // Update total calculation inside modal
  updateModalTotal();
  
  // Open modal visual
  optionsModalEl.style.display = "flex";
}

function renderModalOptions(item) {
  modalOptionsBodyEl.innerHTML = "";
  
  // 1. Egg Option (+5)
  if (item.hasEggOption) {
    const group = document.createElement("div");
    group.className = "option-group";
    group.innerHTML = `
      <div class="option-group-title">加蛋服務</div>
      <div class="checkbox-option" id="modal-egg-option">
        <div class="checkbox-info">
          <input type="checkbox" id="egg-chk">
          <label class="checkbox-label" for="egg-chk">加蛋</label>
        </div>
        <span class="checkbox-price">+$5</span>
      </div>
    `;
    
    modalOptionsBodyEl.appendChild(group);
    
    // Bind click to toggle state
    const container = group.querySelector(".checkbox-option");
    const chk = group.querySelector("#egg-chk");
    
    container.addEventListener("click", (e) => {
      if (e.target !== chk) {
        chk.checked = !chk.checked;
      }
      container.classList.toggle("selected", chk.checked);
      updateModalTotal();
    });
  }
  
  // 2. Spread Select for Toast
  if (item.isToastSpread) {
    const group = document.createElement("div");
    group.className = "option-group";
    group.innerHTML = `
      <div class="option-group-title">果醬/抹醬口味 (單選)</div>
      <div class="options-grid" id="spread-grid">
        ${SPREADS.map((sp, idx) => `
          <div class="pill-option">
            <input type="radio" name="toast_spread" id="spread_${idx}" value="${sp}" ${idx === 0 ? "checked" : ""}>
            <label class="pill-label" for="spread_${idx}">
              <span>${sp}</span>
            </label>
          </div>
        `).join("")}
      </div>
    `;
    modalOptionsBodyEl.appendChild(group);
    
    // Bind radio inputs update
    group.querySelectorAll("input[name='toast_spread']").forEach(r => {
      r.addEventListener("change", updateModalTotal);
    });
  }
  
  // 3. Flavors (Iron plate noodles black pepper/mushroom, pasta red/white)
  if (item.flavors && item.flavors.length > 0) {
    const group = document.createElement("div");
    group.className = "option-group";
    group.innerHTML = `
      <div class="option-group-title">醬汁口味 (單選)</div>
      <div class="options-grid">
        ${item.flavors.map((fl, idx) => `
          <div class="pill-option">
            <input type="radio" name="item_flavor" id="flavor_${idx}" value="${fl}" ${idx === 0 ? "checked" : ""}>
            <label class="pill-label" for="flavor_${idx}">
              <span>${fl}</span>
            </label>
          </div>
        `).join("")}
      </div>
    `;
    modalOptionsBodyEl.appendChild(group);
    
    group.querySelectorAll("input[name='item_flavor']").forEach(r => {
      r.addEventListener("change", updateModalTotal);
    });
  }
  
  // 4. Drink Customizations (Size & Temperature)
  if (item.isDrink) {
    // Temp group
    const tempGroup = document.createElement("div");
    tempGroup.className = "option-group";
    tempGroup.innerHTML = `
      <div class="option-group-title">溫度 (單選)</div>
      <div class="options-grid">
        <div class="pill-option">
          <input type="radio" name="drink_temp" id="temp_cold" value="冷" checked>
          <label class="pill-label" for="temp_cold">冷</label>
        </div>
        <div class="pill-option">
          <input type="radio" name="drink_temp" id="temp_ice" value="冰">
          <label class="pill-label" for="temp_ice">冰</label>
        </div>
        <div class="pill-option">
          <input type="radio" name="drink_temp" id="temp_warm" value="溫">
          <label class="pill-label" for="temp_warm">溫</label>
        </div>
      </div>
    `;
    modalOptionsBodyEl.appendChild(tempGroup);
    
    // Size group
    const sizeGroup = document.createElement("div");
    sizeGroup.className = "option-group";
    sizeGroup.innerHTML = `
      <div class="option-group-title">容量規格 (單選)</div>
      <div class="options-grid">
        <div class="pill-option">
          <input type="radio" name="drink_size" id="size_m" value="中杯" checked>
          <label class="pill-label" for="size_m">
            <span>中杯</span>
            <span class="pill-label-price">$${item.prices.medium}</span>
          </label>
        </div>
        <div class="pill-option">
          <input type="radio" name="drink_size" id="size_l" value="大杯">
          <label class="pill-label" for="size_l">
            <span>大杯</span>
            <span class="pill-label-price">$${item.prices.large}</span>
          </label>
        </div>
      </div>
    `;
    modalOptionsBodyEl.appendChild(sizeGroup);
    
    // Listeners
    tempGroup.querySelectorAll("input[name='drink_temp']").forEach(r => {
      r.addEventListener("change", updateModalTotal);
    });
    sizeGroup.querySelectorAll("input[name='drink_size']").forEach(r => {
      r.addEventListener("change", updateModalTotal);
    });
  }

  // 5. Combo Meal Customizations (included drink config)
  if (item.isCombo) {
    const drinkConfigGroup = document.createElement("div");
    drinkConfigGroup.className = "option-group";
    
    // Combos include milk tea. We can let them configure its Temp, or pay +5 to make it Large.
    const isLargeDefault = item.defaultDrinkLarge || false;
    
    drinkConfigGroup.innerHTML = `
      <div class="option-group-title">附餐飲料設定 (中冰奶)</div>
      <div class="option-group" style="gap: 8px; margin-top: 4px;">
        <div class="options-grid">
          <div class="pill-option">
            <input type="radio" name="combo_drink_temp" id="combo_temp_cold" value="冷">
            <label class="pill-label" for="combo_temp_cold">冷</label>
          </div>
          <div class="pill-option">
            <input type="radio" name="combo_drink_temp" id="combo_temp_ice" value="冰" checked>
            <label class="pill-label" for="combo_temp_ice">冰</label>
          </div>
          <div class="pill-option">
            <input type="radio" name="combo_drink_temp" id="combo_temp_warm" value="溫">
            <label class="pill-label" for="combo_temp_warm">溫</label>
          </div>
        </div>
        
        <div class="checkbox-option ${isLargeDefault ? "selected" : ""}" id="combo-large-drink">
          <div class="checkbox-info">
            <input type="checkbox" id="combo-large-chk" ${isLargeDefault ? "checked" : ""}>
            <label class="checkbox-label" for="combo-large-chk">升級大杯飲料</label>
          </div>
          <span class="checkbox-price">+$5</span>
        </div>
      </div>
    `;
    
    modalOptionsBodyEl.appendChild(drinkConfigGroup);
    
    // Bind click to large checkbox
    const largeContainer = drinkConfigGroup.querySelector("#combo-large-drink");
    const largeChk = drinkConfigGroup.querySelector("#combo-large-chk");
    
    largeContainer.addEventListener("click", (e) => {
      if (e.target !== largeChk) {
        largeChk.checked = !largeChk.checked;
      }
      largeContainer.classList.toggle("selected", largeChk.checked);
      updateModalTotal();
    });
    
    // Bind temp change
    drinkConfigGroup.querySelectorAll("input[name='combo_drink_temp']").forEach(r => {
      r.addEventListener("change", updateModalTotal);
    });
  }
}

function updateModalTotal() {
  if (!currentCustomizeItem) return;
  
  let total = 0;
  
  // If drink size-based pricing applies
  if (currentCustomizeItem.isDrink) {
    const sizeVal = document.querySelector("input[name='drink_size']:checked")?.value;
    if (sizeVal === "大杯") {
      total = currentCustomizeItem.prices.large;
    } else {
      total = currentCustomizeItem.prices.medium;
    }
  } else {
    total = currentCustomizeItem.price;
  }
  
  // Add egg surcharge (+5)
  const eggChk = document.getElementById("egg-chk");
  if (eggChk && eggChk.checked) {
    total += 5;
  }
  
  // Combo drink large surcharge (+5)
  // Note: if default drink is already large (combos 5, 6, 7), the base price includes it, so we only charge if they check it and default was NOT large,
  // or we charge simple +5 for check and default was small. Let's make it: if combo default was small and they check it, +5.
  const comboLargeChk = document.getElementById("combo-large-chk");
  if (comboLargeChk && comboLargeChk.checked && !currentCustomizeItem.defaultDrinkLarge) {
    total += 5;
  }
  
  modalTotalPriceEl.textContent = total;
}

function closeModal() {
  optionsModalEl.style.display = "none";
  currentCustomizeItem = null;
}

// Add customized item from Modal to Cart
function handleModalSubmit() {
  if (!currentCustomizeItem) return;
  
  const finalPrice = parseInt(modalTotalPriceEl.textContent);
  let customs = [];
  let nameSuffix = "";
  
  // Gather egg
  const eggChk = document.getElementById("egg-chk");
  if (eggChk && eggChk.checked) {
    customs.push("加蛋");
  }
  
  // Gather spread
  const selectedSpread = document.querySelector("input[name='toast_spread']:checked")?.value;
  if (selectedSpread) {
    customs.push(selectedSpread);
    nameSuffix = ` (${selectedSpread})`;
  }
  
  // Gather flavor sauce
  const selectedFlavor = document.querySelector("input[name='item_flavor']:checked")?.value;
  if (selectedFlavor) {
    customs.push(selectedFlavor);
    nameSuffix = ` (${selectedFlavor})`;
  }
  
  // Gather drink configurations
  if (currentCustomizeItem.isDrink) {
    const sizeVal = document.querySelector("input[name='drink_size']:checked")?.value;
    const tempVal = document.querySelector("input[name='drink_temp']:checked")?.value;
    customs.push(sizeVal);
    customs.push(tempVal);
  }
  
  // Gather combo configurations
  if (currentCustomizeItem.isCombo) {
    const tempVal = document.querySelector("input[name='combo_drink_temp']:checked")?.value;
    const largeVal = document.getElementById("combo-large-chk")?.checked;
    customs.push(`中杯奶茶(${tempVal})`);
    if (largeVal) {
      customs.push("飲料升級大杯");
    }
  }

  addToCart({
    id: currentCustomizeItem.id,
    name: currentCustomizeItem.name + nameSuffix,
    basePrice: currentCustomizeItem.isDrink ? currentCustomizeItem.prices.medium : currentCustomizeItem.price,
    customizedPrice: finalPrice,
    quantity: 1,
    customs: customs,
    note: ""
  });
  
  closeModal();
}

/* ==========================================================================
   Shopping Cart Management
   ========================================================================== */

function addToCart(cartItem) {
  // Generate a composite key for checking matching customizations in cart
  const customsKey = cartItem.customs.slice().sort().join(",");
  const cartKey = `${cartItem.id}_${customsKey}`;
  
  const existingItemIndex = cart.findIndex(item => {
    const itemKey = `${item.id}_${item.customs.slice().sort().join(",")}`;
    return itemKey === cartKey;
  });

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += 1;
  } else {
    cartItem.cartKey = cartKey;
    cart.push(cartItem);
  }
  
  saveCartToStorage();
  renderCart();
}

function updateCartQty(cartKey, change) {
  const index = cart.findIndex(item => item.cartKey === cartKey);
  if (index === -1) return;
  
  cart[index].quantity += change;
  
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  
  saveCartToStorage();
  renderCart();
}

function updateItemNote(cartKey, noteText) {
  const item = cart.find(i => i.cartKey === cartKey);
  if (item) {
    item.note = noteText;
    saveCartToStorage();
  }
}

function clearCart() {
  cart = [];
  saveCartToStorage();
  renderCart();
}

function getOrderType() {
  const activeTypeBtn = document.querySelector(".type-btn.active");
  return activeTypeBtn ? activeTypeBtn.getAttribute("data-type") : "dine_in";
}

function calculateBill() {
  let subtotal = 0;
  cart.forEach(item => {
    subtotal += item.customizedPrice * item.quantity;
  });
  
  let shipping = 0;
  const orderType = getOrderType();
  
  // Delivery has automatic shipping of $30 if order is under $100, free otherwise? 
  // Let's make it $30 shipping for delivery, free if order >= $100 (matching menu message "消費滿 100元 即可外送" or "外送滿100免運")
  if (orderType === "delivery") {
    shipping = subtotal >= 100 ? 0 : 30;
  }
  
  return {
    subtotal: subtotal,
    shipping: shipping,
    total: subtotal + shipping
  };
}

function renderCart() {
  cartItemsEl.innerHTML = "";
  
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="empty-cart-state">
        <i class="fa-solid fa-cart-shopping empty-cart-icon"></i>
        <div>購物車目前是空的</div>
        <span style="font-size: 11px;">點擊左側菜單加入餐點</span>
      </div>
    `;
    cartCountEl.textContent = "0";
    checkoutBtn.disabled = true;
    summarySubtotalEl.textContent = "$0";
    summaryShippingEl.textContent = "$0";
    summaryTotalEl.textContent = "0";
    return;
  }
  
  // Calculate item quantities
  let totalQty = 0;
  cart.forEach(item => {
    totalQty += item.quantity;
    
    const itemRow = document.createElement("div");
    itemRow.className = "cart-item";
    itemRow.innerHTML = `
      <div class="cart-item-main">
        <div>
          <span class="cart-item-name">${item.name}</span>
          ${item.customs.length > 0 ? `
            <div class="cart-item-customs">
              ${item.customs.map(c => `<span class="custom-tag">${c}</span>`).join("")}
            </div>
          ` : ""}
        </div>
        <span class="cart-item-price">$${item.customizedPrice * item.quantity}</span>
      </div>
      <div class="cart-item-controls">
        <input type="text" class="item-notes-input" placeholder="加備註..." value="${item.note || ''}" data-key="${item.cartKey}">
        <div class="qty-counter">
          <button class="qty-btn minus" data-key="${item.cartKey}">-</button>
          <span class="qty-num">${item.quantity}</span>
          <button class="qty-btn plus" data-key="${item.cartKey}">+</button>
        </div>
      </div>
    `;
    
    // Qty triggers
    itemRow.querySelector(".qty-btn.minus").addEventListener("click", () => updateCartQty(item.cartKey, -1));
    itemRow.querySelector(".qty-btn.plus").addEventListener("click", () => updateCartQty(item.cartKey, 1));
    
    // Note input trigger
    const noteInput = itemRow.querySelector(".item-notes-input");
    noteInput.addEventListener("input", (e) => {
      updateItemNote(item.cartKey, e.target.value);
    });
    
    cartItemsEl.appendChild(itemRow);
  });
  
  cartCountEl.textContent = totalQty;
  checkoutBtn.disabled = false;
  
  // Update Subtotal and total
  const bill = calculateBill();
  summarySubtotalEl.textContent = `$${bill.subtotal}`;
  
  const orderType = getOrderType();
  if (orderType === "delivery") {
    deliveryRowEl.style.display = "flex";
    summaryShippingEl.textContent = `$${bill.shipping}`;
  } else {
    deliveryRowEl.style.display = "none";
  }
  
  summaryTotalEl.textContent = bill.total;
}

/* ==========================================================================
   Checkout & Printing Operations
   ========================================================================== */

function handleCheckout() {
  if (cart.length === 0) return;
  
  // Validate order requirements based on Order Type
  const orderType = getOrderType();
  let tableNo = "";
  let customerPhone = "";
  let deliveryAddress = "";
  
  if (orderType === "dine_in") {
    tableNo = tableNoInput.value.trim();
    if (!tableNo) {
      alert("請輸入內用餐桌桌號！");
      tableNoInput.focus();
      return;
    }
  } else if (orderType === "takeout") {
    customerPhone = customerPhoneInput.value.trim();
    if (!customerPhone) {
      alert("請輸入取餐電話或外帶代號！");
      customerPhoneInput.focus();
      return;
    }
  } else if (orderType === "delivery") {
    deliveryAddress = deliveryAddressInput.value.trim();
    if (!deliveryAddress) {
      alert("請輸入送達地址！");
      deliveryAddressInput.focus();
      return;
    }
  }

  // Double check delivery minimum charge
  const bill = calculateBill();
  if (orderType === "delivery" && bill.subtotal < 100) {
    if (!confirm("注意：外送消費未滿 100 元，需加收 30 元運費，是否繼續？")) {
      return;
    }
  }

  const orderNum = generateOrderNumber();
  const timestamp = new Date().toLocaleString("zh-TW", { hour12: false });
  
  // Build new order object
  const newOrder = {
    orderId: "ORD_" + Date.now(),
    orderNum: orderNum,
    type: orderType,
    tableNo: tableNo,
    customerPhone: customerPhone,
    deliveryAddress: deliveryAddress,
    items: JSON.parse(JSON.stringify(cart)), // Deep copy cart
    globalNote: orderGlobalNoteInput.value.trim(),
    subtotal: bill.subtotal,
    shipping: bill.shipping,
    total: bill.total,
    timestamp: timestamp,
    status: "pending" // pending, preparing, completed, cancelled
  };

  // Push to states
  kitchenOrders.push(newOrder);
  completedOrders.push(newOrder); // Keep record for stats
  
  // Save States
  saveOrdersToStorage();
  
  // Simulate Print Receipt
  generatePrintReceipt(newOrder);
  
  // Alert User and clear
  alert(`訂單送出成功！ 訂單單號: ${orderNum}\n正在列印收據明細...`);
  
  // Trigger Print dialogue in browser
  window.print();
  
  // Reset cart, note fields, and count badge
  clearCart();
  orderGlobalNoteInput.value = "";
  tableNoInput.value = "";
  customerPhoneInput.value = "";
  deliveryAddressInput.value = "";
  
  // Update Kitchen Badge
  updateKitchenBadge();
}

function generateOrderNumber() {
  const today = new Date();
  const dateStr = today.getFullYear() + String(today.getMonth() + 1).padStart(2, '0') + String(today.getDate()).padStart(2, '0');
  
  // Filter today's completed orders to count serial
  const todayPrefix = dateStr;
  const countToday = completedOrders.filter(o => {
    // Check if timestamp contains today's date
    const ymd = `${today.getFullYear()}/${String(today.getMonth() + 1).padStart(2, '0')}/${String(today.getDate()).padStart(2, '0')}`;
    const ymd2 = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    return o.timestamp.includes(ymd) || o.timestamp.includes(ymd2);
  }).length;

  return `A${String(countToday + 1).padStart(3, '0')}`;
}

function generatePrintReceipt(order) {
  // Translate order type
  const typeText = {
    "dine_in": `內用 [桌號: ${order.tableNo}]`,
    "takeout": `外帶 [代號/電話: ${order.customerPhone}]`,
    "delivery": `外送 [地址: ${order.deliveryAddress}]`
  }[order.type];

  receiptPrintArea.innerHTML = `
    <div class="receipt-header">
      <div class="receipt-logo">米斯特早晚餐</div>
      <div>中正店</div>
      <div style="font-size: 10px;">花蓮市中正路6號 | 03-8320-199</div>
    </div>
    
    <div class="receipt-meta">
      <div>單號: <b>${order.orderNum}</b></div>
      <div>日期: ${order.timestamp}</div>
      <div>類型: ${typeText}</div>
      ${order.globalNote ? `<div>備註: ${order.globalNote}</div>` : ""}
    </div>
    
    <table class="receipt-table">
      <thead>
        <tr>
          <th style="width: 55%;">品項</th>
          <th style="width: 15%; text-align: center;">份</th>
          <th style="width: 30%; text-align: right;">小計</th>
        </tr>
      </thead>
      <tbody>
        ${order.items.map(item => `
          <tr>
            <td>
              <div>${item.name}</div>
              ${item.customs.length > 0 ? `<div class="receipt-item-options">${item.customs.join(", ")}</div>` : ""}
              ${item.note ? `<div class="receipt-item-options" style="color:red;">*${item.note}</div>` : ""}
            </td>
            <td style="text-align: center;">${item.quantity}</td>
            <td style="text-align: right;">$${item.customizedPrice * item.quantity}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
    
    <div class="receipt-total">
      <div>項目小計: $${order.subtotal}</div>
      ${order.shipping > 0 ? `<div>外送運費: $${order.shipping}</div>` : ""}
      <div style="font-size: 14px; margin-top: 1mm;">應收總額: $${order.total}</div>
    </div>
    
    <div class="receipt-footer">
      <div>謝謝惠顧，歡迎再度光臨</div>
      <div style="margin-top: 2px; font-size: 8px;">POS System powered by Antigravity</div>
    </div>
  `;
}

function updateKitchenBadge() {
  const activeOrdersCount = kitchenOrders.filter(o => o.status === "pending" || o.status === "preparing").length;
  if (activeOrdersCount > 0) {
    kitchenBadgeEl.textContent = activeOrdersCount;
    kitchenBadgeEl.style.display = "inline-block";
  } else {
    kitchenBadgeEl.style.display = "none";
  }
}

/* ==========================================================================
   Kitchen View Controller
   ========================================================================== */

function renderKitchenQueue() {
  ordersBoardEl.innerHTML = "";
  
  const activeQueue = kitchenOrders.filter(o => o.status !== "completed" && o.status !== "cancelled");
  
  // Update stats counters
  kCountPendingEl.textContent = kitchenOrders.filter(o => o.status === "pending").length;
  kCountPreparingEl.textContent = kitchenOrders.filter(o => o.status === "preparing").length;
  kCountCompletedEl.textContent = completedOrders.filter(o => o.status === "completed").length;
  
  if (activeQueue.length === 0) {
    ordersBoardEl.innerHTML = `
      <div class="no-orders-state">
        <i class="fa-solid fa-clipboard-list no-orders-icon"></i>
        <div>目前廚房沒有待製作訂單</div>
      </div>
    `;
    return;
  }
  
  // Sort: preparing first, then pending
  activeQueue.sort((a, b) => {
    if (a.status === "preparing" && b.status === "pending") return -1;
    if (a.status === "pending" && b.status === "preparing") return 1;
    return new Date(a.timestamp) - new Date(b.timestamp); // FIFO
  });

  activeQueue.forEach(order => {
    const isPreparing = order.status === "preparing";
    
    // Type badges classes
    const typeLabel = {
      "dine_in": "內用",
      "takeout": "外帶",
      "delivery": "外送"
    }[order.type];
    
    const ticket = document.createElement("div");
    ticket.className = `order-ticket ${order.status}`;
    ticket.innerHTML = `
      <div class="order-ticket-header">
        <span class="ticket-number">${order.orderNum}</span>
        <span class="ticket-type ${order.type}">${typeLabel}</span>
      </div>
      
      <div class="order-ticket-meta">
        <span>${order.type === "dine_in" ? `桌號: ${order.tableNo}桌` : order.type === "takeout" ? `外帶代號` : `外送員配餐`}</span>
        <span>${getRelativeTimeText(order.timestamp)}</span>
      </div>
      
      <div class="order-ticket-items">
        ${order.items.map(item => `
          <div class="ticket-item">
            <div class="ticket-item-row">
              <span class="ticket-item-name"><span class="ticket-item-qty">${item.quantity}x</span> ${item.name}</span>
            </div>
            ${item.customs.length > 0 ? `<div class="ticket-item-options">${item.customs.join(", ")}</div>` : ""}
            ${item.note ? `<div class="ticket-item-note"><i class="fa-solid fa-circle-exclamation"></i> *${item.note}</div>` : ""}
          </div>
        `).join("")}
      </div>
      
      ${order.globalNote ? `<div class="order-ticket-notes"><i class="fa-solid fa-triangle-exclamation"></i> 備註: ${order.globalNote}</div>` : ""}
      
      <div class="order-ticket-footer">
        ${!isPreparing ? `
          <button class="ticket-action-btn cook" data-id="${order.orderId}">
            <i class="fa-solid fa-fire-burner"></i> 開始製作
          </button>
        ` : `
          <button class="ticket-action-btn complete" data-id="${order.orderId}">
            <i class="fa-solid fa-circle-check"></i> 製作完成
          </button>
        `}
        <button class="ticket-action-btn cancel" data-id="${order.orderId}">
          <i class="fa-solid fa-ban"></i> 取消
        </button>
      </div>
    `;
    
    // Hook buttons inside ticket
    ticket.querySelector(".ticket-action-btn.cancel").addEventListener("click", () => handleKitchenCancel(order.orderId));
    
    if (!isPreparing) {
      ticket.querySelector(".ticket-action-btn.cook").addEventListener("click", () => updateOrderStatus(order.orderId, "preparing"));
    } else {
      ticket.querySelector(".ticket-action-btn.complete").addEventListener("click", () => updateOrderStatus(order.orderId, "completed"));
    }

    ordersBoardEl.appendChild(ticket);
  });
}

function getRelativeTimeText(timestampStr) {
  // Parse time
  const now = new Date();
  
  // Format string cleaner check
  const orderTime = new Date(timestampStr.replace(/-/g, "/"));
  const diffSecs = Math.floor((now - orderTime) / 1000);
  
  if (isNaN(diffSecs) || diffSecs < 0) return "剛剛";
  if (diffSecs < 60) return `${diffSecs}秒前`;
  
  const diffMins = Math.floor(diffSecs / 60);
  return `${diffMins}分鐘前`;
}

function updateOrderStatus(orderId, newStatus) {
  const index = kitchenOrders.findIndex(o => o.orderId === orderId);
  if (index === -1) return;
  
  kitchenOrders[index].status = newStatus;
  
  // Sync status into completed orders archive for analytics
  const archIndex = completedOrders.findIndex(o => o.orderId === orderId);
  if (archIndex > -1) {
    completedOrders[archIndex].status = newStatus;
  }
  
  if (newStatus === "completed") {
    // Remove from active kitchen queue
    kitchenOrders.splice(index, 1);
  }
  
  saveOrdersToStorage();
  updateKitchenBadge();
  renderKitchenQueue();
}

function handleKitchenCancel(orderId) {
  if (!confirm("確定要取消這筆訂單嗎？（會從廚房與統計紀錄中移除）")) {
    return;
  }
  
  // Delete from kitchen orders
  kitchenOrders = kitchenOrders.filter(o => o.orderId !== orderId);
  
  // Mark as cancelled in completedOrders archives
  const idx = completedOrders.findIndex(o => o.orderId === orderId);
  if (idx > -1) {
    completedOrders[idx].status = "cancelled";
  }
  
  saveOrdersToStorage();
  updateKitchenBadge();
  renderKitchenQueue();
}

/* ==========================================================================
   Analytics Dashboard Computations
   ========================================================================== */

function renderDashboard() {
  // 1. Filter completed paying orders (status === 'completed' or status === 'preparing' or status === 'pending')
  // Cancelled orders are excluded from revenue
  const activeOrders = completedOrders.filter(o => o.status !== "cancelled");
  
  // Compute Key metrics
  let totalRevenue = 0;
  activeOrders.forEach(o => {
    totalRevenue += o.total;
  });
  
  const totalOrders = activeOrders.length;
  const averageSale = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
  
  // Render metrics DOM
  dashTotalSalesEl.textContent = `$${totalRevenue.toLocaleString()}`;
  dashTotalOrdersEl.textContent = totalOrders;
  dashAverageSaleEl.textContent = `$${averageSale}`;
  
  // 2. Compute Top Selling Items
  let productSalesCounts = {}; // { item_name: count }
  
  activeOrders.forEach(order => {
    order.items.forEach(item => {
      // Clean base name for grouping (ignore spreads/flavors suffix in counts if desired, or group by exact name)
      // Grouping by exact ordered name captures customizations well
      const name = item.name;
      productSalesCounts[name] = (productSalesCounts[name] || 0) + item.quantity;
    });
  });

  // Convert to array and sort
  const topItems = Object.keys(productSalesCounts).map(name => {
    return { name: name, count: productSalesCounts[name] };
  }).sort((a, b) => b.count - a.count).slice(0, 5); // top 5
  
  dashTopItemsEl.innerHTML = "";
  if (topItems.length === 0) {
    dashTopItemsEl.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 20px;">今日尚無銷售數據</div>`;
  } else {
    topItems.forEach(item => {
      const row = document.createElement("div");
      row.className = "top-item-row";
      row.innerHTML = `
        <span class="top-item-name">${item.name}</span>
        <span class="top-item-sales">已售 <span>${item.count}</span> 份</span>
      `;
      dashTopItemsEl.appendChild(row);
    });
  }
  
  // 3. Compute Category Sales Distribution
  let categoryRevenue = {}; // { category: revenue }
  
  activeOrders.forEach(order => {
    order.items.forEach(item => {
      // Find item category from MENU_DATA
      let category = "其他";
      for (const group of MENU_DATA) {
        // Match item by id or prefix (since item.id might be burger_1 etc)
        const match = group.items.find(i => i.id === item.id);
        if (match) {
          category = group.category;
          break;
        }
      }
      
      const itemSubtotal = item.customizedPrice * item.quantity;
      categoryRevenue[category] = (categoryRevenue[category] || 0) + itemSubtotal;
    });
  });

  // Calculate percentage relative to sum of item revenues
  const totalItemRev = Object.values(categoryRevenue).reduce((a, b) => a + b, 0) || 1;
  
  dashCategoryDistributionEl.innerHTML = "";
  const categoriesPresent = Object.keys(categoryRevenue).sort((a, b) => categoryRevenue[b] - categoryRevenue[a]);
  
  if (categoriesPresent.length === 0) {
    dashCategoryDistributionEl.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 20px;">今日尚無銷售數據</div>`;
  } else {
    categoriesPresent.forEach(cat => {
      const rev = categoryRevenue[cat];
      const percent = Math.round((rev / totalItemRev) * 100);
      
      const barItem = document.createElement("div");
      barItem.className = "cat-bar-item";
      barItem.innerHTML = `
        <div class="cat-bar-header">
          <span>${cat}</span>
          <span>$${rev.toLocaleString()} (${percent}%)</span>
        </div>
        <div class="cat-bar-outer">
          <div class="cat-bar-inner" style="width: ${percent}%;"></div>
        </div>
      `;
      dashCategoryDistributionEl.appendChild(barItem);
    });
  }
}

function handleResetStats() {
  if (confirm("確定要重設今日的營業統計記錄嗎？這將會清空所有的銷售明細存檔！")) {
    completedOrders = [];
    kitchenOrders = [];
    localStorage.removeItem("pos-completed-orders");
    localStorage.removeItem("pos-kitchen-orders");
    saveOrdersToStorage();
    updateKitchenBadge();
    renderDashboard();
    alert("營業統計與待出餐記錄已重設清空。");
  }
}

/* ==========================================================================
   Seed Sample Data (For beautiful initial visual presentation)
   ========================================================================== */

function seedSampleData() {
  if (completedOrders.length > 0) return;
  
  const today = new Date();
  const dateStr = today.getFullYear() + "/" + String(today.getMonth() + 1).padStart(2, '0') + "/" + String(today.getDate()).padStart(2, '0');
  
  // Create mock orders to make it look premium right away
  const mockOrders = [
    {
      orderId: "MOCK_1",
      orderNum: "A001",
      type: "dine_in",
      tableNo: "05",
      customerPhone: "",
      deliveryAddress: "",
      items: [
        { id: "combo_1", name: "① 陽光活力餐", customizedPrice: 55, quantity: 1, customs: ["中杯奶茶(冷)"], note: "" },
        { id: "snack_2", name: "薯條", customizedPrice: 15, quantity: 1, customs: [], note: "番茄醬多一點" }
      ],
      globalNote: "",
      subtotal: 70,
      shipping: 0,
      total: 70,
      timestamp: `${dateStr} 07:15:30`,
      status: "completed"
    },
    {
      orderId: "MOCK_2",
      orderNum: "A002",
      type: "takeout",
      tableNo: "",
      customerPhone: "0912-345678",
      deliveryAddress: "",
      items: [
        { id: "burger_1", name: "豬肉漢堡", customizedPrice: 35, quantity: 2, customs: ["加蛋"], note: "一個不加小黃瓜" },
        { id: "drink_5", name: "奶茶", customizedPrice: 20, quantity: 2, customs: ["大杯", "冰"], note: "" }
      ],
      globalNote: "8點取餐",
      subtotal: 110,
      shipping: 0,
      total: 110,
      timestamp: `${dateStr} 07:45:12`,
      status: "completed"
    },
    {
      orderId: "MOCK_3",
      orderNum: "A003",
      type: "delivery",
      tableNo: "",
      customerPhone: "",
      deliveryAddress: "花蓮市國盛一街20號3樓",
      items: [
        { id: "combo_5", name: "⑤ 雙層牛肉堡餐", customizedPrice: 70, quantity: 1, customs: ["中杯奶茶(溫)", "飲料升級大杯"], note: "" },
        { id: "scallion_1", name: "原味蔥抓餅", customizedPrice: 30, quantity: 1, customs: ["加蛋"], note: "" }
      ],
      globalNote: "送達請打電話",
      subtotal: 100,
      shipping: 0,
      total: 100,
      timestamp: `${dateStr} 08:30:45`,
      status: "completed"
    }
  ];
  
  completedOrders = mockOrders;
  saveOrdersToStorage();
}

/* ==========================================================================
   Event Listeners Binding
   ========================================================================== */

function bindEvents() {
  // Theme toggle
  themeToggleBtn.addEventListener("click", () => {
    const activeTheme = document.body.getAttribute("data-theme");
    const nextTheme = activeTheme === "dark" ? "light" : "dark";
    
    document.body.setAttribute("data-theme", nextTheme);
    localStorage.setItem("pos-theme", nextTheme);
    updateThemeIcon(nextTheme);
  });

  // Search input
  searchInputEl.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderItems();
  });

  // Clear Cart
  clearCartBtn.addEventListener("click", () => {
    if (cart.length > 0 && confirm("確定要清空當前購物車嗎？")) {
      clearCart();
    }
  });

  // Order Type Buttons Switcher
  const orderTypeBtns = [typeDineBtn, typeTakeoutBtn, typeDeliveryBtn];
  orderTypeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      orderTypeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const type = btn.getAttribute("data-type");
      
      // Toggle display of inputs
      inputDineContainer.style.display = type === "dine_in" ? "block" : "none";
      inputTakeoutContainer.style.display = type === "takeout" ? "block" : "none";
      inputDeliveryContainer.style.display = type === "delivery" ? "block" : "none";
      
      // Recalculate billing (shipping varies)
      renderCart();
    });
  });

  // Modal submission
  modalSubmitBtn.addEventListener("click", handleModalSubmit);
  closeModalBtn.addEventListener("click", closeModal);
  
  // Close modal when clicking overlay bg
  optionsModalEl.addEventListener("click", (e) => {
    if (e.target === optionsModalEl) {
      closeModal();
    }
  });

  // Checkout button
  checkoutBtn.addEventListener("click", handleCheckout);

  // Reset stats button
  resetStatsBtn.addEventListener("click", handleResetStats);
}
