// Sistema de navegación entre secciones

// Función para navegar entre secciones
function navegarSeccion(nombreSeccion, categoriaProducto = null) {
    // Ocultar todas las secciones
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(seccion => {
        seccion.classList.remove('activa');
    });
    
    // Mostrar la sección seleccionada
    const seccionActiva = document.getElementById(nombreSeccion);
    if (seccionActiva) {
        seccionActiva.classList.add('activa');
    }
    
    // Actualizar links del menú
    const linksMenu = document.querySelectorAll('.link-menu');
    linksMenu.forEach(link => {
        link.classList.remove('activo');
    });
    
    const linkActivo = document.querySelector(`a[href="#${nombreSeccion}"]`);
    if (linkActivo) {
        linkActivo.classList.add('activo');
    }
    
    // Si navegamos a productos con una categoría específica
    if (nombreSeccion === 'productos' && categoriaProducto) {
        // Esperar un momento para que la sección se active
        setTimeout(() => {
            const botonesFiltro = document.querySelectorAll('.filtro');
            botonesFiltro.forEach(boton => {
                boton.classList.remove('activo');
                if (boton.getAttribute('data-categoria') === categoriaProducto) {
                    boton.classList.add('activo');
                }
            });
            renderizarProductos(categoriaProducto);
        }, 100);
    }
    
    // Si navegamos a carrito, renderizarlo
    if (nombreSeccion === 'carrito') {
        renderizarCarrito();
    }
    
    // Scroll al inicio de la página
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Configurar navegación del menú
function configurarNavegacion() {
    const linksMenu = document.querySelectorAll('.link-menu');
    
    linksMenu.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const seccion = this.getAttribute('href').substring(1);
            navegarSeccion(seccion);
        });
    });
}

// Manejar navegación por hash en URL
function manejarHashNavegacion() {
    const hash = window.location.hash.substring(1);
    if (hash) {
        navegarSeccion(hash);
    } else {
        navegarSeccion('inicio');
    }
}

// Actualizar hash cuando se navega
window.addEventListener('hashchange', manejarHashNavegacion);

// Inicializar navegación al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    configurarNavegacion();
    manejarHashNavegacion();
});