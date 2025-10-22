const loginDiv = document.getElementById("login");
const panelDiv = document.getElementById("panel");
const rolSelect = document.getElementById("rol");
const btnLogin = document.getElementById("btnLogin");
const btnGuardar = document.getElementById("guardarCambios");
const btnCerrar = document.getElementById("cerrarSesion");
const celdas = document.querySelectorAll("td[contenteditable]");

const permisos = {
  profesor: false,
  secretaria: true,
  preceptor: true
};

// Si ya hay sesión guardada, mostrar panel
const rolGuardado = localStorage.getItem("rol");
if (rolGuardado) {
  mostrarPanel(rolGuardado);
}

btnLogin.addEventListener("click", () => {
  const rol = rolSelect.value;
  if (!rol) return alert("Selecciona un rol para continuar");
  localStorage.setItem("rol", rol);
  mostrarPanel(rol);
});

function mostrarPanel(rol) {
  loginDiv.style.display = "none";
  panelDiv.style.display = "block";

  // Habilitar o deshabilitar edición según rol
  celdas.forEach(td => td.contentEditable = permisos[rol]);
  btnGuardar.style.display = permisos[rol] ? "block" : "none";
}

btnGuardar.addEventListener("click", () => {
  const datos = [];
  document.querySelectorAll("tbody tr").forEach(fila => {
    const celdas = Array.from(fila.children).map(td => td.textContent);
    datos.push(celdas);
  });
  localStorage.setItem("tablaAdmin", JSON.stringify(datos));
  alert("Cambios guardados correctamente ✅");
});

btnCerrar.addEventListener("click", () => {
  localStorage.removeItem("rol");
  panelDiv.style.display = "none";
  loginDiv.style.display = "block";
});

// Cargar datos guardados
window.addEventListener("DOMContentLoaded", () => {
  const guardados = JSON.parse(localStorage.getItem("tablaAdmin"));
  if (guardados) {
    const filas = document.querySelectorAll("tbody tr");
    guardados.forEach((fila, i) => {
      const celdas = filas[i].children;
      fila.forEach((texto, j) => {
        if (celdas[j]) celdas[j].textContent = texto;
      });
    });
  }
});
