import { obtenerCarrito } from "./carrito.js";
import { actualizarContador } from "./ui.js";

// Actualizar el contador al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);
}); // Esto asegura que el contador se actualice al cargar la página, mostrando la cantidad correcta de productos en el carrito.