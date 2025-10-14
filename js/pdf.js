// Sistema de Gestión de Clientes - Generador de PDF Profesional
// Archivo: js/pdf.js

// Hacer funciones disponibles globalmente
window.descargarPDFClienteProfesional = descargarPDFCliente;
window.generarPDFProfesional = generarPDFProfesional;

// Función principal para descargar PDF de un cliente
function descargarPDFCliente(clienteId) {
    try {
        // Obtener datos del cliente usando la función global
        const cliente = window.obtenerClientes().find(c => c.id == clienteId);

        if (!cliente) {
            console.error('Cliente no encontrado con ID:', clienteId);
            if (typeof window.mostrarNotificacion === 'function') {
                window.mostrarNotificacion('Cliente no encontrado', 'error');
            }
            return;
        }

        // Debug: verificar datos específicos
        console.log('Datos del cliente para PDF:', {
            nombre: cliente.nombre,
            identificador: cliente.identificador_cliente,
            codigo_postal: cliente.codigo_postal,
            ubicacion_link: cliente.ubicacion_link,
            referencias: cliente.referencias,
            redes_sociales: cliente.redes_sociales
        });

        // Crear PDF usando jsPDF
        generarPDFProfesional(cliente);

    } catch (error) {
        console.error('Error al generar PDF:', error);
        if (typeof window.mostrarNotificacion === 'function') {
            window.mostrarNotificacion('Error al generar el PDF', 'error');
        }
    }
}

