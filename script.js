
// =====================================
// AUREVO - THE ART OF EVERYDAY LUXURY
// =====================================

// ===== SETTINGS =====

// Your WhatsApp number in international format.
// 03112464662 becomes 923112464662.
const WHATSAPP_NUMBER = "923112464662";

const DELIVERY_FEE = 200;
const DISCOUNT_PERCENT = 40;

const PAYMENT_METHODS = [
  "Cash on Delivery",
  "JazzCash",
  "Easypaisa",
  "Bank Transfer"
];

// ===== PRODUCT LIST =====
// Prices below are sample original prices.
// Change them to your actual product prices before advertising.

const rawProducts = [
  // CHAINS
  ["Everyday Chain 01", "chain", 1200, "ch1.jpg", "A clean everyday look."],
  ["Everyday Chain 02", "chain", 1400, "ch2.jpg", "A stylish addition to your collection."],
  ["Everyday Chain 03", "chain", 1600, "ch3.jpg", "A modern statement piece."],

  // RINGS
  ["AUREVO Ring 01", "ring", 1000, "ring1.jpg", "Elegant everyday ring."],
  ["AUREVO Ring 02", "ring", 1200, "ring2.jpg", "A beautiful finishing touch."],
  ["AUREVO Ring 03", "ring", 1400, "ring3.jpg", "Minimal and stylish."],
  ["AUREVO Ring 04", "ring", 1100, "ring4.jpg", "Designed for everyday elegance."],
  ["AUREVO Ring 05", "ring", 1300, "ring5.jpg", "A timeless accessory."],
  ["AUREVO Ring 06", "ring", 1500, "ring6.jpg", "A touch of luxury."],
  ["AUREVO Ring 07", "ring", 1600, "ring7.jpg", "Complete your look."],

  // BRACELETS
  ["AUREVO Bracelet 01", "bracelet", 1100, "brace1.jpg", "A subtle finishing touch."],
  ["AUREVO Bracelet 02", "bracelet", 1200, "brace2.jpg", "Simple and elegant."],
  ["AUREVO Bracelet 03", "bracelet", 1300, "brace3.jpg", "A stylish everyday accessory."],
  ["AUREVO Bracelet 04", "bracelet", 1400, "brace4.jpg", "Designed to stand out."],
  ["AUREVO Bracelet 05", "bracelet", 1500, "brace5.jpg", "A beautiful addition."],
  ["AUREVO Bracelet 06", "bracelet", 1200, "brace6.jpg", "Modern and versatile."],
  ["AUREVO Bracelet 07", "bracelet", 1350, "brace7.jpg", "A little everyday luxury."],
  ["AUREVO Bracelet 08", "bracelet", 1450, "brace8.jpg", "A refined finishing touch."],
  ["AUREVO Bracelet 09", "bracelet", 1600, "brace9.jpg", "Made to complement your style."],

  // JEWELLERY SETS
  ["AUREVO Set 01", "set", 2500, "set1.jpg", "Elegant jewellery set."],
  ["AUREVO Set 02", "set", 2800, "set2.png", "A beautiful matching set."],
  ["AUREVO Set 03", "set", 2200, "set.jpg", "Designed for everyday elegance."],
  ["AUREVO Set 04", "set", 2900, "set4.jpg", "A stylish jewellery combination."],
  ["AUREVO Set 05", "set", 3000, "set5.jpg", "A perfect addition to your collection."],
  ["AUREVO Set 06", "set", 2600, "set6.jpg", "A beautiful statement set."],
  ["AUREVO Set 07", "set", 2700, "set7.jpg", "A touch of everyday luxury."],
  ["AUREVO Set 09", "set", 3200, "set9.jpg", "A special AUREVO collection set."],

  // EARRINGS
  ["AUREVO Earrings 01", "earring", 1000, "ear1.jpg", "Elegant everyday earrings."],
  ["AUREVO Earrings 02", "earring", 1100, "ear2.jpg", "A beautiful finishing touch."],
  ["AUREVO Earrings 03", "earring", 1200, "ear3.jpg", "Minimal and stylish."],
  ["AUREVO Earrings 04", "earring", 1300, "ear4.jpg", "A statement for every occasion."],
  ["AUREVO Earrings 05", "earring", 1100, "ear5.jpg", "Simple and elegant."],
  ["AUREVO Earrings 06", "earring", 1400, "ear6.jpg", "A touch of everyday luxury."],
  ["AUREVO Earrings 07", "earring", 1250, "ear7.jpg", "Designed to complete your look."]
];

