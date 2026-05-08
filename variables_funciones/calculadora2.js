const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Ingresa el primer número: ", (n1) => {
    rl.question("Ingresa el segundo número: ", (n2) => {
        rl.question("Ingresa la operación (+, -, *, /): ", (op) => {

            let num1 = parseFloat(n1);
            let num2 = parseFloat(n2);
            let resultado;

            if (op === "+") {
                resultado = num1 + num2;
            } else if (op === "-") {
                resultado = num1 - num2;
            } else if (op === "*") {
                resultado = num1 * num2;
            } else if (op === "/") {
                resultado = num2 !== 0 ? num1 / num2 : "Error: división por 0";
            } else {
                resultado = "Operación no válida";
            }

            console.log("Resultado:", resultado);
            rl.close();
        });
    });
});
