let proyectoActual = null;

const setTexto = (id, texto) => {
    document.getElementById(id).innerText = texto || 'Sin información registrada';
};

function openPanel(proyecto) {
    proyectoActual = proyecto;

    setTexto('boxTitulo', proyecto.nombre);
    setTexto('boxIzqArriba', proyecto.descripcion);
    // setTexto('boxIzqAbajo', `${proyecto.costos}`);
    setTexto('boxDerArriba', `${proyecto.objetivo}`);
    setTexto('boxDerAbajo', `${proyecto.exigencias}`);

    // Dibuja el gráfico SVG automáticamente para este proyecto:
    dibujarGraficoEtapas('graficoEtapas', proyecto.etapas);

    // Pinta las imágenes de "Registro Fotográfico" para este proyecto:
    mostrarFotosProyecto(proyecto);

    // const boxInf = document.getElementById('boxInferior');
    // boxInf.innerHTML = proyecto.estado ? `Estado: ${proyecto.estado}<br>` : '';

    const link = document.getElementById('linkStatus');
    if (proyecto.historialStatus && proyecto.historialStatus.length > 0) {
        link.innerHTML = `Ver status (${proyecto.historialStatus[0].mes})`;
    } else {
        link.innerHTML = 'Ver infografía de status &rarr;';
    }



    document.getElementById('boxIzqAbajo').innerHTML = `${proyecto.costos}`;
    document.getElementById('infoPanel').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function abrirStatus() {
    if (!proyectoActual) return;

    const selector = document.getElementById('selectorMes');
    selector.innerHTML = '';

    setTexto('statusTitulo', `Status: ${proyectoActual.nombre}`);

    // Llama al módulo de gráfico usando las etapas del proyecto actual
    dibujarGraficoEtapas('graficoEtapas', proyectoActual.etapas);

    if (proyectoActual.historialStatus && proyectoActual.historialStatus.length > 0) {
        proyectoActual.historialStatus.forEach((reporte, indice) => {
            const opcion = document.createElement('option');
            opcion.value = indice;
            opcion.textContent = reporte.mes;
            selector.appendChild(opcion);
        });
        selector.style.display = 'inline-block';
        cargarMesStatus(0);
    } else {
        selector.style.display = 'none';
        setTexto('statusAvance', '');
        setTexto('statusHitos', '');
        // setTexto('statusObservaciones', '');
    }

    document.getElementById('statusPanel').classList.add('active');
}

function cargarMesStatus(indice) {
    const reporte = proyectoActual.historialStatus[indice];
    if (!reporte) return;

    setTexto('statusAvance', reporte.avance);
    setTexto('statusHitos', reporte.hitos);
    // setTexto('statusObservaciones', reporte.observaciones);
}

function cerrarStatus() {
    document.getElementById('statusPanel').classList.remove('active');
}

function closePanel() {
    document.getElementById('infoPanel').classList.remove('active');
    document.getElementById('statusPanel').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

function inicializarEventosPaneles() {
    document.getElementById('btnCerrarInfo').addEventListener('click', closePanel);
    document.getElementById('overlay').addEventListener('click', closePanel);
    document.getElementById('btnCerrarStatus').addEventListener('click', cerrarStatus);

    document.getElementById('linkStatus').addEventListener('click', (event) => {
        event.preventDefault();
        abrirStatus();
    });

    document.getElementById('selectorMes').addEventListener('change', (event) => {
        cargarMesStatus(event.target.value);
    });
}
