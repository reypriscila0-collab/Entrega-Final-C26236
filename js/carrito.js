import { obtenerCarrito} from "./storage.js";
import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
import { actualizarContador } from "./ui.js";

const renderizarCarrito = () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);

    const contenedor = document.getElementById("contenedor-carrito");
    const divAcciones = document.getElementById("acciones-carrito");

    contenedor.innerHTML = ""; // Limpiar el contenedor antes de renderizar
    divAcciones.innerHTML = ""; // Limpiar el contenedor de acciones antes de renderizar

    // si no hay productos en el carrito, mostramos un mensaje
    if (!carrito.length) {
        const mensaje = document.createElement("p");
        mensaje.classList.add("mensaje-carrito-vacio");
        mensaje.textContent = "El carrito está vacío.";
        contenedor.appendChild(mensaje);

        //IMPORTANTE: sin el return, la funcion no corta e intenta renderizar tarjetas
        //El return corta por completo la funcion "renderizarCarrito"
        return; // Salimos de la función para no renderizar los productos
    }

    //Si hay productos
    carrito.forEach((producto, index) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("card");

        
            //IMPORTANTE: la url de la imagen
        const img = document.createElement("img");
        img.src = `../${producto.img}`;
        img.alt = producto.nombre;

        const titulo = document.createElement("h3");
        titulo.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.textContent = `$${producto.precio}`;

        const btnEliminar = document.createElement("button");
        btnEliminar.classList.add("btn");
        btnEliminar.classList.add("btn-eliminar-carrito");
        btnEliminar.textContent = "Eliminar producto";
        

        btnEliminar.addEventListener("click", () => {
            //se borra como dato y del storage, pero no del dom
            eliminarProducto(index);
            // reseteamos las tarjetas del dom
            renderizarCarrito(); 
        });

        tarjeta.appendChild(img);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(btnEliminar);

        contenedor.appendChild(tarjeta);
    });

    const btnVaciar = document.createElement("button");
    btnVaciar.classList.add("btn");
    btnVaciar.classList.add("btn-vaciar-carrito");
    btnVaciar.textContent = "Vaciar carrito";

    btnVaciar.addEventListener("click", () => {
        vaciarCarrito();
        renderizarCarrito(); // Reseteamos las tarjetas del DOM
    });

    divAcciones.appendChild(btnVaciar);
};

document.addEventListener("DOMContentLoaded", () => {
    renderizarCarrito();
});

