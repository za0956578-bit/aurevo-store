// AUREVO store settings
const WHATSAPP_NUMBER = "923112464662";

// Payment choices shown to customers. Remove any you don't accept.
const PAYMENT_METHODS = ["Cash on Delivery", "JazzCash", "Easypaisa", "Bank Transfer"];

const IMG = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=85`;

// type: "chain", "ring", "bracelet", "pendant" or "set"
// rating (1 to 5) and reviews: fill in ONLY from real customer feedback
const products = [
  { name: "chain hae jee", type: "chain", category: "MEN'S EDIT", price: "Rs. 1,199",
    description: "A clean, versatile everyday look.", image: IMG("1611591437281-460bfbe1220a"), rating: 0, reviews: 0 },
  { name: "Sculpted Bracelet", type: "bracelet", category: "UNISEX EDIT", price: "Rs. 899",
    description: "A subtle finishing touch.", image: IMG("1573408301185-9146fe634ad0"), rating: 0, reviews: 0 },
  { name: "Golden Hour Pendant", type: "pendant", category: "WOMEN'S EDIT", price: "Rs. 1,299",
    description: "Minimal detail, effortless style.", image: IMG("1599643478518-a784e5dc4c8f"), rating: 0, reviews: 0 },
  { name: "Classic Ring", type: "ring", category: "UNISEX EDIT", price: "Rs. 799",
    description: "Made to complement your style.", image: IMG("1605100804763-247f67b3557e"), rating: 0, reviews: 0 },
  // Example set: change the name, price and photo to your real one
  { name: "Gift Set", type: "set", category: "WOMEN'S EDIT", price: "Rs. 1,999",
    description: "Matching pieces, ready to gift.", image: IMG("1599643478518-a784e5dc4c8f"), rating: 0, reviews: 0 }
];

const FILTERS = { all: "All", chain: "Chains", ring: "Rings", bracelet: "Bracelets", pendant: "Pendants", set: "Sets" };
const grid = document.getElementById("productGrid");

document.head.insertAdjacentHTML("beforeend", `<style>
  .filters { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin: 0 0 24px; }
  .filters button, .pay select { font: inherit; padding: 8px 16px; border: 1px solid currentColor; background: transparent; color: inherit; cursor: pointer; }
  .filters button[aria-pressed="true"] { background: #222; color: #fff; border-color: #222; }
  .pay { display: block; margin: 8px 0; }
  .pay select { width: 100%; }
  .pay option { color: #000; }
</style>`);

function makeWhatsAppLink(product, payment) {
  const message = encodeURIComponent(
    `Hello AUREVO! I want to order ${product.name} (${product.price}).\nPayment: ${payment}\nMy name and address: `
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

function ratingText(p) {
  if (!p.reviews) return "No reviews yet";
  const stars = Math.round(p.rating);
  return `${"★".repeat(stars)}${"☆".repeat(5 - stars)} ${p.rating} (${p.reviews})`;
}

function showProducts(type) {
  grid.innerHTML = "";
  products.filter((p) => type === "all" || p.type === type).forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>
      <div class="product-info">
        <p>${product.category}</p>
        <h3>${product.name}</h3>
        <p>${ratingText(product)}</p>
        <p>${product.description}</p>
        <label class="pay">Payment
          <select>${PAYMENT_METHODS.map((m) => `<option>${m}</option>`).join("")}</select>
        </label>
        <div class="product-bottom">
          <span class="price">${product.price}</span>
          <a class="order-link" target="_blank" rel="noopener">ORDER ↗</a>
        </div>
      </div>`;
    const select = card.querySelector("select");
    const link = card.querySelector(".order-link");
    const update = () => (link.href = makeWhatsAppLink(product, select.value));
    select.addEventListener("change", update);
    update();
    grid.appendChild(card);
  });
}

const filterBar = document.createElement("div");
filterBar.className = "filters";
Object.entries(FILTERS).forEach(([type, label]) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.setAttribute("aria-pressed", type === "all");
  button.addEventListener("click", () => {
    filterBar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === button));
    showProducts(type);
  });
  filterBar.appendChild(button);
});
grid.before(filterBar);
showProducts("all");

document.getElementById("contactButton").href = `https://wa.me/${WHATSAPP_NUMBER}`;
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});
document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open"));
});
