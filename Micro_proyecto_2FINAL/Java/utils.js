

/**
 * Muestra una alerta personalizada en la página
 * @param {string} message 
 * @param {string} type 
 */
function showAlert(message, type = 'info') {
    // Crear el elemento de alerta si no existe
    let alertContainer = document.getElementById('alert-container');
    if (!alertContainer) {
        alertContainer = document.createElement('div');
        alertContainer.id = 'alert-container';
        alertContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1000;
            max-width: 300px;
        `;
        document.body.appendChild(alertContainer);
    }

    // Crear la alerta
    const alert = document.createElement('div');
    alert.style.cssText = `
        padding: 10px 15px;
        margin-bottom: 10px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

    // Estilos según el tipo
    switch(type) {
        case 'success':
            alert.style.backgroundColor = '#4CAF50';
            break;
        case 'error':
            alert.style.backgroundColor = '#f44336';
            break;
        case 'info':
        default:
            alert.style.backgroundColor = '#2196F3';
            break;
    }

    alert.textContent = message;
    alertContainer.appendChild(alert);

  
    setTimeout(() => alert.style.opacity = '1', 10);

    // Auto-remover después de 3 segundos
    setTimeout(() => {
        alert.style.opacity = '0';
        setTimeout(() => alert.remove(), 300);
    }, 3000);
}

/**
 * Valida si un campo está vacío
 * @param {string} value 
 * @param {string} fieldName 
 * @returns {boolean} 
 */
function validateRequired(value, fieldName) {
    if (!value || value.trim() === '') {
        showAlert(`El campo ${fieldName} es obligatorio`, 'error');
        return false;
    }
    return true;
}

/**
 * Busca en una tabla y filtra filas
 * @param {string} tableId 
 * @param {string} searchTerm 
 * @param {number} columnIndex 
 */
function searchInTable(tableId, searchTerm, columnIndex = 0) {
    const table = document.getElementById(tableId);
    if (!table) {
        console.error(`Tabla con ID ${tableId} no encontrada`);
        return;
    }

    const rows = table.getElementsByTagName('tbody')[0].getElementsByTagName('tr');
    const term = searchTerm.toLowerCase();

    for (let i = 0; i < rows.length; i++) {
        const cell = rows[i].getElementsByTagName('td')[columnIndex];
        if (cell) {
            const text = cell.textContent || cell.innerText;
            if (text.toLowerCase().indexOf(term) > -1) {
                rows[i].style.display = '';
            } else {
                rows[i].style.display = 'none';
            }
        }
    }
}

/**
 * Confirma una acción con un diálogo
 * @param {string} message
 * @param {function} onConfirm 
 * @param {function} onCancel 
 */
function confirmAction(message, onConfirm, onCancel = null) {
    if (confirm(message)) {
        onConfirm();
    } else if (onCancel) {
        onCancel();
    }
}

/**
 * Formatea un número como moneda
 * @param {number} amount 
 * @param {string} currency 
 * @returns {string} 
 */
function formatCurrency(amount, currency = 'USD') {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: currency
    }).format(amount);
}

/**
 * Obtiene el valor de un parámetro de la URL
 * @param {string} param 
 * @returns {string|null} 
 */
function getUrlParameter(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

/**
 * Guarda datos en localStorage
 * @param {string} key 
 * @param {*} value 
 */
function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error('Error guardando en localStorage:', e);
    }
}

/**
 * Obtiene datos de localStorage
 * @param {string} key 
 * @param {*} defaultValue 
 * @returns {*} 
 */
function getFromStorage(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
        console.error('Error obteniendo de localStorage:', e);
        return defaultValue;
    }
}


function initTooltips() {
    const elements = document.querySelectorAll('[data-tooltip]');
    elements.forEach(el => {
        el.addEventListener('mouseenter', function(e) {
            const tooltip = document.createElement('div');
            tooltip.textContent = this.getAttribute('data-tooltip');
            tooltip.style.cssText = `
                position: absolute;
                background: #333;
                color: white;
                padding: 5px 10px;
                border-radius: 4px;
                font-size: 12px;
                z-index: 1000;
                pointer-events: none;
            `;
            document.body.appendChild(tooltip);

            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + 'px';
            tooltip.style.top = (rect.top - 30) + 'px';

            this.addEventListener('mouseleave', function() {
                tooltip.remove();
            }, { once: true });
        });
    });
}

