function dibujarGraficoEtapas(idContenedor, etapas) {
    const contenedor = document.getElementById(idContenedor);
    if (!contenedor) return;

    if (!etapas || etapas.length === 0) {
        contenedor.innerHTML = '<p>Sin cronograma de etapas registrado.</p>';
        return;
    }

    // 1. Fechas y duraciones en milisegundos
    const fechasInicio = etapas.map(e => new Date(e.inicio + 'T00:00:00').getTime());
    const fechasFin = etapas.map(e => new Date(e.fin + 'T00:00:00').getTime());
    const minTiempo = Math.min(...fechasInicio);
    const maxTiempo = Math.max(...fechasFin);
    const duracionTotal = maxTiempo - minTiempo;

    if (duracionTotal <= 0) return;

    // 2. Sistema de coordenadas interno del SVG
    const altoFila = 35;
    const altoHeader = 40;
    const altoTotal = etapas.length * altoFila + altoHeader;
    
    // De nuestros 1000 puntos imaginarios, 250 son para texto y 750 para las barras
    const anchoTotal = 1000;
    const anchoTexto = 200;
    const anchoBarras = 800;

    // 3. Generar las filas (etiquetas y barras)
    let elementosSVG = '';
    etapas.forEach((etapa, i) => {
        const inicio = fechasInicio[i];
        const fin = fechasFin[i];
        
        // Calculamos la posición en los 750 puntos disponibles
        const pctIzquierda = (inicio - minTiempo) / duracionTotal;
        const pctAncho = (fin - inicio) / duracionTotal;
        
        const xBarra = anchoTexto + (pctIzquierda * anchoBarras);
        const anchoPx = pctAncho * anchoBarras;
        const yFila = altoHeader + (i * altoFila);

        elementosSVG += `
            <!-- Texto de la etapa -->
            <text x="0" y="${yFila + 20}" fill="#f1f5f9" font-size="10" font-family="sans-serif">${etapa.nombre}</text>
            
            <!-- Carril de fondo oscuro -->
            <rect x="${anchoTexto}" y="${yFila + 5}" width="${anchoBarras}" height="18" fill="rgba(255,255,255,0.05)" rx="4" />
            
            <!-- Barra de progreso turquesa -->
            <rect x="${xBarra}" y="${yFila + 5}" width="${anchoPx}" height="18" fill="#5cc6c7" rx="4">
                <title>${etapa.nombre}: ${etapa.inicio} al ${etapa.fin}</title>
            </rect>
        `;
    });

    // 4. Calcular y dibujar la línea roja de "Hoy"
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const pctHoy = (hoy.getTime() - minTiempo) / duracionTotal;
    
    let lineaHoySVG = '';
    if (pctHoy >= 0 && pctHoy <= 1) {
        const xHoy = anchoTexto + (pctHoy * anchoBarras);
        lineaHoySVG = `
            <!-- Línea vertical roja -->
            <line x1="${xHoy}" y1="20" x2="${xHoy}" y2="${altoTotal}" stroke="#d31f26" stroke-width="2" />
            <!-- Etiqueta roja superior -->
            <rect x="${xHoy - 18}" y="0" width="36" height="18" fill="#d31f26" rx="3" />
            <text x="${xHoy}" y="13" fill="#ffffff" font-size="11" font-family="sans-serif" text-anchor="middle" font-weight="bold">Hoy</text>
        `;
    }

    // 5. Ensamblar todo el lienzo SVG
    const fechaMinTexto = etapas.reduce((min, e) => e.inicio < min ? e.inicio : min, etapas[0].inicio);
    const fechaMaxTexto = etapas.reduce((max, e) => e.fin > max ? e.fin : max, etapas[0].fin);

    contenedor.innerHTML = `
        <svg viewBox="0 0 ${anchoTotal} ${altoTotal}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <!-- Textos de inicio y fin en el encabezado -->
            <text x="${anchoTexto}" y="25" fill="#5cc6c7" font-size="12" font-family="sans-serif">${fechaMinTexto}</text>
            <text x="${anchoTotal}" y="25" fill="#5cc6c7" font-size="12" font-family="sans-serif" text-anchor="end">${fechaMaxTexto}</text>
            
            <!-- Cuerpo del gráfico -->
            ${elementosSVG}
            
            <!-- Línea de Hoy superpuesta al final -->
            ${lineaHoySVG}
        </svg>
    `;
}
