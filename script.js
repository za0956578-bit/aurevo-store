// AUREVO starter store settings
// Replace this with your WhatsApp number including country code, without + or spaces.
// Example format for Pakistan: 923001234567
const WHATSAPP_NUMBER = "923112464662";

// These are demo products. Replace names, prices, descriptions and photo URLs
// with your real products before you publish the shop.
const products = [
  { name: "The Everyday Chain", category: "MEN'S EDIT", price: "Rs. 1,199", description: "A clean, versatile everyday look.", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=85" },
  { name: "Sculpted Bracelet", category: "UNISEX EDIT", price: "Rs. 899", description: "A subtle finishing touch.", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=85" },
  { name: "Golden Hour Pendant", category: "WOMEN'S EDIT", price: "Rs. 1,299", description: "Minimal detail, effortless style.", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=85" },
  { name: "Classic Ring", category: "UNISEX EDIT", price: "Rs. 799", description: "Made to complement your style.", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=85" }

  { name: "Midnight Cuban Chain", category: "MEN'S EDIT", price: "Rs. 1,499", description: "Bold links for a confident everyday look.", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=85" },
  { name: "Silver Edge Bracelet", category: "MEN'S EDIT", price: "Rs. 999", description: "A sleek silver finish for modern styling.", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=85" },
  { name: "Golden Aura Necklace", category: "WOMEN'S EDIT", price: "Rs. 1,399", description: "A delicate golden statement piece.", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=85" },
  { name: "Urban Signet Ring", category: "MEN'S EDIT", price: "Rs. 899", description: "A timeless ring with a bold attitude.", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=85" },
  { name: "Golden Link Bracelet", category: "UNISEX EDIT", price: "Rs. 1,199", description: "Classic links with a modern finish.", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=85" },
  { name: "Minimal Heart Pendant", category: "WOMEN'S EDIT", price: "Rs. 1,099", description: "A little detail with a lot of meaning.", image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=700&q=85" },
  { name: "Steel Wave Ring", category: "UNISEX EDIT", price: "Rs. 799", description: "Simple curves with a contemporary edge.", image: "https://images.unsplash.com/photo-1603561596112-db7d5e8e8e85?auto=format&fit=crop&w=700&q=85" },
  { name: "Classic Pearl Drops", category: "WOMEN'S EDIT", price: "Rs. 1,299", description: "Elegant pearl-inspired everyday earrings.", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=85" },
  { name: "Titan Silver Chain", category: "MEN'S EDIT", price: "Rs. 1,399", description: "A clean chain that completes your outfit.", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=85" },
  { name: "Rose Gold Charm", category: "WOMEN'S EDIT", price: "Rs. 999", description: "A soft golden touch for every occasion.", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=85" },
  { name: "Shadow Black Ring", category: "MEN'S EDIT", price: "Rs. 899", description: "Understated black styling with attitude.", image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=700&q=85" },
  { name: "Luna Layered Necklace", category: "WOMEN'S EDIT", price: "Rs. 1,499", description: "Layered elegance for effortless styling.", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=85" },
  { name: "Double Line Bracelet", category: "UNISEX EDIT", price: "Rs. 1,099", description: "Two sleek lines, one timeless look.", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=85" },
  { name: "Golden Twist Ring", category: "WOMEN'S EDIT", price: "Rs. 899", description: "A twisted design made to stand out.", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=85" },
  { name: "Essential Curb Chain", category: "MEN'S EDIT", price: "Rs. 1,599", description: "A bold essential for streetwear outfits.", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=85" },
  { name: "Starlight Earrings", category: "WOMEN'S EDIT", price: "Rs. 1,199", description: "Subtle sparkle for your daily look.", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=85" },
  { name: "Modern Steel Cuff", category: "UNISEX EDIT", price: "Rs. 1,299", description: "A structured cuff with a minimal finish.", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=85" },
  { name: "Ocean Blue Pendant", category: "WOMEN'S EDIT", price: "Rs. 1,399", description: "A pop of colour with a refined silhouette.", image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=700&q=85" },
  { name: "Heritage Band Ring", category: "MEN'S EDIT", price: "Rs. 999", description: "A classic band for timeless styling.", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=85" },
  { name: "Dainty Gold Bracelet", category: "WOMEN'S EDIT", price: "Rs. 1,099", description: "A delicate accessory for every day.", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=85" },
  { name: "Streetline Necklace", category: "UNISEX EDIT", price: "Rs. 1,499", description: "Street-inspired design with a clean finish.", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=85" },
  { name: "Celestial Moon Pendant", category: "WOMEN'S EDIT", price: "Rs. 1,299", description: "A moon-inspired piece for everyday elegance.", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=85" },
  { name: "Classic Rope Chain", category: "MEN'S EDIT", price: "Rs. 1,599", description: "A textured chain with a timeless appeal.", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=85" },
  { name: "Infinity Couple Rings", category: "UNISEX EDIT", price: "Rs. 1,199", description: "Two rings inspired by an endless connection.", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=85" },
  { name: "Golden Bloom Earrings", category: "WOMEN'S EDIT", price: "Rs. 1,399", description: "Floral-inspired details with a golden finish.", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=85" },

];

const grid = document.getElementById("productGrid");

products.forEach((product) => {
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>
    <div class="product-info">
      <p>${product.category}</p>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="product-bottom">
        <span class="price">${product.price}</span>
        <a class="order-link" href="${makeWhatsAppLink(product)}" target="_blank" rel="noopener">ORDER ↗</a>
      </div>
    </div>`;
  grid.appendChild(card);
});

function makeWhatsAppLink(product) {
  const message = encodeURIComponent(`Hello AUREVO! I am interested in ${product.name} (${product.price}). Is it available?`);
  if (WHATSAPP_NUMBER.includes("X")) return `https://wa.me/?text=${message}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

document.getElementById("contactButton").href =
  WHATSAPP_NUMBER.includes("X") ? "https://wa.me/" : `https://wa.me/${WHATSAPP_NUMBER}`;

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});
document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open"));
});
