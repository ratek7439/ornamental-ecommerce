document.addEventListener("DOMContentLoaded", function () {

  const grid = document.getElementById("productGrid");

  if (!grid) {
    console.error("productGrid not found");
    return;
  }

  fetch("http://localhost:5000/api/products")
    .then(res => res.json())
    .then(products => {
      console.log("Products from backend:", products);

      grid.innerHTML = "";

      products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product";
       
     

card.innerHTML = `
  <img src="images/${product.image}">
  <h3>${product.name}</h3>
  <p>₹${product.price}</p>
  <button type="button">Add to Cart</button>
`;

card.addEventListener("click", () => {
  window.location.href = `product.html?id=${product._id}`;
});

const btn = card.querySelector("button");
btn.addEventListener("click", function (e) {
  e.stopPropagation();
  alert("Added to cart: " + product.name);

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
});

grid.appendChild(card);

      });
    })
    .catch(err => console.error("Fetch error:", err));
});
