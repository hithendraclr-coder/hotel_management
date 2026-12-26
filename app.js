// Offline SHA-256 hashing via Web Crypto API
async function hashPassword(str) {
  if (window.crypto && window.crypto.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return "fb_" + (h >>> 0).toString(16);
}

// Offline realistic SVG dish card artwork (works 100% offline with zero broken images)
function makeDishArt(title, category, type) {
  const palettes = {
    Tiffins: ["#f59e0b", "#b45309"],
    Meals: ["#10b981", "#047857"],
    Biryanis: ["#ea580c", "#9a3412"],
    Starters: ["#ef4444", "#991b1b"],
    Snacks: ["#eab308", "#a16207"],
    Drinks: ["#38bdf8", "#0369a1"],
    Desserts: ["#ec4899", "#9d174d"]
  };
  const [c1, c2] = palettes[category] || ["#6366f1", "#312e81"];
  const safe = String(title).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const emojiMap = {
    Tiffins: "🥞", Meals: "🍱", Biryanis: "🍲", Starters: "🍗", Snacks: "🥟", Drinks: "☕", Desserts: "🍮"
  };
  const icon = emojiMap[category] || "🍽️";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
    <rect width="400" height="240" fill="url(#g)"/>
    <circle cx="340" cy="40" r="90" fill="rgba(255,255,255,0.12)"/>
    <circle cx="60" cy="210" r="80" fill="rgba(0,0,0,0.15)"/>
    <text x="200" y="108" font-size="68" text-anchor="middle">${icon}</text>
    <text x="200" y="168" font-family="system-ui,sans-serif" font-size="22" font-weight="700" fill="#ffffff" text-anchor="middle">${safe}</text>
    <text x="200" y="198" font-family="system-ui,sans-serif" font-size="14" fill="rgba(255,255,255,0.85)" text-anchor="middle">${category} • ${type}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const DEFAULT_SETTINGS = {
  hotelName: "SpiceDesk Grand",
  tagline: "Authentic South Indian Dining, Stays & Token Ordering",
  address: "Main Road, Hindupur, Andhra Pradesh",
  phone: "+91 98765 43210",
  gstRate: 5,
  footer: "Thank you for visiting! Come again.",
  soundEnabled: true
};

const DEFAULT_MENU = [
  { id: 1, name: "Hyderabadi Chicken Dum Biryani", category: "Biryanis", price: 220, type: "Non-Veg", badge: "Bestseller", desc: "Aromatic saffron basmati rice layered with tender spiced chicken." },
  { id: 2, name: "Veg Dum Biryani", category: "Biryanis", price: 150, type: "Veg", badge: "Popular", desc: "Slow-cooked basmati rice with garden vegetables and raita." },
  { id: 3, name: "Chicken Fry Piece Biryani", category: "Biryanis", price: 240, type: "Non-Veg", badge: "Spicy", desc: "Flavourful biryani topped with crispy spiced chicken fry." },
  { id: 4, name: "Masala Dosa", category: "Tiffins", price: 65, type: "Veg", badge: "Popular", desc: "Crispy golden dosa filled with classic potato masala." },
  { id: 5, name: "Ghee Roast Dosa", category: "Tiffins", price: 80, type: "Veg", badge: "Chef Special", desc: "Paper-thin dosa roasted in pure desi ghee." },
  { id: 6, name: "Idli (2 pcs)", category: "Tiffins", price: 35, type: "Veg", badge: "Classic", desc: "Steamed fluffy rice cakes with hot sambar and chutney." },
  { id: 7, name: "Medu Vada (2 pcs)", category: "Tiffins", price: 45, type: "Veg", badge: "", desc: "Crispy lentil fritters served with coconut chutney." },
  { id: 8, name: "South Indian Full Meals", category: "Meals", price: 140, type: "Veg", badge: "Bestseller", desc: "Rice, sambar, rasam, 2 curries, dal, curd & papad." },
  { id: 9, name: "Chapati Kurma (2 pcs)", category: "Meals", price: 70, type: "Veg", badge: "", desc: "Soft wheat chapatis with rich mixed veg kurma." },
  { id: 10, name: "Chicken 65", category: "Starters", price: 190, type: "Non-Veg", badge: "Popular", desc: "Crispy spicy chicken bites tempered with curry leaves." },
  { id: 11, name: "Paneer 65", category: "Starters", price: 150, type: "Veg", badge: "", desc: "Golden fried paneer cubes tossed in tangy spices." },
  { id: 12, name: "Mirchi Bajji (4 pcs)", category: "Snacks", price: 40, type: "Veg", badge: "Hot", desc: "Crispy stuffed green chillies fried in besan batter." },
  { id: 13, name: "Punugulu (Plate)", category: "Snacks", price: 45, type: "Veg", badge: "", desc: "Crunchy evening snack with spicy ginger chutney." },
  { id: 14, name: "Filter Coffee", category: "Drinks", price: 30, type: "Veg", badge: "Classic", desc: "Strong frothy South Indian decoction coffee." },
  { id: 15, name: "Irani Chai / Tea", category: "Drinks", price: 20, type: "Veg", badge: "", desc: "Slow-brewed cardamom milk tea." },
  { id: 16, name: "Gulab Jamun (2 pcs)", category: "Desserts", price: 55, type: "Veg", badge: "Sweet", desc: "Warm khoya dumplings soaked in rose syrup." }
];

const DEFAULT_FACILITIES = [
  { id: 1, icon: "📶", title: "24/7 High-Speed Wi-Fi", desc: "Unlimited fiber internet across hostel rooms and dining hall." },
  { id: 2, icon: "💧", title: "RO Purified Drinking Water", desc: "Safe hot and cold drinking water dispensers on every floor." },
  { id: 3, icon: "🛏️", title: "Clean AC & Non-AC Rooms", desc: "Well-ventilated rooms with attached bathrooms and daily housekeeping." },
  { id: 4, icon: "🔒", title: "CCTV & 24/7 Security", desc: "Full camera coverage, biometric entry, and round-the-clock warden." },
  { id: 5, icon: "🧺", title: "Laundry & Power Backup", desc: "Inverter/generator backup and on-demand laundry service." },
  { id: 6, icon: "🅿️", title: "Two-Wheeler & Car Parking", desc: "Dedicated covered parking space for residents and guests." }
];

// Persistent Storage
let settings = JSON.parse(localStorage.getItem("sd3_settings")) || { ...DEFAULT_SETTINGS };
let menu = JSON.parse(localStorage.getItem("sd3_menu")) || [...DEFAULT_MENU];
let facilities = JSON.parse(localStorage.getItem("sd3_facilities")) || [...DEFAULT_FACILITIES];
let orders = JSON.parse(localStorage.getItem("sd3_orders")) || [];
let tokenCounter = parseInt(localStorage.getItem("sd3_token_counter"), 10) || 1;
let admins = JSON.parse(localStorage.getItem("sd3_admins")) || [];
let customers = JSON.parse(localStorage.getItem("sd3_customers")) || [];

// Session
let currentSession = JSON.parse(sessionStorage.getItem("sd3_session")) || null;
let mySessionTokens = JSON.parse(sessionStorage.getItem("sd3_my_tokens")) || [];
let cart = [];
let custCategory = "All";
let adminTokenFilter = "All";
let pendingPayToken = null;

const saveAll = () => {
  localStorage.setItem("sd3_settings", JSON.stringify(settings));
  localStorage.setItem("sd3_menu", JSON.stringify(menu));
  localStorage.setItem("sd3_facilities", JSON.stringify(facilities));
  localStorage.setItem("sd3_orders", JSON.stringify(orders));
  localStorage.setItem("sd3_token_counter", String(tokenCounter));
  localStorage.setItem("sd3_admins", JSON.stringify(admins));
  localStorage.setItem("sd3_customers", JSON.stringify(customers));
};

const showToast = (msg, isError = false) => {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.background = isError ? "#ef4444" : "#10b981";
  t.style.color = isError ? "#ffffff" : "#052e16";
  t.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.add("hidden"), 2600);
};

const playBeep = () => {
  if (!settings.soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(740, ctx.currentTime);
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  } catch (e) {}
};

const getInitials = (name) => {
  const p = (name || "SG").trim().split(/\s+/);
  return (p[0][0] + (p[1] ? p[1][0] : "")).toUpperCase();
};

const applyBranding = () => {
  const initials = getInitials(settings.hotelName);
  document.title = `${settings.hotelName} — Hotel Menu & Admin Portal`;
  document.getElementById("authLogo").textContent = initials;
  document.getElementById("authHotelName").textContent = settings.hotelName;
  document.getElementById("authTagline").textContent = settings.tagline;
  document.querySelectorAll(".custLogo, .adminLogo").forEach((el) => (el.textContent = initials));
  document.querySelectorAll(".custHotelName, .adminHotelName").forEach((el) => (el.textContent = settings.hotelName));
  document.getElementById("custGstLabel").textContent = `GST (${settings.gstRate}%)`;
};

setInterval(() => {
  const el = document.getElementById("liveClock");
  if (el) el.textContent = new Date().toLocaleTimeString();
}, 1000);

// ================= AUTH LOGIC =================
const syncAdminSignupSecurity = () => {
  const wrap = document.getElementById("adminCurrentKeyWrap");
  const note = document.getElementById("adminSetupNote");
  if (admins.length > 0) {
    wrap.style.display = "flex";
    note.textContent = "An admin account already exists. Enter the existing admin password to register another admin.";
  } else {
    wrap.style.display = "none";
    note.textContent = "First-time setup: Create your secure admin account. Passwords are stored as a SHA-256 hash and never displayed.";
  }
};

document.getElementById("roleCustomerBtn").addEventListener("click", () => {
  document.getElementById("roleCustomerBtn").classList.add("active");
  document.getElementById("roleAdminBtn").classList.remove("active");
  document.getElementById("customerAuthPanel").classList.remove("hidden");
  document.getElementById("adminAuthPanel").classList.add("hidden");
});

document.getElementById("roleAdminBtn").addEventListener("click", () => {
  document.getElementById("roleAdminBtn").classList.add("active");
  document.getElementById("roleCustomerBtn").classList.remove("active");
  document.getElementById("adminAuthPanel").classList.remove("hidden");
  document.getElementById("customerAuthPanel").classList.add("hidden");
  syncAdminSignupSecurity();
});

document.querySelectorAll(".auth-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const parent = tab.closest("#customerAuthPanel, #adminAuthPanel");
    parent.querySelectorAll(".auth-tab").forEach((t) => t.classList.remove("active"));
    parent.querySelectorAll(".auth-form").forEach((f) => f.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.target).classList.add("active");
  });
});

