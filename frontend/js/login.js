document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  if (!form) return;

  form.setAttribute("novalidate", "");

  const aviso = document.createElement("p");
  aviso.setAttribute("role", "alert");
  aviso.setAttribute("aria-live", "polite");
  aviso.setAttribute("aria-atomic", "true");
  aviso.style.margin = "0.25rem 0 0";
  aviso.style.fontSize = "0.88rem";
  aviso.style.fontWeight = "600";
  aviso.style.color = "#8b1e1a";

  const btnSubmit = form.querySelector('button[type="submit"], input[type="submit"]');
  if (btnSubmit) {
    btnSubmit.parentNode.insertBefore(aviso, btnSubmit);
  } else {
    form.appendChild(aviso);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    aviso.textContent = "";

    const inputCorreo = form.querySelector('input[type="email"], input[name*="correo"], input[name*="email"], input[type="text"]');
    const inputPass = form.querySelector('input[type="password"]');

    const correo = inputCorreo ? inputCorreo.value.trim() : "";
    const pass = inputPass ? inputPass.value.trim() : "";

    if (!correo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      aviso.textContent = "Introduce un correo electrónico válido (ej. dueno@traza.es).";
      if (inputCorreo) inputCorreo.focus();
      return;
    }

    if (pass.length < 4) {
      aviso.textContent = "La contraseña debe tener al menos 4 caracteres.";
      if (inputPass) inputPass.focus();
      return;
    }

    sessionStorage.setItem("traza_usuario", correo);
    window.location.href = "../dueno/establecimientos.html";
  });
});