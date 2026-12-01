document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".traza-plato-form");
  const grid = document.querySelector(".traza-platos-grid");
  const contador = document.querySelector(".traza-contador");
  const filtros = document.querySelectorAll(".traza-filtro-pill");
  const migas = document.querySelector(".traza-carta-migas");

  let categoriaActiva = "todos";
  let tarjetaEditando = null;

  const esc = (texto) =>
    String(texto).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));

  const formatearEuro = (valor) => `${Number(valor).toFixed(2).replace(".", ",")} €`;

  // Mostrar el nombre del local seleccionado desde establecimientos.html
  const localGuardado = sessionStorage.getItem("traza_local_actual");
  if (migas && localGuardado) {
    migas.innerHTML = `<a href="establecimientos.html">Mis establecimientos</a> / ${esc(localGuardado)}`;
  }

  const actualizarContador = () => {
    if (!grid || !contador) return;
    const visibles = [...grid.querySelectorAll(".traza-plato-card")].filter(
      (card) => card.style.display !== "none"
    ).length;
    contador.textContent = `${visibles} ${visibles === 1 ? "plato" : "platos"}`;
  };

  const aplicarFiltro = (categoria) => {
    categoriaActiva = categoria.toLowerCase();
    if (!grid) return;

    grid.querySelectorAll(".traza-plato-card").forEach((card) => {
      const catEl = card.querySelector(".traza-categoria");
      const catTarjeta = catEl ? catEl.textContent.trim().toLowerCase() : "";
      const mostrar = categoriaActiva === "todos" || catTarjeta === categoriaActiva;
      card.style.display = mostrar ? "" : "none";
    });

    actualizarContador();
  };

  // Filtros de categorías
  filtros.forEach((btn) => {
    btn.addEventListener("click", () => {
      filtros.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      aplicarFiltro(btn.textContent.trim());
    });
  });

  // Botones dentro de cada tarjeta (Agotado / Activar y Editar)
  if (grid) {
    grid.addEventListener("click", (event) => {
      const boton = event.target.closest("button");
      if (!boton) return;
      const tarjeta = boton.closest(".traza-plato-card");
      if (!tarjeta) return;

      // 1. Alternar disponibilidad
      if (boton.classList.contains("traza-btn--secundario")) {
        const estaAgotado = tarjeta.classList.toggle("traza-plato-card--agotado");
        const estado = tarjeta.querySelector(".traza-estado");
        if (estado) {
          estado.classList.toggle("traza-estado--agotado", estaAgotado);
          estado.classList.toggle("traza-estado--disponible", !estaAgotado);
          estado.textContent = estaAgotado ? "Agotado hoy" : "Disponible ahora";
        }
        boton.textContent = estaAgotado ? "Activar en carta" : "Marcar agotado";
        return;
      }

      // 2. Cargar datos en el formulario para editar
      tarjetaEditando = tarjeta;
      const titulo = tarjeta.querySelector("h3")?.textContent.trim() || "";
      const catTexto = tarjeta.querySelector(".traza-categoria")?.textContent.trim().toLowerCase() || "";
      const disponible = !tarjeta.classList.contains("traza-plato-card--agotado");

      document.getElementById("plato-nombre").value = titulo;
      document.getElementById("plato-categoria").value = catTexto;
      document.getElementById("plato-disponible").checked = disponible;

      // Cargar formatos si existen
      const cajas = tarjeta.querySelectorAll(".traza-formato-box");
      ["tapa", "media", "racion"].forEach((prefijo) => {
        document.getElementById(`${prefijo}-gramos`).value = "";
        document.getElementById(`${prefijo}-precio`).value = "";
      });
      cajas.forEach((caja) => {
        const tipo = caja.querySelector(".traza-formato-nombre")?.textContent.trim().toLowerCase()
          .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const precio = caja.querySelector(".traza-formato-precio")?.textContent.replace(/[^\d,.-]/g, "").replace(",", ".");
        const gramos = caja.querySelector(".traza-formato-gramos")?.textContent.replace(/[^\d]/g, "");
        const inputG = document.getElementById(`${tipo}-gramos`);
        const inputP = document.getElementById(`${tipo}-precio`);
        if (inputG && gramos) inputG.value = gramos;
        if (inputP && precio) inputP.value = precio;
      });

      // Cargar alérgenos
      const alergenosCard = [...tarjeta.querySelectorAll(".traza-alergeno-tag")].map((li) =>
        li.textContent.trim().toLowerCase()
      );
      form.querySelectorAll('input[name="alergenos"]').forEach((chk) => {
        const textoLabel = chk.nextElementSibling?.textContent.trim().toLowerCase() || "";
        chk.checked = alergenosCard.includes(textoLabel);
      });

      document.getElementById("nuevo-plato")?.scrollIntoView({ behavior: "smooth" });
      document.getElementById("plato-nombre").focus();
    });
  }

  // Validación y creación/edición en el formulario
  if (!form) return;
  form.setAttribute("novalidate", "");

  const aviso = document.createElement("p");
  aviso.setAttribute("aria-live", "polite");
  aviso.setAttribute("aria-atomic", "true");
  aviso.style.margin = "0";
  aviso.style.fontSize = "0.88rem";
  aviso.style.fontWeight = "600";

  const btnGuardar = form.querySelector('button[type="submit"]');
  btnGuardar.parentNode.insertBefore(aviso, btnGuardar);

  const mostrarAviso = (mensaje, esExito = false) => {
    aviso.textContent = mensaje;
    aviso.style.color = esExito ? "#1f6f3b" : "#8b1e1a";
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    mostrarAviso("");

    const nombre = document.getElementById("plato-nombre").value.trim();
    const selectCat = document.getElementById("plato-categoria");
    const categoriaVal = selectCat.value;
    const categoriaTexto = selectCat.options[selectCat.selectedIndex]?.text || "";
    const disponible = document.getElementById("plato-disponible").checked;

    if (!nombre) {
      mostrarAviso("Escribe el nombre del plato.");
      document.getElementById("plato-nombre").focus();
      return;
    }

    if (!categoriaVal) {
      mostrarAviso("Selecciona una categoría para el plato.");
      selectCat.focus();
      return;
    }

    const formatosDef = [
      { id: "tapa", etiqueta: "Tapa" },
      { id: "media", etiqueta: "Media" },
      { id: "racion", etiqueta: "Ración" }
    ];

    const formatosActivos = [];
    for (const f of formatosDef) {
      const gramosRaw = document.getElementById(`${f.id}-gramos`).value.trim();
      const precioRaw = document.getElementById(`${f.id}-precio`).value.trim();

      if (gramosRaw !== "" && Number(gramosRaw) < 0) {
        mostrarAviso(`Los gramos de ${f.etiqueta} no pueden ser negativos.`);
        return;
      }
      if (precioRaw !== "" && Number(precioRaw) < 0) {
        mostrarAviso(`El precio de ${f.etiqueta} no puede ser negativo.`);
        return;
      }
      if (precioRaw !== "" && Number(precioRaw) > 0) {
        formatosActivos.push({
          etiqueta: f.etiqueta,
          precio: Number(precioRaw),
          gramos: gramosRaw !== "" ? Number(gramosRaw) : 0
        });
      }
    }

    if (formatosActivos.length === 0) {
      mostrarAviso("Introduce al menos un formato (Tapa, Media o Ración) con precio mayor que 0.");
      document.getElementById("tapa-precio").focus();
      return;
    }

    const alergenos = [...form.querySelectorAll('input[name="alergenos"]:checked')].map(
      (chk) => chk.nextElementSibling?.textContent.trim() || chk.value
    );

    const alergenosHTML = alergenos.length
      ? `<ul class="traza-alergenos-lista" aria-label="Alérgenos del plato">
          ${alergenos.map((a) => `<li class="traza-alergeno-tag">${esc(a)}</li>`).join("")}
         </ul>`
      : `<ul class="traza-alergenos-lista" aria-label="Alérgenos del plato">
          <li class="traza-alergeno-tag">Sin alérgenos declarados</li>
         </ul>`;

    const formatosHTML = formatosActivos
      .map(
        (f, i) => `
        <div class="traza-formato-box ${i === 0 ? "traza-formato-box--destacado" : ""}">
          <span class="traza-formato-nombre">${esc(f.etiqueta)}</span>
          <strong class="traza-formato-precio">${formatearEuro(f.precio)}</strong>
          <span class="traza-formato-gramos">${f.gramos > 0 ? `${f.gramos} g` : "—"}</span>
        </div>`
      )
      .join("");

    const cuerpoHTML = `
      <div class="traza-toldo" aria-hidden="true"></div>
      <div class="traza-plato-body">
        <div class="traza-plato-meta">
          <span class="traza-estado ${disponible ? "traza-estado--disponible" : "traza-estado--agotado"}">
            ${disponible ? "Disponible ahora" : "Agotado hoy"}
          </span>
          <span class="traza-categoria">${esc(categoriaTexto)}</span>
        </div>
        <h3>${esc(nombre)}</h3>
        ${alergenosHTML}
        <div class="traza-formatos-preview" aria-label="Formatos y precios">
          ${formatosHTML}
        </div>
        <footer class="traza-plato-acciones">
          <button type="button" class="traza-btn">Editar plato</button>
          <button type="button" class="traza-btn traza-btn--secundario">
            ${disponible ? "Marcar agotado" : "Activar en carta"}
          </button>
        </footer>
      </div>
    `;

    if (tarjetaEditando) {
      tarjetaEditando.className = `traza-plato-card${disponible ? "" : " traza-plato-card--agotado"}`;
      tarjetaEditando.innerHTML = cuerpoHTML;
      tarjetaEditando = null;
      mostrarAviso(`«${nombre}» actualizado en la carta.`, true);
    } else if (grid) {
      const nuevaCard = document.createElement("article");
      nuevaCard.className = `traza-plato-card${disponible ? "" : " traza-plato-card--agotado"}`;
      nuevaCard.innerHTML = cuerpoHTML;
      grid.prepend(nuevaCard);
      mostrarAviso(`«${nombre}» añadido a la carta.`, true);
    }

    form.reset();
    document.getElementById("plato-disponible").checked = true;
    aplicarFiltro(categoriaActiva);
  });
});