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
