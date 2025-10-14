// Elementos del DOM
const btnAgregarProducto = document.getElementById('btnAgregarProducto');
const lightbox = document.getElementById('lightboxAgregarProducto');
const btnCerrarModal = document.getElementById('btnCerrarModal');
const btnCancelar = document.getElementById('btnCancelar');
const btnGuardar = document.getElementById('btnGuardar');
const inputNombre = document.getElementById('inputNombre');
const inputDescripcion = document.getElementById('inputDescripcion');
const contadorCaracteres = document.getElementById('contadorCaracteres');
const toast = document.getElementById('toast');

// Campos para categorías
const selectCategoria = document.getElementById('selectCategoria');
const campoNuevaCategoria = document.getElementById('campoNuevaCategoria');
const inputNuevaCategoria = document.getElementById('inputNuevaCategoria');
const btnAgregarCategoria = document.getElementById('btnAgregarCategoria');
const btnCancelarCategoria = document.getElementById('btnCancelarCategoria');

// Campos para imagen
const inputFoto = document.getElementById('inputFoto');
const vistaPrevia = document.getElementById('vistaPrevia');
const imagenPrevia = document.getElementById('imagenPrevia');

// Campos para lotes
const btnAgregarLote = document.getElementById('btnAgregarLote');
const campoNuevoLote = document.getElementById('campoNuevoLote');
const inputNombreLote = document.getElementById('inputNombreLote');
const inputStockLote = document.getElementById('inputStockLote');
const inputStockDefectuosoLote = document.getElementById('inputStockDefectuosoLote');
const inputFechaVencimiento = document.getElementById('inputFechaVencimiento');
const btnGuardarLote = document.getElementById('btnGuardarLote');
const btnCancelarLote = document.getElementById('btnCancelarLote');
const listaLotes = document.getElementById('listaLotes');

// Campos para el cálculo
const selectTipoUnidad = document.getElementById('selectTipoUnidad');
const labelUnidadesPorPack = document.getElementById('labelUnidadesPorPack');
const labelPrecioPack = document.getElementById('labelPrecioPack');
const inputUnidadesPorPack = document.getElementById('inputUnidadesPorPack');
const inputPrecioPack = document.getElementById('inputPrecioPack');
const inputPrecioUnidad = document.getElementById('inputPrecioUnidad');
const resultadoCalculo = document.getElementById('resultadoCalculo');

// Campos de precio mayorista
const seccionPrecioMayorista = document.getElementById('seccionPrecioMayorista');
const inputPrecioMayoristaDesde = document.getElementById('inputPrecioMayoristaDesde');
const inputPrecioMayorista = document.getElementById('inputPrecioMayorista');

// Elementos del modal de confirmación
const modalConfirmacionLote = document.getElementById('modalConfirmacionLote');
const mensajeConfirmacionLote = document.getElementById('mensajeConfirmacionLote');
const btnCancelarConfirmacionLote = document.getElementById('btnCancelarConfirmacionLote');
let btnAceptarConfirmacionLote = document.getElementById('btnAceptarConfirmacionLote');

// Array para almacenar categorías creadas
let categorias = [];

// Array para almacenar lotes
let lotes = [];

// Array principal para todos los productos
let productos = [];

// Variable para modo edición de lote
let idLoteEditando = null;

// Variable para modo edición de producto
let idProductoEditando = null;

// Elementos del modal de confirmación de PRODUCTO
const modalConfirmacionProducto = document.getElementById('modalConfirmacionProducto');
const mensajeConfirmacionProducto = document.getElementById('mensajeConfirmacionProducto');
const btnCancelarConfirmacionProducto = document.getElementById('btnCancelarConfirmacionProducto');
let btnAceptarConfirmacionProducto = document.getElementById('btnAceptarConfirmacionProducto');

// Función para abrir el lightbox
function abrirLightbox() {
    // Resetear estado de edición al abrir para agregar uno nuevo
    if (idProductoEditando === null) {
        document.querySelector('.modal__title').textContent = 'Agregar nuevo producto';
        btnGuardar.textContent = 'Guardar producto';
    }
    lightbox.classList.add('lightbox__active');
    setTimeout(() => {
        lightbox.classList.add('lightbox__visible');
        inputNombre.focus();
    }, 10);
}

// Función para cerrar el lightbox
function cerrarLightbox() {
    lightbox.classList.remove('lightbox__visible');
    setTimeout(() => {
        lightbox.classList.remove('lightbox__active');
    }, 300);
}

