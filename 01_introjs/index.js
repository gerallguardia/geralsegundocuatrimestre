// es un comentario de una sola linea



/*
esto es un comentario
de varias lineas
de ejemplo
*/


//variables: es un espacio en la memoria para declarar variables 
let nombre = "pepe"

// let: palabra reservada para declarar variables

//funcion para imrpimir en consola
console.log(nombre);
//funciones:bloques de código que se pueden reutilizar
function name(params) {
    
}
//1.función nativa de JavaScript
function arquero(guantes,ropa) {
    //todo lo que el arquero hace va acá
    console.log("el arquero se pone los guantes");
    console.log("Mi nombre es ' + nombre");
}

//se ejecuta la función cuando la llamamos
arquero();

//2.funcion con parámetros
//variables
let numeroUno = 50;
let numeroDos = 30;


function calcular(a , b ) {
    //creamos una variable llamada suma
    let suma = a + b;
}
//inprimimos el resultado en consola
console.log("el resultado de la suma es: " + suma)

return suma; //opcional devuelve el resultado de la función

//ejecutamos la función calcular 
calcular(numeroUno , numeroDos)

//3.funciones de ventanas


//3.1 función de Alerta
alert("tenés que pagar el GAS que se te venció")

//3.2 función de confirmación
confirm("¿estas seguro de que querés continuar?")
//3.3 prompt:introduce datos por teclado
prompt("¿cuál es tu edad?")
