const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function preguntar(pregunta) {
    return new Promise(resolve => rl.question(pregunta, resolve));
}

async function main() {

    let suma = 0;
    let num;

    while (num !== 0) {

        num = parseFloat(await preguntar("ingrese un número (0 para terminar): "));
        suma = suma +  num;
    }
    
    console.log("La suma total es:", suma);

    rl.close();
}

main();