// Customer Signup
document.getElementById("custSignupForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("custSignName").value.trim();
  const user = document.getElementById("custSignUser").value.trim().toLowerCase();
  const pass = document.getElementById("custSignPass").value;
  if (customers.some((c) => c.user === user)) return showToast("Account already exists. Please sign in.", true);
  const hash = await hashPassword(pass);
  customers.push({ name, user, hash });
  saveAll();
  currentSession = { role: "customer", name, user };
  sessionStorage.setItem("sd3_session", JSON.stringify(currentSession));
  enterApp();
  showToast(`Welcome, ${name}!`);
});

// Customer Login
document.getElementById("custLoginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const user = document.getElementById("custLoginUser").value.trim().toLowerCase();
  const pass = document.getElementById("custLoginPass").value;
  const hash = await hashPassword(pass);
  const found = customers.find((c) => c.user === user && c.hash === hash);
  if (!found) return showToast("Invalid customer credentials.", true);
  currentSession = { role: "customer", name: found.name, user: found.user };
  sessionStorage.setItem("sd3_session", JSON.stringify(currentSession));
  enterApp();
  showToast(`Welcome back, ${found.name}!`);
});

// Guest
document.getElementById("guestContinueBtn").addEventListener("click", () => {
  currentSession = { role: "customer", name: "Guest", user: "guest" };
  sessionStorage.setItem("sd3_session", JSON.stringify(currentSession));
  enterApp();
});