// Función para mostrar mensaje toast
function mostrarToast(mensaje) {
    toast.textContent = mensaje;
    toast.classList.add('toast__visible');

    setTimeout(() => {
        toast.classList.remove('toast__visible');
    }, 3000);
}

// Función para calcular stock y valor total
function calcularResultado() {
    // 1. Calcular el stock total sumando el stock de todos los lotes
    const stockTotal = lotes.reduce((total, lote) => total + (lote.stock || 0), 0);
    const unidadesPorPack = parseInt(inputUnidadesPorPack.value) || 1;
    const precioPack = parseFloat(inputPrecioPack.value) || 0;
    const precioUnidad = parseFloat(inputPrecioUnidad.value) || 0;
    const tipoUnidadValue = selectTipoUnidad.value;
    const tipoUnidadTexto = selectTipoUnidad.options[selectTipoUnidad.selectedIndex].text.toLowerCase();

    actualizarLabels();

    // 2. Calcular packs completos y unidades sueltas a partir del stock total calculado
    const packsCompletos = Math.floor(stockTotal / unidadesPorPack);
    const unidadesSueltas = stockTotal % unidadesPorPack;

    // 3. Calcular valor total
    const valorPacks = packsCompletos * precioPack;
    const valorUnidades = unidadesSueltas * precioUnidad;
    const valorTotal = valorPacks + valorUnidades;

    if (tipoUnidadValue === 'peso_variable') {
        const valorTotalPeso = stockTotal * precioPack; // Aquí precioPack es precio por kilo
        resultadoCalculo.innerHTML = `
                    Stock total: <span class="result__highlight">${stockTotal.toFixed(3)} kg</span> — valor total estimado: <span class="result__highlight">$${valorTotalPeso.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                `;
    } else {
        // 4. Formatear el resultado para mostrarlo
        const textoPacks = packsCompletos === 1 ? tipoUnidadTexto : `${tipoUnidadTexto}s`;

        resultadoCalculo.innerHTML = `
                    Stock total: <span class="result__highlight">${stockTotal} unidades</span> (<span class="result__highlight">${packsCompletos} ${textoPacks} y ${unidadesSueltas} sueltas</span>) — valor total estimado: <span class="result__highlight">$${valorTotal.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                `;
    }
}

// Event listeners para abrir/cerrar lightbox
btnAgregarProducto.addEventListener('click', (e) => {
    e.preventDefault();
    idProductoEditando = null; // Asegurarse de que no estamos en modo edición
    cerrarLightboxYResetear(abrirLightbox); // Resetear y luego abrir como callback
});
btnCerrarModal.addEventListener('click', cerrarLightboxYResetear);
btnCancelar.addEventListener('click', cerrarLightboxYResetear);

// Cerrar lightbox al hacer clic fuera del modal
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        cerrarLightboxYResetear();
    }
});

// --- LÓGICA DE PERSISTENCIA (LOCALSTORAGE) ---

function guardarProductosEnStorage() {
    localStorage.setItem('productosStock', JSON.stringify(productos));
}

function cargarProductosDeStorage() {
    const productosGuardados = localStorage.getItem('productosStock');
    if (productosGuardados) {
        productos = JSON.parse(productosGuardados);
    }
}

// --- LÓGICA DE RENDERIZADO ---

function renderizarCategorias() {
    const categoriasContainer = document.querySelector('.categorias__container');
    // Extraer categorías únicas de los productos, sin duplicados
    const categoriasUnicas = [...new Set(productos.map(p => p.categoriaNombre))];

    // Limpiar contenedor (dejando el botón "Todo")
    categoriasContainer.innerHTML = '<button class="categorias__item">Todo</button>';

    categoriasUnicas.forEach(catNombre => {
        if (catNombre) { // Asegurarse de no renderizar categorías vacías
            const btnCategoria = document.createElement('button');
            btnCategoria.className = 'categorias__item';
            btnCategoria.textContent = catNombre;
            categoriasContainer.appendChild(btnCategoria);
        }
    });
}

