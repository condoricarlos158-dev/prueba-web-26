// 1. Nieve suave en Canvas
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

const flakes = Array.from({ length: 85 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 2.5 + 0.8,
  speedY: Math.random() * 0.85 + 0.35,
  speedX: Math.random() * 0.6 - 0.3,
}));

function drawSnow() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.68)";
  ctx.beginPath();

  for (const f of flakes) {
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    f.y += f.speedY;
    f.x += f.speedX;

    if (f.y > height) {
      f.y = -5;
      f.x = Math.random() * width;
    }
    if (f.x > width) f.x = 0;
    if (f.x < 0) f.x = width;
  }

  ctx.fill();
  requestAnimationFrame(drawSnow);
}

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

drawSnow();

// 2. Filtro por categoría de destinos
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    cards.forEach((card) => {
      const match = filter === "todos" || card.dataset.category === filter;
      card.style.display = match ? "flex" : "none";
    });
  });
});

// 3. Cotizador interactivo con 10% de descuento navideño
const destinoInput = document.getElementById("destino-input");
const viajerosInput = document.getElementById("viajeros-input");
const precioBaseInput = document.getElementById("precio-base");
const totalEstimado = document.getElementById("total-estimado");

function actualizarTotal() {
  const viajeros = Math.max(1, Number(viajerosInput.value) || 1);
  const precio = Number(precioBaseInput.value) || 0;
  const totalConDescuento = Math.round(viajeros * precio * 0.9);
  totalEstimado.textContent = `$${totalConDescuento.toLocaleString("en-US")} USD`;
}

function seleccionarDestino(nombre, precio) {
  destinoInput.value = nombre;
  precioBaseInput.value = precio;
  actualizarTotal();
  document.getElementById("calculadora").scrollIntoView({ behavior: "smooth" });
}

viajerosInput.addEventListener("input", actualizarTotal);