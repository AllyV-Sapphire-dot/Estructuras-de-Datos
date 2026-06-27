// lista.js

// Usamos const porque la referencia del arreglo no va a cambiar
const listaDeCompras = [];

// 1. Función de flecha para agregar un producto (sin duplicados)
export const agregarProducto = (producto) => {
    // Validamos si el producto ya existe en la lista (ignorando mayúsculas/minúsculas para mayor precisión)
    const existe = listaDeCompras.some(item => item.toLowerCase() === producto.toLowerCase());

    if (existe) {
        console.log(`⚠️ El producto "${producto}" ya está en la lista.`);
    } else {
        listaDeCompras.push(producto);
        console.log(`✅ "${producto}" ha sido agregado a la lista.`);
    }
};

// 2. Función de flecha para eliminar un producto
export const eliminarProducto = (producto) => {
    // Buscamos el índice del producto en el arreglo
    const indice = listaDeCompras.findIndex(item => item.toLowerCase() === producto.toLowerCase());

    if (indice !== -1) {
        // Usamos splice para remover el elemento en esa posición
        listaDeCompras.splice(indice, 1);
        console.log(`❌ "${producto}" ha sido eliminado de la lista.`);
    } else {
        console.log(`⚠️ No se encontró "${producto}" en la lista de compras.`);
    }
};

// 3. Función de flecha para mostrar la lista completa
export const mostrarLista = () => {
    console.log("\n=== 🛒 MI LISTA DE COMPRAS ===");
    
    if (listaDeCompras.length === 0) {
        console.log("La lista está vacía. ¡Buen momento para rellenarla!");
    } else {
        // Usamos for...of de ES6 y Template Literals para un formato limpio
        for (const [index, producto] of listaDeCompras.entries()) {
            console.log(`${index + 1}. ${producto}`);
        }
    }
    console.log("==============================\n");
};