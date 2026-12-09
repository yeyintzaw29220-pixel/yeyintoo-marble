// YE YINT OO — Trilingual Engine (EN / MY / TH), Interactive Catalog & Multi-Channel Routing

(function () {
  const config = window.YYO_CONFIG || {};
  const i18n = window.YYO_I18N || {};
  const products = window.YYO_PRODUCTS || [];
  const CART_KEY = "yyo_quotation_cart_v2";
  const LANG_KEY = "yyo_language_v2";

  let currentLang = localStorage.getItem(LANG_KEY) || "en";
  if (!i18n[currentLang]) currentLang = "en";
  let activeCategory = "all";
  let cart = loadCart();

  // DOM References
  const productGrid = document.getElementById("productGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const langButtons = document.querySelectorAll(".lang-btn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  // Cart Drawer References
  const cartDrawer = document.getElementById("cartDrawer");
  const openCartBtn = document.getElementById("openCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const closeCartBackdrop = document.getElementById("closeCartBackdrop");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartCountBadge = document.getElementById("cartCountBadge");
  const cartTotalItems = document.getElementById("cartTotalItems");
  const proceedToFormBtn = document.getElementById("proceedToFormBtn");
  const sendCartWhatsAppBtn = document.getElementById("sendCartWhatsAppBtn");

  // Form References
  const quotationForm = document.getElementById("quotationForm");
  const clientNameInput = document.getElementById("clientName");
  const preferredChannelSelect = document.getElementById("preferredChannel");
  const clientContactInput = document.getElementById("clientContact");
  const destinationInput = document.getElementById("destination");
  const quoteSummaryTextarea = document.getElementById("quoteSummary");
  const syncCartToFormBtn = document.getElementById("syncCartToFormBtn");
  const copyQuoteBtn = document.getElementById("copyQuoteBtn");
  const formFeedback = document.getElementById("formFeedback");

  // Quick Chat & WeChat Modal
  const quickChatToggle = document.getElementById("quickChatToggle");
  const quickChatMenu = document.getElementById("quickChatMenu");
  const wechatModal = document.getElementById("wechatModal");
  const wechatIdDisplay = document.getElementById("wechatIdDisplay");
  const copyWechatIdBtn = document.getElementById("copyWechatIdBtn");
  const closeWechatModal = document.getElementById("closeWechatModal");
  const wechatCopyStatus = document.getElementById("wechatCopyStatus");

  function t(key) {
    return (i18n[currentLang] && i18n[currentLang][key]) || (i18n.en && i18n.en[key]) || key;
  }

  function localizedField(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[currentLang] || obj.en || "";
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (_) {}
  }

  function applyLanguage(lang) {
    if (!i18n[lang]) return;
    currentLang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (_) {}

    document.documentElement.lang = lang;

    langButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const translated = t(key);
      if (translated) {
        el.textContent = translated;
      }
    });

    renderProducts();
    renderCart();
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${config.channels.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function buildViberUrl(message) {
    return `viber://chat?number=%2B${config.channels.viberNumber}&draft=${encodeURIComponent(message)}`;
  }

  function buildEmailUrl(subject, body) {
    return `mailto:${config.channels.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function initChannelLinks() {
    const defaultGreeting = `Hello ${config.companyName}, I would like to inquire about your Sagyin marble products.`;

    document.getElementById("channelWhatsApp").href = buildWhatsAppUrl(defaultGreeting);
    document.getElementById("channelViber").href = buildViberUrl(defaultGreeting);
    document.getElementById("channelLine").href = config.channels.lineUrl;
    document.getElementById("channelMessenger").href = config.channels.messengerUrl;
    document.getElementById("channelEmail").href = buildEmailUrl(
      "Marble Quotation Inquiry — YE YINT OO",
      defaultGreeting
    );

    document.getElementById("qcWhatsApp").href = buildWhatsAppUrl(defaultGreeting);
    document.getElementById("qcViber").href = buildViberUrl(defaultGreeting);
    document.getElementById("qcLine").href = config.channels.lineUrl;
    document.getElementById("qcMessenger").href = config.channels.messengerUrl;
    document.getElementById("qcEmail").href = buildEmailUrl(
      "Quick Inquiry — YE YINT OO Marble",
      defaultGreeting
    );

    if (wechatIdDisplay) {
      wechatIdDisplay.textContent = config.channels.wechatId;
    }
  }

  function renderProducts() {
    const filtered = activeCategory === "all"
      ? products
      : products.filter((item) => item.category === activeCategory);

    productGrid.innerHTML = filtered
      .map((product) => {
        const name = localizedField(product.name);
        const catLabel = localizedField(product.categoryLabel);
        const desc = localizedField(product.description);
        const specsList = Array.isArray(product.specs)
          ? product.specs
          : (product.specs[currentLang] || product.specs.en || []);

        const mediaHtml = product.image
          ? `<img
               src="${product.image}"
               alt="${name}"
               class="product-photo"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
             />
             <div class="product-swatch" data-tone="${product.tone}" style="display:none;"></div>`
          : `<div class="product-swatch" data-tone="${product.tone}"></div>`;

        const waMsg = `Hello ${config.companyName}, I am interested in ${name} (${product.sku}). Please share pricing and slab/craft details.`;

        return `
          <article class="product-card">
            <div class="product-media">
              ${mediaHtml}
              <span class="media-badge">${catLabel}</span>
              <span class="media-sku">${product.sku}</span>
            </div>
            <div class="product-body">
              <h3>${name}</h3>
              <p class="product-desc">${desc}</p>
              <ul class="product-specs">
                ${specsList.map((spec) => `<li>&bull; ${spec}</li>`).join("")}
              </ul>
              <div class="product-actions">
                <button type="button" class="btn btn-primary btn-sm" data-add-id="${product.id}">
                  ${t("btnAddQuote")}
                </button>
                <a
                  class="btn btn-secondary btn-sm"
                  href="${buildWhatsAppUrl(waMsg)}"
                  target="_blank"
                  rel="noopener"
                >
                  ${t("btnAskLive")}
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function addToCart(productId) {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: product.id,
        sku: product.sku,
        qty: 1
      });
    }

    saveCart();
    renderCart();
    syncCartToForm();
    openCart();
  }

  function updateQty(productId, delta) {
    const index = cart.findIndex((item) => item.id === productId);
    if (index === -1) return;

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }

    saveCart();
    renderCart();
    syncCartToForm();
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountBadge.textContent = String(totalCount);
    cartTotalItems.textContent = String(totalCount);

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `<p class="empty-cart">${t("cartEmpty")}</p>`;
      return;
    }

    cartItemsContainer.innerHTML = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.id);
        const name = product ? localizedField(product.name) : item.sku;
        const catLabel = product ? localizedField(product.categoryLabel) : "";
        return `
          <div class="cart-item">
            <div class="cart-item-top">
              <strong>${name}</strong>
              <span>${item.sku}</span>
            </div>
            <div class="cart-item-meta">${catLabel}</div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
              <span>Qty: <strong>${item.qty}</strong></span>
              <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function formatCartLines() {
    if (cart.length === 0) return "";
    return cart
      .map((item, idx) => {
        const product = products.find((p) => p.id === item.id);
        const name = product ? (product.name.en || localizedField(product.name)) : item.sku;
        return `${idx + 1}. ${name} (${item.sku}) — Qty: ${item.qty}`;
      })
      .join("\n");
  }

  function syncCartToForm() {
    const lines = formatCartLines();
    if (!lines) return;
    quoteSummaryTextarea.value = `Requested Marble Items:\n${lines}\n\nCustom Dimensions / Grade Preference (A/B/C): `;
  }

  function openCart() {
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
  }

  function closeCart() {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }

  function buildFullInquiryMessage() {
    const name = clientNameInput.value.trim() || "Prospective Client";
    const channel = preferredChannelSelect.value;
    const contact = clientContactInput.value.trim() || "Not specified";
    const destination = destinationInput.value.trim() || "Not specified";
    const itemsBlock = quoteSummaryTextarea.value.trim() || formatCartLines() || "General marble catalog inquiry";

    return [
      `QUOTATION REQUEST — ${config.companyName}`,
      `Client / Company: ${name}`,
      `Preferred Reply Channel: ${channel}`,
      `Contact Details: ${contact}`,
      `Destination: ${destination}`,
      `---`,
      itemsBlock
    ].join("\n");
  }

  function openWeChatModal() {
    wechatCopyStatus.textContent = "";
    wechatModal.classList.add("open");
    wechatModal.setAttribute("aria-hidden", "false");
  }

  function closeWeChatModalFn() {
    wechatModal.classList.remove("open");
    wechatModal.setAttribute("aria-hidden", "true");
  }

  async function copyText(text, feedbackEl, successMessage) {
    try {
      await navigator.clipboard.writeText(text);
      feedbackEl.textContent = successMessage;
    } catch (_) {
      feedbackEl.textContent = `Copy ID / Text: ${text}`;
    }
  }

  // Event Bindings
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isHidden = mobileNav.hasAttribute("hidden");
      if (isHidden) {
        mobileNav.removeAttribute("hidden");
        mobileMenuBtn.setAttribute("aria-expanded", "true");
      } else {
        mobileNav.setAttribute("hidden", "");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.setAttribute("hidden", "");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderProducts();
    });
  });

  productGrid.addEventListener("click", (event) => {
    const addBtn = event.target.closest("[data-add-id]");
    if (addBtn) {
      addToCart(addBtn.dataset.addId);
    }
  });

  cartItemsContainer.addEventListener("click", (event) => {
    const qtyBtn = event.target.closest("[data-qty-id]");
    if (qtyBtn) {
      updateQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
    }
  });

  openCartBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);
  closeCartBackdrop.addEventListener("click", closeCart);

  proceedToFormBtn.addEventListener("click", () => {
    syncCartToForm();
    closeCart();
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    clientNameInput.focus();
  });

  sendCartWhatsAppBtn.addEventListener("click", () => {
    const lines = formatCartLines() || "Hello, I would like to request a marble quotation.";
    const msg = `Hello ${config.companyName}, please quote the following items:\n${lines}`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
  });

  syncCartToFormBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      formFeedback.textContent = t("cartEmpty");
      return;
    }
    syncCartToForm();
    formFeedback.textContent = "Quotation form updated.";
  });

  copyQuoteBtn.addEventListener("click", () => {
    const fullMsg = buildFullInquiryMessage();
    copyText(fullMsg, formFeedback, "Formatted quotation inquiry copied.");
  });

  quotationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const channel = preferredChannelSelect.value;
    const message = buildFullInquiryMessage();

    if (channel === "WhatsApp") {
      window.open(buildWhatsAppUrl(message), "_blank", "noopener");
      formFeedback.textContent = "Opening WhatsApp with your pre-filled quotation...";
    } else if (channel === "Viber") {
      window.location.href = buildViberUrl(message);
      formFeedback.textContent = "Opening Viber with your quotation draft...";
    } else if (channel === "LINE") {
      copyText(message, formFeedback, "Inquiry copied! Opening LINE—paste your message in chat.");
      window.open(config.channels.lineUrl, "_blank", "noopener");
    } else if (channel === "Facebook Messenger") {
      copyText(message, formFeedback, "Inquiry copied! Opening Messenger—paste your message in chat.");
      window.open(config.channels.messengerUrl, "_blank", "noopener");
    } else if (channel === "WeChat") {
      copyText(message, formFeedback, "Inquiry copied! Add our WeChat ID to paste and send.");
      openWeChatModal();
    } else {
      window.location.href = buildEmailUrl(
        `Marble Quotation Request — ${clientNameInput.value.trim() || config.companyName}`,
        message
      );
      formFeedback.textContent = "Opening your email client with the formatted quotation...";
    }
  });

  // Floating Quick-Chat Bubble
  quickChatToggle.addEventListener("click", () => {
    const isOpen = quickChatMenu.classList.toggle("open");
    quickChatToggle.setAttribute("aria-expanded", String(isOpen));
    quickChatMenu.setAttribute("aria-hidden", String(!isOpen));
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("#quickChatWidget")) {
      quickChatMenu.classList.remove("open");
      quickChatToggle.setAttribute("aria-expanded", "false");
      quickChatMenu.setAttribute("aria-hidden", "true");
    }
  });

  // WeChat Modal triggers
  document.getElementById("channelWeChat").addEventListener("click", (e) => {
    e.preventDefault();
    openWeChatModal();
  });
  document.getElementById("qcWeChatBtn").addEventListener("click", () => {
    quickChatMenu.classList.remove("open");
    openWeChatModal();
  });
  copyWechatIdBtn.addEventListener("click", () => {
    copyText(config.channels.wechatId, wechatCopyStatus, "WeChat ID copied.");
  });
  closeWechatModal.addEventListener("click", closeWeChatModalFn);
  wechatModal.addEventListener("click", (e) => {
    if (e.target === wechatModal) closeWeChatModalFn();
  });

  // Initialize Everything
  initChannelLinks();
  applyLanguage(currentLang);
  if (cart.length > 0 && !quoteSummaryTextarea.value.trim()) {
    syncCartToForm();
  }
})();
