// ============================================================
// SELVA SONORA — interacciones compartidas
// ============================================================

// 1. Menú de navegación móvil
function initNavToggle() {
  const boton = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (!boton || !nav) return;

  boton.addEventListener("click", () => {
    const abierto = nav.classList.toggle("is-open");
    boton.setAttribute("aria-expanded", String(abierto));
  });

  // Cierra el menú al elegir un enlace (mejora la navegación en móvil)
  nav.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      nav.classList.remove("is-open");
      boton.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. Filtro de géneros en el catálogo (catalogo.html)
function initFiltroGeneros() {
  const chips = document.querySelectorAll("[data-chip]");
  const artistas = document.querySelectorAll("[data-genero]");
  if (!chips.length || !artistas.length) return;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");

      const filtro = chip.getAttribute("data-chip");

      artistas.forEach((tarjeta) => {
        const generos = tarjeta.getAttribute("data-genero");
        const coincide = filtro === "todos" || generos.includes(filtro);
        tarjeta.style.display = coincide ? "" : "none";
      });
    });
  });
}

// 3. Validación y confirmación del formulario de demos (contacto.html)
function initFormularioDemo() {
  const formulario = document.querySelector("#formulario-demo");
  if (!formulario) return;

  const estado = document.querySelector("#form-estado");

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!formulario.checkValidity()) {
      formulario.reportValidity();
      return;
    }

    const nombre = formulario.querySelector("#nombre").value.trim();

    if (estado) {
      estado.textContent = `Gracias, ${nombre}. Tu demo llegó a la selva — te escribimos en un máximo de 10 días.`;
      estado.classList.add("is-visible");
      estado.setAttribute("tabindex", "-1");
      estado.focus();
    }

    formulario.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initFiltroGeneros();
  initFormularioDemo();
});
