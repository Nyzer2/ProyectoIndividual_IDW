// Funciones principales y sistema de login

// Función para mostrar mensajes
function mostrarMensaje(texto, tipo = 'info') {
    const mensaje = document.createElement('div');
    mensaje.className = `mensaje-alerta ${tipo}`;
    mensaje.textContent = texto;
    
    document.body.appendChild(mensaje);
    
    // Remover mensaje después de 3 segundos
    setTimeout(() => {
        mensaje.style.animation = 'deslizar-entrada 0.3s ease-out reverse';
        setTimeout(() => {
            mensaje.remove();
        }, 300);
    }, 3000);
}

// Funciones del modal de login
function mostrarModalLogin() {
    const modal = document.getElementById('modal-login');
    modal.classList.add('mostrar');
}

function cerrarModalLogin() {
    const modal = document.getElementById('modal-login');
    modal.classList.remove('mostrar');
}

function procesarLogin(evento) {
    evento.preventDefault();
    
    const usuario = document.getElementById('usuario').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const contrasena = document.getElementById('contrasena').value;
    
    // Validaciones básicas
    if (!usuario || !correo || !contrasena) {
        mostrarMensaje('Por favor completa todos los campos', 'error');
        return;
    }
    
    // Validar formato de correo
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo)) {
        mostrarMensaje('Por favor ingresa un correo válido', 'error');
        return;
    }
    
    // Validar longitud de contraseña
    if (contrasena.length < 6) {
        mostrarMensaje('La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }
    
    // Simular login exitoso
    usuarioLogueado = true;
    datosUsuario = {
        usuario: usuario,
        correo: correo
    };
    
    // Actualizar UI
    actualizarInterfazUsuario();
    
    // Cerrar modal
    cerrarModalLogin();
    
    // Limpiar formulario
    document.getElementById('formulario-login').reset();
    
    mostrarMensaje(`¡Bienvenido ${usuario}!`, 'exito');
}

function cerrarSesion() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        usuarioLogueado = false;
        datosUsuario = {
            usuario: "",
            correo: ""
        };
        
        // Vaciar carrito
        carritoCompras = [];
        actualizarContadorCarrito();
        
        // Actualizar UI
        actualizarInterfazUsuario();
        
        // Volver a inicio
        navegarSeccion('inicio');
        
        mostrarMensaje('Sesión cerrada exitosamente', 'info');
    }
}

function actualizarInterfazUsuario() {
    const botonLogin = document.getElementById('boton-login');
    
    if (usuarioLogueado) {
        botonLogin.textContent = `👤 ${datosUsuario.usuario}`;
        botonLogin.onclick = cerrarSesion;
    } else {
        botonLogin.textContent = 'Iniciar Sesión';
        botonLogin.onclick = mostrarModalLogin;
    }
    
    // Actualizar botones de compra y comentarios si estamos en productos
    renderizarProductos();
}

// Configurar modales
function configurarModales() {
    // Modal de login
    const modalLogin = document.getElementById('modal-login');
    const modalDetalle = document.getElementById('modal-detalle');
    
    // Cerrar modales al hacer click en la X
    const botonesCerrar = document.querySelectorAll('.cerrar-modal');
    botonesCerrar.forEach(boton => {
        boton.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.classList.remove('mostrar');
        });
    });
    
    // Cerrar modal al hacer click fuera del contenido
    [modalLogin, modalDetalle].forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('mostrar');
            }
        });
    });
    
    // Configurar formulario de login
    const formularioLogin = document.getElementById('formulario-login');
    if (formularioLogin) {
        formularioLogin.addEventListener('submit', procesarLogin);
    }
    
    // Configurar botón de login del header
    const botonLogin = document.getElementById('boton-login');
    if (botonLogin) {
        botonLogin.addEventListener('click', mostrarModalLogin);
    }
}

// Función para manejar tecla Escape
function manejarTeclaEscape(evento) {
    if (evento.key === 'Escape') {
        const modales = document.querySelectorAll('.modal.mostrar');
        modales.forEach(modal => {
            modal.classList.remove('mostrar');
        });
    }
}

// Prevenir envío del formulario con Google (botón deshabilitado)
function configurarBotonGoogle() {
    const botonGoogle = document.querySelector('.boton-google');
    if (botonGoogle) {
        botonGoogle.addEventListener('click', function(e) {
            e.preventDefault();
            mostrarMensaje('La autenticación con Google estará disponible próximamente', 'info');
        });
    }
}

// Inicialización al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    configurarModales();
    configurarBotonGoogle();
    actualizarInterfazUsuario();
    
    // Listener para tecla Escape
    document.addEventListener('keydown', manejarTeclaEscape);
    
    console.log('🚀 Technology Adaptep cargado exitosamente');
    console.log('💻 Sistema de tienda tecnológica inicializado');
});

// Prevenir comportamiento por defecto en formularios
document.addEventListener('submit', function(e) {
    // Solo prevenir si no es el formulario de login o agregar producto
    if (!e.target.id.includes('formulario-')) {
        e.preventDefault();
    }
});