
// ===== AUREVO SETTINGS =====
const WHATSAPP_NUMBER = "PASTE_YOUR_EXISTING_NUMBER_HERE";
const DELIVERY_FEE = 200;

const PAYMENT_METHODS = [
  "Cash on Delivery",
  "JazzCash",
  "Easypaisa",
  "Bank Transfer"
];

// ===== PRODUCT IMAGES =====
const IMG = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=85`;

const CHAIN = IMG("1611591437281-460bfbe1220a");
const RING = IMG("1605100804763-247f67b3557e");
const BRACELET = IMG("1573408301185-9146fe634ad0");
const PENDANT = IMG("1599643478518-a784e5dc4c8f");

// ===== ALL AUREVO PRODUCTS =====
// name, type, price, image, description

const products = [

  // CHAINS
  ["The Everyday Chain", "chain", 1199, CHAIN, "A clean everyday look."],
  ["Slim Link Chain", "chain", 999, CHAIN, "Light and easy to layer."],
  ["Bold Curb Chain", "chain", 1499, CHAIN, "A stronger statement piece."],

  // RINGS
  ["Classic Ring", "ring", 799, RING, "Made to complement your style."],
  ["New Golden Ring", "ring", 999, "b3f7ef2693c6193d575b77e7e461e889.jpg", "Elegant ring from AUREVO."],
  ["Minimal Band", "ring", 699, RING, "Simple and comfortable."],
  ["Stone Accent Ring", "ring", 999, RING, "A little sparkle."],

  // BRACELETS
  ["Sculpted Bracelet", "bracelet", 899, BRACELET, "A subtle finishing touch."],
  ["Charm Bracelet", "bracelet", 949, BRACELET, "Small charms, soft style."],

  // PENDANTS
  ["Golden Hour Pendant", "pendant", 1299, PENDANT, "Minimal detail."],
  ["Bar Pendant", "pendant", 1099, PENDANT, "Clean lines."],

  // SETS
  ["AUREVO Set 01", "set", 1999, "set1.jpg", "Elegant jewellery set."],
  ["AUREVO Set 02", "set", 2199, "set2.png", "A beautiful matching set."],
  ["AUREVO Set 03", "set", 1899, "set3.pg", "Designed for everyday elegance."],
  ["AUREVO Set 04", "set", 2299, "set4.jpg", "A stylish jewellery combination."],
  ["AUREVO Set 05", "set", 2499, "set5.jpg", "A perfect addition to your collection."],
  ["Gift Set", "set", 1999, PENDANT, "Ready to gift."],
  ["Chain and Ring Set", "set", 1799, CHAIN, "An easy matching pair."],

  // EARRINGS - YOUR SEVEN NEW IMAGES
  ["AUREVO Earrings 01", "earring", 799, "ear1.jpg", "Elegant everyday earrings."],
  ["AUREVO Earrings 02", "earring", 899, "ear2.jpg", "A beautiful finishing touch."],
  ["AUREVO Earrings 03", "earring", 999, "ear3.jpg", "Minimal and stylish."],
  ["AUREVO Earrings 04", "earring", 1099, "ear4.jpg", "A statement for every occasion."],
  ["AUREVO Earrings 05", "earring", 899, "ear5.jpg", "Simple and elegant."],
  ["AUREVO Earrings 06", "earring", 1199, "ear6.jpg", "A touch of everyday luxury."],
  ["AUREVO Earrings 07", "earring", 999, "ear7.jpg", "Designed to complete your look."]

].map(([name, type, price, image, description]) => ({
  name,
  type,
  price,
  image,
  description
}));

// ===== CATEGORY FILTERS =====

const FILTERS = {
  all: "All",
  chain: "Chains",
  ring: "Rings",
  bracelet: "Bracelets",
  pendant: "Pendants",
  set: "Sets",
  earring: "Earrings"
};

const grid = document.getElementById("productGrid");

const rs = (n) => `Rs. ${n.toLocaleString("en-PK")}`;

// ===== CART STORAGE =====

let cart = {};

try {
  cart = JSON.parse(localStorage.getItem("aurevoCart")) || {};
} catch {
  cart = {};
}

let activeType = "all";

// ===== WEBSITE STYLING =====

document.head.insertAdjacentHTML("beforeend", `<style>

  .tools {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: center;
    margin: 25px 0;
  }

  .tools button,
  .tools input,
  .add,
  #checkout button,
  #checkout input,
  #checkout select,
  #checkout textarea,
  #cartButton {
    font: inherit;
    padding: 10px 14px;
    border: 1px solid #222;
    background: #fff;
    color: #222;
  }

  .tools button {
    cursor: pointer;
    border-radius: 25px;
  }

  .tools button[aria-pressed="true"],
  #cartButton,
  #send {
    background: #222 !important;
    color: #fff !important;
  }

  .tools button:hover,
  .add:hover {
    opacity: 0.75;
  }

  .add {
    cursor: pointer;
  }

  #cartButton {
    position: fixed;
    right: 16px;
    bottom: 16px;
    z-index: 50;
    cursor: pointer;
  }

  #checkout {
    width: min(420px, 90vw);
    max-height: 85vh;
    color: #222;
    background: #fff;
  }

  #checkout input,
  #checkout select,
  #checkout textarea {
    width: 100%;
    box-sizing: border-box;
    margin-bottom: 8px;
  }

  .row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
  }

  .aurevo-guarantee {
    max-width: 1000px;
    margin: 25px auto;
    padding: 20px;
    text-align: center;
    background: #171717;
    color: #d8bd82;
    border: 1px solid #b99a58;
    border-radius: 8px;
  }

  .aurevo-guarantee h3 {
    margin: 0 0 8px;
    letter-spacing: 1px;
  }

  .aurevo-guarantee p {
    margin: 5px 0;
    color: #eee;
    font-size: 14px;
  }