function renderizarProductos() {
    const productosContainer = document.querySelector('.productos__container');
    productosContainer.innerHTML = ''; // Limpiar antes de renderizar

    if (productos.length === 0) {
        productosContainer.innerHTML = '<p>Aún no has agregado ningún producto. ¡Empieza ahora!</p>';
        return;
    }

    productos.forEach(producto => {
        const stockTotal = producto.lotes.reduce((acc, lote) => acc + lote.stock, 0);
        const tipoUnidadTexto = producto.tipoUnidad.replace(/_/g, ' ');

        const lotesHTML = producto.lotes.map(lote => {
            const enUsoClass = lote.enUso ? 'producto_stock-lote--en-uso' : '';
            return `<h6 class="producto_stock producto_stock-lote producto_stock2 ${enUsoClass}">
                        <span class="producto_stock-lote-nombre">Lote: ${lote.nombre}</span> | Stock: ${lote.stock} | Vence: ${lote.fecha} | Defectuosos: ${lote.defectuoso}
                    </h6>`;
        }).join('');

        const productoCard = document.createElement('div');
        productoCard.className = 'productos__item';
        productoCard.innerHTML = `
            <h5 class="producto__title">${producto.nombre}</h5>
            <img class="producto__imagen" src="${producto.imagen}" alt="${producto.nombre}">
            <div class="producto__iconos-container">
                <img src="../assets/vectores/eliminar.svg" alt="Eliminar Producto" class="card__icon card__icon-eliminar" width="30" data-id="${producto.id}">
                <img src="../assets/vectores/editar.svg" alt="Editar Producto" class="card__icon card__icon-editar" width="30" data-id="${producto.id}">
            </div>
            <p class="producto__descripcion">${producto.descripcion}</p>
            <h5 class="producto__precio"> unidad $${producto.precioUnidad}</h5>
            <h5 class="producto__precio producto__precio2"> ${tipoUnidadTexto} $${producto.precioPack}</h5>
            <h6 class="producto_stock">Stock total: ${stockTotal}</h6>
            <h6 class="producto_stock producto_stock-seguridad producto_stock2">Stock seguridad: ${producto.stockSeguridad}</h6>
            <h6 class="producto_stock producto_stock-proveedor producto_stock2">Proveedor: ${producto.proveedorNombre}</h6>
            ${lotesHTML}
        `;
        productosContainer.appendChild(productoCard);
    });
}

function procesarFormularioProducto() {
    const nombre = inputNombre.value.trim();
    if (!nombre) {
        mostrarToast('Por favor, ingrese el nombre del producto');
        inputNombre.focus();
        return;
    }

    // Convertir imagen a Base64 para guardarla
    const archivoImagen = inputFoto.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
        // Si estamos en modo edición
        if (idProductoEditando) {
            const index = productos.findIndex(p => p.id === idProductoEditando);
            if (index !== -1) {
                const productoEditado = productos[index];
                productoEditado.nombre = inputNombre.value.trim();
                productoEditado.descripcion = inputDescripcion.value.trim();
                productoEditado.categoria = selectCategoria.value;
                productoEditado.categoriaNombre = selectCategoria.options[selectCategoria.selectedIndex].text;
                // Si se seleccionó una nueva imagen, usarla. Si no, mantener la anterior.
                if (archivoImagen) {
                    productoEditado.imagen = reader.result;
                }
                productoEditado.proveedor = selectProveedor.value;
                productoEditado.proveedorNombre = selectProveedor.options[selectProveedor.selectedIndex].text;
                productoEditado.tipoUnidad = selectTipoUnidad.value;
                productoEditado.unidadesPorPack = inputUnidadesPorPack.value;
                productoEditado.stockSeguridad = inputStockSeguridad.value;
                productoEditado.precioPack = inputPrecioPack.value;
                productoEditado.precioUnidad = inputPrecioUnidad.value;
                productoEditado.precioMayoristaDesde = inputPrecioMayoristaDesde.value;
                productoEditado.precioMayorista = inputPrecioMayorista.value;
                productoEditado.lotes = [...lotes];

                productos[index] = productoEditado;
                mostrarToast('Producto actualizado exitosamente');
            }
        } else {
            // Modo agregar nuevo producto
            const nuevoProducto = {
                id: Date.now(),
                nombre: inputNombre.value.trim(),
                descripcion: inputDescripcion.value.trim(),
                categoria: selectCategoria.value,
                categoriaNombre: selectCategoria.options[selectCategoria.selectedIndex].text,
                imagen: reader.result || '', // Usar imagen o string vacío
                proveedor: selectProveedor.value,
                proveedorNombre: selectProveedor.options[selectProveedor.selectedIndex].text,
                tipoUnidad: selectTipoUnidad.value,
                unidadesPorPack: inputUnidadesPorPack.value,
                stockSeguridad: inputStockSeguridad.value,
                precioPack: inputPrecioPack.value,
                precioUnidad: inputPrecioUnidad.value,
                precioMayoristaDesde: inputPrecioMayoristaDesde.value,
                precioMayorista: inputPrecioMayorista.value,
                lotes: [...lotes] // Copia de los lotes actuales
            };
            productos.push(nuevoProducto);
            mostrarToast('Producto guardado exitosamente');
        }

        guardarProductosEnStorage(); // Guardar cambios en localStorage
        renderizarTodo(); // Actualizar la UI
        cerrarLightboxYResetear(); // Cerrar y limpiar el modal
    };

    if (archivoImagen) {
        reader.readAsDataURL(archivoImagen);
    } else {
        // Si no se selecciona una nueva imagen, continuar sin leer archivo
        reader.onloadend();
    }
}

