const now = new Date();
const hour = now.getHours();
const statusElement = document.getElementById("status");

if (hour >= 8 && hour < 22) {
  statusElement.textContent = "Сейчас открыто";
} else {
  statusElement.textContent = "Сейчас закрыто";
}