</style>`);

// ===== 7-DAY MONEY BACK GUARANTEE =====

const guarantee = document.createElement("section");

guarantee.className = "aurevo-guarantee";

guarantee.innerHTML = `
  <h3>7-DAY MONEY-BACK GUARANTEE</h3>
  <p>Shop with confidence at AUREVO.</p>
  <p>Contact us within 7 days of receiving your order to request a refund.</p>
  <p>Terms and eligibility conditions apply.</p>
`;

// ===== CART AND CHECKOUT =====

document.body.insertAdjacentHTML("beforeend", `

  <button id="cartButton" type="button"></button>

  <dialog id="checkout">

    <h3>Your Cart</h3>

    <div id="cartItems"></div>

    <form id="orderForm">

      <input name="customer" placeholder="Full name" required>

      <input
        name="phone"
        type="tel"
        placeholder="Phone, e.g. 03001234567"
        pattern="03[0-9]{9}"
        required
      >

      <input name="city" placeholder="City" required>

      <textarea
        name="address"
        placeholder="House, street, area, landmark"
        required
      ></textarea>

      <input name="note" placeholder="Ring size or other note (optional)">

      <select name="payment">
        ${PAYMENT_METHODS.map((m) => `<option>${m}</option>`).join("")}
      </select>

      <button id="send" type="submit">
        Send order on WhatsApp
      </button>

    </form>

    <button id="close" type="button">
      Continue shopping
    </button>

  </dialog>
