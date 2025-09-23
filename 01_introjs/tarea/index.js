// Mensaje de bienvenida
alert("¡Bienvenido a la Calculadora!");

const num1 = parseFloat(prompt("Ingresa el primer número:"));
const operador = prompt("Ingresa el operador (+, -, *, /, **):");
const num2 = parseFloat(prompt("Ingresa el segundo número:"));
let resultado;

switch (operador) {
  case "+":
    resultado = num1 + num2;
    break;
  case "-":
    resultado = num1 - num2;
    break;
  case "*":
    resultado = num1 * num2;
    break;
  case "/":
    resultado = num2 !== 0 ? num1 / num2 : "No se puede dividir por cero";
    break;
  case "**":
    resultado = num1 ** num2;
    break;
  default:
    resultado = "Operador no válido";
}

alert("El resultado es: " + resultado);




