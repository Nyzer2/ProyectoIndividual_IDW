// Gestión del carrito de compras

let carritoCompras = [];

// Función para agregar producto al carrito
function agregarAlCarrito(idProducto) {
    if (!usuarioLogueado) {
        mostrarMensaje('Debes iniciar sesión para añadir productos al carrito', 'info');
        document.getElementById('modal-login').classList.add('mostrar');
        return;
    }
    
    const productos = obtenerTodosProductos();
    const producto = productos.find(p => p.id === idProducto);
    
    if (!producto) {
        mostrarMensaje('Producto no encontrado', 'error');
        return;
    }
    
    // Verificar si el producto ya está en el carrito
    const productoEnCarrito = carritoCompras.find(item => item.id === idProducto);
    
    if (productoEnCarrito) {
        mostrarMensaje('Este producto ya está en tu carrito', 'info');
        return;
    }
    
    // Agregar producto al carrito
    carritoCompras.push({
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        categoria: producto.categoria,
        icono: producto.icono
    });
    
    actualizarContadorCarrito();
    mostrarMensaje('Producto añadido al carrito', 'exito');
    
    // Si estamos en el detalle del producto, cerrar el modal
    const modalDetalle = document.getElementById('modal-detalle');
    if (modalDetalle.classList.contains('mostrar')) {
        setTimeout(() => {
            modalDetalle.classList.remove('mostrar');
        }, 800);
    }
}

// Función para eliminar producto del carrito
function eliminarDelCarrito(idProducto) {
    carritoCompras = carritoCompras.filter(item => item.id !== idProducto);
    actualizarContadorCarrito();
    renderizarCarrito();
    mostrarMensaje('Producto eliminado del carrito', 'info');
}

// Función para actualizar el contador del carrito
function actualizarContadorCarrito() {
    const contador = document.getElementById('cantidad-carrito');
    if (contador) {
        contador.textContent = carritoCompras.length;
    }
}

// Función para renderizar el carrito
function renderizarCarrito() {
    const contenidoCarrito = document.getElementById('contenido-carrito');
    const resumenCarrito = document.getElementById('resumen-carrito');
    
    if (carritoCompras.length === 0) {
        contenidoCarrito.innerHTML = `
            <div class="carrito-vacio">
                <p>Tu carrito está vacío</p>
                <button class="boton-secundario" onclick="navegarSeccion('productos')">Ir a Productos</button>
            </div>
        `;
        resumenCarrito.style.display = 'none';
        return;
    }
    
    contenidoCarrito.innerHTML = carritoCompras.map(item => `
        <div class="item-carrito">
            <div class="imagen-item-carrito">${item.icono}</div>
            <div class="info-item-carrito">
                <h4>${item.nombre}</h4>
                <span class="categoria-badge">${capitalizarTexto(item.categoria)}</span>
                <p class="precio">$${item.precio.toFixed(2)}</p>
            </div>
            <button class="boton-eliminar" onclick="eliminarDelCarrito(${item.id})">
                🗑️ Eliminar
            </button>
        </div>
    `).join('');
    
    // Calcular totales
    const subtotal = carritoCompras.reduce((total, item) => total + item.precio, 0);
    const envio = subtotal >= 99 ? 0 : 9.99;
    const total = subtotal + envio;
    
    // Mostrar resumen
    document.getElementById('subtotal-carrito').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('envio-carrito').textContent = envio === 0 ? 'Gratis' : `$${envio.toFixed(2)}`;
    document.getElementById('total-carrito').textContent = `$${total.toFixed(2)}`;
    
    resumenCarrito.style.display = 'block';
}

// Función para vaciar el carrito
function vaciarCarrito() {
    if (carritoCompras.length === 0) {
        mostrarMensaje('El carrito ya está vacío', 'info');
        return;
    }
    
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
        carritoCompras = [];
        actualizarContadorCarrito();
        renderizarCarrito();
        mostrarMensaje('Carrito vaciado', 'info');
    }
}

// Inicializar carrito
document.addEventListener('DOMContentLoaded', function() {
    actualizarContadorCarrito();
});