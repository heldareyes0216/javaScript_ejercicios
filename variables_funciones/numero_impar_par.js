
const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingresa un número: ", (numero) => {

    let num = parseInt(numero);

    if (num % 2 === 0) {
        console.log("EL número es par");
    } else {
        console.log("El número es impar");
    }

rl.close();

});

