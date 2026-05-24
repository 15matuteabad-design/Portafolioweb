const enlacesNavegacion = document.querySelectorAll('.links-navegacion a');

// Activo
enlacesNavegacion.forEach(enlace => {
    enlace.addEventListener('click', () => {
        enlacesNavegacion.forEach(e => e.classList.remove('activo'));
        enlace.classList.add('activo');
    });
});
