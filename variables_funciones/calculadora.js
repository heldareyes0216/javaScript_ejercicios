let num1 =  parseFloat(prompt("Ingresa el primer número: "));
let num2 = parseFLoat(prompt("Ingresa el segundo número: "));

// solicitar operación
let operacion = prompt("Ingresa la operación (+, -, *, /):");

// variable para el resultado
let resultado;

// evaluar operación
if(operacion === "+") {
    resultado = num1 + num2;
} else if (operacion === "-") {
    resultado = num1 - num2;
} else if (operacion === "*") {
    resultado = num1 * num2;
} else if (operacion === "/") {
    if (num2 !== 0) {
        resultado = num1 / num2;
    } else {
        resultado = "Error: no se puede dividir entre 0";
    }
} else {
    resultado = "Operación no válida";
}

// mostrar el resultado
alert("EL resultado es: " + resultado);