function cerrarLightboxYResetear(callback) {
    cerrarLightbox();
    idProductoEditando = null; // Salir del modo edición
    setTimeout(() => {
        document.getElementById('formProducto').reset();
        // NUEVO: Asegurarse de que la propiedad 'enUso' se limpia al resetear
        lotes.forEach(lote => {
            if (lote.hasOwnProperty('enUso')) {
                delete lote.enUso;
            }
        });
        lotes = [];
        idLoteEditando = null;
        document.querySelector('.modal__title').textContent = 'Agregar nuevo producto';
        btnGuardar.textContent = 'Guardar producto';
        renderizarLotes();
        campoNuevoLote.style.display = 'none';
        btnAgregarLote.style.display = 'block';
        campoNuevaCategoria.style.display = 'none';
        vistaPrevia.style.display = 'none';
        imagenPrevia.src = '';
        actualizarContador();
        actualizarLabels();
        calcularResultado();
        if (typeof callback === 'function') {
            callback();
        }
    }, 300);
}

// Event listener para guardar producto
btnGuardar.addEventListener('click', procesarFormularioProducto);

// Función para actualizar labels dinámicos
function actualizarLabels() {
    const tipoUnidadValue = selectTipoUnidad.value;
    const tipoUnidadTexto = selectTipoUnidad.options[selectTipoUnidad.selectedIndex].text.toLowerCase();
    const labelStockLote = document.getElementById('labelStockLote');
    const labelPrecioUnidad = document.querySelector('label[for="inputPrecioUnidad"]');

    if (tipoUnidadValue === 'peso_variable') {
        // Ocultar campos no necesarios y cambiar labels
        inputUnidadesPorPack.parentElement.style.display = 'none';
        inputPrecioUnidad.parentElement.style.display = 'none';
        labelPrecioPack.textContent = 'Precio por Kilo';
        seccionPrecioMayorista.style.display = 'block';
        labelStockLote.textContent = 'Peso Total de la Compra (en Kg)';
        inputStockLote.step = '0.001'; // Permitir decimales para el peso
        inputStockLote.placeholder = 'Ej: 30.500';
    } else {
        // Mostrar campos y restaurar labels
        inputUnidadesPorPack.parentElement.style.display = 'block';
        inputPrecioUnidad.parentElement.style.display = 'block';
        seccionPrecioMayorista.style.display = 'none';
        labelStockLote.textContent = 'Stock de este lote (unidades)';
        inputStockLote.step = '1';
        inputStockLote.placeholder = 'Ej: 50';

        if (tipoUnidadValue.startsWith('rollos_por_')) {
            const contenedor = tipoUnidadValue.split('_')[2]; // 'caja' o 'fardo'
            labelUnidadesPorPack.textContent = `Rollos por ${contenedor}`;
            labelPrecioUnidad.textContent = 'Precio por rollo suelto (con recargo)';
        } else {
            labelUnidadesPorPack.textContent = `Unidades por ${tipoUnidadTexto}`;
            labelPrecioUnidad.textContent = 'Precio por unidad suelta (con recargo)';
        }

        // Actualizar label de precio con el artículo correcto
        const unidadesFemeninas = ['caja', 'unidad', 'kilos por caja', 'kilos pieza', 'rollos por caja'];
        const esFemenino = unidadesFemeninas.includes(tipoUnidadTexto);
        const articulo = esFemenino ? 'la' : 'el';
        // Para "rollos por caja/fardo", el texto principal es el contenedor.
        const genero = esFemenino ? 'completa' : 'completo';
        labelPrecioPack.textContent = `Precio de ${articulo} ${tipoUnidadTexto} ${genero}`;
    }
}

// Función para mostrar/ocultar campo de nueva categoría
selectCategoria.addEventListener('change', (e) => {
    if (e.target.value === 'crear_nueva') {
        campoNuevaCategoria.style.display = 'block';
        inputNuevaCategoria.focus();
    } else {
        campoNuevaCategoria.style.display = 'none';
        inputNuevaCategoria.value = '';
    }
});