// Admin Separate Create Account
document.getElementById("adminSignupForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("adminSignName").value.trim();
  const user = document.getElementById("adminSignUser").value.trim().toLowerCase();
  const pass = document.getElementById("adminSignPass").value;
  const confirmPass = document.getElementById("adminSignConfirm").value;

  if (pass !== confirmPass) return showToast("Passwords do not match!", true);
  if (admins.some((a) => a.user === user)) return showToast("Admin username already exists.", true);

  if (admins.length > 0) {
    const existingPass = document.getElementById("adminExistingKey").value;
    const existingHash = await hashPassword(existingPass);
    const verified = admins.some((a) => a.hash === existingHash);
    if (!verified) return showToast("Invalid existing admin password!", true);
  }

  const hash = await hashPassword(pass);
  admins.push({ name, user, hash });
  saveAll();
  e.target.reset();
  currentSession = { role: "admin", name, user };
  sessionStorage.setItem("sd3_session", JSON.stringify(currentSession));
  enterApp();
  showToast("Secure Admin account created!");
});

// Admin Login
document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (admins.length === 0) {
    showToast("No admin account yet! Please create an admin account first.", true);
    document.getElementById("adminSignupTabBtn").click();
    return;
  }
  const user = document.getElementById("adminLoginUser").value.trim().toLowerCase();
  const pass = document.getElementById("adminLoginPass").value;
  const hash = await hashPassword(pass);
  const found = admins.find((a) => a.user === user && a.hash === hash);
  if (!found) return showToast("Invalid admin username or password.", true);
  currentSession = { role: "admin", name: found.name, user: found.user };
  sessionStorage.setItem("sd3_session", JSON.stringify(currentSession));
  enterApp();
  showToast(`Admin logged in: ${found.name}`);
});

