// ==================== PRODUCT DATA ====================
const products = [
  { id: 1, name: "Luffy", category: "One Piece", price: 109, rating: 5, img: "images/luffy_figurine.jpg", description: "Monkey D. Luffy figure from One Piece." },
  { id: 2, name: "Gojo Satoru", category: "JJK", price: 129, rating: 5, img: "images/gojo_figurine.jpg", description: "Gojo Satoru figure from Jujutsu Kaisen." },
  { id: 3, name: "Nezuko Kamado", category: "Demon Slayer", price: 99, rating: 4, img: "images/nezuko_figurine.jpg", description: "Nezuko Kamado figure from Demon Slayer." },
  { id: 4, name: "Luffy Wanted poster", category: "One Piece", price: 149, img: "images/luffy_wanted.jpg", description: "Wanted poster collectible", rating: 4.2, stock: 9 },
  { id: 5, name: "Luffy Sticker", category: "One Piece", price: 10, img: "images/luffy_sticker.jpg", description: "Luffy Sticker", rating: 4.5, stock: 12 },
  { id: 6, name: "Zoro Sticker", category: "One Piece", price: 20, img: "images/zoro_sticker.jpg", description: "Zoro Sticker", rating: 4.5, stock: 12 },
  { id: 7, name: "Gojo Sticker", category: "JJK", price: 129, img: "images/gojo_sticker.jpg", description: "Gojo Sticker", rating: 4.7, stock: 8 },
  { id: 8, name: "Toji Sticker", category: "JJK", price: 129, img: "images/toji_sticker.jpg", description: "Toji Sticker", rating: 4.7, stock: 8 },
  { id: 9, name: "Mitsuri Sticker", category: "Demon Slayer", price: 89, img: "images/mitsuri_sticker.jpg", description: "Mitsuri Sticker", rating: 4.8, stock: 5 },
  { id: 10, name: "Shinobu", category: "Demon Slayer", price: 89, img: "images/shinobu_sticker.jpg", description: "Shinobu Sticker", rating: 4.8, stock: 5 },
];
if (performance.navigation.type === 1) {
  console.log("Page reloaded - syncing data...");
  loadCart();
  loadWishlist();
}
// ==================== LOCAL STORAGE ====================
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function saveData() {
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

// ==================== COMMON UI FUNCTIONS ====================
function updateCounts() {
  const cartCount = document.getElementById("cartCount");
  const wishlistCount = document.getElementById("wishlistCount");
  if (cartCount) cartCount.textContent = cart.length;
  if (wishlistCount) wishlistCount.textContent = wishlist.length;
}

function addToCart(id) {
  if (!cart.includes(id)) {
    cart.push(id);
    saveData();
    updateCounts();
    alert("Added to Cart!");
  }
}

function addToWishlist(id) {
  if (!wishlist.includes(id)) {
    wishlist.push(id);
    saveData();
    updateCounts();
    alert("Added to Wishlist!");
  }
}

function removeFromCart(id) {
  cart = cart.filter(item => item !== id);
  saveData();
  updateCounts();
  location.reload();
}

function removeFromWishlist(id) {
  wishlist = wishlist.filter(item => item !== id);
  saveData();
  updateCounts();
  location.reload();
}

// ==================== PRODUCT RENDERER ====================
function renderProducts(list) {
  const container = document.getElementById("product-list");
  if (!container) return;
  container.innerHTML = list.map(p => `
    <div class="product-card">
      <a href="product.html?id=${p.id}">
        <img src="${p.img}" alt="${p.name}">
      </a>
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <p>⭐ ${p.rating}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
      <button onclick="addToWishlist(${p.id})">Wishlist</button>
    </div>
  `).join("");
}

// ==================== FILTERS ====================
function applyFilters() {
  let filtered = [...products];
  const selectedCats = [...document.querySelectorAll(".catFilter:checked")].map(cb => cb.value);
  if (selectedCats.length > 0) filtered = filtered.filter(p => selectedCats.includes(p.category));
  renderProducts(filtered);
}

function clearFilters() {
  document.querySelectorAll(".filters input").forEach(el => el.checked = false);
  renderProducts(products);
}

// ==================== PAGE DETECTOR ====================
document.addEventListener("DOMContentLoaded", () => {
  updateCounts();

  const path = window.location.pathname;

  if (path.includes("index.html") || path === "/" || path.endsWith("/")) {
    renderProducts(products);
    const applyBtn = document.getElementById("applyFiltersBtn");
    const clearBtn = document.getElementById("clearFiltersBtn");
    if (applyBtn) applyBtn.addEventListener("click", applyFilters);
    if (clearBtn) clearBtn.addEventListener("click", clearFilters);
  }

  if (path.includes("wishlist.html")) {
    renderWishlist();
  }

  if (path.includes("cart.html")) {
    renderCart();
  }
});

// ==================== WISHLIST PAGE ====================
function renderWishlist() {
  const container = document.getElementById("wishlistItems");
  if (!container) return;
  if (wishlist.length === 0) {
    container.innerHTML = `<p>Your wishlist is empty 😢</p>`;
    return;
  }
  const items = products.filter(p => wishlist.includes(p.id));
  container.innerHTML = items.map(p => `
    <div class="product-card">
      <a href="product.html?id=${p.id}">
        <img src="${p.img}" alt="${p.name}">
      </a>
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <p>⭐ ${p.rating}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
      <button onclick="removeFromWishlist(${p.id})">Remove</button>
    </div>
  `).join("");
}

// ==================== CART PAGE ====================
function renderCart() {
  const container = document.getElementById("cartItems");
  const summary = document.getElementById("cartSummary");
  const checkoutSection = document.getElementById("checkoutSection");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `<p>Your cart is empty 🛒</p>`;
    summary.innerHTML = "";
    if (checkoutSection) checkoutSection.style.display = "none";
    return;
  }

  const items = products.filter(p => cart.includes(p.id));
  let total = 0;
  container.innerHTML = items.map(p => {
    total += p.price;
    return `
      <div class="product-card">
        <a href="product.html?id=${p.id}">
          <img src="${p.img}" alt="${p.name}">
        </a>
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <p>⭐ ${p.rating}</p>
        <button onclick="removeFromCart(${p.id})">Remove</button>
      </div>
    `;
  }).join("");

  summary.innerHTML = `
    <h3>Total: ₹${total}</h3>
    <button id="checkoutBtn">Proceed to Checkout</button>
  `;

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    checkoutSection.style.display = "block";
    summary.scrollIntoView({ behavior: "smooth" });
  });

  const form = document.getElementById("shippingForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("fullName").value.trim();
      const address = document.getElementById("address").value.trim();
      const city = document.getElementById("city").value.trim();
      const postalCode = document.getElementById("postalCode").value.trim();
      const payment = document.querySelector("input[name='payment']:checked");

      if (!name || !address || !city || !postalCode || !payment) {
        alert("⚠️ Please fill in all fields and choose a payment method.");
        return;
      }

      alert(`✅ Thank you ${name}!\nYour order will be shipped to ${address}, ${city} (${postalCode}).\nPayment method: ${payment.value}.`);

      cart = [];
      saveData();
      location.reload();
    });
  }
}

function checkout() {
  alert("Thank you for your purchase!");
  cart = [];
  saveData();
  location.reload();
}

if (document.getElementById("cartItems")) {
  renderCart();
}
const userGreeting = document.getElementById("userGreeting");
const loggedUser = JSON.parse(localStorage.getItem("currentUser"));
if (userGreeting && loggedUser) {
  userGreeting.textContent = `Hi, ${loggedUser.username}`;
} else if (userGreeting) {
  userGreeting.innerHTML = `<a href="login.html">Login</a>`;
}