// Función para agregar nueva categoría
btnAgregarCategoria.addEventListener('click', () => {
    const nombreCategoria = inputNuevaCategoria.value.trim();

    if (!nombreCategoria) {
        mostrarToast('Por favor, ingrese el nombre de la categoría');
        inputNuevaCategoria.focus();
        return;
    }

    // Verificar si la categoría ya existe
    const categoriaExiste = categorias.some(cat => cat.toLowerCase() === nombreCategoria.toLowerCase());

    if (categoriaExiste) {
        mostrarToast('Esta categoría ya existe');
        inputNuevaCategoria.focus();
        return;
    }

    // Agregar la categoría al array
    categorias.push(nombreCategoria);

    // Crear el option y agregarlo antes de "Crear nueva categoría"
    const nuevaOpcion = document.createElement('option');
    nuevaOpcion.value = nombreCategoria.toLowerCase().replace(/\s+/g, '_');
    nuevaOpcion.textContent = nombreCategoria;

    // Insertar antes de la opción "Crear nueva categoría"
    const opcionCrear = selectCategoria.querySelector('option[value="crear_nueva"]');
    selectCategoria.insertBefore(nuevaOpcion, opcionCrear);

    // Seleccionar la nueva categoría
    selectCategoria.value = nuevaOpcion.value;

    // Ocultar el campo y limpiar
    campoNuevaCategoria.style.display = 'none';
    inputNuevaCategoria.value = '';

    mostrarToast(`Categoría "${nombreCategoria}" agregada exitosamente`);
});

// Función para cancelar creación de categoría
btnCancelarCategoria.addEventListener('click', () => {
    selectCategoria.value = '';
    campoNuevaCategoria.style.display = 'none';
    inputNuevaCategoria.value = '';
});

// Permitir agregar categoría con Enter
inputNuevaCategoria.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        btnAgregarCategoria.click();
    }
});

// Función para mostrar vista previa de imagen
inputFoto.addEventListener('change', (e) => {
    const archivo = e.target.files[0];

    if (archivo) {
        // Validar que sea una imagen
        if (!archivo.type.startsWith('image/')) {
            mostrarToast('Por favor, seleccione un archivo de imagen válido');
            inputFoto.value = '';
            vistaPrevia.style.display = 'none';
            return;
        }

        // Crear URL temporal para la vista previa
        const reader = new FileReader();

        reader.onload = (event) => {
            imagenPrevia.src = event.target.result;
            vistaPrevia.style.display = 'block';
        };

        reader.readAsDataURL(archivo);
    } else {
        // Si no hay archivo, ocultar vista previa
        vistaPrevia.style.display = 'none';
        imagenPrevia.src = '';
    }
});

// Función para actualizar contador de caracteres
function actualizarContador() {
    const longitud = inputDescripcion.value.length;
    contadorCaracteres.textContent = `${longitud}/45`;
}

// Event listener para el contador de caracteres
inputDescripcion.addEventListener('input', actualizarContador);

// Funciones para manejo de lotes
btnAgregarLote.addEventListener('click', () => {
    campoNuevoLote.style.display = 'block';
    btnAgregarLote.style.display = 'none';
    inputNombreLote.focus();
});

btnCancelarLote.addEventListener('click', () => {
    campoNuevoLote.style.display = 'none';
    btnAgregarLote.style.display = 'block';
    inputNombreLote.value = '';
    inputStockLote.value = '0';
    inputStockDefectuosoLote.value = '0';
    inputFechaVencimiento.value = '';
});

