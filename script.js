const now = new Date();
const hour = now.getHours();
const statusElement = document.getElementById("status");

if (hour >= 8 && hour < 22) {
  statusElement.textContent = "Сейчас открыто";
} else {
  statusElement.textContent = "Сейчас закрыто";
}

const bookingForm = document.getElementById("booking-form");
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