const logout = () => {
  currentSession = null;
  sessionStorage.removeItem("sd3_session");
  cart = [];
  document.getElementById("authScreen").classList.remove("hidden");
  document.getElementById("customerApp").classList.add("hidden");
  document.getElementById("adminApp").classList.add("hidden");
};
document.getElementById("custLogoutBtn").addEventListener("click", logout);
document.getElementById("adminLogoutBtn").addEventListener("click", logout);

const enterApp = () => {
  applyBranding();
  document.getElementById("authScreen").classList.add("hidden");
  if (currentSession.role === "admin") {
    document.getElementById("customerApp").classList.add("hidden");
    document.getElementById("adminApp").classList.remove("hidden");
    document.getElementById("adminUserLabel").textContent = `Admin: ${currentSession.name}`;
    loadSettingsForm();
    renderAdminAll();
  } else {
    document.getElementById("adminApp").classList.add("hidden");
    document.getElementById("customerApp").classList.remove("hidden");
    document.getElementById("custUserLabel").textContent = currentSession.name;
    document.getElementById("custOrderName").value = currentSession.name === "Guest" ? "" : currentSession.name;
    renderCustomerAll();
  }
};

// ================= CUSTOMER PORTAL =================
document.querySelectorAll("[data-cust-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.custTab;
    document.querySelectorAll("[data-cust-tab]").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".cust-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(id).classList.add("active");
    const titles = {
      custMenu: ["Menu Card", "Browse dishes with images & prices, then place your order to get a token"],
      custFacilities: ["Hostel & Hotel Facilities", "Amenities provided for residents and dining guests"],
      custMyTokens: ["My Tokens", "View your placed order tokens from this session"]
    };
    document.getElementById("custPageTitle").textContent = titles[id][0];
    document.getElementById("custPageSub").textContent = titles[id][1];
    renderCustomerAll();
  });
});

document.getElementById("mobileCartJump").addEventListener("click", () => {
  document.getElementById("custOrderPanel").scrollIntoView({ behavior: "smooth" });
});