// Función para generar PDF profesional y atractivo
function generarPDFProfesional(cliente) {
    // Debug: verificar datos que llegan al generador de PDF
    console.log('Cliente recibido en generarPDFProfesional:', cliente);

    // Crear instancia de jsPDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Configuración de colores corporativos
    const colores = {
        primario: [52, 152, 219],      // #3498db
        secundario: [41, 128, 185],    // #2980b9
        texto: [51, 51, 51],          // #333333
        fondo: [244, 247, 246],       // #f4f7f6
        borde: [220, 228, 227],       // #dce4e3
        blanco: [255, 255, 255]       // #ffffff
    };

    // Configuración de fuentes
    doc.setFont('helvetica');

    // ENCABEZADO PROFESIONAL
    dibujarEncabezado(doc, colores);

    // TÍTULO PRINCIPAL
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...colores.primario);
    doc.text('FICHA DEL CLIENTE', 105, 45, { align: 'center' });

    // Línea decorativa bajo el título
    doc.setDrawColor(...colores.primario);
    doc.setLineWidth(1);
    doc.line(40, 50, 170, 50);

    // SUBTÍTULO (comentado para eliminar fecha)
    // doc.setFontSize(10);
    // doc.setFont('helvetica', 'normal');
    // doc.setTextColor(...colores.texto);
    // const fechaActual = new Date().toLocaleDateString('es-ES');
    // doc.text(`Generado el: ${fechaActual}`, 105, 58, { align: 'center' });

    // SECCIÓN 1: IDENTIFICACIÓN (posición más arriba)
    let posicionY = 55;
    posicionY = dibujarSeccion(doc, 'IDENTIFICACIÓN', posicionY, colores);

    // Datos de identificación
    const datosIdentificacion = [];

    // Siempre mostrar el identificador
    datosIdentificacion.push({ etiqueta: 'Identificador:', valor: formatearValor(cliente.identificador_cliente) });

    // Nombre de Contacto (si existe)
    if (cliente.nombre_contacto) {
        datosIdentificacion.push({ etiqueta: 'Nombre de Contacto:', valor: formatearValor(cliente.nombre_contacto) });
    }

    // Condición y datos asociados
    if (cliente.condicion_cliente) {
        datosIdentificacion.push({ etiqueta: 'Condición:', valor: formatearValor(cliente.condicion_cliente) });
        // Mostrar Razón Social solo si es una empresa
        if (cliente.condicion_cliente !== 'Consumidor final') {
            datosIdentificacion.push({ etiqueta: 'Nombre/Razón Social:', valor: formatearValor(cliente.nombre) });
        }
        datosIdentificacion.push({ etiqueta: 'CUIT/DNI:', valor: formatearValor(cliente.condicion_identificador) });
    }

    datosIdentificacion.forEach(dato => {
        posicionY = dibujarCampo(doc, dato.etiqueta, dato.valor, posicionY, colores);
    });

    // SECCIÓN 2: CONTACTO
    posicionY += 8;
    posicionY = dibujarSeccion(doc, 'INFORMACIÓN DE CONTACTO', posicionY, colores);

    const datosContacto = [
        { etiqueta: 'Teléfono Móvil (WhatsApp):', valor: formatearValor(cliente.telefono_movil) },
        { etiqueta: 'Teléfono Fijo:', valor: formatearValor(cliente.telefono_fijo) },
        { etiqueta: 'Correo Electrónico:', valor: formatearValor(cliente.email) }
    ];

    datosContacto.forEach(dato => {
        posicionY = dibujarCampo(doc, dato.etiqueta, dato.valor, posicionY, colores);
    });

    // Agregar redes sociales si existen
    if (cliente.redes_sociales && cliente.redes_sociales.length > 0) {
        posicionY = dibujarCampo(doc, 'Redes Sociales:', formatearValor(cliente.redes_sociales.join(', ')), posicionY, colores);
    }

    // SECCIÓN 3: DATOS DE ENVÍO
    posicionY += 5;
    posicionY = dibujarSeccion(doc, 'DATOS DE ENVÍO', posicionY, colores);

    const datosEnvio = [
        { etiqueta: 'Dirección:', valor: formatearValor(cliente.direccion) },
        { etiqueta: 'C. Postal:', valor: formatearValor(cliente.codigo_postal) },
        { etiqueta: 'Ubicación:', valor: formatearValor(cliente.ubicacion_link) },
        { etiqueta: 'Referencias:', valor: formatearValor(cliente.referencias) }
    ];

    // Debug: verificar datos de envío formateados
    console.log('Datos de envío formateados:', datosEnvio);

    datosEnvio.forEach(dato => {
        posicionY = dibujarCampo(doc, dato.etiqueta, dato.valor, posicionY, colores);
    });

    // Verificar si hay suficiente espacio para el footer (más espacio disponible ahora)
    const pageHeight = doc.internal.pageSize.height;
    if (posicionY < pageHeight - 25) {
        // FOOTER (solo si hay espacio suficiente)
        posicionY += 3;
        dibujarFooter(doc, colores);
    }
    // Si no hay espacio, no dibujar footer - priorizar los datos del cliente

    // Debug: verificar posición final
    console.log('Posición Y final:', posicionY, 'de', pageHeight);

    // Generar nombre del archivo
    const nombreArchivo = `cliente_${cliente.nombre.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}.pdf`;

    // Descargar el PDF
    doc.save(nombreArchivo);

    // Notificar éxito si la función está disponible
    if (typeof window.mostrarNotificacion === 'function') {
        window.mostrarNotificacion(`PDF de ${cliente.nombre} descargado exitosamente`);
    }
}

// Función para dibujar el encabezado profesional
function dibujarEncabezado(doc, colores) {
    const pageWidth = doc.internal.pageSize.width;

    // Fondo del encabezado con gradiente visual
    doc.setFillColor(...colores.primario);
    doc.rect(0, 0, pageWidth, 35, 'F');

    // Círculo decorativo
    doc.setFillColor(255, 255, 255);
    doc.circle(25, 17.5, 12, 'F');

    // Ícono dentro del círculo (simulado con texto)
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...colores.primario);
    doc.text('C', 20, 21);

    // Línea decorativa
    doc.setDrawColor(...colores.blanco);
    doc.setLineWidth(1);
    doc.line(50, 30, pageWidth - 20, 30);

    // Título de la empresa
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text('SISTEMA DE GESTIÓN DE CLIENTES', 55, 20);

    // Subtítulo
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Información detallada del cliente', 55, 28);
}

