document.addEventListener('DOMContentLoaded', () => {
    const btnProductosDefectuosos = document.getElementById('btnProductosDefectuosos');

    if (btnProductosDefectuosos) {
        btnProductosDefectuosos.addEventListener('click', () => {
            // Redirige a la página de productos defectuosos
            window.location.href = 'stockDefectuoso.html';
        });
    }

    // --- Placeholders para futuras funciones ---
    const btnDescargarLista = document.getElementById('btnDescargarLista');
    if (btnDescargarLista) {
        btnDescargarLista.addEventListener('click', () => {
            alert('Función "Descargar lista" no implementada aún.');
        });
    }

    const btnCercaVencimiento = document.getElementById('btnCercaVencimiento');
    if (btnCercaVencimiento) {
        btnCercaVencimiento.addEventListener('click', () => {
            // Redirige a la página de fechas de vencimiento
            window.location.href = 'fechaVencimiento.html';
        });
    }

    const btnAlertaStockBajo = document.getElementById('btnAlertaStockBajo');
    if (btnAlertaStockBajo) {
        btnAlertaStockBajo.addEventListener('click', () => {
            // Redirige a la página de bajo stock
            window.location.href = 'bajoStock.html';
        });
    }
});