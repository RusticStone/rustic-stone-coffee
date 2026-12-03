const productsContainer = document.getElementById("products");
const cartCount = document.getElementById("cart-count");

const cart = [];

function updateCartCount() {
  cartCount.textContent = cart.length;
}

for (const product of products) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML =
    "<h3>" + product.name + "</h3>" +
    "<p>" + product.notes + "</p>" +
    "<p>" + product.weight + " г</p>" +
    '<span class="price">' + product.price + " руб.</span>";

  const button = document.createElement("button");
  button.className = "add-button";
  button.textContent = "В корзину";
  button.addEventListener("click", function () {
    cart.push(product);
    updateCartCount();
  });

  card.appendChild(button);
  productsContainer.appendChild(card);
}