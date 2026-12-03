const productsContainer = document.getElementById("products");

for (const product of products) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML =
    "<h3>" + product.name + "</h3>" +
    "<p>" + product.notes + "</p>" +
    "<p>" + product.weight + " г</p>" +
    '<span class="price">' + product.price + " руб.</span>";
  productsContainer.appendChild(card);
}