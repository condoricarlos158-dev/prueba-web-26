const form = document.getElementById("login-form");
const statusMsg = document.getElementById("login-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  statusMsg.textContent = `🎄 ¡Bienvenido ${email}! Redirigiendo a tu itinerario navideño...`;
  setTimeout(() => {
    window.location.href = "index.html";
  }, 1500);
});