const CONFIG = {
    epsgOrigen: "EPSG:32719",
    proj4Def: "+proj=utm +zone=19 +south +datum=WGS84 +units=m +no_defs",
    epsgMapa: "EPSG:4326",
    tileUrl: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    maxZoom: 18,
    atribucion: "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics",
    paddingZoom: [60, 60],
    offsetsCartel: {
        top: [0, 0],
        bottom: [0, 12],
        right: [0, 0],
        left: [-30, 0]
    }
};
