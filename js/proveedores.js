// Elementos del DOM
const botonAgregar = document.getElementById('boton-agregar');
const modalOverlay = document.getElementById('modal-overlay');
const botonCerrarModal = document.getElementById('boton-cerrar-modal');
const botonCancelar = document.getElementById('boton-cancelar');
const botonAceptar = document.getElementById('boton-aceptar');
const formularioProveedor = document.getElementById('formulario-proveedor');
const listadoProveedores = document.getElementById('listado-proveedores');
const notificacion = document.getElementById('notificacion');
const filtroNombre = document.getElementById('filtro-nombre');
const filtroProductos = document.getElementById('filtro-productos');

// Elementos del modal de confirmación
const confirmModalOverlay = document.getElementById('confirm-modal-overlay');
const confirmModalMensaje = document.getElementById('confirm-modal-mensaje');
const confirmModalAceptar = document.getElementById('confirm-modal-aceptar');
const confirmModalCancelar = document.getElementById('confirm-modal-cancelar');

// Estado de la aplicación
let modoEdicion = false;
let idProveedorActual = null;

// Iconos SVG
const iconoEditar = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168l10-10zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3.086L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325z"/>
            </svg>`;
const iconoEliminar = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
            </svg>`;

// Proveedores en localStorage
let proveedores = JSON.parse(localStorage.getItem('proveedores')) || [];

// Mostrar proveedores existentes
function renderizarProveedores() {
    listadoProveedores.innerHTML = '';

    // Filtrar proveedores
    const nombreFiltro = filtroNombre.value.toLowerCase();
    const productosFiltro = filtroProductos.value.toLowerCase();

    const proveedoresFiltrados = proveedores.filter(proveedor => {
        const coincideNombre = proveedor.nombre.toLowerCase().includes(nombreFiltro);
        const coincideProductos = proveedor.productos.toLowerCase().includes(productosFiltro);
        return coincideNombre && (productosFiltro ? coincideProductos : true);
    });

    proveedoresFiltrados.forEach(proveedor => {
        const tarjeta = document.createElement('article');
        tarjeta.className = 'tarjeta-proveedor';
        tarjeta.dataset.id = proveedor.id;

        const botonEditar = document.createElement('button');
        botonEditar.className = 'tarjeta-proveedor__boton-accion tarjeta-proveedor__boton-accion--editar';
        botonEditar.innerHTML = iconoEditar;
        botonEditar.title = 'Editar Proveedor';
        botonEditar.onclick = () => editarProveedor(proveedor.id);

        const botonEliminar = document.createElement('button');
        botonEliminar.className = 'tarjeta-proveedor__boton-accion tarjeta-proveedor__boton-accion--eliminar';
        botonEliminar.innerHTML = iconoEliminar;
        botonEliminar.title = 'Eliminar Proveedor';
        botonEliminar.onclick = () => eliminarProveedor(proveedor.id);

        const titulo = document.createElement('h3');
        titulo.className = 'tarjeta-proveedor__titulo';
        titulo.textContent = proveedor.nombre;

        const detalleCuit = document.createElement('p');
        detalleCuit.className = 'tarjeta-proveedor__detalle tarjeta-proveedor__detalle--cuit';
        detalleCuit.textContent = proveedor.cuit ? `CUIT: ${proveedor.cuit}` : 'CUIT: no informado';

        const detalleDireccion = document.createElement('p');
        detalleDireccion.className = 'tarjeta-proveedor__detalle';
        detalleDireccion.textContent = proveedor.direccion ? `Dirección: ${proveedor.direccion}` : 'Dirección: no informado';

        const detalleProductos = document.createElement('p');
        detalleProductos.className = 'tarjeta-proveedor__detalle';
        detalleProductos.textContent = proveedor.productos ? `Productos: ${proveedor.productos}` : 'Productos: no informado';

        const contenedorTelefono = document.createElement('div');
        contenedorTelefono.className = 'tarjeta-proveedor__detalle';

        if (proveedor.telefono) {
            contenedorTelefono.classList.add('tarjeta-proveedor__detalle-con-boton');

            const textoTelefono = document.createElement('span');
            textoTelefono.textContent = `WhatsApp: ${proveedor.telefono}`;

            const botonContactar = document.createElement('button');
            botonContactar.textContent = 'Contactar';
            botonContactar.className = 'boton boton-contactar';
            botonContactar.onclick = function () {
                const mensaje = "Hola! Queremos conocer tus promociones..";
                const numeroLimpio = proveedor.telefono.replace(/\D/g, ''); // Elimina todo lo que no sea dígito
                const url = `https://wa.me/54${numeroLimpio}?text=${encodeURIComponent(mensaje)}`;
                window.open(url, '_blank');
            };

            contenedorTelefono.appendChild(textoTelefono);
            contenedorTelefono.appendChild(botonContactar);
        } else {
            contenedorTelefono.textContent = 'WhatsApp: no informado';
        }

        tarjeta.appendChild(botonEliminar);
        tarjeta.appendChild(botonEditar);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(detalleCuit);
        tarjeta.appendChild(detalleDireccion);
        tarjeta.appendChild(detalleProductos);
        tarjeta.appendChild(contenedorTelefono);

        listadoProveedores.appendChild(tarjeta);
    });
}