const renderCustCategories = () => {
  const cats = ["All", ...new Set(menu.map((m) => m.category))];
  if (!cats.includes(custCategory)) custCategory = "All";
  const wrap = document.getElementById("custCategoryChips");
  wrap.innerHTML = cats.map((c) => `<button class="chip ${c === custCategory ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
  wrap.querySelectorAll(".chip").forEach((ch) => {
    ch.addEventListener("click", () => {
      custCategory = ch.dataset.cat;
      renderCustCategories();
      renderCustMenu();
    });
  });
};

const renderCustMenu = () => {
  const q = document.getElementById("custSearchInput").value.trim().toLowerCase();
  const grid = document.getElementById("custMenuGrid");
  const list = menu.filter((m) => (custCategory === "All" || m.category === custCategory) && (!q || m.name.toLowerCase().includes(q) || (m.desc || "").toLowerCase().includes(q)));
  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">No matching dishes found.</div>`;
    return;
  }
  grid.innerHTML = list.map((item) => {
    const imgSrc = item.img ? item.img : makeDishArt(item.name, item.category, item.type || "Veg");
    return `
      <div class="menu-card">
        <div class="menu-img-wrap">
          <img src="${imgSrc}" alt="${item.name}" loading="lazy" />
          ${item.badge ? `<span class="img-badge">${item.badge}</span>` : ""}
        </div>
        <div class="menu-body">
          <span class="dish-type"><span class="type-dot ${item.type === "Non-Veg" ? "nonveg" : ""}"></span>${item.category}</span>
          <h4>${item.name}</h4>
          <p class="menu-desc">${item.desc || "Freshly prepared to order."}</p>
          <div class="menu-card-bottom">
            <span class="price-tag">₹${Number(item.price).toFixed(0)}</span>
            <button class="add-btn" onclick="addToCart(${item.id})">+ Add</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
};

document.getElementById("custSearchInput").addEventListener("input", renderCustMenu);

window.addToCart = (id) => {
  const item = menu.find((m) => m.id === id);
  if (!item) return;
  const ex = cart.find((c) => c.id === id);
  if (ex) ex.qty += 1;
  else cart.push({ ...item, qty: 1 });
  renderCustCart();
};

window.changeQty = (id, delta) => {
  const ex = cart.find((c) => c.id === id);
  if (!ex) return;
  ex.qty += delta;
  if (ex.qty <= 0) cart = cart.filter((c) => c.id !== id);
  renderCustCart();
};

const renderCustCart = () => {
  const el = document.getElementById("custCartItems");
  if (cart.length === 0) {
    el.innerHTML = `<div class="empty-state">No items selected yet.</div>`;
  } else {
    el.innerHTML = cart.map((c) => `
      <div class="cart-row">
        <div class="cart-item-info"><strong>${c.name}</strong><small>₹${c.price} × ${c.qty}</small></div>
        <div class="qty-box">
          <button class="qty-btn" onclick="changeQty(${c.id}, -1)">-</button>
          <span>${c.qty}</span>
          <button class="qty-btn" onclick="changeQty(${c.id}, 1)">+</button>
        </div>
        <strong>₹${(c.price * c.qty).toFixed(2)}</strong>
      </div>
    `).join("");
  }
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const gst = subtotal * (Number(settings.gstRate) / 100);
  const total = subtotal + gst;
  const count = cart.reduce((s, c) => s + c.qty, 0);

  document.getElementById("custSubtotal").textContent = `₹${subtotal.toFixed(2)}`;
  document.getElementById("custGst").textContent = `₹${gst.toFixed(2)}`;
  document.getElementById("custTotal").textContent = `₹${total.toFixed(2)}`;
  document.getElementById("topCartCount").textContent = count;
  document.getElementById("topCartTotal").textContent = total.toFixed(0);
};

document.getElementById("custClearCartBtn").addEventListener("click", () => { cart = []; renderCustCart(); });

document.getElementById("placeOrderBtn").addEventListener("click", () => {
  if (cart.length === 0) return showToast("Please add items to your basket first.", true);
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const gst = subtotal * (Number(settings.gstRate) / 100);
  const total = subtotal + gst;
  const order = {
    token: tokenCounter++,
    customer: document.getElementById("custOrderName").value.trim() || currentSession.name || "Guest",
    table: document.getElementById("custTableNo").value.trim() || "Counter",
    items: cart.map((c) => ({ id: c.id, name: c.name, price: c.price, qty: c.qty })),
    subtotal,
    gstRate: Number(settings.gstRate),
    gst,
    total,
    status: "Preparing",
    paymentMode: "-",
    time: new Date().toLocaleTimeString(),
    date: new Date().toLocaleDateString()
  };
  orders.unshift(order);
  mySessionTokens.unshift(order.token);
  sessionStorage.setItem("sd3_my_tokens", JSON.stringify(mySessionTokens));
  cart = [];
  saveAll();
  playBeep();
  renderCustomerAll();
  showToast(`Order placed! Your Token is #${order.token}`);
  showReceipt(order.token);
});

const renderCustFacilities = () => {
  document.getElementById("custFacilitiesGrid").innerHTML = facilities.map((f) => `
    <div class="facility-card">
      <div class="facility-icon">${f.icon}</div>
      <h4>${f.title}</h4>
      <p>${f.desc}</p>
    </div>
  `).join("");
};

const renderCustMyTokens = () => {
  document.getElementById("custTokenCount").textContent = mySessionTokens.length;
  const list = orders.filter((o) => mySessionTokens.includes(o.token));
  const wrap = document.getElementById("custMyTokensList");
  if (list.length === 0) {
    wrap.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">You haven't placed any orders in this session yet.</div>`;
    return;
  }
  wrap.innerHTML = list.map((o) => `
    <div class="token-card">
      <div class="token-top">
        <span class="token-num">Token #${o.token}</span>
        <span class="status-badge ${o.status === "Paid" ? "paid" : o.status === "Served" ? "served" : ""}">${o.status}</span>
      </div>
      <div class="token-meta">${o.table} • ${o.time}</div>
      <ul class="token-items">${o.items.map((i) => `<li><span>${i.qty}× ${i.name}</span><span>₹${(i.price * i.qty).toFixed(0)}</span></li>`).join("")}</ul>
      <div class="token-total"><span>Total Bill</span><span>₹${o.total.toFixed(2)}</span></div>
      <button class="btn-secondary small full-width" onclick="showReceipt(${o.token})">View Receipt</button>
    </div>
  `).join("");
};

const renderCustomerAll = () => {
  renderCustCategories();
  renderCustMenu();
  renderCustCart();
  renderCustFacilities();
  renderCustMyTokens();
};

// ================= ADMIN PORTAL =================
document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.adminTab;
    document.querySelectorAll("[data-admin-tab]").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".admin-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(id).classList.add("active");
    const titles = {
      adminTokens: ["Live Token Orders & Billing", "See every item ordered under each token, item prices, and final bill"],
      adminMenu: ["Manage Menu Items", "Add new dishes with images/prices, edit, or remove menu items"],
      adminFacilities: ["Manage Hostel & Hotel Facilities", "Add or remove facilities shown on the customer portal"],
      adminHistory: ["Sales History & Reports", "View all paid orders and export CSV billing reports"],
      adminSettings: ["Admin Settings", "Change hotel name, tagline, GST %, receipt info, and security controls"]
    };
    document.getElementById("adminPageTitle").textContent = titles[id][0];
    document.getElementById("adminPageSub").textContent = titles[id][1];
    renderAdminAll();
  });
});

