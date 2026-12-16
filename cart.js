function getCart() {
  const saved = localStorage.getItem("cart");
  if (saved == null) {
    return [];
  }
  return JSON.parse(saved);
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
  const cart = getCart();
  const box = document.getElementById("cartItems");
  let html = "";
  let total = 0;
  let count = 0;

  for (const item of cart) {
    const product = products.find(p => p.id === item.id);
    if (!product) continue;

    const price = Number(product.price.replace("$", "").replace(",", ""));

    html += `
      <article class="cart-item">
        <img src="${product.image}" alt="${product.title}">
        <div class="cart-item-info">
          <div class="cart-item-row">
            <h3 class="cart-item-name">${product.title}</h3>
            <span class="cart-item-price">${product.price}</span>
          </div>
          <div class="cart-controls">
            <button class="qty-btn" data-action="minus" data-id="${item.id}">-</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" data-action="plus" data-id="${item.id}">+</button>
            <button class="btn btn-outline" data-action="remove" data-id="${item.id}">Remove</button>
          </div>
        </div>
      </article>`;

    total += price * item.qty;
    count += item.qty;
  }

  box.innerHTML = html || "<p>Your cart is empty.</p>";
  document.getElementById("total").textContent = "$" + total.toFixed(2);
  document.querySelector(".cart-badge").textContent = count;
}

renderCart();

document.getElementById("cartItems").addEventListener("click", function (e) {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const id = btn.dataset.id;
  const action = btn.dataset.action;
  let cart = getCart();
  const item = cart.find(i => String(i.id) === id);

  if (action === "plus") {
    item.qty++;
  }
  if (action === "minus" && item.qty > 1) {
    item.qty--;
  }
  if (action === "remove") {
    cart = cart.filter(i => String(i.id) !== id);
  }

  saveCart(cart);
  renderCart();
});

document.getElementById("clearCart").addEventListener("click", function () {
  saveCart([]);
  renderCart();
});

document.getElementById("checkoutForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const message = document.getElementById("checkoutMessage");

  if (getCart().length === 0) {
    message.textContent = "Your cart is empty.";
  } else {
    saveCart([]);
    renderCart();
    this.reset();
    message.textContent = "Thank you! Your order has been placed.";
  }
});
