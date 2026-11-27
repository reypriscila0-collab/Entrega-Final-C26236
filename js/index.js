//funcion que creamos que se ocupe de renderizar las tarjetas de los productos en la pagina principal
//funciones para enviar objetos al array
import { agregarAlCarrito } from "./funcionesCarrito.js";
import {obtenerCarrito} from "./storage.js" ;
import { actualizarContador } from "./ui.js";


const renderizarProductos = () => {
    //Agarramos el div para meter las tarjetas
    const contenedor = document.getElementById("contenedor-tarjetas");

    fetch("./data/productos.json")
    .then((response) => response.json())
    .then((data) => { //data es un array de objetos que contiene los productos
        data.forEach((producto) => {
            const tarjeta = document.createElement("article"); //creo una tarjeta por cada producto
            tarjeta.classList.add("card", "text-dark");

            //IMPORTANTE: la url de la imagen
            const img = document.createElement("img"); //creo una imagen por cada producto
            img.src = `${producto.img}`; //src es la url de la imagen
            img.alt = producto.nombre; //alt es el texto alternativo de la imagen

            const titulo = document.createElement("h3"); //creo un titulo por cada producto
            titulo.textContent = producto.nombre;

            const precio = document.createElement("p"); //creo un parrafo por cada producto
            precio.textContent = `$${producto.precio}`;

            const boton = document.createElement("button"); //creo un boton por cada producto
            boton.classList.add("btn", "bg-secondary", "text-dark");
            boton.textContent = "Agregar al carrito";

            //Agregamos un evento al boton para que agregue el producto al carrito
            boton.addEventListener("click", () => {
                agregarAlCarrito(producto);
            });
            //sigo dentro de then
            //armar la estructura de la tarjeta
            tarjeta.appendChild(img);
            tarjeta.appendChild(titulo);
            tarjeta.appendChild(precio);
            tarjeta.appendChild(boton);
            //agregamos la tarjeta DOM
            contenedor.appendChild(tarjeta);
    })
})
    .catch((error) => console.log("Error al cargar los productos:", error)) ;
};

document.addEventListener("DOMContentLoaded", () => {
const carrito = obtenerCarrito();
actualizarContador(carrito);
renderizarProductos();
});