// ===== CALCULATE DISCOUNTED PRICES =====

const products = rawProducts.map(
  ([name, type, originalPrice, image, description]) => ({
    name,
    type,
    originalPrice,
    discount: DISCOUNT_PERCENT,
    price: Math.round(originalPrice * (1 - DISCOUNT_PERCENT / 100)),
    image,
    description
  })
);

// ===== CATEGORIES =====

const FILTERS = {
  all: "All",
  chain: "Chains",
  ring: "Rings",
  bracelet: "Bracelets",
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
  overflow-y: auto;
  color: #222;
  background: #fff;
  border: 1px solid #b99a58;
  border-radius: 12px;
  padding: 22px;
}

#checkout::backdrop {
  background: rgba(0,0,0,0.65);
}

#checkout input,
#checkout select,
#checkout textarea {
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 10px;
  border-radius: 5px;
}

#checkout textarea {
  min-height: 75px;
}

#checkout button {
  cursor: pointer;
  border-radius: 5px;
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
  padding: 22px;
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

.aurevo-offer {
  text-align: center;
  margin: 20px auto;
  padding: 12px;
  background: #b99a58;
  color: #171717;
  font-weight: bold;
  letter-spacing: 1px;
}

.original-price {
  text-decoration: line-through;
  color: #888;
  margin-right: 7px;
}

.discount-price {
  color: #a22;
  font-weight: bold;
}

.discount-label {
  display: inline-block;
  background: #a22;
  color: white;
  padding: 4px 8px;
  font-size: 12px;
  margin: 5px 0;
}

.saving-text {
  color: #237b43;
  font-size: 13px;
  font-weight: bold;
}

.checkout-heading {
  margin-bottom: 12px;
}

.checkout-note {
  font-size: 13px;
  color: #666;
  margin-bottom: 12px;
}

</style>`);

// ===== 40% OFF PROMOTION =====

const offer = document.createElement("div");

offer.className = "aurevo-offer";
offer.textContent =
  "EXCLUSIVE AUREVO OFFER — FLAT 40% OFF ON ALL ITEMS";

// ===== GUARANTEE SECTION =====
// Keep this promotion only if you can honour the stated policy.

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

    <h3 class="checkout-heading">Your Cart & Customer Details</h3>

    <div id="cartItems"></div>

    <p class="checkout-note">
      Please enter your details carefully so we can process your order.
    </p>

    <form id="orderForm">

      <input
        name="customer"
        type="text"
        placeholder="Full name"
        autocomplete="name"
        required
      >

      <input
        name="phone"
        type="tel"
        placeholder="Phone, e.g. 03112464662"
        pattern="03[0-9]{9}"
        title="Enter an 11-digit Pakistani mobile number starting with 03"
        autocomplete="tel"
        required
      >

      <input
        name="email"
        type="email"
        placeholder="Email address (optional)"
        autocomplete="email"
      >

      <input
        name="city"
        type="text"
        placeholder="City"
        autocomplete="address-level2"
        required
      >

      <textarea
        name="address"
        placeholder="Complete delivery address: House, street, area, landmark"
        autocomplete="street-address"
        required
      ></textarea>

      <input
        name="note"
        type="text"
        placeholder="Ring size or other note (optional)"
      >

      <select name="payment" required>
        ${PAYMENT_METHODS.map(
          (m) => `<option value="${m}">${m}</option>`
        ).join("")}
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
          <button type="button" aria-label="Remove one">−</button>
          <button type="button" aria-label="Add one">+</button>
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
        Subtotal: ${rs(subtotal())}
        <br>
        Delivery: ${rs(DELIVERY_FEE)}
        <br>
        <strong>Total: ${rs(subtotal() + DELIVERY_FEE)}</strong>
      </p>
    `);

  }
}

