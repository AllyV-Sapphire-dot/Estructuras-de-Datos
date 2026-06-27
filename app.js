// app.js

// Importamos las funciones necesarias utilizando módulos de ES6
import { agregarProducto, eliminarProducto, mostrarLista } from './listas.js';

const iniciarSimulacion = () => {
    // Agregando productos iniciales
    agregarProducto("Leche de almendras");
    agregarProducto("Café");
    agregarProducto("Fresas");

    // Intentamos agregar un duplicado para verificar la validación
    agregarProducto("Café"); 

    // Mostramos cómo va la lista hasta ahora
    mostrarLista();

    // Eliminamos un producto
    eliminarProducto("Leche de almendras");

    // Intentamos eliminar algo que no existe
    eliminarProducto("Chocolate");

    // Mostramos la lista final
    mostrarLista();
};

// Ejecutamos la simulación
iniciarSimulacion();