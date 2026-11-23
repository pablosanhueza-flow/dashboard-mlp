function iniciarMapa(listaProyectos, alHacerClicEnPin) {
    proj4.defs(CONFIG.epsgOrigen, CONFIG.proj4Def);

    const map = L.map('map');

    L.tileLayer(CONFIG.tileUrl, {
        maxZoom: CONFIG.maxZoom,
        attribution: CONFIG.atribucion
    }).addTo(map);

    const puntosLatLon = [];

    listaProyectos.forEach(proyecto => {
        const [lon, lat] = proj4(CONFIG.epsgOrigen, CONFIG.epsgMapa, [proyecto.este, proyecto.norte]);
        puntosLatLon.push([lat, lon]);

        const marker = L.marker([lat, lon]).addTo(map);
        const offset = CONFIG.offsetsCartel[proyecto.posicionCartel] || [0, 0];

        marker.bindTooltip(proyecto.nombre, {
            permanent: false,
            direction: proyecto.posicionCartel || 'top',
            offset: offset,
            interactive: true
        });

        marker.on('click', () => alHacerClicEnPin(proyecto));
    });

    if (puntosLatLon.length > 0) {
        map.fitBounds(puntosLatLon, { padding: CONFIG.paddingZoom });
    }
}