// ===== SEARCH =====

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

        <span class="discount-label">
          ${p.discount}% OFF
        </span>

        <h3>${p.name}</h3>

        <p>${p.description}</p>

        <div class="product-pricing">
          <span class="original-price">
            ${rs(p.originalPrice)}
          </span>

          <span class="discount-price">
            ${rs(p.price)}
          </span>
        </div>

        <p class="saving-text">
          You save ${rs(p.originalPrice - p.price)}
        </p>

        <div class="product-bottom">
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

// ===== CATEGORY BUTTONS =====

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

// ===== SEARCH FUNCTION =====

search.oninput = showProducts;

// ===== ADD PROMOTION AND FILTERS =====

grid.before(tools);
tools.before(guarantee);
guarantee.before(offer);

// ===== CHECKOUT BUTTONS =====

document.getElementById("cartButton").onclick = () => {
  showCart();
  dialog.showModal();
};

document.getElementById("close").onclick = () =>
  dialog.close();

// ===== WHATSAPP ORDER SUBMISSION =====

document.getElementById("orderForm").onsubmit = (event) => {

  event.preventDefault();

  if (!chosen().length) {
    alert("Your cart is empty. Please add a product first.");
    return;
  }

  const f = new FormData(event.target);

  // Get customer information.
  const customerName = f.get("customer");
  const customerPhone = f.get("phone");
  const customerEmail = f.get("email") || "Not provided";
  const customerCity = f.get("city");
  const customerAddress = f.get("address");
  const customerNote = f.get("note") || "None";
  const paymentMethod = f.get("payment");

  // Prepare product details.
  const items = chosen()
    .map((p) =>
      `${p.name} x ${cart[p.name]}
Original price: ${rs(p.originalPrice)}
Discount: ${p.discount}%
Sale price: ${rs(p.price)}
Line total: ${rs(p.price * cart[p.name])}`
    )
    .join("\n\n");

  // Create complete order message.
  const message = `NEW AUREVO ORDER
----------------------------

CUSTOMER DETAILS

Name: ${customerName}
Phone: ${customerPhone}
Email: ${customerEmail}
City: ${customerCity}
Delivery Address: ${customerAddress}

----------------------------

ORDER DETAILS

${items}

----------------------------

PAYMENT DETAILS

Subtotal: ${rs(subtotal())}
Delivery Fee: ${rs(DELIVERY_FEE)}
Total Amount: ${rs(subtotal() + DELIVERY_FEE)}
Payment Method: ${paymentMethod}

Additional Note: ${customerNote}

----------------------------
Thank you for choosing AUREVO!
The Art of Everyday Luxury.`;

  // Open WhatsApp with the complete order message.
  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");

};

// ===== INITIALIZE WEBSITE =====

showProducts();
showCart();

// ===== CONTACT BUTTON =====

document.getElementById("contactButton").href =
  `https://wa.me/${WHATSAPP_NUMBER}`;

// ===== CURRENT YEAR =====

document.getElementById("year").textContent =
  new Date().getFullYear();

// ===== MOBILE NAVIGATION =====

document.getElementById("menuToggle").onclick = () =>
  document.getElementById("navLinks").classList.toggle("open");

document.querySelectorAll("#navLinks a").forEach((a) => {
  a.onclick = () =>
    document.getElementById("navLinks").classList.remove("open");
});
