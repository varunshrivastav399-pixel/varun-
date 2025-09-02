let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add product to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(${product.name} कार्ट में जोड़ दिया गया!);
}

// Render cart items
function renderCart() {
  const container = document.getElementById("cart-items");
  if (!container) return;
  container.innerHTML = "";
  cart.forEach(item => {
    const div = document.createElement("div");
    div.innerHTML = <p>${item.name} x ${item.qty} = ₹${item.price * item.qty}</p>;
    container.appendChild(div);
  });
}

// Event listeners
window.addEventListener("DOMContentLoaded", () => {
  renderCart();

  // WhatsApp order button
  const btn = document.getElementById("send-whatsapp");
  if (btn) {
    btn.addEventListener("click", () => {
      if (cart.length === 0) {
        alert("कार्ट खाली है!");
        return;
      }

      // Ask company details before sending
      let company = prompt("कृपया अपनी कंपनी का नाम दर्ज करें:");
      if (!company) company = "Freeda and Co.";
      let gst = prompt("कृपया अपनी कंपनी का GST नंबर दर्ज करें (यदि लागू हो):");
      if (!gst) gst = "N/A";

      // Prepare WhatsApp message
      let msg = नई ऑर्डर:%0aकंपनी: ${company}%0aGST: ${gst}%0a;
      cart.forEach(i => {
        msg += ${i.name} x ${i.qty} = ₹${i.price * i.qty}%0a;
      });

      // Open WhatsApp
      const url = https://wa.me/918707669681?text=${msg};
      window.open(url, "_blank");
    });
  }

  // Contact form WhatsApp
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const phone = document.getElementById("phone").value;
      const message = document.getElementById("message").value;
      const text = संपर्क पूछताछ:%0aनाम: ${name}%0aईमेल: ${email}%0aफ़ोन: ${phone}%0aसंदेश: ${message};
      window.open(https://wa.me/918707669681?text=${text}, "_blank");
    });
  }
});