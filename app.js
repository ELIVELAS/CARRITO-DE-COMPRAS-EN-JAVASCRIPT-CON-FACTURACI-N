// Inventario de productos
const productos = [
    { id: 1, nombre: "Camiseta", precio: 150, cantidadDisponible: 10 },
    { id: 2, nombre: "Pantalón", precio: 300, cantidadDisponible: 5 },
    { id: 3, nombre: "Zapatos", precio: 500, cantidadDisponible: 8 },
    { id: 4, nombre: "Gorra", precio: 100, cantidadDisponible: 20 }
];

let carrito = [];

const listaProductosDiv = document.getElementById("lista-productos");
const listaCarritoDiv = document.getElementById("lista-carrito");
const totalCarritoDiv = document.getElementById("total-carrito");
const btnConfirmar = document.getElementById("btn-confirmar");
const facturaSection = document.getElementById("factura");
const detalleFacturaDiv = document.getElementById("detalle-factura");
const btnSeguirComprando = document.getElementById("btn-seguir-comprando");

// Mostrar productos disponibles
function mostrarProductos() {
    listaProductosDiv.innerHTML = "";
    productos.forEach(producto => {
        const divProducto = document.createElement("div");
        divProducto.className = "producto";

        divProducto.innerHTML = `
            <span>${producto.nombre} - $${producto.precio} - Disponible: ${producto.cantidadDisponible}</span>
            <input type="number" id="cantidad-${producto.id}" min="1" max="${producto.cantidadDisponible}" value="1" />
            <button onclick="agregarAlCarrito(${producto.id})">Agregar</button>
        `;
        listaProductosDiv.appendChild(divProducto);
    });
}

// Agregar producto al carrito
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    const cantidadInput = document.getElementById(`cantidad-${id}`);
    let cantidad = parseInt(cantidadInput.value);

    if (isNaN(cantidad) || cantidad < 1) {
        alert("Ingresa una cantidad válida.");
        return;
    }
    if (cantidad > producto.cantidadDisponible) {
        alert("Cantidad no disponible en inventario.");
        return;
    }

    // Revisar si ya está en carrito
    const itemCarrito = carrito.find(item => item.id === id);
    if (itemCarrito) {
        if (itemCarrito.cantidad + cantidad > producto.cantidadDisponible) {
            alert("No hay suficiente cantidad disponible para agregar.");
            return;
        }
        itemCarrito.cantidad += cantidad;
    } else {
        carrito.push({ ...producto, cantidad });
    }

    producto.cantidadDisponible -= cantidad; // Actualizar inventario
    mostrarProductos();
    mostrarCarrito();
}

// Mostrar carrito
function mostrarCarrito() {
    listaCarritoDiv.innerHTML = "";
    if (carrito.length === 0) {
        listaCarritoDiv.innerHTML = "<p>El carrito está vacío.</p>";
        totalCarritoDiv.innerHTML = "";
        return;
    }

    carrito.forEach(item => {
        const divItem = document.createElement("div");
        divItem.className = "item-carrito";
        const totalProducto = item.precio * item.cantidad;
        divItem.innerHTML = `
            <span>${item.nombre} - Cantidad: ${item.cantidad} - Precio unitario: $${item.precio} - Total: $${totalProducto}</span>
            <button onclick="eliminarDelCarrito(${item.id})">Eliminar</button>
        `;
        listaCarritoDiv.appendChild(divItem);
    });

    totalCarritoDiv.innerHTML = `<strong>Total: $${calcularTotal()}</strong>`;
}

// Eliminar producto del carrito
function eliminarDelCarrito(id) {
    const index = carrito.findIndex(item => item.id === id);
    if (index !== -1) {
        // Devolver al inventario
        productos.find(p => p.id === id).cantidadDisponible += carrito[index].cantidad;
        carrito.splice(index, 1);
        mostrarProductos();
        mostrarCarrito();
    }
}

// Calcular total con impuesto
function calcularTotal() {
    const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    const impuesto = subtotal * 0.16; // Ejemplo 16% IVA
    return (subtotal + impuesto).toFixed(2);
}

// Generar factura y mostrarla
function generarFactura() {
    if (carrito.length === 0) {
        alert("El carrito está vacío.");
        return;
    }

    facturaSection.style.display = "block";
    listaProductosDiv.parentNode.style.display = "none";
    document.getElementById("carrito").style.display = "none";

    let facturaHTML = "<table border='1' cellpadding='8' cellspacing='0'><thead><tr><th>Producto</th><th>Cantidad</th><th>Precio Unitario</th><th>Total</th></tr></thead><tbody>";

    let subtotal = 0;
    carrito.forEach(item => {
        const totalProducto = item.precio * item.cantidad;
        subtotal += totalProducto;
        facturaHTML += `<tr>
            <td>${item.nombre}</td>
            <td>${item.cantidad}</td>
            <td>$${item.precio}</td>
            <td>$${totalProducto}</td>
        </tr>`;
    });

    const impuesto = subtotal * 0.16;
    const totalGeneral = subtotal + impuesto;

    facturaHTML += `</tbody>
        <tfoot>
            <tr><td colspan="3">Subtotal</td><td>$${subtotal.toFixed(2)}</td></tr>
            <tr><td colspan="3">IVA (16%)</td><td>$${impuesto.toFixed(2)}</td></tr>
            <tr><td colspan="3"><strong>Total</strong></td><td><strong>$${totalGeneral.toFixed(2)}</strong></td></tr>
        </tfoot>
    </table>`;

    detalleFacturaDiv.innerHTML = facturaHTML;
    carrito = []; // Vaciar carrito para continuar comprando
}

// Continuar comprando
function seguirComprando() {
    facturaSection.style.display = "none";
    listaProductosDiv.parentNode.style.display = "block";
    document.getElementById("carrito").style.display = "block";
    mostrarProductos();
    mostrarCarrito();
}

btnConfirmar.addEventListener("click", generarFactura);
btnSeguirComprando.addEventListener("click", seguirComprando);

mostrarProductos();
mostrarCarrito();
