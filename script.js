// Selecciones del DOM
const inputBuscar = document.getElementById('buscarReceta');
const recetas = document.querySelectorAll('.receta');
const botonesFiltros = document.querySelectorAll('#filtros button');

// Función para mostrar recetas según filtro de búsqueda y categoría
function mostrarRecetas() {
    const filtroBusqueda = inputBuscar.value.toLowerCase();
    const categoriaSeleccionada = document.querySelector('#filtros button.active')?.dataset.categoria || 'todas';

    let hayRecetas = false; // Para saber si hay alguna receta visible

    recetas.forEach(receta => {
        const nombre = receta.querySelector('h2').textContent.toLowerCase();
        const categoria = receta.dataset.categoria;

        // Comprobamos búsqueda y categoría
        if ((nombre.includes(filtroBusqueda)) && (categoriaSeleccionada === 'todas' || categoria === categoriaSeleccionada)) {
            receta.style.display = 'block';
            hayRecetas = true;
        } else {
            receta.style.display = 'none';
        }
    });

    // Mensaje si no hay recetas visibles
    let mensajeNoRecetas = document.getElementById('noRecetas');
    if (!hayRecetas) {
        if (!mensajeNoRecetas) {
            mensajeNoRecetas = document.createElement('p');
            mensajeNoRecetas.id = 'noRecetas';
            mensajeNoRecetas.textContent = 'No se encontraron recetas.';
            mensajeNoRecetas.style.textAlign = 'center';
            mensajeNoRecetas.style.marginTop = '20px';
            mensajeNoRecetas.style.fontWeight = 'bold';
            document.getElementById('recetas').appendChild(mensajeNoRecetas);
        }
    } else if (mensajeNoRecetas) {
        mensajeNoRecetas.remove();
    }
}

// Evento del buscador
inputBuscar.addEventListener('input', mostrarRecetas);

// Eventos de los botones de filtro
botonesFiltros.forEach(boton => {
    boton.addEventListener('click', () => {
        // Activar botón
        botonesFiltros.forEach(b => b.classList.remove('active'));
        boton.classList.add('active');

        mostrarRecetas();
    });
});

// Inicializamos mostrando todas las recetas
document.querySelector('#filtros button[data-categoria="todas"]').classList.add('active');
mostrarRecetas();