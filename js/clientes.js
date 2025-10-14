document.addEventListener('DOMContentLoaded', function () {
    const botonCerrarFormulario = document.getElementById('cerrarFormulario');
    const botonAgregarCliente = document.getElementById('agregarCliente');
    const formularioContenedor = document.getElementById('formulario');

    if (botonAgregarCliente && formularioContenedor) {
        botonAgregarCliente.addEventListener('click', () => {
            formularioContenedor.classList.toggle('visible');
        });
    }

    // --- LÓGICA PARA BOTONES DE CONDICIÓN DE CLIENTE ---
    const botonesCondicion = document.querySelectorAll('.clienteitem');

    if (botonesCondicion.length > 0) {
        botonesCondicion.forEach(boton => {
            boton.addEventListener('click', (e) => {
                e.preventDefault(); // Prevenir que el botón envíe el formulario

                const itemPadre = boton.parentElement;
                const contenido = itemPadre.querySelector('.cliente__contenido');
                const estaActivo = contenido.classList.contains('cliente__contenido--visible');

                // 1. Cerrar todos los contenidos y desactivar todos los botones
                document.querySelectorAll('.cliente__contenido').forEach(cont => {
                    cont.classList.remove('cliente__contenido--visible');
                });
                document.querySelectorAll('.clienteitem').forEach(btn => {
                    btn.classList.remove('activo');
                });

                // 2. Si el que se clickeó no estaba activo, se abre.
                if (!estaActivo) {
                    contenido.classList.add('cliente__contenido--visible');
                    boton.classList.add('activo');
                }
            });
        });
    }

    if (botonCerrarFormulario && formularioContenedor) {
        botonCerrarFormulario.addEventListener('click', () => {
            formularioContenedor.classList.remove('visible');
        });
    }
    const form = document.getElementById('clientForm');
    const notificacion = document.getElementById('notificacion');
    const listaClientesContenedor = document.getElementById('listaClientes');

    // Nuevos elementos del DOM
    const identificadorClienteSpan = document.getElementById('identificador_cliente');
    const agregarRedSocialBtn = document.getElementById('agregar_red_social');
    const redesSocialesContenedor = document.getElementById('redes_sociales_contenedor');

    const mostrarNotificacion = (mensaje, tipo = 'exito') => {
        notificacion.textContent = mensaje;
        notificacion.style.backgroundColor = tipo === 'error' ? 'var(--color_error)' : 'var(--color_exito)';
        notificacion.classList.add('visible');
        setTimeout(() => {
            notificacion.classList.remove('visible');
        }, 3000);
    };

    const copyToClipboard = (text, message) => {
        navigator.clipboard.writeText(text).then(() => {
            mostrarNotificacion(message);
        }).catch(err => {
            console.error('Error al copiar: ', err);
            mostrarNotificacion('Error al copiar', 'error');
        });
    };

    // Hacer funciones disponibles globalmente para otros módulos
    window.mostrarNotificacion = mostrarNotificacion;
    window.copyToClipboard = copyToClipboard;

    // --- ICONOS SVG ---
    const iconoEditar = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/><path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5v11z"/></svg>`;
    const iconoCopiar = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z"/></svg>`;
    const iconoPDF = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2zM9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5v2z"/><path d="M4.603 14.087a.81.81 0 0 1-.438-.42c-.195-.388-.13-.776.08-1.102.198-.307.526-.568.897-.787a7.68 7.68 0 0 1 1.482-.645 19.697 19.697 0 0 0 1.062-2.227 7.269 7.269 0 0 1-.43-1.295c-.086-.4-.119-.796-.046-1.136.075-.354.274-.672.65-.823.192-.077.4-.12.602-.077a.7.7 0 0 1 .477.365c.088.164.12.356.127.538.007.188-.012.396-.047.614-.084.51-.27 1.134-.52 1.794a10.954 10.954 0 0 0 .98 1.686 5.753 5.753 0 0 1 1.334.05c.364.066.734.195.96.465.12.144.193.32.2.518.007.192-.047.382-.138.563a1.04 1.04 0 0 1-.354.416.856.856 0 0 1-.51.138c-.331-.014-.654-.196-.933-.417a5.712 5.712 0 0 1-.911-.95 11.651 11.651 0 0 0-1.997.406 11.307 11.307 0 0 1-1.02 1.51c-.292.35-.609.656-.927.787a.793.793 0 0 1-.58.029zm1.379-1.901c-.166.076-.32.156-.459.238-.328.194-.541.383-.647.547-.094.145-.096.25-.04.361.01.022.02.036.026.044a.266.266 0 0 0 .035-.012c.137-.056.355-.235.635-.572a8.18 8.18 0 0 0 .45-.606zm1.64-1.33c.126-.053.257-.105.345-.164.355-.235.635-.572.912-.857a8.375 8.375 0 0 0-.692.678c-.098.098-.191.198-.28.295.013.066.053.132.096.217-.18.125-.344.243-.53.383zm-2.045-1.661c.009-.032.02-.036.026-.044a.266.266 0 0 0 .035-.012c.137-.056.355-.235.635-.572a8.18 8.18 0 0 0 .45-.606zm1.64-1.33c.126-.053.257-.105.345-.164.355-.235.635-.572.912-.857a8.375 8.375 0 0 0-.692.678c-.098.098-.191.198-.28.295.013.066.053.132.096.217-.18.125-.344.243-.53.383z"/></svg>`;
    const iconoEliminar = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/><path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/></svg>`;

    // --- LOCAL STORAGE ---
    const obtenerClientes = () => {
        const clientesData = localStorage.getItem('clientes');
        return clientesData ? JSON.parse(clientesData) : [];
    };
    const guardarClientes = (clientes) => localStorage.setItem('clientes', JSON.stringify(clientes));

    // Hacer funciones disponibles globalmente para otros módulos
    window.obtenerClientes = obtenerClientes;
    window.guardarClientes = guardarClientes;

    // --- FUNCIÓN DE BÚSQUEDA Y FILTRO ---
    const normalizarTexto = (texto) => {
        return texto
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, ''); // Eliminar acentos
    };

    const filtrarClientes = (clientes, terminoBusqueda) => {
        if (!terminoBusqueda || terminoBusqueda.trim() === '') {
            return clientes;
        }

        const terminoNormalizado = normalizarTexto(terminoBusqueda);

        return clientes.filter(cliente => {
            const nombreNormalizado = normalizarTexto(cliente.nombre || '');
            return nombreNormalizado.includes(terminoNormalizado);
        });
    };

    // --- LÓGICA DE IDENTIFICADOR ---
    const obtenerProximoIdentificador = () => {
        const clientes = obtenerClientes();
        let proximoNumero = 1; // Default to 1 if no clients exist
        if (clientes.length > 0) {
            // Find the highest identifier number among existing clients
            const maxId = clientes.reduce((max, cliente) => {
                const idNum = parseInt(cliente.identificador_cliente, 10);
                return idNum > max ? idNum : max;
            }, 0);
            proximoNumero = maxId + 1;
        }

        if (proximoNumero < 1000) {
            return proximoNumero.toString().padStart(3, '0');
        }
        return proximoNumero.toString();
    };

    const mostrarProximoIdentificador = () => {
        if (identificadorClienteSpan) {
            identificadorClienteSpan.textContent = obtenerProximoIdentificador();
        }
    };

    // --- LÓGICA DE REDES SOCIALES ---
    if (agregarRedSocialBtn) {
        agregarRedSocialBtn.addEventListener('click', () => {
            const count = redesSocialesContenedor.querySelectorAll('input').length + 1;
            const nuevoCampo = document.createElement('div');
            nuevoCampo.className = 'formularioCliente_campo';
            nuevoCampo.innerHTML = `
                <label for="red_social_${count}" class="formularioCliente_etiqueta">Red Social ${count}</label>
                <input type="text" id="red_social_${count}" name="red_social" class="formularioCliente_entrada" placeholder="Otra cuenta o perfil">
            `;
            redesSocialesContenedor.appendChild(nuevoCampo);
        });
    }

    // --- RENDERIZADO ---
    const etiquetas = {
        identificador_cliente: 'Identificador',
        nombre_contacto: 'Nombre de Contacto',
        condicion_cliente: 'Condición',
        nombre: 'Nombre/Razón Social',
        condicion_identificador: 'CUIT/DNI',
        dni_cuit: 'DNI/CUIT',
        cuil: 'CUIL',
        telefono_movil: 'Móvil',
        telefono_fijo: 'Fijo',
        email: 'Email',
        redes_sociales: 'Redes Sociales',
        direccion: 'Dirección',
        codigo_postal: 'C. Postal',
        ubicacion_link: 'Ubicación',
        referencias: 'Referencias'
    };

    const renderizarCliente = (cliente) => {
        const card = document.createElement('article');
        card.className = 'clienteCard';
        card.dataset.id = cliente.id;

        card.innerHTML = `
            <div class="clienteCard_header">
                <div>
                    <span class="clienteCard_nombre">${cliente.nombre} (#${cliente.identificador_cliente})</span>
                    <span class="clienteCard_subtitulo">${cliente.condicion_cliente || ''} ${cliente.condicion_identificador || ''}</span>
                </div>
                <div class="clienteCard_header_iconos">
                    <button class="clienteCard_botonAccion clienteCard_botonEliminar" title="Eliminar Cliente">${iconoEliminar}</button>
                    <span class="clienteCard_headerIcono">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/></svg>
                    </span>
                </div>
            </div>
            <div class="clienteCard_body">
                <div class="clienteCard_controles">
                    <button class="clienteCard_botonSeleccionar">Seleccionar</button>
                    <button class="clienteCard_botonCopiar" disabled>Copiar Selección</button>
                </div>
            </div>`;

        const cardBody = card.querySelector('.clienteCard_body');

        for (const key in etiquetas) {
            // Omitir campos que no deben estar en el cuerpo de la tarjeta
            if (!cliente.hasOwnProperty(key) || key === 'identificador_cliente') continue;
            // Para Consumidor Final, no mostrar "Nombre/Razón Social" para evitar duplicados
            if (key === 'nombre' && cliente.condicion_cliente === 'Consumidor final') continue;

            const valor = cliente[key];
            const esCampoValido = valor && valor !== 'no especificado' && (!Array.isArray(valor) || valor.length > 0);

            if (Array.isArray(valor)) { // Para redes_sociales
                if (valor.length > 0) {
                    const datoDiv = document.createElement('div');
                    datoDiv.className = 'clienteCard_dato';
                    datoDiv.dataset.key = key;
                    datoDiv.innerHTML = `
                        <input type="checkbox" class="clienteCard_checkbox" data-key="${key}" style="display: none;">
                        <div class="clienteCard_datoContenido">
                            <span class="clienteCard_datoEtiqueta">${etiquetas[key]}:</span>
                            <span class="clienteCard_datoValor">${valor.join(', ')}</span>
                        </div>
                        <button class="clienteCard_botonAccion clienteCard_botonCopiarIndividual" title="Copiar">${iconoCopiar}</button>
                        <button class="clienteCard_botonAccion clienteCard_botonEditar" title="Editar">${iconoEditar}</button>
                    `;
                    cardBody.appendChild(datoDiv);
                }
            } else { // Para otros campos
                const datoDiv = document.createElement('div');
                datoDiv.className = 'clienteCard_dato';
                datoDiv.dataset.key = key;

                datoDiv.innerHTML = `
                    <input type="checkbox" class="clienteCard_checkbox" data-key="${key}" style="display: none;">
                    <div class="clienteCard_datoContenido">
                        <span class="clienteCard_datoEtiqueta">${etiquetas[key]}:</span>
                        <span class="clienteCard_datoValor"></span>
                    </div>
                    <button class="clienteCard_botonAccion clienteCard_botonCopiarIndividual" title="Copiar">${iconoCopiar}</button>
                    <button class="clienteCard_botonAccion clienteCard_botonEditar" title="Editar">${iconoEditar}</button>
                `;

                const valorSpan = datoDiv.querySelector('.clienteCard_datoValor');
                const botonCopiar = datoDiv.querySelector('.clienteCard_botonCopiarIndividual');

                if (esCampoValido) {
                    valorSpan.textContent = valor;
                } else {
                    valorSpan.textContent = 'no especificado';
                    valorSpan.style.color = '#999';
                    valorSpan.style.fontStyle = 'italic';
                    datoDiv.style.opacity = '0.7';
                    botonCopiar.disabled = true;
                    botonCopiar.style.opacity = '0.5';
                }
                cardBody.appendChild(datoDiv);
            }
        }

        const pdfButtonDiv = document.createElement('div');
        pdfButtonDiv.className = 'clienteCard_pdf';
        pdfButtonDiv.innerHTML = `
            <button class="clienteCard_botonPDF" onclick="window.descargarPDFCliente(${cliente.id})">
                ${iconoPDF}
                Descargar PDF
            </button>`;
        cardBody.appendChild(pdfButtonDiv);

        addCardEventListeners(card, cliente.id);
        return card;
    };

    const addCardEventListeners = (card, clienteId) => {
        const cardHeader = card.querySelector('.clienteCard_header');
        const checkboxes = card.querySelectorAll('.clienteCard_checkbox');
        const controlesDiv = card.querySelector('.clienteCard_controles');
        const botonSeleccionar = controlesDiv.querySelector('.clienteCard_botonSeleccionar');
        const botonCopiarSeleccion = controlesDiv.querySelector('.clienteCard_botonCopiar');
        const botonEliminar = card.querySelector('.clienteCard_botonEliminar');
        let modoSeleccionActivado = false;

        cardHeader.addEventListener('click', (e) => {
            // No alternar si el clic fue en el botón de eliminar
            if (!e.target.closest('.clienteCard_botonEliminar')) {
                card.classList.toggle('clienteCard__abierto');
            }
        });

        botonEliminar.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevenir que el card se abra/cierre
            eliminarCliente(clienteId);
        });

        botonSeleccionar.addEventListener('click', () => {
            modoSeleccionActivado = !modoSeleccionActivado;
            botonSeleccionar.textContent = modoSeleccionActivado ? 'Seleccionar Todo' : 'Seleccionar';
            botonSeleccionar.classList.toggle('activo');

            // Obtener datos actuales para verificar campos válidos
            const clientesActuales = obtenerClientes();
            const clienteActual = clientesActuales.find(c => String(c.id) === String(clienteId));

            checkboxes.forEach(cb => {
                const key = cb.dataset.key;
                const valor = clienteActual ? clienteActual[key] : null;
                const esCampoValido = valor && valor !== 'no especificado' && (!Array.isArray(valor) || valor.length > 0);

                cb.style.display = modoSeleccionActivado ? 'block' : 'none';
                if (modoSeleccionActivado) {
                    cb.disabled = !esCampoValido;
                } else {
                    cb.checked = false;
                }
            });
            if (!modoSeleccionActivado) botonCopiarSeleccion.disabled = true;
        });

        card.addEventListener('click', (e) => {
            const botonEditar = e.target.closest('.clienteCard_botonEditar');
            const botonCopiarIndividual = e.target.closest('.clienteCard_botonCopiarIndividual');
            if (botonEditar) handleEdit(botonEditar, clienteId);
            if (botonCopiarIndividual) handleCopyIndividual(botonCopiarIndividual);
        });

        const actualizarBotonCopiar = () => {
            const algunSeleccionado = [...checkboxes].some(cb => cb.checked && !cb.disabled);
            botonCopiarSeleccion.disabled = !algunSeleccionado;
        };

        checkboxes.forEach(cb => cb.addEventListener('change', actualizarBotonCopiar));
        botonCopiarSeleccion.addEventListener('click', () => handleCopySelection(card, clienteId));
    };

    // --- MODAL DE CONFIRMACIÓN ---
    const mostrarModalConfirmacion = (mensaje, onConfirm, onCancel) => {
        // Crear el modal si no existe
        let modal = document.getElementById('modalConfirmacion');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'modalConfirmacion';
            modal.className = 'modalConfirmacion';
            modal.innerHTML = `
                <div class="modalConfirmacion_contenido">
                    <div class="modalConfirmacion_icono">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                            <path d="M5 7.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5z"/>
                        </svg>
                    </div>
                    <h3 class="modalConfirmacion_titulo">Confirmar Eliminación</h3>
                    <p class="modalConfirmacion_mensaje"></p>
                    <div class="modalConfirmacion_botones">
                        <button class="modalConfirmacion_boton modalConfirmacion_boton--cancelar" id="modalCancelar">Cancelar</button>
                        <button class="modalConfirmacion_boton modalConfirmacion_boton--confirmar" id="modalConfirmar">Aceptar</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);

            // Cerrar modal al hacer clic fuera del contenido (se configura una sola vez)
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('visible');
                    // Usamos una referencia en el objeto modal para invocar el onCancel correcto
                    if (modal.onCancel) modal.onCancel();
                }
            });
        }

        // Actualizar contenido y listeners cada vez que se muestra
        modal.querySelector('.modalConfirmacion_mensaje').textContent = mensaje;

        const botonConfirmar = modal.querySelector('#modalConfirmar');
        const botonCancelar = modal.querySelector('#modalCancelar');

        // Guardar el callback de cancelar actual para que el listener del fondo pueda usarlo
        modal.onCancel = onCancel;

        // Reemplazar botones para limpiar listeners antiguos
        const nuevoBotonConfirmar = botonConfirmar.cloneNode(true);
        botonConfirmar.parentNode.replaceChild(nuevoBotonConfirmar, botonConfirmar);

        const nuevoBotonCancelar = botonCancelar.cloneNode(true);
        botonCancelar.parentNode.replaceChild(nuevoBotonCancelar, botonCancelar);

        // Asignar nuevos listeners
        nuevoBotonCancelar.addEventListener('click', () => {
            modal.classList.remove('visible');
            if (onCancel) onCancel();
        });

        nuevoBotonConfirmar.addEventListener('click', () => {
            modal.classList.remove('visible');
            if (onConfirm) onConfirm();
        });

        // Mostrar el modal
        modal.classList.add('visible');
    };

    const eliminarCliente = (clienteId) => {
        // Obtener datos frescos directamente desde localStorage
        const clientesActuales = obtenerClientes();

        // Buscar el cliente por ID (usar comparación estricta para evitar problemas)
        const clienteIndex = clientesActuales.findIndex(c => String(c.id) === String(clienteId));

        if (clienteIndex === -1) {
            mostrarNotificacion('Cliente no encontrado', 'error');
            return;
        }

        const cliente = clientesActuales[clienteIndex];
        const nombreCliente = cliente.nombre || 'Cliente sin nombre';

        mostrarModalConfirmacion(
            `¿Desea eliminar el cliente "${nombreCliente}"?\n\nEsta acción no se puede deshacer.`,
            () => {
                try {
                    // Trabajar con una copia fresca de los datos
                    let clientes = obtenerClientes();

                    // Verificar nuevamente que el cliente existe (defensa contra cambios concurrentes)
                    const clienteIndexConfirmacion = clientes.findIndex(c => String(c.id) === String(clienteId));

                    if (clienteIndexConfirmacion === -1) {
                        mostrarNotificacion('Cliente no encontrado en la lista', 'error');
                        return;
                    }

                    // Eliminar el cliente del array usando splice para mantener el array limpio
                    const clienteEliminado = clientes.splice(clienteIndexConfirmacion, 1)[0];

                    // Guardar cambios inmediatamente
                    guardarClientes(clientes);

                    // Actualizar toda la lista para reflejar los cambios
                    actualizarListaClientes();

                    // Limpiar mensajes de no resultados si estaban visibles
                    ocultarMensajeNoResultados();

                    // Reconfigurar búsqueda después de actualizar la lista
                    configurarBusqueda();

                    // Mostrar notificación de éxito
                    mostrarNotificacion(`${clienteEliminado.nombre || 'Cliente'} eliminado exitosamente`, 'exito');

                    // Actualizar el identificador mostrado para el próximo cliente
                    mostrarProximoIdentificador();

                } catch (error) {
                    console.error('Error al eliminar cliente:', error);
                    mostrarNotificacion('Error al eliminar cliente', 'error');
                }
            },
            () => {
                // Acción de cancelar (opcional)
                mostrarNotificacion('Eliminación cancelada', 'exito');
            }
        );
    };

    const handleEdit = (boton, clienteId) => {
        const datoDiv = boton.closest('.clienteCard_dato');
        const key = datoDiv.dataset.key;
        const valorSpan = datoDiv.querySelector('.clienteCard_datoValor');
        const datoContenidoDiv = datoDiv.querySelector('.clienteCard_datoContenido');

        // Evitar doble edición
        if (datoDiv.querySelector('.clienteCard_campoEdicion')) {
            return;
        }

        // Campos no editables
        const camposNoEditables = ['identificador_cliente', 'redes_sociales', 'condicion_cliente'];
        if (camposNoEditables.includes(key)) {
            mostrarNotificacion('Este campo no se puede editar directamente.', 'error');
            return;
        }

        const valorActual = valorSpan.textContent.trim() === 'no especificado' ? '' : valorSpan.textContent.trim();

        // Ocultar contenido original y botones de acción
        datoContenidoDiv.style.display = 'none';
        datoDiv.querySelectorAll('.clienteCard_botonAccion').forEach(b => b.style.display = 'none');

        // Crear el campo de edición
        const campoEdicionDiv = document.createElement('div');
        campoEdicionDiv.className = 'clienteCard_campoEdicion';

        const esTextarea = key === 'referencias';
        const inputHTML = esTextarea
            ? `<textarea class="clienteCard_inputEdicion">${valorActual}</textarea>`
            : `<input type="text" class="clienteCard_inputEdicion" value="${valorActual}">`;

        campoEdicionDiv.innerHTML = `
            ${inputHTML}
            <div class="clienteCard_edicionBotones">
                <button class="clienteCard_botonGuardar">Guardar</button>
                <button class="clienteCard_botonCancelar">Cancelar</button>
            </div>
        `;

        datoDiv.appendChild(campoEdicionDiv);
        campoEdicionDiv.querySelector('.clienteCard_inputEdicion').focus();

        // --- Event Listeners para Guardar y Cancelar ---
        campoEdicionDiv.querySelector('.clienteCard_botonCancelar').addEventListener('click', () => {
            campoEdicionDiv.remove();
            datoContenidoDiv.style.display = '';
            datoDiv.querySelectorAll('.clienteCard_botonAccion').forEach(b => b.style.display = '');
        });

        campoEdicionDiv.querySelector('.clienteCard_botonGuardar').addEventListener('click', () => {
            const nuevoValor = campoEdicionDiv.querySelector('.clienteCard_inputEdicion').value.trim();
            const clientes = obtenerClientes();
            const clienteIndex = clientes.findIndex(c => String(c.id) === String(clienteId));

            if (clienteIndex > -1) {
                const valorGuardado = nuevoValor || 'no especificado';
                clientes[clienteIndex][key] = valorGuardado;
                guardarClientes(clientes);
                mostrarNotificacion('Dato actualizado con éxito');

                // Actualizar la UI directamente sin recargar toda la lista
                valorSpan.textContent = valorGuardado;

                // Restaurar estilos y visibilidad
                campoEdicionDiv.remove();
                datoContenidoDiv.style.display = '';
                datoDiv.querySelectorAll('.clienteCard_botonAccion').forEach(b => b.style.display = '');

                // Ajustar estilos si el valor es "no especificado"
                const botonCopiar = datoDiv.querySelector('.clienteCard_botonCopiarIndividual');
                if (valorGuardado === 'no especificado') {
                    valorSpan.style.color = '#999';
                    valorSpan.style.fontStyle = 'italic';
                    datoDiv.style.opacity = '0.7';
                    if (botonCopiar) botonCopiar.disabled = true;
                } else {
                    valorSpan.style.color = '';
                    valorSpan.style.fontStyle = '';
                    datoDiv.style.opacity = '1';
                    if (botonCopiar) botonCopiar.disabled = false;
                }

            } else {
                mostrarNotificacion('Error: No se encontró el cliente para actualizar', 'error');
            }
        });
    };

    const handleCopyIndividual = (boton) => {
        const datoDiv = boton.closest('.clienteCard_dato');
        const valor = datoDiv.querySelector('.clienteCard_datoValor').textContent;
        if (valor === 'no especificado' || !valor.trim()) {
            window.mostrarNotificacion('No hay información para copiar', 'error');
        } else {
            copyToClipboard(valor, 'Valor copiado');
        }
    };

    const handleCopySelection = (card, clienteId) => {
        // Buscar el cliente en los datos actuales
        const clientesActuales = obtenerClientes();
        const cliente = clientesActuales.find(c => String(c.id) === String(clienteId));

        if (!cliente) {
            mostrarNotificacion('Cliente no encontrado', 'error');
            return;
        }

        let textoACopiar = '';
        const checkboxesSeleccionados = card.querySelectorAll('.clienteCard_checkbox:checked:not([disabled])');
        checkboxesSeleccionados.forEach(cb => {
            const key = cb.dataset.key;
            const valor = cliente[key];
            if (valor && valor !== 'no especificado') {
                const valorFormateado = Array.isArray(valor) ? valor.join(', ') : valor;
                textoACopiar += `${etiquetas[key]}:\n${valorFormateado}\n\n`;
            }
        });
        if (!textoACopiar.trim()) {
            mostrarNotificacion('No hay información seleccionada para copiar', 'error');
        } else {
            copyToClipboard(textoACopiar.trim(), 'Selección copiada');
        }
    };

    window.descargarPDFCliente = (clienteId) => {
        // Llamar a la función profesional desde pdf.js
        if (typeof window.descargarPDFClienteProfesional === 'function') {
            window.descargarPDFClienteProfesional(clienteId);
        } else {
            console.error('Función descargarPDFClienteProfesional no encontrada en pdf.js');
        }
    };

    const actualizarListaClientes = (clientes = null) => {
        try {
            // Si no se pasan clientes, obtener todos desde localStorage fresco
            const clientesParaMostrar = clientes || obtenerClientes();

            // Limpiar completamente el contenedor antes de renderizar
            if (listaClientesContenedor) {
                listaClientesContenedor.innerHTML = '';

                // Recrear el encabezado siempre para asegurar estado limpio
                const encabezado = document.createElement('div');
                encabezado.className = 'listaClientes_encabezado';
                encabezado.innerHTML = `
                    <h2 class="listaClientes_titulo">Clientes Registrados</h2>
                    <div class="listaClientes_busqueda">
                        <input type="text" id="busquedaClientes" class="listaClientes_input"
                            placeholder="Buscar clientes por nombre...">
                    </div>
                `;
                listaClientesContenedor.appendChild(encabezado);

                // Renderizar nuevos clientes
                clientesParaMostrar.forEach(cliente => {
                    const card = renderizarCliente(cliente);
                    if (card) {
                        listaClientesContenedor.appendChild(card);
                    }
                });
            }
        } catch (error) {
            console.error('Error al actualizar lista de clientes:', error);
            mostrarNotificacion('Error al actualizar la lista', 'error');
        }
    };

    const cargarClientesIniciales = () => {
        try {
            // Verificar si ya hay clientes renderizados
            const clientesExistentes = listaClientesContenedor ? listaClientesContenedor.querySelectorAll('.clienteCard') : [];

            if (clientesExistentes.length === 0) {
                // Solo renderizar si no hay clientes mostrados
                actualizarListaClientes();
            }

            // Ocultar mensaje de no resultados al cargar inicialmente
            ocultarMensajeNoResultados();

            // Configurar búsqueda en tiempo real
            configurarBusqueda();
        } catch (error) {
            console.error('Error al cargar clientes iniciales:', error);
        }
    };

    const configurarBusqueda = () => {
        const inputBusqueda = document.getElementById('busquedaClientes');
        if (inputBusqueda) {
            // Remover event listener anterior para evitar duplicados
            inputBusqueda.removeEventListener('input', handleBusquedaInput);
            inputBusqueda.addEventListener('input', handleBusquedaInput);
        }
    };

    const handleBusquedaInput = (e) => {
        try {
            const terminoBusqueda = e.target.value;
            const clientes = obtenerClientes(); // Siempre obtener datos frescos
            const clientesFiltrados = filtrarClientes(clientes, terminoBusqueda);

            // Actualizar lista con clientes filtrados
            actualizarListaClientes(clientesFiltrados);

            // Mostrar mensaje si no hay resultados
            if (clientesFiltrados.length === 0 && terminoBusqueda.trim() !== '') {
                mostrarMensajeNoResultados();
            } else {
                ocultarMensajeNoResultados();
            }
        } catch (error) {
            console.error('Error en búsqueda:', error);
        }
    };

    const mostrarMensajeNoResultados = () => {
        ocultarMensajeNoResultados(); // Remover si existe

        const mensaje = document.createElement('div');
        mensaje.className = 'mensaje-no-resultados';
        mensaje.innerHTML = `
            <p>No se encontraron clientes que coincidan con "<strong>${document.getElementById('busquedaClientes').value}</strong>"</p>
            <p style="color: #666; font-size: 0.9em;">Intenta con otros términos de búsqueda</p>
        `;

        listaClientesContenedor.appendChild(mensaje);
    };

    const ocultarMensajeNoResultados = () => {
        const mensajeExistente = listaClientesContenedor.querySelector('.mensaje-no-resultados');
        if (mensajeExistente) {
            mensajeExistente.remove();
        }
    };

    // --- MANEJO DEL FORMULARIO ---
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const nombreContacto = document.getElementById('nombre').value.trim();
        if (!nombreContacto) {
            window.mostrarNotificacion('El nombre de contacto es obligatorio.', 'error');
            return;
        }

        // --- VALIDACIÓN DE CONDICIÓN DE CLIENTE ---
        const botonActivo = document.querySelector('.clienteitem.activo');
        if (!botonActivo) {
            window.mostrarNotificacion('Debe seleccionar una Condición de Cliente.', 'error');
            return;
        }

        const nuevoCliente = { id: Date.now() };

        // Recolectar datos manualmente
        const formData = new FormData(form);
        for (const [key, value] of formData.entries()) {
            if (key !== 'red_social' && key !== 'nombre') { // Excluimos el nombre principal por ahora
                nuevoCliente[key] = value.trim() || 'no especificado';
            }
        }

        // Recolectar redes sociales
        const redesSocialesInputs = redesSocialesContenedor.querySelectorAll('input[name="red_social"]');
        const redesSociales = [];
        redesSocialesInputs.forEach(input => {
            const valor = input.value.trim();
            if (valor) {
                redesSociales.push(valor);
            }
        });
        nuevoCliente.redes_sociales = redesSociales;

        // Asignar identificador
        nuevoCliente.identificador_cliente = obtenerProximoIdentificador();

        // --- RECOLECTAR DATOS DE CONDICIÓN DE CLIENTE ---
        if (botonActivo) {
            const condicion = botonActivo.textContent.trim();
            nuevoCliente.condicion_cliente = condicion;

            // Lógica para asignar el nombre principal y el de contacto
            if (condicion === 'Responsable Inscripto') {
                nuevoCliente.nombre = document.getElementById('responsableInscriptoInput').value.trim() || nombreContacto;
                nuevoCliente.nombre_contacto = nombreContacto;
                nuevoCliente.condicion_identificador = document.getElementById('responsableInscriptoInput2').value.trim();
            } else if (condicion === 'Monotributista') {
                nuevoCliente.nombre = document.getElementById('monotributistaInput').value.trim() || nombreContacto;
                nuevoCliente.nombre_contacto = nombreContacto;
                nuevoCliente.condicion_identificador = document.getElementById('monotributistaInput2').value.trim();
            } else if (condicion === 'Consumidor final') {
                // Para consumidor final, el nombre principal es el de contacto.
                // Se guarda en nombre_contacto para usar la etiqueta correcta.
                nuevoCliente.nombre_contacto = nombreContacto;
                nuevoCliente.nombre = nombreContacto; // Se usa para la cabecera de la tarjeta
                nuevoCliente.condicion_identificador = document.getElementById('consumidorFinalInput').value.trim();
            }
        } else {
            // Si no se selecciona condición, el nombre principal es el de contacto
            nuevoCliente.nombre_contacto = nombreContacto;
            nuevoCliente.nombre = nombreContacto; // Se usa para la cabecera de la tarjeta
        }

        // Limpiar campos de condición para que no se guarden si no están seleccionados
        delete nuevoCliente.condicion_nombre_ri;
        delete nuevoCliente.condicion_cuit_ri;
        delete nuevoCliente.condicion_nombre_mono;
        delete nuevoCliente.condicion_cuit_mono;
        delete nuevoCliente.condicion_dni_cf;

        const clientes = obtenerClientes();
        clientes.push(nuevoCliente);
        guardarClientes(clientes);

        // Agregar el nuevo cliente a la lista existente
        actualizarListaClientes(clientes);
        ocultarMensajeNoResultados(); // Ocultar mensaje si estaba visible
        window.mostrarNotificacion('¡Cliente cargado con éxito!');

        // Buscar la nueva tarjeta y aplicar efectos
        const nuevaCard = document.querySelector(`.clienteCard[data-id='${nuevoCliente.id}']`);
        if (nuevaCard) {
            // Scroll y highlight
            setTimeout(() => {
                nuevaCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                const header = nuevaCard.querySelector('.clienteCard_header');
                if (header) {
                    header.classList.add('clienteCard_header--highlight');
                    setTimeout(() => {
                        header.classList.remove('clienteCard_header--highlight');
                    }, 2000);
                }
            }, 500); // Pequeño retraso para dar tiempo a que el formulario se cierre
        }

        form.reset();

        // Limpiar campos de redes sociales extra
        redesSocialesContenedor.innerHTML = `
            <div class="formularioCliente_campo">
                <label for="red_social_1" class="formularioCliente_etiqueta">Red Social (opcional)</label>
                <input type="text" id="red_social_1" name="red_social" class="formularioCliente_entrada" placeholder="Ej: @usuario en Instagram, /usuario en Facebook">
            </div>
        `;

        // Actualizar el identificador para el próximo cliente
        mostrarProximoIdentificador();

        // Ocultar el formulario después de agregar el cliente
        if (formularioContenedor) {
            formularioContenedor.classList.remove('visible');
        }
    });

    // Carga inicial
    mostrarProximoIdentificador();
    cargarClientesIniciales();
});