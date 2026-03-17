

document.addEventListener('DOMContentLoaded', function() {
    
    const recomendados = document.querySelectorAll('.recomendado');
    recomendados.forEach(item => {
        item.addEventListener('click', function() {
            const text = this.querySelector('span').textContent;
            showAlert(`Navegando a: ${text}`, 'info');
          
        });
    });

    // Ejemplo de confirmación para cerrar sesión
    const cerrarSesion = document.querySelector('.cerrar-sesion');
    if (cerrarSesion) {
        cerrarSesion.addEventListener('click', function(e) {
            e.preventDefault();
            confirmAction(
                '¿Estás seguro de que quieres cerrar sesión?',
                function() {
                    showAlert('Sesión cerrada exitosamente', 'success');
                  
                    window.location.href = '../principal.html';
                },
                function() {
                    showAlert('Cancelado', 'info');
                }
            );
        });
    }
});