btnGuardarLote.addEventListener('click', () => {
    let nombreLote = inputNombreLote.value.trim();
    const fechaVencimiento = inputFechaVencimiento.value;
    const esPesoVariable = selectTipoUnidad.value === 'peso_variable';
    // Usar parseFloat si es peso variable, sino parseInt
    const stockBruto = esPesoVariable ? parseFloat(inputStockLote.value) || 0 : parseInt(inputStockLote.value) || 0;
    const stockLote = esPesoVariable ? parseFloat(inputStockLote.value) || 0 : parseInt(inputStockLote.value) || 0;
    const stockDefectuoso = parseInt(inputStockDefectuosoLote.value) || 0;

    if (!nombreLote) {
        mostrarToast('Por favor, ingrese el nombre del lote');
        inputNombreLote.focus();
        return;
    }

    if (!fechaVencimiento) {
        mostrarToast('Por favor, seleccione la fecha de vencimiento');
        inputFechaVencimiento.focus();
        return;
    }

    if (stockLote <= 0) {
        mostrarToast(esPesoVariable ? 'El peso total debe ser mayor a cero' : 'El stock del lote debe ser mayor a cero');
        inputStockLote.focus();
        return;
    }

    if (stockDefectuoso > stockLote) {
        mostrarToast('El stock defectuoso no puede ser mayor al stock del lote');
        inputStockDefectuosoLote.focus();
        return;
    }

    if (idLoteEditando) {
        // --- MODO EDICIÓN ---
        const index = lotes.findIndex(l => l.id === idLoteEditando);
        if (index !== -1) {
            lotes[index].nombre = nombreLote;
            lotes[index].fecha = fechaVencimiento;
            lotes[index].stock = stockBruto - stockDefectuoso;
            lotes[index].defectuoso = stockDefectuoso;
            mostrarToast(`Lote "${nombreLote}" actualizado`);
        }
        idLoteEditando = null; // Salir del modo edición
    } else {
        // --- MODO AGREGAR ---
        // Verificar si el lote ya existe
        const loteExiste = lotes.some(lote => lote.nombre.toLowerCase() === nombreLote.toLowerCase());

        if (loteExiste) {
            mostrarToast('Este lote ya existe');
            inputNombreLote.focus();
            return;
        }

        // NUEVO: Si es el primer lote, marcarlo como "enUso" por defecto.
        const esPrimerLote = lotes.length === 0;

        const stockNeto = stockLote - stockDefectuoso;

        // Agregar lote al array
        const nuevoLote = {
            id: Date.now(),
            nombre: nombreLote,
            fecha: fechaVencimiento,
            stock: stockNeto, // Guardamos el stock neto
            defectuoso: stockDefectuoso, // Guardamos el defectuoso para mostrarlo
            enUso: esPrimerLote // NUEVO: Marcar como en uso si es el primero
        };

        lotes.push(nuevoLote);
        mostrarToast(`Lote "${nombreLote}" agregado exitosamente`);
    }

    renderizarLotes();
    calcularResultado(); // Recalcular el total con el nuevo lote

    // Limpiar campos y ocultar formulario
    inputNombreLote.value = '';
    inputFechaVencimiento.value = '';
    inputStockLote.value = '0';
    inputStockDefectuosoLote.value = '0';
    campoNuevoLote.style.display = 'none';
    btnAgregarLote.style.display = 'block';
    btnGuardarLote.textContent = 'Guardar lote'; // Restaurar texto del botón
    inputNombreLote.disabled = false;

    inputStockLote.value = '0';
    inputStockDefectuosoLote.value = '0';
    campoNuevoLote.style.display = 'none';
    btnAgregarLote.style.display = 'block';

    mostrarToast(`Lote "${nombreLote}" agregado exitosamente`);
});

// NUEVO: Función para marcar un lote como "en uso"
window.marcarLoteEnUso = function (idLoteSeleccionado) {
    lotes.forEach(lote => {
        lote.enUso = (lote.id === idLoteSeleccionado);
    });
    // Volver a renderizar para mostrar el cambio visual (resaltado)
    renderizarLotes();
};


