const grid = document.getElementById("productsGrid");
const buttons = document.querySelectorAll(".filter-buttons button");

let allProducts = [];

fetch("http://localhost:5000/api/products")
  .then(res => res.json())
  .then(data => {
    allProducts = data;
    renderProducts(allProducts);
  });

function renderProducts(products) {
  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-image">
        <img src="${p.image || 'images/placeholder.jpg'}" alt="${p.name || 'Product'}">
        <span class="badge">FEATURED</span>
      </div>

      <div class="product-info">
        <h3>${p.name || 'Handmade Jewellery'}</h3>
        <p class="price">₹${p.price}</p>
        <button>Add to Cart</button>
      </div>
    </div>
  `).join("");
}


buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;
    if (category === "all") {
      renderProducts(allProducts);
    } else {
      renderProducts(allProducts.filter(p => p.category === category));
    }
  });
});
