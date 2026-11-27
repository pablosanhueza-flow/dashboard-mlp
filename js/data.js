const proyectos = [
    {
        nombre: "Manejo DAR Aguas Mina (bocatoma en Nodo 5)",
        este: 356908,
        norte: 6485040,
        posicionCartel: "right",
        descripcion: "Iniciativa de Minera Los Pelambres destinada a asegurar el cumplimiento de la RCA N°38/2004 y proteger la calidad hídrica del río Pelambres frente al riesgo de drenaje ácido y aporte de metales por el crecimiento de los botaderos Pelambres y Hualtatas. Contempla la ingeniería y construcción de una bocatoma de alta montaña y una aducción para captar aguas superficiales.",
        costos:`
            <div class="fila-costo">
                <span>Prefactibilidad:</span>
                <strong class="resaltado">kUS$ 215</strong>
            </div>
            <div class="fila-costo">
                <span>Factibilidad:</span>
                <strong class="resaltado">kUS$ 1.200</strong>
            </div>
            <div class="fila-costo">
                <span>Ingeniería de detalle:</span>
                <strong class="resaltado">kUS$ 760</strong>
            </div>
            <div class="fila-costo">
                <span>Construcción:</span>
                <strong class="resaltado">kUS$ 14.700</strong>
            </div>
        `,
        objetivo: "El propósito central del proyecto es interceptar y gestionar las aguas ácidas originadas en el pie del Botadero Pelambres, previniendo su dilución con caudales limpios y disminuyendo el aporte químico al río Pelambres.",
        exigencias: "El proyecto está sujeto a los compromisos ambientales establecidos en la Resolución de Calificación Ambiental N°38/2004. Esta exige mantener la calidad de las aguas superficiales del río Los Pelambres en condiciones iguales o superiores a su línea base histórica previa a la intervención minera, vigencia que se extiende durante la fase de operación y hasta cinco años posteriores al cierre.",
        fotosRegistro: [
            {
                src: "aflor-piuquenes/aflor-piuquenes-1.png",
                caption: "Aflor 1"
            },
            {
                src: "aflor-piuquenes/aflor-piuquenes-2.png",
                caption: "Aflor 2"
            },
            {
                src: "aflor-piuquenes/aflor-piuquenes-3.png",
                caption: "Aflor 3"
            },
        ],
        etapas: [
            { nombre: "Permisos", inicio: "2026-01-01", fin: "2026-06-31" },
            { nombre: "Licitación Construcción", inicio: "2026-07-01", fin: "2026-11-31" },
            { nombre: "Construcción", inicio: "2027-02-01", fin: "2028-01-31" },
            { nombre: "Requerimiento Operacinal", inicio: "2028-03-01", fin: "2028-03-31" }
        ],
        historialStatus: [
            {
                mes: "Noviembre 2026",
                avance: "78% físico / 74% financiero.",
                hitos: "Instalación de tuberías HDPE y pruebas hidráulicas finalizadas.",
                observaciones: "Sin desviaciones críticas en el cronograma."
            },
            {
                mes: "Octubre 2026",
                avance: "62% físico / 60% financiero.",
                hitos: "Excavación de zanjas y construcción de cámaras de inspección.",
                observaciones: "Retraso menor de 3 días recuperado con turno adicional."
            }
        ]
    },
    {
        nombre: "Afloramiento de Aguas Arriba Estero Piuquenes",
        este: 349914,
        norte: 6479143,
        posicionCartel: "left",
        descripcion: "El proyecto surge tras detectar, luego de las lluvias excepcionales de agosto de 2015, una surgencia subterránea en el estero Piuquenes —a 15 m al oeste del terraplén de la Planta Concentradora Chacay—, evidenciando infiltraciones operativas con parámetros químicos alterados",
        costos:`
            <div class="fila-costo">
                <span>Prefactibilidad:</span>
                <strong class="resaltado">kUS$ 215</strong>
            </div>
            <div class="fila-costo">
                <span>Factibilidad:</span>
                <strong class="resaltado">kUS$ 1.200</strong>
            </div>
            <div class="fila-costo">
                <span>Ingeniería de detalle:</span>
                <strong class="resaltado">kUS$ 760</strong>
            </div>
            <div class="fila-costo">
                <span>Construcción:</span>
                <strong class="resaltado">kUS$ 14.700</strong>
            </div>
        `,
        objetivo: "Objetivo",
        exigencias: "Exigencias",
        fotosRegistro: [
            {
                src: "img/aflor-piuquenes/aflor-piuquenes-1.png",
                caption: "Piscina de acumulación de flujo proveniente de afloramiento Piuquenes"
            },
            {
                src: "img/aflor-piuquenes/aflor-piuquenes-2.jpg",
                caption: "Sistema de conducción del flujo desde piscina de acumulación a STR "
            },
            {
                src: "img/aflor-piuquenes/aflor-piuquenes-3.png",
                caption: "Estanque de emergencia de captación flujo de afloramiento Piuquenes"
            },
        ],
        etapas: [
            { nombre: "Permisos", inicio: "2026-01-01", fin: "2026-06-31" },
            { nombre: "Licitación Construcción", inicio: "2026-07-01", fin: "2026-11-31" },
            { nombre: "Construcción", inicio: "2027-02-01", fin: "2028-01-31" },
            { nombre: "Requerimiento Operacinal", inicio: "2028-03-01", fin: "2028-03-31" }
        ],
        historialStatus: [
            {
                mes: "Noviembre 2026",
                avance: "78% físico / 74% financiero.",
                hitos: "Instalación de tuberías HDPE y pruebas hidráulicas finalizadas.",
                observaciones: "Sin desviaciones críticas en el cronograma."
            },
            {
                mes: "Octubre 2026",
                avance: "62% físico / 60% financiero.",
                hitos: "Excavación de zanjas y construcción de cámaras de inspección.",
                observaciones: "Retraso menor de 3 días recuperado con turno adicional."
            }
        ]
    }
];