const renderAdminStats = () => {
  const active = orders.filter((o) => o.status !== "Paid").length;
  const paid = orders.filter((o) => o.status === "Paid");
  const rev = paid.reduce((s, o) => s + o.total, 0);
  document.getElementById("statActive").textContent = active;
  document.getElementById("adminActiveBadge").textContent = active;
  document.getElementById("statPaid").textContent = paid.length;
  document.getElementById("statRevenue").textContent = `₹${rev.toFixed(0)}`;
};

document.querySelectorAll("#adminTokenFilters .chip").forEach((ch) => {
  ch.addEventListener("click", () => {
    document.querySelectorAll("#adminTokenFilters .chip").forEach((c) => c.classList.remove("active"));
    ch.classList.add("active");
    adminTokenFilter = ch.dataset.status;
    renderAdminTokens();
  });
});

document.getElementById("adminTokenSearch").addEventListener("input", renderAdminTokens);

function renderAdminTokens() {
  const q = document.getElementById("adminTokenSearch").value.trim();
  const grid = document.getElementById("adminTokensGrid");
  let list = orders.filter((o) => o.status !== "Paid");
  if (adminTokenFilter !== "All") list = list.filter((o) => o.status === adminTokenFilter);
  if (q) list = list.filter((o) => String(o.token) === q);

  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">No active customer tokens right now.</div>`;
    return;
  }

  grid.innerHTML = list.map((o) => `
    <div class="token-card">
      <div class="token-top">
        <span class="token-num">Token #${o.token}</span>
        <span class="status-badge ${o.status === "Served" ? "served" : ""}">${o.status}</span>
      </div>
      <div class="token-meta"><strong>${o.customer}</strong> • ${o.table} • ${o.time}</div>
      <ul class="token-items">
        ${o.items.map((i) => `<li><span>${i.qty}× ${i.name} (@₹${i.price})</span><span>₹${(i.price * i.qty).toFixed(2)}</span></li>`).join("")}
      </ul>
      <div class="token-total"><span>Total Bill (incl. GST)</span><span>₹${o.total.toFixed(2)}</span></div>
      <div class="btn-group">
        ${o.status === "Preparing" ? `<button class="btn-secondary small" style="flex:1;" onclick="markServed(${o.token})">Mark Served</button>` : ""}
        <button class="btn-success small" style="flex:1;" onclick="openPayModal(${o.token})">Collect Payment</button>
      </div>
      <button class="btn-secondary small full-width" onclick="showReceipt(${o.token})">Print / View Bill</button>
    </div>
  `).join("");
}

window.markServed = (token) => {
  const o = orders.find((x) => x.token === token);
  if (o) { o.status = "Served"; saveAll(); renderAdminAll(); showToast(`Token #${token} marked Served`); }
};

window.openPayModal = (token) => {
  const o = orders.find((x) => x.token === token);
  if (!o) return;
  pendingPayToken = token;
  document.getElementById("payTokenTitle").textContent = `Token #${token}`;
  document.getElementById("payAmountDisplay").textContent = `₹${o.total.toFixed(2)}`;
  document.getElementById("paymentModal").classList.remove("hidden");
};

document.querySelectorAll(".pay-btn").forEach((b) => {
  b.addEventListener("click", () => {
    const o = orders.find((x) => x.token === pendingPayToken);
    if (o) {
      o.status = "Paid";
      o.paymentMode = b.dataset.mode;
      saveAll();
      renderAdminAll();
      showToast(`Token #${o.token} paid via ${o.paymentMode}`);
    }
    pendingPayToken = null;
    document.getElementById("paymentModal").classList.add("hidden");
  });
});

document.getElementById("cancelPaymentBtn").addEventListener("click", () => {
  pendingPayToken = null;
  document.getElementById("paymentModal").classList.add("hidden");
});

// Admin Menu Management
document.getElementById("adminMenuForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = document.getElementById("editItemId").value;
  const item = {
    name: document.getElementById("mName").value.trim(),
    category: document.getElementById("mCategory").value,
    price: parseFloat(document.getElementById("mPrice").value),
    img: document.getElementById("mImg").value.trim(),
    desc: document.getElementById("mDesc").value.trim(),
    type: document.getElementById("mType").value,
    badge: document.getElementById("mBadge").value.trim()
  };
  if (editId) {
    const target = menu.find((m) => String(m.id) === String(editId));
    if (target) Object.assign(target, item);
    showToast(`Updated "${item.name}"`);
  } else {
    menu.push({ id: Date.now(), ...item });
    showToast(`Added "${item.name}"`);
  }
  saveAll();
  resetAdminMenuForm();
  renderAdminAll();
});