// Función para renderizar la lista de lotes
function renderizarLotes() {
    const esPesoVariable = selectTipoUnidad.value === 'peso_variable';
    if (lotes.length === 0) {
        listaLotes.innerHTML = '<p style="font-size: 0.85rem; color: var(--color-text-light); text-align: center;">No hay lotes agregados</p>';
        return;
    }

    listaLotes.innerHTML = lotes.map(lote => {
        // NUEVO: Determinar si el radio button debe estar marcado
        const isChecked = lote.enUso ? 'checked' : '';

        const fecha = new Date(lote.fecha + 'T00:00:00');
        const fechaFormateada = fecha.toLocaleDateString('es-AR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });

        const textoDefectuoso = lote.defectuoso > 0 ?
            `<div class="lote__detalle lote__detalle--defecto">Defectuosos: ${lote.defectuoso}</div>` :
            '';

        const textoStock = esPesoVariable ?
            `<div class="lote__detalle">Peso Total: ${lote.stock.toFixed(3)} kg</div>` :
            `<div class="lote__detalle">Stock: ${lote.stock}</div>`;

        return `
                    <div class="lote ${lote.enUso ? 'lote--en-uso' : ''}">
                        <div class="lote__info">
                            <div class="lote__nombre-wrapper">
                                <span class="lote__nombre">${lote.nombre}</span>
                                <div class="lote__selector">
                                    <input type="radio" name="lote_en_uso" id="lote_en_uso_${lote.id}" value="${lote.id}" ${isChecked} onchange="marcarLoteEnUso(${lote.id})">
                                    <label for="lote_en_uso_${lote.id}" class="lote__selector-label">${lote.enUso ? 'En uso' : 'Usar'}</label>
                                </div>
                            </div>
                        </div> 
                        <div class="lote__fila-inferior">
                            <div class="lote__detalles-grupo">
                                ${textoStock}
                                ${textoDefectuoso}
                                <div class="lote__detalle">Vence: ${fechaFormateada}</div>
                            </div>
                            <div class="lote__acciones">
                                <button type="button" class="lote__editar" onclick="editarLote(${lote.id})">Editar</button>
                                <button type="button" class="lote__eliminar" onclick="eliminarLote(${lote.id})">Eliminar</button>
                            </div>
                        </div>
                    </div>
                `;
    }).join('');
}

// Función para cargar un lote para edición
window.editarLote = function (id) {
    const lote = lotes.find(l => l.id === id);
    if (!lote) return;

    // Entrar en modo edición
    idLoteEditando = id;

    // Llenar el formulario con los datos del lote
    inputNombreLote.value = lote.nombre;
    inputFechaVencimiento.value = lote.fecha;
    inputStockLote.value = lote.stock + lote.defectuoso; // Mostrar stock bruto
    inputStockDefectuosoLote.value = lote.defectuoso;

    // Mostrar el formulario, cambiar texto del botón y deshabilitar nombre
    campoNuevoLote.style.display = 'block';
    btnAgregarLote.style.display = 'none';
    btnGuardarLote.textContent = 'Actualizar lote';
    inputNombreLote.disabled = true; // No se puede cambiar el nombre del lote
    inputFechaVencimiento.focus();
};

// Función global para eliminar lote
window.eliminarLote = function (id) {
    const lote = lotes.find(l => l.id === id);
    if (!lote) return;

    const mensaje = `¿Deseas eliminar el lote "${lote.nombre}"?\nEsta acción no se puede deshacer.`;

    const eraLoteEnUso = lote.enUso;

    mostrarModalConfirmacion(mensaje, () => {
        // Lógica de eliminación que se ejecuta al confirmar
        lotes = lotes.filter(l => l.id !== id);

        // NUEVO: Si se eliminó el lote en uso y quedan otros, marcar el primero como nuevo lote en uso.
        if (eraLoteEnUso && lotes.length > 0) {
            lotes[0].enUso = true;
        }

        renderizarLotes();
        calcularResultado();
        mostrarToast(`Lote "${lote.nombre}" eliminado`);
    });
};

// Función para mostrar el modal de confirmación
function mostrarModalConfirmacion(mensaje, onConfirm) {
    mensajeConfirmacionLote.textContent = mensaje;
    modalConfirmacionLote.classList.add('lightbox__active');
    setTimeout(() => modalConfirmacionLote.classList.add('lightbox__visible'), 10);

    // Clonar y reemplazar el botón para limpiar listeners antiguos
    const nuevoBotonAceptar = btnAceptarConfirmacionLote.cloneNode(true);
    btnAceptarConfirmacionLote.parentNode.replaceChild(nuevoBotonAceptar, btnAceptarConfirmacionLote);
    btnAceptarConfirmacionLote = nuevoBotonAceptar;

    btnAceptarConfirmacionLote.onclick = () => {
        onConfirm();
        cerrarModalConfirmacion();
    };
}

// Función para cerrar el modal de confirmación
function cerrarModalConfirmacion() {
    modalConfirmacionLote.classList.remove('lightbox__visible');
    setTimeout(() => modalConfirmacionLote.classList.remove('lightbox__active'), 300);
}

btnCancelarConfirmacionLote.addEventListener('click', cerrarModalConfirmacion);
modalConfirmacionLote.addEventListener('click', (e) => {
    if (e.target === modalConfirmacionLote) cerrarModalConfirmacion();
});

// --- LÓGICA DE EDICIÓN Y ELIMINACIÓN DE PRODUCTOS ---

document.querySelector('.productos__container').addEventListener('click', (e) => {
    const id = e.target.dataset.id;
    if (!id) return;

    // Si se hizo clic en el icono de editar
    if (e.target.classList.contains('card__icon-editar')) {
        const producto = productos.find(p => p.id == id);
        if (producto) {
            idProductoEditando = producto.id;
            cargarProductoEnFormulario(producto);
        }
    }

    // Si se hizo clic en el icono de eliminar
    if (e.target.classList.contains('card__icon-eliminar')) {
        const producto = productos.find(p => p.id == id);
        if (producto) {
            const mensaje = `¿Está seguro que quiere eliminar el producto "${producto.nombre}"?\nEsta acción no se puede deshacer.`;
            mostrarModalConfirmacionProducto(mensaje, () => {
                productos = productos.filter(p => p.id != id);
                guardarProductosEnStorage();
                renderizarTodo();
                mostrarToast(`Producto "${producto.nombre}" eliminado.`);
            });
        }
    }
});

function cargarProductoEnFormulario(producto) {
    document.querySelector('.modal__title').textContent = 'Editar Producto';
    btnGuardar.textContent = 'Actualizar Producto';

    inputNombre.value = producto.nombre;
    inputDescripcion.value = producto.descripcion;
    selectCategoria.value = producto.categoria;
    selectProveedor.value = producto.proveedor;
    selectTipoUnidad.value = producto.tipoUnidad;
    inputUnidadesPorPack.value = producto.unidadesPorPack;
    inputStockSeguridad.value = producto.stockSeguridad;
    inputPrecioPack.value = producto.precioPack;
    inputPrecioUnidad.value = producto.precioUnidad;
    inputPrecioMayoristaDesde.value = producto.precioMayoristaDesde;
    inputPrecioMayorista.value = producto.precioMayorista;

    // Cargar imagen
    if (producto.imagen) {
        imagenPrevia.src = producto.imagen;
        vistaPrevia.style.display = 'block';
    }

    lotes = [...producto.lotes]; // Cargar los lotes del producto
    renderizarLotes();

    // Disparar los cálculos y la actualización de labels con los datos cargados
    actualizarLabels();
    calcularResultado();

    abrirLightbox();
}

// Permitir agregar lote con Enter en el nombre
inputNombreLote.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        inputFechaVencimiento.focus();
    }
});

