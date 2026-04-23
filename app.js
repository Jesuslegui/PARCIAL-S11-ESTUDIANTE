const productos = [
  { id: 1, nombre: "Hamburguesa", precio: 12000 },
  { id: 2, nombre: "Pizza", precio: 15000 },
  { id: 3, nombre: "Gaseosa", precio: 5000 },
  { id: 4, nombre: "Papas Fritas", precio: 8000 },
  { id: 5, nombre: "Ensalada", precio: 10000 }
];

let carrito = [];
// uso las constantes para obtener los elementos del DOM una sola vez,
//  evitando búsquedas repetidas cada vez que se actualiza el carrito
const listaProductos = document.getElementById("listaProductos");
const listaCarrito = document.getElementById("listaCarrito");
const totalSpan = document.getElementById("total");
const btnPedido = document.getElementById("btnPedido");
const mensaje = document.getElementById("mensaje");
// la función mostrarMensaje ahora acepta un segundo
//  parámetro para el tipo de mensaje (info, success, error)
function mostrarMensaje(texto, tipo = "info") {
  mensaje.textContent = texto;
  mensaje.className = "";

  if (tipo === "error") {
    mensaje.classList.add("error");
  } else if (tipo === "success") {
    mensaje.classList.add("success");
  }
}
// la función MostrarProductos ahora
//  genera el HTML de los productos dinámicamente a partir del array productos
function MostrarProductos() {
  listaProductos.innerHTML = productos
    .map(
      (producto) => `
      <div>
        <p><strong>${producto.nombre}</strong></p>
        <p>Precio: $${producto.precio}</p>
        <button onclick="agregarAlCarrito(${producto.id})">Agregar</button>
      </div>`
    )
    .join("");
}
// la función MostrarCarrito ahora genera el HTML del carrito
//  dinámicamente a partir del array carrito
function MostrarCarrito() {
  if (carrito.length === 0) {
    listaCarrito.innerHTML = "<li>El carrito está vacío.</li>";
  } else {
    listaCarrito.innerHTML = carrito
      .map(
        (item) => `
        <li>
          <span>${item.nombre} x ${item.cantidad}</span>
          <span>$${item.precio * item.cantidad}</span>
          <button onclick="eliminarDelCarrito(${item.id})">Eliminar</button>
        </li>`
      )
      .join("");
  }

  actualizarTotal();
}
// la función actualizarTotal ahora calcula el total 
// sumando el precio de cada producto multiplicado por su cantidad
function actualizarTotal() {
  const total = carrito.reduce((acum, item) => acum + item.precio * item.cantidad, 0);
  totalSpan.textContent = total;
}
// la función agregarAlCarrito ahora verifica si el
//  producto ya está en el carrito y actualiza la cantidad en lugar de agregarlo nuevamente
function agregarAlCarrito(productoId) {
  const producto = productos.find((item) => item.id === productoId);
  if (!producto) {
    mostrarMensaje("Producto no encontrado.", "error");
    return;
  }
// busco el producto en el carrito para ver si ya está agregado
  const productoEnCarrito = carrito.find((item) => item.id === productoId);

  if (productoEnCarrito) {
    productoEnCarrito.cantidad += 1;
    mostrarMensaje(`Se aumentó la cantidad de ${producto.nombre}.`, "success");
  } else {
    carrito.push({ ...producto, cantidad: 1 });
    mostrarMensaje(`${producto.nombre} agregado al carrito.`, "success");
  }

  MostrarCarrito();
}
// la función eliminarDelCarrito ahora elimina
//  el producto del carrito filtrando el array carrito
function eliminarDelCarrito(productoId) {
  carrito = carrito.filter((item) => item.id !== productoId);
  mostrarMensaje("Producto eliminado del carrito.", "info");
  MostrarCarrito();
}
// la función validarPedido ahora verifica si 
// el carrito está vacío antes de permitir realizar el pedido
function validarPedido() {
  if (carrito.length === 0) {
    mostrarMensaje("El carrito está vacío. Agrega productos antes de realizar el pedido.", "error");
    return false;
  }

  mostrarMensaje("Pedido válido. Preparando envío...", "info");
  return true;
}
// la función enviarPedido ahora simula un proceso
//  de envío con un retraso y luego llama a una función 
// de callback para continuar con la confirmación del pedido
function enviarPedido(callback) {
  mostrarMensaje("Enviando pedido... Por favor espera.", "info");
  setTimeout(() => {
    callback();
  }, 2000);
}
// la función confirmarPedido ahora devuelve una promesa 
// que simula un proceso de confirmación con un retraso
function confirmarPedido() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const exitoso = Math.random() > 0.2;
      if (exitoso) {
        resolve("El pedido fue confirmado correctamente.");
      } else {
        reject("Ocurrió un error en la confirmación del pedido.");
      }
    }, 1500);
  });
}
// la función realizarPedido ahora coordina todo
//  el proceso de validación, envío y confirmación del pedido
function realizarPedido() {
  if (!validarPedido()) {
    return;
  }

  enviarPedido(() => {
    confirmarPedido()
      .then((mensajeExito) => {
        mostrarMensaje(mensajeExito, "success");
        carrito = [];
        MostrarCarrito();
      })
      .catch((mensajeError) => {
        mostrarMensaje(mensajeError, "error");
      });
  });
}
// expongo las funciones agregarAlCarrito y eliminarDelCarrito al ámbito global 
// para que puedan ser llamadas desde los botones generados dinámicamente
window.agregarAlCarrito = agregarAlCarrito;
window.eliminarDelCarrito = eliminarDelCarrito;

btnPedido.addEventListener("click", realizarPedido);

MostrarProductos();
MostrarCarrito();
mostrarMensaje("Bienvenido. Selecciona productos y realiza tu pedido.");