function initCloseSessionConfirmation() {
    const cerrarSesion = document.querySelector('.cerrar-sesion');
    if (!cerrarSesion) return;

    cerrarSesion.addEventListener('click', function (e) {
        e.preventDefault();
        confirmAction(
            '¿Estás seguro de que quieres cerrar sesión?',
            function () {
                showAlert('Sesión cerrada exitosamente', 'success');
                window.location.href = '../principal.html';
            },
            function () {
                showAlert('Cierre de sesión cancelado', 'info');
            }
        );
    });
}

function initProductosPage() {
    const searchInput = document.querySelector('.search-input');
    const table = document.querySelector('table');

    function filterTable(term) {
        if (!table) return;
        const rows = table.querySelectorAll('tbody tr');
        const value = term.toLowerCase();

        rows.forEach(row => {
            const firstCell = row.querySelector('td');
            if (!firstCell) return;
            const text = firstCell.textContent.toLowerCase();
            row.style.display = text.includes(value) ? '' : 'none';
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => filterTable(e.target.value));
    }
}

function initCategoriasPage() {
    const buttons = document.querySelectorAll('.category-button');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const categoryName = btn.querySelector('.cat-name')?.textContent || 'Categoría';
            showAlert(`Has seleccionado la categoría: ${categoryName}`, 'info');
        });
    });
}

function initNuevoProductoPage() {
   
}

/**
 * Genera un ID único aleatorio
 * @returns {string} 
 */
function generarIdUnico() {
    return 'ORD-' + Date.now() + '-' + Math.floor(Math.random() * 10000);
}

/**
 * Guarda una nueva orden en localStorage
 * @param {object} datosOrden 
 */
function guardarOrden(datosOrden) {
    try {
        const ordenesGuardadas = localStorage.getItem('ordenes');
        const ordenes = ordenesGuardadas ? JSON.parse(ordenesGuardadas) : [];
        ordenes.push(datosOrden);
        localStorage.setItem('ordenes', JSON.stringify(ordenes));
        return true;
    } catch (e) {
        console.error('Error guardando orden:', e);
        return false;
    }
}

/**
 * Obtiene todas las órdenes de localStorage
 * @returns {array} 
 */
function obtenerOrdenes() {
    try {
        const ordenesGuardadas = localStorage.getItem('ordenes');
        return ordenesGuardadas ? JSON.parse(ordenesGuardadas) : [];
    } catch (e) {
        console.error('Error obteniendo órdenes:', e);
        return [];
    }
}

/**
 * Elimina una orden de localStorage
 * @param {string} idOrden 
 */
function eliminarOrden(idOrden) {
    try {
        let ordenes = obtenerOrdenes();
        ordenes = ordenes.filter(orden => orden.id !== idOrden);
        localStorage.setItem('ordenes', JSON.stringify(ordenes));
        return true;
    } catch (e) {
        console.error('Error eliminando orden:', e);
        return false;
    }
}

/**
 * Actualiza una orden en localStorage
 * @param {string} idOrden 
 * @param {object} datosActualizados
 */
function actualizarOrden(idOrden, datosActualizados) {
    try {
        let ordenes = obtenerOrdenes();
        const index = ordenes.findIndex(orden => orden.id === idOrden);
        if (index !== -1) {
            ordenes[index] = { ...ordenes[index], ...datosActualizados };
            localStorage.setItem('ordenes', JSON.stringify(ordenes));
            return true;
        }
        return false;
    } catch (e) {
        console.error('Error actualizando orden:', e);
        return false;
    }
}

/**
 * Abre el formulario para editar una orden
 * @param {string} idOrden 
 */
function abrirFormularioEdicionOrden(idOrden) {
  
}

/**
 * @param {string} idOrden 
 */
function confirmarEliminacionOrden(idOrden) {
   
}

function initClientesPage() {

}

function initProveedoresPage() {
    
}


function initResponsiveSidebar() {
    
}

function initPage() {
    initTooltips();
    initCloseSessionConfirmation();

    const title = (document.title || '').toLowerCase();

    if (title.includes('productos')) {
        initProductosPage();
    } else if (title.includes('categorías') || title.includes('categorias')) {
        initCategoriasPage();
    } else if (title.includes('nuevo producto')) {
        initNuevoProductoPage();
    } else if (title.includes('clientes')) {
        initClientesPage();
    } else if (title.includes('proveedores')) {
        initProveedoresPage();
    }
   
}

// ===== MODULO ANGULAR PARA ÓRDENES =====