// Event listeners para actualizar el cálculo en tiempo real
inputUnidadesPorPack.addEventListener('input', calcularResultado);
inputPrecioPack.addEventListener('input', calcularResultado);
inputPrecioUnidad.addEventListener('input', calcularResultado);
selectTipoUnidad.addEventListener('change', () => {
    actualizarLabels();
    calcularResultado();
});

// --- MODAL DE CONFIRMACIÓN DE PRODUCTO ---

function mostrarModalConfirmacionProducto(mensaje, onConfirm) {
    mensajeConfirmacionProducto.textContent = mensaje;
    modalConfirmacionProducto.classList.add('lightbox__active');
    setTimeout(() => modalConfirmacionProducto.classList.add('lightbox__visible'), 10);

    const nuevoBotonAceptar = btnAceptarConfirmacionProducto.cloneNode(true);
    btnAceptarConfirmacionProducto.parentNode.replaceChild(nuevoBotonAceptar, btnAceptarConfirmacionProducto);
    btnAceptarConfirmacionProducto = nuevoBotonAceptar;

    btnAceptarConfirmacionProducto.onclick = () => {
        onConfirm();
        cerrarModalConfirmacionProducto();
    };
}

function cerrarModalConfirmacionProducto() {
    modalConfirmacionProducto.classList.remove('lightbox__visible');
    setTimeout(() => modalConfirmacionProducto.classList.remove('lightbox__active'), 300);
}

btnCancelarConfirmacionProducto.addEventListener('click', cerrarModalConfirmacionProducto);
modalConfirmacionProducto.addEventListener('click', (e) => {
    if (e.target === modalConfirmacionProducto) cerrarModalConfirmacionProducto();
});

function renderizarTodo() {
    renderizarCategorias();
    renderizarProductos();
}

// --- INICIALIZACIÓN AL CARGAR LA PÁGINA ---
document.addEventListener('DOMContentLoaded', () => {
    // Cargar productos y luego poblar el dropdown de categorías
    cargarProductosDeStorage();
    poblarSelectCategorias(); // Poblar el select del modal
    renderizarTodo();
    actualizarLabels();
    calcularResultado();
    renderizarLotes();
});

function poblarSelectCategorias() {
    // Extraer categorías únicas de todos los productos guardados
    const categoriasGuardadas = [...new Set(productos.map(p => p.categoriaNombre))];
    const opcionCrear = selectCategoria.querySelector('option[value="crear_nueva"]');

    categoriasGuardadas.forEach(nombreCategoria => {
        if (nombreCategoria) {
            const valorCategoria = nombreCategoria.toLowerCase().replace(/\s+/g, '_');
            // Evitar duplicados si ya existe
            if (!selectCategoria.querySelector(`option[value="${valorCategoria}"]`)) {
                const nuevaOpcion = document.createElement('option');
                nuevaOpcion.value = valorCategoria;
                nuevaOpcion.textContent = nombreCategoria;
                selectCategoria.insertBefore(nuevaOpcion, opcionCrear);
            }
        }
    });
}