const products = [
  { id: 1, name: "Premium Attar Perfume", price: 250, category: "Perfume", image: "images/placeholder.svg" },
  { id: 2, name: "Sandalwood Incense Sticks", price: 150, category: "Puja", image: "images/placeholder.svg" },
  { id: 3, name: "Rose Water", price: 100, category: "Puja", image: "images/placeholder.svg" },
  { id: 4, name: "Mogra Attar", price: 300, category: "Perfume", image: "images/placeholder.svg" },
  { id: 5, name: "Camphor (Kapoor)", price: 120, category: "Puja", image: "images/placeholder.svg" }
];

window.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("product-list");
  if (list) {
    products.forEach(p => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})" class="btn">कार्ट में जोड़ें</button>
      `;
      list.appendChild(card);
    });
  }
});