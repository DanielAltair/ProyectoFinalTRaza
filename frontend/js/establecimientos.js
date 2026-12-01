document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const grid = document.querySelector(".traza-locales-grid");
  const contador = document.querySelector(".traza-contador");

  const esc = (texto) =>
    String(texto).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));

  const actualizarContador = () => {
    if (!grid || !contador) return;
    const total = grid.querySelectorAll(".traza-local-card").length;
    contador.textContent = `${total} ${total === 1 ? "local" : "locales"}`;
  };

  // Recordar qué local se pulsó al saltar a carta.html
  if (grid) {
    grid.addEventListener("click", (event) => {
      const enlaceCarta = event.target.closest('a[href*="carta.html"]');
      if (!enlaceCarta) return;
      const tarjeta = enlaceCarta.closest(".traza-local-card");
      const titulo = tarjeta ? tarjeta.querySelector("h3") : null;
      if (titulo) {
        sessionStorage.setItem("traza_local_actual", titulo.textContent.trim());
      }
    });
  }

  if (!form) return;
  form.setAttribute("novalidate", "");

  const aviso = document.createElement("p");
  aviso.setAttribute("aria-live", "polite");
  aviso.setAttribute("aria-atomic", "true");
  aviso.style.margin = "0";
  aviso.style.fontSize = "0.88rem";
  aviso.style.fontWeight = "600";

  const btnSubmit = form.querySelector('button[type="submit"]');
  if (btnSubmit) {
    btnSubmit.parentNode.insertBefore(aviso, btnSubmit);
  } else {
    form.appendChild(aviso);
  }

  const mostrarAviso = (mensaje, esExito = false) => {
    aviso.textContent = mensaje;
    aviso.style.color = esExito ? "#1f6f3b" : "#8b1e1a";
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    mostrarAviso("");

    const requeridos = form.querySelectorAll("[required]");
    for (const campo of requeridos) {
      if (!campo.value.trim()) {
        const label = form.querySelector(`label[for="${campo.id}"]`);
        const nombreCampo = label ? label.textContent.trim() : "obligatorio";
        mostrarAviso(`Completa el campo «${nombreCampo}» antes de guardar.`);
        campo.focus();
        return;
      }
    }

    const horas = form.querySelectorAll('input[type="time"]');
    if (horas.length >= 2 && horas[0].value && horas[1].value && horas[0].value === horas[1].value) {
      mostrarAviso("La hora de apertura y la de cierre no pueden ser iguales.");
      horas[1].focus();
      return;
    }

    // Recoger datos principales de forma flexible
    const inputsTexto = form.querySelectorAll('input[type="text"]');
    const select = form.querySelector("select");
    const nombre = inputsTexto[0] ? inputsTexto[0].value.trim() : "Nuevo establecimiento";
    const direccion = inputsTexto[1] ? inputsTexto[1].value.trim() : "Sevilla";
    const categoria = select && select.selectedIndex > 0 ? select.options[select.selectedIndex].text : "Restaurante";
    const horarioTexto =
      horas.length >= 2 && horas[0].value && horas[1].value
        ? `${horas[0].value} – ${horas[1].value}`
        : "Horario por definir";

    if (grid) {
      const nuevaTarjeta = document.createElement("article");
      nuevaTarjeta.className = "traza-local-card";
      nuevaTarjeta.innerHTML = `
        <div class="traza-toldo" aria-hidden="true"></div>
        <div class="traza-local-body">
          <div class="traza-local-meta">
            <span class="traza-estado traza-estado--abierto">Abierto ahora</span>
            <span class="traza-categoria">${esc(categoria)}</span>
          </div>
          <h3>${esc(nombre)}</h3>
          <p class="traza-local-dir">${esc(direccion)}</p>
          <p class="traza-local-horario">Horario: ${esc(horarioTexto)}</p>
          <footer class="traza-local-acciones">
            <a href="carta.html" class="traza-btn">Gestionar carta</a>
          </footer>
        </div>
      `;
      grid.prepend(nuevaTarjeta);
      actualizarContador();
    }

    form.reset();
    mostrarAviso(`«${nombre}» añadido correctamente a tus establecimientos.`, true);
  });
});