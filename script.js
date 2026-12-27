
// AUREVO starter store settings
// Keep your existing WhatsApp number here.
const WHATSAPP_NUMBER = "PASTE_YOUR_EXISTING_NUMBER_HERE";

// All AUREVO products
const products = [
  {
    name: "chain hae jee",
    category: "MEN'S EDIT",
    type: "CHAINS",
    price: "Rs. 1,199",
    description: "A clean, versatile everyday look.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Sculpted Bracelet",
    category: "UNISEX EDIT",
    type: "BRACELETS",
    price: "Rs. 899",
    description: "A subtle finishing touch.",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Golden Hour Pendant",
    category: "WOMEN'S EDIT",
    type: "NECKLACES",
    price: "Rs. 1,299",
    description: "Minimal detail, effortless style.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Classic Ring",
    category: "UNISEX EDIT",
    type: "RINGS",
    price: "Rs. 799",
    description: "Made to complement your style.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "The Everyday Chain",
    category: "MEN'S EDIT",
    type: "CHAINS",
    price: "Rs. 1,199",
    description: "A clean, versatile everyday look.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Sculpted Bracelet",
    category: "UNISEX EDIT",
    type: "BRACELETS",
    price: "Rs. 899",
    description: "A subtle finishing touch.",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Golden Hour Pendant",
    category: "WOMEN'S EDIT",
    type: "NECKLACES",
    price: "Rs. 1,299",
    description: "Minimal detail, effortless style.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Classic Ring",
    category: "UNISEX EDIT",
    type: "RINGS",
    price: "Rs. 799",
    description: "Made to complement your style.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=85"
  }

  // Add new products here.
];

// Find the product display area
const grid = document.getElementById("productGrid");

// Category sections
const categories = [
  "SETS",
  "RINGS",
  "BRACELETS",
  "CHAINS",
  "NECKLACES",
  "EARRINGS"
];

// Display products category by category
categories.forEach((type) => {

  // Get products belonging to this category
  const categoryProducts = products.filter(
    product => product.type === type
  );

  // Do not show empty categories
  if (categoryProducts.length === 0) return;

  // Create category heading
  const heading = document.createElement("h2");
  heading.textContent = type;
  heading.className = "category-heading";
  heading.style.gridColumn = "1 / -1";
  heading.style.width = "100%";

  grid.appendChild(heading);

  // Display products in this category
  categoryProducts.forEach((product) => {

    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>

      <div class="product-info">
        <p>${product.category}</p>
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-bottom">
          <span class="price">${product.price}</span>
          <a class="order-link"
             href="${makeWhatsAppLink(product)}"
             target="_blank"
             rel="noopener">ORDER ↗</a>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

});

// WhatsApp ordering function
function makeWhatsAppLink(product) {
  const message = encodeURIComponent(
    `Hello AUREVO! I am interested in ${product.name} (${product.price}). Is it available?`
  );

  if (WHATSAPP_NUMBER.includes("X")) {
    return `https://wa.me/?text=${message}`;
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

// Contact button
document.getElementById("contactButton").href =
  WHATSAPP_NUMBER.includes("X")
    ? "https://wa.me/"
    : `https://wa.me/${WHATSAPP_NUMBER}`;

// Current year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Mobile navigation
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  });
});