const resetAdminMenuForm = () => {
  document.getElementById("adminMenuForm").reset();
  document.getElementById("editItemId").value = "";
  document.getElementById("saveMenuBtn").textContent = "Add Item";
  document.getElementById("cancelMenuEditBtn").classList.add("hidden");
};
document.getElementById("cancelMenuEditBtn").addEventListener("click", resetAdminMenuForm);

window.editMenuItem = (id) => {
  const m = menu.find((x) => x.id === id);
  if (!m) return;
  document.getElementById("editItemId").value = m.id;
  document.getElementById("mName").value = m.name;
  document.getElementById("mCategory").value = m.category;
  document.getElementById("mPrice").value = m.price;
  document.getElementById("mImg").value = m.img || "";
  document.getElementById("mDesc").value = m.desc || "";
  document.getElementById("mType").value = m.type || "Veg";
  document.getElementById("mBadge").value = m.badge || "";
  document.getElementById("saveMenuBtn").textContent = "Save Changes";
  document.getElementById("cancelMenuEditBtn").classList.remove("hidden");
};

window.deleteMenuItem = (id) => {
  menu = menu.filter((m) => m.id !== id);
  saveAll();
  renderAdminAll();
  showToast("Item removed from menu");
};

document.getElementById("restoreMenuBtn").addEventListener("click", () => {
  if (!confirm("Restore default menu items?")) return;
  menu = [...DEFAULT_MENU];
  saveAll();
  renderAdminAll();
  showToast("Default menu restored");
});

const renderAdminMenuTable = () => {
  document.getElementById("adminMenuCount").textContent = menu.length;
  document.getElementById("adminMenuTable").innerHTML = `
    <table>
      <thead><tr><th>Item</th><th>Category</th><th>Type</th><th>Price</th><th>Actions</th></tr></thead>
      <tbody>
        ${menu.map((m) => `
          <tr>
            <td><strong>${m.name}</strong></td>
            <td>${m.category}</td>
            <td>${m.type || "Veg"}</td>
            <td>₹${Number(m.price).toFixed(0)}</td>
            <td>
              <div class="btn-group">
                <button class="btn-secondary small" onclick="editMenuItem(${m.id})">Edit</button>
                <button class="btn-danger small" onclick="deleteMenuItem(${m.id})">Remove</button>
              </div>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
};

// Admin Facilities
document.getElementById("facilityForm").addEventListener("submit", (e) => {
  e.preventDefault();
  facilities.push({
    id: Date.now(),
    icon: document.getElementById("facIcon").value.trim() || "✨",
    title: document.getElementById("facTitle").value.trim(),
    desc: document.getElementById("facDesc").value.trim()
  });
  saveAll();
  e.target.reset();
  renderAdminFacilities();
  showToast("Facility added");
});

window.deleteFacility = (id) => {
  facilities = facilities.filter((f) => f.id !== id);
  saveAll();
  renderAdminFacilities();
  showToast("Facility removed");
};

const renderAdminFacilities = () => {
  document.getElementById("adminFacilitiesList").innerHTML = `
    <table>
      <thead><tr><th>Icon</th><th>Facility</th><th>Description</th><th>Action</th></tr></thead>
      <tbody>
        ${facilities.map((f) => `
          <tr>
            <td style="font-size:1.2rem;">${f.icon}</td>
            <td><strong>${f.title}</strong></td>
            <td>${f.desc}</td>
            <td><button class="btn-danger small" onclick="deleteFacility(${f.id})">Remove</button></td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
};

// Admin History
const renderAdminHistory = () => {
  const paid = orders.filter((o) => o.status === "Paid");
  const wrap = document.getElementById("adminHistoryTable");
  if (paid.length === 0) {
    wrap.innerHTML = `<div class="empty-state">No paid orders yet.</div>`;
    return;
  }
  wrap.innerHTML = `
    <table>
      <thead><tr><th>Token</th><th>Customer</th><th>Items Ordered</th><th>Total Bill</th><th>Mode</th><th>Time</th><th>Bill</th></tr></thead>
      <tbody>
        ${paid.map((o) => `
          <tr>
            <td><strong>#${o.token}</strong></td>
            <td>${o.customer} (${o.table})</td>
            <td>${o.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}</td>
            <td><strong>₹${o.total.toFixed(2)}</strong></td>
            <td>${o.paymentMode}</td>
            <td>${o.time}</td>
            <td><button class="btn-secondary small" onclick="showReceipt(${o.token})">View</button></td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
};

document.getElementById("exportCsvBtn").addEventListener("click", () => {
  const paid = orders.filter((o) => o.status === "Paid");
  if (paid.length === 0) return showToast("No paid orders to export!", true);
  const rows = [["Token", "Customer", "Table", "Items", "Total", "Payment", "Date", "Time"]];
  paid.forEach((o) => rows.push([o.token, `"${o.customer}"`, `"${o.table}"`, `"${o.items.map((i) => `${i.qty}x ${i.name}`).join("; ")}"`, o.total.toFixed(2), o.paymentMode, o.date, o.time]));
  const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "hotel-sales-report.csv";
  a.click();
});

