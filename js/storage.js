const KEY ="carrito";

export const guardarCarrito = (carrito) => {
    // Guardar el carrito en el almacenamiento local
    localStorage.setItem(KEY, JSON.stringify(carrito));
};

export const obtenerCarrito = () => {
    // Obtener el carrito del almacenamiento local
    return JSON.parse(localStorage.getItem(KEY)) || [];
    // si no hay nada me da vacio
};

export const vaciarCarritoStorage = () => {
    // Vaciar el carrito del almacenamiento local
    localStorage.removeItem(KEY);
};





//hace la parte de resstencia el que lee el q guarda, se comunica con nuestra base de datos