if (typeof angular !== 'undefined') {
    var acmeApp = angular.module('acmeOrdenApp', []);


    acmeApp.service('OrdenService', function($window) {
        const self = this;
        const STORAGE_KEY = 'ordenes';

        self.generarIdUnico = function() {
            return 'ORD-' + Date.now() + '-' + Math.floor(Math.random() * 10000);
        };

        self.obtenerOrdenes = function() {
            try {
                const ordenes = $window.localStorage.getItem(STORAGE_KEY);
                return ordenes ? JSON.parse(ordenes) : [];
            } catch (e) {
                console.error('Error obteniendo órdenes:', e);
                return [];
            }
        };

        self.guardarOrden = function(orden) {
            try {
                const ordenes = self.obtenerOrdenes();
                ordenes.push(orden);
                $window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ordenes));
                return true;
            } catch (e) {
                console.error('Error guardando orden:', e);
                return false;
            }
        };

        self.actualizarOrden = function(idOrden, datosActualizados) {
            try {
                let ordenes = self.obtenerOrdenes();
                const index = ordenes.findIndex(o => o.id === idOrden);
                if (index !== -1) {
                    ordenes[index] = { ...ordenes[index], ...datosActualizados };
                    $window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ordenes));
                    return true;
                }
                return false;
            } catch (e) {
                console.error('Error actualizando orden:', e);
                return false;
            }
        };

        self.eliminarOrden = function(idOrden) {
            try {
                let ordenes = self.obtenerOrdenes();
                ordenes = ordenes.filter(o => o.id !== idOrden);
                $window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ordenes));
                return true;
            } catch (e) {
                console.error('Error eliminando orden:', e);
                return false;
            }
        };
    });


    acmeApp.controller('OrdenController', function($scope, $timeout, OrdenService) {
        
        // Productos disponibles
        $scope.productos = [
            { id: 1, nombre: 'Camisa Blanca', precio: 75.00, cantidad: 0, imagen: '../Producto/unisex.jpeg' },
            { id: 2, nombre: 'Busos', precio: 45.00, cantidad: 0, imagen: '../Producto/buso.jpg' },
            { id: 3, nombre: 'Pantalon', precio: 45.00, cantidad: 0, imagen: '../Producto/jean.jpg' }
        ];

        // Variables
        $scope.modalAbierto = false;
        $scope.mostrarPanelOrdenes = false;
        $scope.filtroCliente = '';
        $scope.formulario = {
            cliente: '',
            email: '',
            telefono: '',
            estado: 'Pendiente',
            notas: ''
        };
        $scope.productosSeleccionados = [];
        $scope.totalOrden = 0;
        $scope.ordenes = [];
        $scope.ordenesFiltradas = [];
        $scope.editandoId = null;

        $scope.cargarOrdenes = function() {
            $scope.ordenes = OrdenService.obtenerOrdenes();
            $scope.aplicarFiltro();
        };

        $scope.incrementarCantidad = function(index) {
            if ($scope.productos[index]) {
                $scope.productos[index].cantidad = Math.max(0, ($scope.productos[index].cantidad || 0) + 1);
            }
        };

        $scope.decrementarCantidad = function(index) {
            if ($scope.productos[index]) {
                $scope.productos[index].cantidad = Math.max(0, ($scope.productos[index].cantidad || 0) - 1);
            }
        };

        $scope.eliminarProducto = function(index) {
            if ($scope.productos[index]) {
                const nombreProducto = $scope.productos[index].nombre;
                $scope.productos.splice(index, 1);
                $scope.$apply();
                showAlert(`${nombreProducto} ha sido eliminado`, 'success');
            }
        };

        $scope.abrirModalOrden = function() {
            $scope.productosSeleccionados = $scope.productos.filter(p => p.cantidad > 0);

            if ($scope.productosSeleccionados.length === 0) {
                showAlert('Por favor selecciona al menos un producto', 'error');
                return;
            }

            $scope.totalOrden = $scope.productosSeleccionados.reduce((sum, p) => sum + (p.precio * p.cantidad), 0);
            $scope.modalAbierto = true;
        };

        $scope.cerrarModalOrden = function() {
            $scope.modalAbierto = false;
            $scope.limpiarFormulario();
        };

        $scope.limpiarFormulario = function() {
            $scope.formulario = {
                cliente: '',
                email: '',
                telefono: '',
                estado: 'Pendiente',
                notas: ''
            };
            $scope.editandoId = null;
            $scope.productosSeleccionados = [];
            $scope.totalOrden = 0;
        };

        $scope.guardarOrden = function() {
            if (!$scope.formulario.cliente || !$scope.formulario.email || !$scope.formulario.telefono) {
                showAlert('Por favor completa todos los campos', 'error');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test($scope.formulario.email)) {
                showAlert('Email no válido', 'error');
                return;
            }

            const fechaActual = new Date().toLocaleDateString('es-ES');
            let exito = false;

            if ($scope.editandoId) {
                const datosActualizados = {
                    cliente: $scope.formulario.cliente,
                    email: $scope.formulario.email,
                    telefono: $scope.formulario.telefono,
                    estado: $scope.formulario.estado,
                    notas: $scope.formulario.notas,
                    productos: $scope.productosSeleccionados,
                    total: $scope.totalOrden.toFixed(2),
                    fecha: fechaActual
                };

                exito = OrdenService.actualizarOrden($scope.editandoId, datosActualizados);
                if (exito) {
                    showAlert('Orden actualizada correctamente', 'success');
                } else {
                    showAlert('Error al actualizar la orden', 'error');
                }
            } else {
                const nuevaOrden = {
                    id: OrdenService.generarIdUnico(),
                    cliente: $scope.formulario.cliente,
                    email: $scope.formulario.email,
                    telefono: $scope.formulario.telefono,
                    estado: $scope.formulario.estado,
                    notas: $scope.formulario.notas,
                    productos: $scope.productosSeleccionados,
                    total: $scope.totalOrden.toFixed(2),
                    fecha: fechaActual
                };

                exito = OrdenService.guardarOrden(nuevaOrden);
                if (exito) {
                    showAlert('Orden guardada correctamente', 'success');
                } else {
                    showAlert('Error al guardar la orden', 'error');
                }
            }

            if (exito) {
                $scope.productos.forEach(p => p.cantidad = 0);
                $scope.cargarOrdenes();
                $scope.cerrarModalOrden();
            }
        };

        $scope.editarOrden = function(idOrden) {
            const ordenes = OrdenService.obtenerOrdenes();
            const orden = ordenes.find(o => o.id === idOrden);

            if (!orden) {
                showAlert('Orden no encontrada', 'error');
                return;
            }

          
            $scope.productos.forEach(p => p.cantidad = 0);

            // Cargar datos de la orden a editar
            $scope.formulario = {
                cliente: orden.cliente,
                email: orden.email,
                telefono: orden.telefono,
                estado: orden.estado,
                notas: orden.notas
            };

            // Restaurar productos seleccionados con sus cantidades
            $scope.productosSeleccionados = angular.copy(orden.productos);
            orden.productos.forEach(productoOrden => {
                const productoEnLista = $scope.productos.find(p => p.id === productoOrden.id);
                if (productoEnLista) {
                    productoEnLista.cantidad = productoOrden.cantidad;
                }
            });

            $scope.totalOrden = parseFloat(orden.total);
            $scope.editandoId = idOrden;
            
        
            $timeout(function() {
                $scope.modalAbierto = true;
            }, 0);
        };

        $scope.eliminarOrden = function(idOrden) {
            if (confirm('¿Estás seguro de que deseas eliminar esta orden completamente?')) {
                if (OrdenService.eliminarOrden(idOrden)) {
                    showAlert('Orden eliminada correctamente', 'success');
                    
                    // Resetear estado si se estaba editando una orden
                    if ($scope.editandoId === idOrden) {
                        $scope.productos.forEach(p => p.cantidad = 0);
                        $scope.limpiarFormulario();
                        $scope.modalAbierto = false;
                    }
                    
                    // Recargar la lista de órdenes
                    $timeout(function() {
                        $scope.cargarOrdenes();
                    }, 0);
                } else {
                    showAlert('Error al eliminar la orden', 'error');
                }
            }
        };

        $scope.togglePanelOrdenes = function() {
            $scope.mostrarPanelOrdenes = !$scope.mostrarPanelOrdenes;
        };

        $scope.aplicarFiltro = function() {
            const filtro = ($scope.filtroCliente || '').toLowerCase();

            if (!filtro) {
                $scope.ordenesFiltradas = angular.copy($scope.ordenes);
            } else {
                $scope.ordenesFiltradas = $scope.ordenes.filter(orden =>
                    orden.cliente.toLowerCase().includes(filtro) ||
                    orden.email.toLowerCase().includes(filtro) ||
                    orden.id.toLowerCase().includes(filtro)
                );
            }
        };

        $scope.$watch('filtroCliente', function() {
            $scope.aplicarFiltro();
        });

        $scope.init = function() {
            $scope.cargarOrdenes();
            initCloseSessionConfirmation();
        };

        $scope.init();
    });
}


document.addEventListener('DOMContentLoaded', initPage);