// Función para dibujar secciones
function dibujarSeccion(doc, titulo, posicionY, colores) {
    // Fondo de la sección con borde redondeado
    doc.setFillColor(...colores.fondo);
    doc.roundedRect(15, posicionY, 180, 12, 3, 3, 'F');

    // Línea superior de la sección
    doc.setDrawColor(...colores.primario);
    doc.setLineWidth(2);
    doc.line(15, posicionY + 8, 195, posicionY + 8);

    // Título de la sección
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...colores.primario);
    doc.text(titulo, 20, posicionY + 6);

    // Agregar margen inferior para evitar corte de la línea azul
    return posicionY + 15; // Aumentado de 12 a 15 para más espacio
}

// Función para dibujar campos individuales
function dibujarCampo(doc, etiqueta, valor, posicionY, colores) {
    const pageWidth = doc.internal.pageSize.width;

    // Fondo del campo
    doc.setFillColor(248, 249, 250);
    doc.rect(20, posicionY - 2, 160, 12, 'F');

    // Etiqueta
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...colores.primario);

    // Dividir etiqueta y valor en líneas si son muy largas
    const etiquetaLines = doc.splitTextToSize(etiqueta, 45);
    const valorTexto = valor && valor !== 'no especificado' && valor.trim() !== '' ? valor : 'No especificado';
    const valorLines = doc.splitTextToSize(valorTexto, 120);

    // Dibujar etiqueta
    doc.text(etiquetaLines, 25, posicionY + 3);

    // Dibujar valor
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...colores.texto);

    // Siempre mostrar el campo, incluso si está vacío
    if (valorTexto !== 'No especificado' && valorTexto.trim() !== '') {
        doc.text(valorLines, 75, posicionY + 3);
    } else {
        doc.setTextColor(153, 153, 153); // Gris para campos vacíos
        doc.text('No especificado', 75, posicionY + 3);
        doc.setTextColor(...colores.texto); // Restaurar color
    }

    // Línea divisoria sutil
    doc.setDrawColor(220, 220, 220);
    doc.setLineWidth(0.2);
    doc.line(20, posicionY + 10, 180, posicionY + 10);

    return posicionY + Math.max(etiquetaLines.length * 5, valorLines.length * 5) + 10;
}

// Función para dibujar el footer (más compacto)
function dibujarFooter(doc, colores) {
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;

    // Fondo del footer
    doc.setFillColor(...colores.fondo);
    doc.rect(0, pageHeight - 25, pageWidth, 25, 'F');

    // Línea superior del footer
    doc.setDrawColor(...colores.primario);
    doc.setLineWidth(1);
    doc.line(20, pageHeight - 20, pageWidth - 20, pageHeight - 20);

    // Información del footer
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...colores.texto);

    const footerText = 'Documento generado automáticamente por el Sistema de Gestión de Clientes';
    doc.text(footerText, 105, pageHeight - 18, { align: 'center' });

    // Fecha y hora de generación
    const fechaHora = new Date().toLocaleString('es-ES');
    doc.text(`Generado: ${fechaHora}`, 105, pageHeight - 10, { align: 'center' });
}

// Función auxiliar para formatear valores
function formatearValor(valor) {
    if (!valor || valor === 'no especificado' || valor.trim() === '') {
        return 'No especificado';
    }

    // Si es una URL larga, acortarla para mejor presentación
    if (valor.length > 50 && valor.startsWith('http')) {
        return valor.substring(0, 47) + '...';
    }

    return valor.trim();
}

// Asegurar que jsPDF esté disponible globalmente
if (typeof window !== 'undefined') {
    // Verificar si jsPDF ya está cargado
    if (typeof window.jspdf === 'undefined') {
        console.warn('jsPDF no está cargado. Asegúrate de incluir la librería jsPDF en tu HTML.');
        if (typeof window.mostrarNotificacion === 'function') {
            window.mostrarNotificacion('Error: jsPDF no está disponible. Contacta al administrador.', 'error');
        }
    }
}