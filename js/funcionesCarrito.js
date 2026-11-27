import {
    guardarCarrito,
    obtenerCarrito,
    vaciarCarritoStorage,   
} from "./storage.js";

import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
    // Lógica para agregar un producto al carrito al localStorage
    const carrito = obtenerCarrito();
    carrito.push(producto);

    // usamos la funcion que guarda el carrito en el localStorage
    guardarCarrito(carrito);

    actualizarContador(carrito);
    // mostramos un mensaje de confirmación
    mostrarMensaje("Producto agregado al carrito🎉");
}

export const eliminarProducto = (indice) => {
    // Lógica para eliminar un producto del carrito
    const carrito = obtenerCarrito();
    carrito.splice(indice, 1); // Eliminar el producto en el índice especificado
    guardarCarrito(carrito);
    actualizarContador(carrito);
    mostrarMensaje("Producto eliminado✅");
}

export const vaciarCarrito = () => {
    // Preguntamos al usuario si quiere vaciar el carrito
    const confirmacion = confirm("¿Estás seguro de que quieres vaciar el carrito?");

    if (confirmacion) {
        // Si confirma, vaciamos el carrito
        vaciarCarritoStorage();
        actualizarContador([]);
        mostrarMensaje("Carrito vaciado 🗑");
    }
}






// la diferencia con carrito es que carrito es un array de objetos,
//  y el carritoStorage es un array de strings, que son los ids de los productos.