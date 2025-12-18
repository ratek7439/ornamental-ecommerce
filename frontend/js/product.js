const params = new URLSearchParams(window.location.search);
const category = params.get("category");

fetch(`http://localhost:5000/api/products?category=${category || ""}`)
  .then(res => res.json())
  .then(products => {
    const grid = document.getElementById("productGrid");

    if (products.length === 0) {
      grid.innerHTML = "<p>No products found</p>";
      return;
    }

    grid.innerHTML = products.map(p => `
      <div class="product-card">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button>Add to Cart</button>
      </div>
    `).join("");
  });
