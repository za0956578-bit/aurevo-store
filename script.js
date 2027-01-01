// ===== YOUR SETTINGS =====
const WHATSAPP_NUMBER = "923112464662";
const DELIVERY_FEE = 200; // change to your real charge
const PAYMENT_METHODS = ["Cash on Delivery", "JazzCash", "Easypaisa", "Bank Transfer"];

const IMG = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=85`;
const CHAIN = IMG("1611591437281-460bfbe1220a"), RING = IMG("1605100804763-247f67b3557e");
const BRACELET = IMG("1573408301185-9146fe634ad0"), PENDANT = IMG("1599643478518-a784e5dc4c8f");

// name, type, price, photo, description
const products = [
  ["The Everyday Chain", "chain", 1199, CHAIN, "A clean everyday look."],
  ["Slim Link Chain", "chain", 999, CHAIN, "Light and easy to layer."],
  ["Bold Curb Chain", "chain", 1499, CHAIN, "A stronger statement piece."],
  ["Classic Ring", "ring", 799, RING, "Made to complement your style."],
  ["Minimal Band", "ring", 699, RING, "Simple and comfortable."],
  ["Stone Accent Ring", "ring", 999, RING, "A little sparkle."],
  ["Sculpted Bracelet", "bracelet", 899, BRACELET, "A subtle finishing touch."],
  ["Charm Bracelet", "bracelet", 949, BRACELET, "Small charms, soft style."],
  ["Golden Hour Pendant", "pendant", 1299, PENDANT, "Minimal detail."],
  ["Bar Pendant", "pendant", 1099, PENDANT, "Clean lines."],
  ["Gift Set", "set", 1999, PENDANT, "Ready to gift."],
  ["Chain and Ring Set", "set", 1799, CHAIN, "An easy matching pair."]
].map(([name, type, price, image, description]) => ({ name, type, price, image, description }));

const FILTERS = { all: "All", chain: "Chains", ring: "Rings", bracelet: "Bracelets", pendant: "Pendants", set: "Sets" };
const grid = document.getElementById("productGrid");
const rs = (n) => `Rs. ${n.toLocaleString("en-PK")}`;

let cart = {};
try { cart = JSON.parse(localStorage.getItem("aurevoCart")) || {}; } catch {}
let activeType = "all";

document.head.insertAdjacentHTML("beforeend", `<style>
  .tools { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-bottom:24px; }
  .tools button, .tools input, .add, #checkout button, #checkout input, #checkout select, #checkout textarea, #cartButton {
    font:inherit; padding:8px 14px; border:1px solid #222; background:#fff; color:#222; }
  .tools button[aria-pressed="true"], #cartButton, #send { background:#222 !important; color:#fff !important; }
  #cartButton { position:fixed; right:16px; bottom:16px; z-index:50; }
  #checkout { width:min(420px, 90vw); max-height:85vh; color:#222; background:#fff; }
  #checkout input, #checkout select, #checkout textarea { width:100%; box-sizing:border-box; margin-bottom:8px; }
  .row { display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; }
</style>`);

document.body.insertAdjacentHTML("beforeend", `
  <button id="cartButton" type="button"></button>
  <dialog id="checkout">
    <h3>Your cart</h3>
    <div id="cartItems"></div>
    <form id="orderForm">
      <input name="customer" placeholder="Full name" required>
      <input name="phone" type="tel" placeholder="Phone, e.g. 03001234567" pattern="03[0-9]{9}" required>
      <input name="city" placeholder="City" required>
      <textarea name="address" placeholder="House, street, area, landmark" required></textarea>
      <input name="note" placeholder="Ring size or other note (optional)">
      <select name="payment">${PAYMENT_METHODS.map((m) => `<option>${m}</option>`).join("")}</select>
      <button id="send">Send order on WhatsApp</button>
    </form>
    <button id="close" type="button">Continue shopping</button>
  </dialog>`);

const dialog = document.getElementById("checkout");
const chosen = () => products.filter((p) => cart[p.name] > 0);
const subtotal = () => chosen().reduce((sum, p) => sum + p.price * cart[p.name], 0);

function changeQuantity(name, amount) {
  cart[name] = Math.max(0, (cart[name] || 0) + amount);
  try { localStorage.setItem("aurevoCart", JSON.stringify(cart)); } catch {}
  showCart();
}

function showCart() {
  const count = chosen().reduce((sum, p) => sum + cart[p.name], 0);
  document.getElementById("cartButton").textContent = `Cart (${count})`;
  const box = document.getElementById("cartItems");
  box.innerHTML = count ? "" : "<p>Your cart is empty.</p>";
  chosen().forEach((p) => {
    box.insertAdjacentHTML("beforeend", `<div class="row"><span>${p.name} × ${cart[p.name]}</span>
      <span><button type="button">−</button> <button type="button">+</button></span></div>`);
    const [minus, plus] = box.lastElementChild.querySelectorAll("button");
    minus.onclick = () => changeQuantity(p.name, -1);
    plus.onclick = () => changeQuantity(p.name, 1);
  });
  if (count) box.insertAdjacentHTML("beforeend",
    `<p>Delivery: ${rs(DELIVERY_FEE)}<br><strong>Total: ${rs(subtotal() + DELIVERY_FEE)}</strong></p>`);
}

const tools = document.createElement("div");
tools.className = "tools";
tools.innerHTML = `<input type="search" placeholder="Search" aria-label="Search products">`;
const search = tools.querySelector("input");

function showProducts() {
  const word = search.value.toLowerCase();
  const list = products.filter((p) =>
    (activeType === "all" || p.type === activeType) && p.name.toLowerCase().includes(word));
  grid.innerHTML = list.length ? "" : "<p>No items found.</p>";
  list.forEach((p) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
      <div class="product-info">
        <h3>${p.name}</h3><p>${p.description}</p>
        <div class="product-bottom"><span class="price">${rs(p.price)}</span>
        <button type="button" class="add">Add to cart</button></div>
      </div>`;
    card.querySelector(".add").onclick = () => changeQuantity(p.name, 1);
    grid.appendChild(card);
  });
}

Object.entries(FILTERS).forEach(([type, label]) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.setAttribute("aria-pressed", type === "all");
  button.onclick = () => {
    activeType = type;
    tools.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === button));
    showProducts();
  };
  tools.appendChild(button);
});
search.oninput = showProducts;
grid.before(tools);

document.getElementById("cartButton").onclick = () => dialog.showModal();
document.getElementById("close").onclick = () => dialog.close();

document.getElementById("orderForm").onsubmit = (event) => {
  event.preventDefault();
  if (!chosen().length) return alert("Your cart is empty.");
  const f = new FormData(event.target);
  const items = chosen().map((p) => `${p.name} x ${cart[p.name]} = ${rs(p.price * cart[p.name])}`).join("\n");
  const message = `New AUREVO order\n\n${items}\nDelivery: ${rs(DELIVERY_FEE)}\nTotal: ${rs(subtotal() + DELIVERY_FEE)}\n\nName: ${f.get("customer")}\nPhone: ${f.get("phone")}\nCity: ${f.get("city")}\nAddress: ${f.get("address")}\nNote: ${f.get("note")}\nPayment: ${f.get("payment")}`;
  window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

showProducts();
showCart();

document.getElementById("contactButton").href = `https://wa.me/${WHATSAPP_NUMBER}`;
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("menuToggle").onclick = () => document.getElementById("navLinks").classList.toggle("open");
document.querySelectorAll("#navLinks a").forEach((a) => {
  a.onclick = () => document.getElementById("navLinks").classList.remove("open");
});