document.getElementById("clearHistoryBtn").addEventListener("click", () => {
  if (!confirm("Clear all paid order history?")) return;
  orders = orders.filter((o) => o.status !== "Paid");
  saveAll();
  renderAdminAll();
  showToast("History cleared");
});

// Admin Settings
const loadSettingsForm = () => {
  document.getElementById("setHotelName").value = settings.hotelName;
  document.getElementById("setTagline").value = settings.tagline || "";
  document.getElementById("setAddress").value = settings.address || "";
  document.getElementById("setPhone").value = settings.phone || "";
  document.getElementById("setGst").value = settings.gstRate;
  document.getElementById("setFooter").value = settings.footer || "";
  document.getElementById("setSound").checked = Boolean(settings.soundEnabled);
};

document.getElementById("settingsForm").addEventListener("submit", (e) => {
  e.preventDefault();
  settings = {
    hotelName: document.getElementById("setHotelName").value.trim() || "SpiceDesk Grand",
    tagline: document.getElementById("setTagline").value.trim(),
    address: document.getElementById("setAddress").value.trim(),
    phone: document.getElementById("setPhone").value.trim(),
    gstRate: parseFloat(document.getElementById("setGst").value) || 0,
    footer: document.getElementById("setFooter").value.trim(),
    soundEnabled: document.getElementById("setSound").checked
  };
  saveAll();
  applyBranding();
  showToast("Hotel settings updated!");
});

document.getElementById("resetTokenBtn").addEventListener("click", () => {
  if (!confirm("Reset next token number to #1?")) return;
  tokenCounter = 1;
  saveAll();
  showToast("Token counter reset to #1");
});

document.getElementById("backupBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ settings, menu, facilities, orders, tokenCounter }, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "hotel-portal-backup.json";
  a.click();
});

document.getElementById("factoryResetBtn").addEventListener("click", () => {
  if (!confirm("Reset menu, facilities, settings, and orders? (Admin account stays safe.)")) return;
  settings = { ...DEFAULT_SETTINGS };
  menu = [...DEFAULT_MENU];
  facilities = [...DEFAULT_FACILITIES];
  orders = [];
  tokenCounter = 1;
  saveAll();
  applyBranding();
  loadSettingsForm();
  renderAdminAll();
  showToast("Data reset complete");
});

// Receipt Modal
window.showReceipt = (token) => {
  const o = orders.find((x) => x.token === token);
  if (!o) return;
  document.getElementById("receiptBody").innerHTML = `
    <div class="receipt-header">
      <h3>${settings.hotelName}</h3>
      ${settings.address ? `<p>${settings.address}</p>` : ""}
      ${settings.phone ? `<p>Ph: ${settings.phone}</p>` : ""}
    </div>
    <hr class="receipt-divider" />
    <div class="receipt-line"><strong>Token #${o.token}</strong><span>${o.date || ""} ${o.time}</span></div>
    <div class="receipt-line"><span>Customer: ${o.customer}</span><span>${o.table}</span></div>
    <hr class="receipt-divider" />
    ${o.items.map((i) => `<div class="receipt-line"><span>${i.qty}× ${i.name}</span><span>₹${(i.price * i.qty).toFixed(2)}</span></div>`).join("")}
    <hr class="receipt-divider" />
    <div class="receipt-line"><span>Subtotal</span><span>₹${o.subtotal.toFixed(2)}</span></div>
    <div class="receipt-line"><span>GST (${o.gstRate ?? settings.gstRate}%)</span><span>₹${o.gst.toFixed(2)}</span></div>
    <div class="receipt-line total"><span>Total Bill</span><span>₹${o.total.toFixed(2)}</span></div>
    <div class="receipt-footer">
      <p>Status: <strong>${o.status}</strong> ${o.paymentMode !== "-" ? `(${o.paymentMode})` : ""}</p>
      <p style="margin-top:0.3rem;">${settings.footer}</p>
    </div>
  `;
  document.getElementById("receiptModal").classList.remove("hidden");
};

document.getElementById("closeReceiptBtn").addEventListener("click", () => {
  document.getElementById("receiptModal").classList.add("hidden");
});
document.getElementById("printReceiptBtn").addEventListener("click", () => window.print());

const renderAdminAll = () => {
  renderAdminStats();
  renderAdminTokens();
  renderAdminMenuTable();
  renderAdminFacilities();
  renderAdminHistory();
};

// Boot
applyBranding();
if (currentSession) {
  enterApp();
}
