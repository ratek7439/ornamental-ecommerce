document.addEventListener("DOMContentLoaded", () => {
  loadProducts();
});

function loadProducts() {
  fetch("http://localhost:5000/api/products")
    .then(res => res.json())
    .then(products => {
      const grid = document.getElementById("adminProductGrid");
      grid.innerHTML = "";

      products.forEach(p => {
        const card = document.createElement("div");
        card.className = "product";

        card.innerHTML = `
          <img src="images/${p.image}">
          <h3>${p.name}</h3>
          <p>₹${p.price}</p>
          <button onclick="deleteProduct('${p._id}')">Delete</button>
        `;

        grid.appendChild(card);
      });
    });
}

function addProduct() {
  const product = {
    name: name.value,
    price: Number(price.value),
    image: image.value,
    category: category.value,
    description: description.value
  };

  fetch("http://localhost:5000/api/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(product)
  })
  .then(res => res.json())
  .then(() => {
    alert("Product added");
    loadProducts();
  });
}

function deleteProduct(id) {
  fetch(`http://localhost:5000/api/products/${id}`, {
    method: "DELETE"
  })
  .then(res => res.json())
  .then(() => {
    alert("Product deleted");
    loadProducts();
  });
}
document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const product = {
    name: document.getElementById("name").value,
    price: document.getElementById("price").value,
    image: document.getElementById("image").value,
    category: document.getElementById("category").value.toLowerCase(),
    description: document.getElementById("description").value
  };

  const res = await fetch("http://localhost:5000/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });

  const data = await res.json();

  if (res.ok) {
    alert("✅ Product added");
    e.target.reset();
  } else {
    alert(data.error);
  }
});
