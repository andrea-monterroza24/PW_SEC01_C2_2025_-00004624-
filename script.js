// Cambia entre columnas y filas "Contenido del libro"
function ordenarContenido() {
    const contenedor = document.getElementById("contenido");
    if (contenedor.classList.contains("columnas")) {
        contenedor.classList.remove("columnas");
        contenedor.classList.add("filas");
    } else {
        contenedor.classList.remove("filas");
        contenedor.classList.add("columnas");
    }
}

// Cambia el titulo principal
function cambiarTitulo() {
    document.getElementById("titulo").textContent = "100 años de Soledad";
}

// Cambia color del subtitulo y su texto
function cambiarColorDescripcion() {
    let subtitulo = document.getElementById("subtitulo");
    let texto = document.getElementById("texto-descripcion");

    subtitulo.style.color = "darkred";
    texto.style.color = "blue";
}

// Agrega una imagen debajo de "Datos del libro"
function agregarImagen() {
    const contenedor = document.getElementById("contenedor-imagen");
    if (contenedor.innerHTML === "") {
        let img = document.createElement("img");
        img.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/320px-HTML5_logo_and_wordmark.svg.png"; // URL fija
        img.alt = "Portada del libro";
        img.style.borderRadius = "8px";
        img.style.marginTop = "10px";
        img.style.maxWidth = "250px";
        img.style.height = "auto";
        contenedor.appendChild(img);
    }
}
