document.addEventListener('DOMContentLoaded', () => {
    const contenedorPrincipal = document.querySelector('.principal');
    if (!contenedorPrincipal) return; // Salir si no estamos en la página correcta

    // 1. Cargar productos desde localStorage
    const productosGuardados = localStorage.getItem('productosStock');
    const productos = productosGuardados ? JSON.parse(productosGuardados) : [];

    // 2. Crear una lista plana de todos los lotes con sus productos
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0); // Ignorar la hora para la comparación

    const todosLosLotes = productos.flatMap(producto =>
        (producto.lotes || []).map(lote => {
            if (!lote.fecha) return null; // Omitir lotes sin fecha

            const fechaVencimiento = new Date(lote.fecha + 'T00:00:00');
            const diffTiempo = fechaVencimiento.getTime() - hoy.getTime();
            const diasRestantes = Math.ceil(diffTiempo / (1000 * 60 * 60 * 24));

            return {
                nombreProducto: producto.nombre,
                nombreLote: lote.nombre,
                fechaVencimiento,
                diasRestantes
            };
        }).filter(lote => lote !== null) // Filtrar lotes nulos
    );

    // 3. Filtrar lotes que vencen en 60 días o menos y no han vencido aún
    const lotesProximosAVencer = todosLosLotes
        .filter(lote => lote.diasRestantes >= 0 && lote.diasRestantes <= 60)
        .sort((a, b) => a.diasRestantes - b.diasRestantes); // Ordenar por el más próximo a vencer

    // 4. Renderizar la lista
    contenedorPrincipal.innerHTML = ''; // Limpiar el contenido estático

    if (lotesProximosAVencer.length === 0) {
        contenedorPrincipal.innerHTML = '<p style="text-align: center; font-size: 1.1rem; color: var(--color-gris);">¡Excelente! No hay productos próximos a vencer en los siguientes 60 días.</p>';
        return;
    }

    lotesProximosAVencer.forEach(lote => {
        const article = document.createElement('article');
        article.className = 'producto';

        const claseVencimiento = lote.diasRestantes < 30 ? 'producto__vencimiento__urgente' : 'producto__vencimiento';
        const fechaFormateada = lote.fechaVencimiento.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });

        const textoDias = lote.diasRestantes === 1 ? 'día' : 'días';
        const textoVencimiento = lote.diasRestantes > 0 ? `Vence en ${lote.diasRestantes} ${textoDias}:` : '¡Vence hoy!';


        article.innerHTML = `
            <h2 class="producto__titulo">${lote.nombreProducto}</h2>
            <div class="producto__detalles">
                <div class="producto__info">
                    <span class="producto__etiqueta">Lote:</span>
                    <span class="producto__valor">${lote.nombreLote}</span>
                </div>
                <div class="producto__info">
                    <span class="producto__etiqueta">${textoVencimiento}</span>
                    <span class="${claseVencimiento}">${fechaFormateada}</span>
                </div>
            </div>
        `;
        contenedorPrincipal.appendChild(article);
    });
});