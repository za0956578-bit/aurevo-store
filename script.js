// AUREVO store settings
const WHATSAPP_NUMBER = "923112464662";

// Payment choices shown to customers. Remove any you don't accept.
const PAYMENT_METHODS = ["Cash on Delivery", "JazzCash", "Easypaisa", "Bank Transfer"];

const IMG = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=85`;
const CHAIN = IMG("1611591437281-460bfbe1220a");
const RING = IMG("1605100804763-247f67b3557e");
const BRACELET = IMG("1573408301185-9146fe634ad0");
const PENDANT = IMG("1599643478518-a784e5dc4c8f");

// type: "chain", "ring", "bracelet", "pendant" or "set"
// rating (1 to 5) and reviews: fill in ONLY from real customer feedback
const products = [
  // Chains
  { name: "The Everyday Chain", type: "chain", category: "MEN'S EDIT", price: "Rs. 1,199",
    description: "A clean, versatile everyday look.", image: CHAIN, rating: 0, reviews: 0 },
  { name: "Slim Link Chain", type: "chain", category: "UNISEX EDIT", price: "Rs. 999",
    description: "Light and easy to layer.", image: CHAIN, rating: 0, reviews: 0 },
  { name: "Bold Curb Chain", type: "chain", category: "MEN'S EDIT", price: "Rs. 1,499",
    description: "A stronger statement piece.", image: CHAIN, rating: 0, reviews: 0 },

  // Rings
  { name: "Classic Ring", type: "ring", category: "UNISEX EDIT", price: "Rs. 799",
    description: "Made to complement your style.", image: RING, rating: 0, reviews: 0 },
  { name: "Minimal Band", type: "ring", category: "MEN'S EDIT", price: "Rs. 699",
    description: "Simple and comfortable.", image: RING, rating: 0, reviews: 0 },
  { name: "Stone Accent Ring", type: "ring", category: "WOMEN'S EDIT", price: "Rs. 999",
    description: "A little sparkle for any day.", image: RING, rating: 0, reviews: 0 },

  // Bracelets
  { name: "Sculpted Bracelet", type: "bracelet", category: "UNISEX EDIT", price: "Rs. 899",
    description: "A subtle finishing touch.", image: BRACELET, rating: 0, reviews: 0 },
  { name: "Delicate Charm Bracelet", type: "bracelet", category: "WOMEN'S EDIT", price: "Rs. 949",
    description: "Small charms, soft style.", image: BRACELET, rating: 0, reviews: 0 },

  // Pendants
  { name: "Golden Hour Pendant", type: "pendant", category: "WOMEN'S EDIT", price: "Rs. 1,299",
    description: "Minimal detail, effortless style.", image: PENDANT, rating: 0, reviews: 0 },
  { name: "Bar Pendant", type: "pendant", category: "UNISEX EDIT", price: "Rs. 1,099",
    description: "Clean lines, modern look.", image: PENDANT, rating: 0, reviews: 0 },

  // Sets
  { name: "Gift Set", type: "set", category: "WOMEN'S EDIT", price: "Rs. 1,999",
    description: "Matching pieces, ready to gift.", image: PENDANT, rating: 0, reviews: 0 },
  { name: "Chain and Ring Set", type: "set", category: "MEN'S EDIT", price: "Rs. 1,799",
    description: "An easy matching pair.", image: CHAIN, rating: 0, reviews: 0 }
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
