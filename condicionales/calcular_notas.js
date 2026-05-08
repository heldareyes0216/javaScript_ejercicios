const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function preguntar(pregunta) {
    return new Promise(resolve => rl.question(pregunta, resolve));
}

async function main() {
    
    let nota1 = parseFloat(await preguntar("ingrese la primera nota: "));
    let nota2 = parseFloat(await preguntar("Ingrese la segunda nota: "));
    let nota3 = parseFloat(await preguntar("Ingrese la tercera nota: "));

    let promedio = (nota1 + nota2 + nota3) / 3;

    console.log("EL promedio es:", promedio)

    if (promedio >= 3.0) {
        console.log("Aprueba");
    } else {
        console.log("Reprueba");
    }

    rl.close();
}

main();

