const now = new Date();
const hour = now.getHours();
const statusElement = document.getElementById("status");

if (hour >= 8 && hour < 22) {
  statusElement.textContent = "Сейчас открыто";
} else {
  statusElement.textContent = "Сейчас закрыто";
}

const WORKER_URL = "https://rustic-stone-form.rusticstone.workers.dev/";

const bookingForm = document.getElementById("booking-form");
const formMessage = document.getElementById("form-message");

bookingForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const comment = document.getElementById("comment").value.trim();

  if (name === "" || phone === "") {
    formMessage.textContent = "Пожалуйста, заполните имя и телефон.";
    return;
  }

  formMessage.textContent = "Отправляем...";

  try {
    const response = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name, phone: phone, comment: comment }),
    });

    if (response.ok) {
      formMessage.textContent = "Спасибо! Заявка отправлена, мы скоро свяжемся с вами.";
      bookingForm.reset();
    } else {
      formMessage.textContent = "Не удалось отправить заявку. Позвоните нам по телефону.";
    }
  } catch (error) {
    formMessage.textContent = "Нет связи. Попробуйте позже или позвоните нам.";
  }
});
const formMessage = document.getElementById("form-message");

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (name === "" || phone === "") {
    formMessage.textContent = "Пожалуйста, заполните имя и телефон.";
    return;
  }

  formMessage.textContent =
    "Тестовый режим: заявка от " + name + " (" + phone + ") никуда не отправлена.";
  bookingForm.reset();
});