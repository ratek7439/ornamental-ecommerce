const emptyCart = document.getElementById("emptyCart");
const filledCart = document.getElementById("filledCart");
const cartItemsDiv = document.getElementById("cartItems");
const subtotalEl = document.getElementById("subtotal");
const totalEl = document.getElementById("total");

// Get cart from localStorage
const cart = JSON.parse(localStorage.getItem("cart")) || [];

// SWITCH UI
if (cart.length === 0) {
  emptyCart.style.display = "flex";
  filledCart.style.display = "none";
} else {
  emptyCart.style.display = "none";
  filledCart.style.display = "block";
  renderCart();
}

function renderCart() {
  let total = 0;

  cartItemsDiv.innerHTML = cart.map(item => {
    total += item.price * item.qty;
    return `
      <div class="cart-item">
        <img src="${item.image}">
        <div>
          <h3>${item.name}</h3>
          <p class="price">₹${item.price}</p>
        </div>
      </div>
    `;
  }).join("");

  subtotalEl.textContent = `₹${total}`;
  totalEl.textContent = `₹${total}`;
}