// Abrir modal
function abrirModal(id = null) {
    const modalTitulo = document.getElementById('modal-titulo');
    formularioProveedor.reset();

    if (id) {
        // Modo Edición
        modoEdicion = true;
        idProveedorActual = id;
        const proveedor = proveedores.find(p => p.id === id);
        if (proveedor) {
            modalTitulo.textContent = 'Editar Proveedor';
            document.getElementById('nombre-proveedor').value = proveedor.nombre;
            document.getElementById('direccion-proveedor').value = proveedor.direccion;
            document.getElementById('cuit-proveedor').value = proveedor.cuit;
            document.getElementById('telefono-proveedor').value = proveedor.telefono;
            document.getElementById('productos-proveedor').value = proveedor.productos;
        }
    } else {
        // Modo Agregar
        modoEdicion = false;
        idProveedorActual = null;
        modalTitulo.textContent = 'Agregar Proveedor';
    }

    modalOverlay.classList.add('modal-overlay--visible');
    document.body.style.overflow = 'hidden';

    // Enfocar primer campo
    document.getElementById('nombre-proveedor').focus();
}

// Cerrar modal
function cerrarModal() {
    modalOverlay.classList.remove('modal-overlay--visible');
    document.body.style.overflow = '';
    formularioProveedor.reset();
    modoEdicion = false;
    idProveedorActual = null;
}

// Editar proveedor
function editarProveedor(id) {
    abrirModal(id);
}

// Función para mostrar el modal de confirmación
function mostrarConfirmacion(mensaje, onConfirm) {
    // Hacemos que el botón de aceptar sea local a esta función para evitar problemas de referencia.
    const botonAceptarActual = document.getElementById('confirm-modal-aceptar');

    confirmModalMensaje.textContent = mensaje;
    confirmModalOverlay.classList.add('modal-overlay--visible');

    // Limpiar listeners anteriores para evitar múltiples ejecuciones
    // La forma más segura es reemplazar el nodo para eliminar todos los listeners asociados.
    const nuevoBotonAceptar = botonAceptarActual.cloneNode(true);
    botonAceptarActual.parentNode.replaceChild(nuevoBotonAceptar, botonAceptarActual);

    // Asignamos el evento al nuevo botón.
    nuevoBotonAceptar.addEventListener('click', () => {
        if (typeof onConfirm === 'function') {
            onConfirm();
        }
        cerrarConfirmacion(); // Se cierra después de ejecutar la acción.
    });
}

function cerrarConfirmacion() {
    confirmModalOverlay.classList.remove('modal-overlay--visible');
}

// Eliminar proveedor
function eliminarProveedor(id) {
    const proveedor = proveedores.find(p => p.id === id);
    if (!proveedor) return;

    mostrarConfirmacion(`¿Estás seguro de que deseas eliminar a "${proveedor.nombre}"?\nEsta acción no se puede deshacer.`, () => {
        // 1. Actualizar la lista en memoria
        proveedores = proveedores.filter(p => p.id !== id);
        // 2. Guardar la lista actualizada en localStorage
        localStorage.setItem('proveedores', JSON.stringify(proveedores));
        // 3. Renderizar la UI (ahora usará la lista correcta)
        renderizarProveedores();

        const notif = document.getElementById('notificacion');
        notif.textContent = 'Proveedor eliminado exitosamente';
        notif.style.background = 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)';
        mostrarNotificacion(1500); // Mostrar por 1.5 segundos

        setTimeout(() => {
            notif.textContent = 'Proveedor guardado exitosamente';
            notif.style.background = '';
        }, 1600); // Restaurar después de que se oculte
    });
}

function guardarEnLocalStorage() {
    localStorage.setItem('proveedores', JSON.stringify(proveedores));
}

// Mostrar notificación
function mostrarNotificacion(duration = 3000) {
    notificacion.classList.add('notificacion--visible');

    setTimeout(() => {
        notificacion.classList.remove('notificacion--visible');
    }, duration);
}

// Event Listeners
botonAgregar.addEventListener('click', () => abrirModal());
botonCerrarModal.addEventListener('click', cerrarModal);
botonCancelar.addEventListener('click', cerrarModal);

// Listeners del modal de confirmación
confirmModalCancelar.addEventListener('click', cerrarConfirmacion);
confirmModalOverlay.addEventListener('click', (e) => {
    if (e.target === confirmModalOverlay) {
        cerrarConfirmacion();
    }
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        cerrarModal();
    }
});

formularioProveedor.addEventListener('submit', (e) => {
    e.preventDefault();

    if (modoEdicion && idProveedorActual) {
        // Actualizar proveedor existente
        const index = proveedores.findIndex(p => p.id === idProveedorActual);
        if (index !== -1) {
            proveedores[index].nombre = document.getElementById('nombre-proveedor').value.trim();
            proveedores[index].direccion = document.getElementById('direccion-proveedor').value.trim();
            proveedores[index].cuit = document.getElementById('cuit-proveedor').value.trim();
            proveedores[index].telefono = document.getElementById('telefono-proveedor').value.trim();
            proveedores[index].productos = document.getElementById('productos-proveedor').value.trim();
        }
    } else {
        // Agregar nuevo proveedor
        const nuevoProveedor = {
            id: Date.now(), // ID único
            nombre: document.getElementById('nombre-proveedor').value.trim(),
            direccion: document.getElementById('direccion-proveedor').value.trim(),
            cuit: document.getElementById('cuit-proveedor').value.trim(),
            telefono: document.getElementById('telefono-proveedor').value.trim(),
            productos: document.getElementById('productos-proveedor').value.trim()
        };
        proveedores.push(nuevoProveedor);
    }
    guardarEnLocalStorage();
    renderizarProveedores(proveedores); // Pasamos la lista actualizada
    mostrarNotificacion();
    cerrarModal();
});

// Filtrado en tiempo real
filtroNombre.addEventListener('input', renderizarProveedores);
filtroProductos.addEventListener('input', renderizarProveedores);

// Inicializar
renderizarProveedores();