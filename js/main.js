/* ═══════════════════════════════════════════════
   Junior Salud — Landing Page
   ═══════════════════════════════════════════════ */

/* ── CONFIGURACIÓN ─────────────────────────────
   Cambia aquí el número de WhatsApp y el mensaje.
   El número va en formato internacional sin "+"
   ni espacios: 57 = Colombia.                  */
const WHATSAPP_NUMBER = "573102409324"; // Número del chatbot (solo WhatsApp)
const WHATSAPP_MESSAGE =
  "Hola Junior Salud 👋, me gustaría agendar una cita. ¿Me pueden brindar más información?";
/* ────────────────────────────────────────────── */

// Construir los enlaces de WhatsApp en todos los elementos [data-whatsapp]
document.querySelectorAll("[data-whatsapp]").forEach((el) => {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;
  el.setAttribute("href", url);
  el.setAttribute("target", "_blank");
  el.setAttribute("rel", "noopener");
});

// Header y botón flotante según el scroll
const header = document.getElementById("header");
const whatsappFloat = document.getElementById("whatsappFloat");

window.addEventListener("scroll", () => {
  header.classList.toggle("header--scrolled", window.scrollY > 10);
  // El botón de WhatsApp aparece solo después del hero (discreto)
  if (whatsappFloat) {
    whatsappFloat.classList.toggle("visible", window.scrollY > 700);
  }
});

// Menú móvil
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuToggle.classList.toggle("open");
});

// Cerrar el menú al hacer clic en un enlace
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.classList.remove("open");
  });
});

// Animaciones de aparición al hacer scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Año actual en el footer
document.getElementById("year").textContent = new Date().getFullYear();