`);

const dialog = document.getElementById("checkout");

// ===== CART FUNCTIONS =====

const chosen = () =>
  products.filter((p) => cart[p.name] > 0);

const subtotal = () =>
  chosen().reduce(
    (sum, p) => sum + p.price * cart[p.name],
    0
  );

function changeQuantity(name, amount) {

  cart[name] = Math.max(
    0,
    (cart[name] || 0) + amount
  );

  try {
    localStorage.setItem("aurevoCart", JSON.stringify(cart));
  } catch {}

  showCart();
}

// ===== DISPLAY CART =====

function showCart() {

  const count = chosen().reduce(
    (sum, p) => sum + cart[p.name],
    0
  );

  document.getElementById("cartButton").textContent =
    `Cart (${count})`;

  const box = document.getElementById("cartItems");

  box.innerHTML = count
    ? ""
    : "<p>Your cart is empty.</p>";

  chosen().forEach((p) => {

    box.insertAdjacentHTML("beforeend", `
      <div class="row">
        <span>${p.name} × ${cart[p.name]}</span>
        <span>
          <button type="button">−</button>
          <button type="button">+</button>
        </span>
      </div>
    `);

    const [minus, plus] =
      box.lastElementChild.querySelectorAll("button");

    minus.onclick = () => changeQuantity(p.name, -1);
    plus.onclick = () => changeQuantity(p.name, 1);

  });

  if (count) {

    box.insertAdjacentHTML("beforeend", `
      <p>
        Delivery: ${rs(DELIVERY_FEE)}
        <br>
        <strong>Total: ${rs(subtotal() + DELIVERY_FEE)}</strong>
      </p>
    `);

  }
}

// ===== SEARCH AND CATEGORY FILTERS =====

const tools = document.createElement("div");

tools.className = "tools";

tools.innerHTML = `
  <input
    type="search"
    placeholder="Search products"
    aria-label="Search products"
  >
`;

const search = tools.querySelector("input");

// ===== DISPLAY PRODUCTS =====

function showProducts() {

  const word = search.value.toLowerCase();

  const list = products.filter((p) =>
    (activeType === "all" || p.type === activeType) &&
    p.name.toLowerCase().includes(word)
  );

  grid.innerHTML = list.length
    ? ""
    : "<p>No items found.</p>";

  list.forEach((p) => {

    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        <img
          src="${p.image}"
          alt="${p.name}"
          loading="lazy"
        >
      </div>

      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.description}</p>

        <div class="product-bottom">
          <span class="price">${rs(p.price)}</span>

          <button type="button" class="add">
            Add to cart
          </button>
        </div>
      </div>
    `;

    card.querySelector(".add").onclick = () =>
      changeQuantity(p.name, 1);

    grid.appendChild(card);

  });
}

// ===== CREATE CATEGORY BUTTONS =====

Object.entries(FILTERS).forEach(([type, label]) => {

  const button = document.createElement("button");

  button.type = "button";
  button.textContent = label;

  button.setAttribute(
    "aria-pressed",
    type === "all"
  );

  button.onclick = () => {

    activeType = type;

    tools.querySelectorAll("button").forEach((b) => {
      b.setAttribute("aria-pressed", b === button);
    });

    showProducts();

  };

  tools.appendChild(button);

});

// ===== SEARCH =====

search.oninput = showProducts;

// Place filters and guarantee above products
grid.before(tools);
tools.before(guarantee);

// ===== CHECKOUT =====

document.getElementById("cartButton").onclick = () =>
  dialog.showModal();

document.getElementById("close").onclick = () =>
  dialog.close();

// ===== WHATSAPP ORDER =====

document.getElementById("orderForm").onsubmit = (event) => {

  event.preventDefault();

  if (!chosen().length) {
    return alert("Your cart is empty.");
  }

  const f = new FormData(event.target);

  const items = chosen()
    .map((p) =>
      `${p.name} x ${cart[p.name]} = ${rs(p.price * cart[p.name])}`
    )
    .join("\n");

  const message = `New AUREVO order

${items}

Delivery: ${rs(DELIVERY_FEE)}
Total: ${rs(subtotal() + DELIVERY_FEE)}

Name: ${f.get("customer")}
Phone: ${f.get("phone")}
City: ${f.get("city")}
Address: ${f.get("address")}
Note: ${f.get("note")}
Payment: ${f.get("payment")}`;

  window.location.href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

};

// ===== INITIALIZE WEBSITE =====

showProducts();
showCart();

document.getElementById("contactButton").href =
  `https://wa.me/${WHATSAPP_NUMBER}`;

document.getElementById("year").textContent =
  new Date().getFullYear();

document.getElementById("menuToggle").onclick = () =>
  document.getElementById("navLinks").classList.toggle("open");

document.querySelectorAll("#navLinks a").forEach((a) => {
  a.onclick = () =>
    document.getElementById("navLinks").classList.remove("open");
});
