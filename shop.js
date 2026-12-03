const productsContainer = document.getElementById("products");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const clearButton = document.getElementById("clear-cart");

function findProduct(id) {
  return products.find(function (product) {
    return product.id === id;
  });
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("cart")) || [];
    return saved.filter(function (item) {
      return findProduct(item.id) && Number.isInteger(item.quantity) && item.quantity > 0;
    });
  } catch (error) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("cart", JSON.stringify(cart));
  } catch (error) {
    // если браузер не даёт сохранять, корзина просто живёт до обновления страницы
  }
}

let cart = loadCart();

function addToCart(id) {
  const item = cart.find(function (i) {
    return i.id === id;
  });
  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ id: id, quantity: 1 });
  }
  updateCart();
}

function changeQuantity(id, delta) {
  const item = cart.find(function (i) {
    return i.id === id;
  });
  if (!item) {
    return;
  }
  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(function (i) {
      return i.id !== id;
    });
  }
  updateCart();
}

function makeSmallButton(text, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "small-button";
  button.textContent = text;
  button.addEventListener("click", onClick);
  return button;
}

function updateCart() {
  saveCart();
  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "Корзина пуста.";
    cartItems.appendChild(empty);
  }

  for (const item of cart) {
    const product = findProduct(item.id);
    const sum = product.price * item.quantity;
    total += sum;
    count += item.quantity;

    const row = document.createElement("div");
    row.className = "cart-row";

    const title = document.createElement("span");
    title.textContent = product.name + " × " + item.quantity + " = " + sum + " руб.";

    row.appendChild(title);
    row.appendChild(makeSmallButton("−", function () { changeQuantity(item.id, -1); }));
    row.appendChild(makeSmallButton("+", function () { changeQuantity(item.id, 1); }));
    cartItems.appendChild(row);
  }

  cartTotal.textContent = total;
  cartCount.textContent = count;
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
    addToCart(product.id);
  });

  card.appendChild(button);
  productsContainer.appendChild(card);
}

clearButton.addEventListener("click", function () {
  cart = [];
  updateCart();
});

updateCart();
const ORDER_URL = "https://rustic-stone-form.rusticstone.workers.dev/";
const orderForm = document.getElementById("order-form");
const orderMessage = document.getElementById("order-message");

orderForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (cart.length === 0) {
    orderMessage.textContent = "Корзина пуста. Добавьте товары.";
    return;
  }

  const name = document.getElementById("order-name").value.trim();
  const phone = document.getElementById("order-phone").value.trim();
  const comment = document.getElementById("order-comment").value.trim();
  const website = document.getElementById("order-website").value;

  if (name === "" || phone === "") {
    orderMessage.textContent = "Пожалуйста, заполните имя и телефон.";
    return;
  }

  orderMessage.textContent = "Отправляем заказ...";

  try {
    const response = await fetch(ORDER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name,
        phone: phone,
        comment: comment,
        website: website,
        items: cart,
      }),
    });

    if (response.ok) {
      orderMessage.textContent = "Спасибо! Заказ принят, мы свяжемся с вами для подтверждения.";
      cart = [];
      updateCart();
      orderForm.reset();
    } else {
      orderMessage.textContent = "Не удалось отправить заказ. Позвоните нам по телефону.";
    }
  } catch (error) {
    orderMessage.textContent = "Нет связи. Попробуйте позже или позвоните нам.";
  }
});