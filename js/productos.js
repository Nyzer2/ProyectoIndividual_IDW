// Gestión de productos

// Función para obtener todos los productos (base + personalizados)
function obtenerTodosProductos() {
    return [...baseDatosProductos, ...productosPersonalizados];
}

// Función para renderizar productos
function renderizarProductos(categoriaFiltro = 'todos') {
    const contenedorProductos = document.getElementById('lista-productos');
    const productos = obtenerTodosProductos();
    
    // Filtrar productos según categoría
    const productosFiltrados = categoriaFiltro === 'todos' 
        ? productos 
        : productos.filter(p => p.categoria === categoriaFiltro);
    
    if (productosFiltrados.length === 0) {
        contenedorProductos.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <p style="font-size: 1.3rem; color: #999;">No hay productos en esta categoría</p>
            </div>
        `;
        return;
    }
    
    contenedorProductos.innerHTML = productosFiltrados.map(producto => `
        <div class="tarjeta-producto" data-id="${producto.id}" onclick="mostrarDetalleProducto(${producto.id})">
            <div class="imagen-producto">${producto.icono}</div>
            <div class="info-producto">
                <span class="categoria-badge">${capitalizarTexto(producto.categoria)}</span>
                <h3>${producto.nombre}</h3>
                <p class="precio-producto">$${producto.precio.toFixed(2)}</p>
                <div class="acciones-producto">
                    <button class="boton-comprar" onclick="event.stopPropagation(); intentarComprar(${producto.id})" ${!usuarioLogueado ? 'disabled' : 'disabled'}>
                        ${!usuarioLogueado ? 'Inicia sesión' : 'Comprar'}
                    </button>
                    <button class="boton-carrito" onclick="event.stopPropagation(); agregarAlCarrito(${producto.id})">
                        🛒 Añadir
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Función para mostrar detalle del producto
function mostrarDetalleProducto(idProducto) {
    const productos = obtenerTodosProductos();
    const producto = productos.find(p => p.id === idProducto);
    
    if (!producto) return;
    
    const modal = document.getElementById('modal-detalle');
    const contenido = document.getElementById('contenido-detalle-producto');
    
    contenido.innerHTML = `
        <div class="detalle-producto">
            <div>
                <div class="imagen-detalle">${producto.icono}</div>
            </div>
            <div class="info-detalle">
                <span class="categoria-badge">${capitalizarTexto(producto.categoria)}</span>
                <h2>${producto.nombre}</h2>
                <p class="precio-producto">$${producto.precio.toFixed(2)}</p>
                <div class="descripcion-producto">
                    <p>${producto.descripcion}</p>
                </div>
                <div class="acciones-producto">
                    <button class="boton-comprar" onclick="intentarComprar(${producto.id})" ${!usuarioLogueado ? 'disabled' : 'disabled'}>
                        ${!usuarioLogueado ? 'Inicia sesión para comprar' : 'Comprar (Próximamente)'}
                    </button>
                    <button class="boton-carrito" onclick="agregarAlCarrito(${producto.id})">
                        🛒 Añadir al Carrito
                    </button>
                </div>
            </div>
        </div>
        <div class="seccion-comentarios">
            <h3>Comentarios (${producto.comentarios.length})</h3>
            <div id="lista-comentarios">
                ${producto.comentarios.length > 0 
                    ? producto.comentarios.map(comentario => `
                        <div class="comentario">
                            <div class="comentario-usuario">${comentario.usuario}</div>
                            <div class="comentario-fecha">${comentario.fecha}</div>
                            <div class="comentario-texto">${comentario.texto}</div>
                        </div>
                    `).join('')
                    : '<p style="color: #999; text-align: center; padding: 20px;">Aún no hay comentarios. ¡Sé el primero en comentar!</p>'
                }
            </div>
            <div class="formulario-comentario">
                <h4>Agregar Comentario</h4>
                <textarea id="texto-comentario" placeholder="Escribe tu comentario aquí..." ${!usuarioLogueado ? 'disabled' : ''}></textarea>
                <button class="boton-primario" onclick="agregarComentario(${producto.id})" ${!usuarioLogueado ? 'disabled' : ''}>
                    ${!usuarioLogueado ? 'Inicia sesión para comentar' : 'Publicar Comentario'}
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('mostrar');
}

// Función para agregar comentario
function agregarComentario(idProducto) {
    if (!usuarioLogueado) {
        mostrarMensaje('Debes iniciar sesión para comentar', 'error');
        return;
    }
    
    const textoComentario = document.getElementById('texto-comentario').value.trim();
    
    if (textoComentario === '') {
        mostrarMensaje('Por favor escribe un comentario', 'error');
        return;
    }
    
    const productos = obtenerTodosProductos();
    const producto = productos.find(p => p.id === idProducto);
    
    if (!producto) return;
    
    const nuevoComentario = {
        usuario: datosUsuario.usuario,
        fecha: new Date().toISOString().split('T')[0],
        texto: textoComentario
    };
    
    producto.comentarios.push(nuevoComentario);
    
    mostrarMensaje('Comentario agregado exitosamente', 'exito');
    mostrarDetalleProducto(idProducto);
}

// Función para intentar comprar
function intentarComprar(idProducto) {
    if (!usuarioLogueado) {
        mostrarMensaje('Debes iniciar sesión para comprar', 'info');
        document.getElementById('modal-login').classList.add('mostrar');
        return;
    }
    
    mostrarMensaje('Función de compra próximamente disponible', 'info');
}

// Función auxiliar para capitalizar texto
function capitalizarTexto(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Función para manejar filtros
function configurarFiltros() {
    const botonesFiltro = document.querySelectorAll('.filtro');
    
    botonesFiltro.forEach(boton => {
        boton.addEventListener('click', function() {
            // Remover clase activa de todos los botones
            botonesFiltro.forEach(b => b.classList.remove('activo'));
            
            // Agregar clase activa al botón clickeado
            this.classList.add('activo');
            
            // Obtener categoría y renderizar
            const categoria = this.getAttribute('data-categoria');
            renderizarProductos(categoria);
        });
    });
}

// Función para agregar producto personalizado
function procesarFormularioAgregarProducto(evento) {
    evento.preventDefault();
    
    if (!usuarioLogueado) {
        mostrarMensaje('Debes iniciar sesión para añadir productos', 'info');
        document.getElementById('modal-login').classList.add('mostrar');
        return;
    }
    
    const nombre = document.getElementById('nombre-producto').value.trim();
    const categoria = document.getElementById('categoria-producto').value;
    const precio = parseFloat(document.getElementById('precio-producto').value);
    const descripcion = document.getElementById('descripcion-producto').value.trim();
    const imagenUrl = document.getElementById('imagen-url').value.trim();
    
    // Validaciones
    if (!nombre || !categoria || !precio || !descripcion) {
        mostrarMensaje('Por favor completa todos los campos obligatorios', 'error');
        return;
    }
    
    if (precio <= 0) {
        mostrarMensaje('El precio debe ser mayor a 0', 'error');
        return;
    }
    
    // Determinar icono según categoría
    const iconosPorCategoria = {
        'laptops': '💻',
        'smartphones': '📱',
        'accesorios': '🎧',
        'tablets': '📱'
    };
    
    const nuevoProducto = {
        id: Date.now(), // ID único basado en timestamp
        nombre: nombre,
        categoria: categoria,
        precio: precio,
        descripcion: descripcion,
        icono: iconosPorCategoria[categoria] || '📦',
        comentarios: []
    };
    
    productosPersonalizados.push(nuevoProducto);
    
    mostrarMensaje('Producto agregado exitosamente', 'exito');
    
    // Limpiar formulario
    document.getElementById('formulario-agregar-producto').reset();
    
    // Actualizar vista de productos
    renderizarProductos();
    
    // Navegar a la sección de productos
    setTimeout(() => {
        navegarSeccion('productos', categoria);
    }, 1500);
}

// Inicializar productos al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    renderizarProductos();
    configurarFiltros();
    
    // Configurar formulario de agregar producto
    const formularioAgregar = document.getElementById('formulario-agregar-producto');
    if (formularioAgregar) {
        formularioAgregar.addEventListener('submit', procesarFormularioAgregarProducto);
    }
});

