// Credenciales válidas
const USUARIO_VALIDO = 'admin';
const CONTRASENA_VALIDA = '1234';

// Elementos del DOM
const loginForm = document.getElementById('loginForm');
const usuarioInput = document.getElementById('usuario');
const passwordInput = document.getElementById('password');
const mensajeDiv = document.getElementById('mensaje');

// Evento de envío del formulario
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const usuario = usuarioInput.value.trim();
    const password = passwordInput.value;
    
    // Validar campos vacíos
    if (!usuario || !password) {
        mostrarMensaje('Por favor, complete todos los campos', 'error');
        return;
    }
    
    // Validar credenciales
    if (usuario === USUARIO_VALIDO && password === CONTRASENA_VALIDA) {
        mostrarMensaje('¡Acceso concedido! Bienvenido al sistema.', 'exito');
        limpiarFormulario();
        
        // Simular redirección después de 2 segundos
        setTimeout(() => {
            alert('Redirigiendo al panel de administración...');
            // window.location.href = 'panel-admin.html';
        }, 2000);
    } else {
        mostrarMensaje('Usuario o contraseña incorrectos', 'error');
        usuarioInput.value = '';
        passwordInput.value = '';
        passwordInput.focus();
    }
});

// Función para mostrar mensajes
function mostrarMensaje(texto, tipo) {
    mensajeDiv.textContent = texto;
    mensajeDiv.className = 'mensaje ' + tipo;
    
    // Auto-ocultar mensaje después de 5 segundos
    setTimeout(() => {
        mensajeDiv.style.display = 'none';
    }, 5000);
}

// Función para limpiar el formulario
function limpiarFormulario() {
    setTimeout(() => {
        loginForm.reset();
        mensajeDiv.style.display = 'none';
    }, 2000);
}

// Efectos de focus en los inputs
usuarioInput.addEventListener('focus', function() {
    this.style.borderColor = '#800020';
    this.style.boxShadow = '0 0 0 3px rgba(128, 0, 32, 0.1)';
});

usuarioInput.addEventListener('blur', function() {
    this.style.borderColor = '#ddd';
    this.style.boxShadow = 'none';
});

passwordInput.addEventListener('focus', function() {
    this.style.borderColor = '#800020';
    this.style.boxShadow = '0 0 0 3px rgba(128, 0, 32, 0.1)';
});

passwordInput.addEventListener('blur', function() {
    this.style.borderColor = '#ddd';
    this.style.boxShadow = 'none';
});

// Mensaje de consola al cargar
console.log('Sistema del Colegio Provincial Kloketen - Versión 1.0');