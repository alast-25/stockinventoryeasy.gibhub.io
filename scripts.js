function buscarFila() {
    let input = document.getElementById("buscador");
    let filtro = input.value.toUpperCase();
    let tabla = document.getElementById("miTabla");
    let tr = tabla.getElementsByTagName("tbody")[0].getElementsByTagName("tr");

    // Recorrer todas las filas de la tabla
    for (let i = 0; i < tr.length; i++) {
        let fila = tr[i];
        fila.classList.remove("resaltado"); // Quitar resaltado de la iteración anterior
        let encontrado = false;

        // Buscar solo en la primera (codigo) y segunda (producto) columna (j < 2)
        let celdas = fila.getElementsByTagName("td");

        for (let j = 0; j < 2; j++) {
            if (celdas[j]) {
                let textoValor = celdas[j].textContent || celdas[j].innerText;
                if (textoValor.toUpperCase().indexOf(filtro) > -1) {
                    encontrado = true;
                    break;
                }
            }
        }

        // Si se encuentra y el filtro no está vacío, resaltar y hacer scroll
        if (encontrado && filtro !== "") {
            fila.classList.add("resaltado");
            fila.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    }
}

function agregarFila() {
    var tabla = document
        .getElementById("miTabla")
        .getElementsByTagName('tbody')[0];

    var nuevaFila = tabla.insertRow(-1); // Inserta al final

    var celda1 = nuevaFila.insertCell(0);
    celda1.innerHTML = '0';
    celda1.contentEditable = "true";

    var celda2 = nuevaFila.insertCell(1);
    celda2.innerHTML = 'Nuevo Elemento';
    celda2.contentEditable = "true";

    var celda3 = nuevaFila.insertCell(2);
    celda3.innerHTML = '0';
    celda3.contentEditable = "true";

    var celdaAccion = nuevaFila.insertCell(3);
    celdaAccion.innerHTML =
        '<button class="btn btn-danger btn-sm" onclick="eliminarFila(this)">Eliminar</button>';
    
    // Celda vacía para mantener la estructura de 5 columnas
    nuevaFila.insertCell(4);
}

function eliminarFila(boton) {
    var fila = boton.closest('tr');
    fila.remove();
}