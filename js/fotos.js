function mostrarFotosProyecto(proyecto) {

    // 1. Aquí le indicas exactamente que use el elemento con id="boxInferior"
    const boxInferior = document.getElementById("boxInferior");
    if (!boxInferior) return;

    // 2. Buscas o creas el contenedor de fotos DENTRO de #boxInferior
    let contenedorFotos = boxInferior.querySelector(".galeria-registro");
    if (!contenedorFotos) {
        contenedorFotos = document.createElement("div");
        boxInferior.appendChild(contenedorFotos);
    }

    const nombreProyecto = proyecto?.nombre || "Proyecto";
    const fotos = Array.isArray(proyecto?.fotosRegistro)
        ? proyecto.fotosRegistro.slice(0, 3)
        : [];

    if (fotos.length === 0) {
        contenedorFotos.className = "galeria-registro sin-fotos";
        contenedorFotos.innerHTML = `<p class="mensaje-sin-fotos">No hay fotografías registradas para este proyecto.</p>`;
        return;
    }

    contenedorFotos.className = `galeria-registro fotos-${fotos.length}`;

    contenedorFotos.innerHTML = fotos.map((foto, index) => {
        const ruta = typeof foto === "string" ? foto : foto.src;
        const pie = typeof foto === "string" ? "" : (foto.caption || "");
        const textoAlt = pie
            ? `${nombreProyecto} — ${pie}`
            : `${nombreProyecto} — Fotografía ${index + 1}`;

        return `
            <figure class="item-foto">
                <img
                    src="${ruta}"
                    alt="${textoAlt}"
                    loading="lazy"
                >
                ${pie ? `<figcaption>${pie}</figcaption>` : ""}
            </figure>
        `;
    }).join("");
}
