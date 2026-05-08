const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function preguntar(pregunta) {
    return new Promise(resolve => rl.question(pregunta, resolve));
}

async function main() {

    let num = parseInt(await preguntar("Ingrese su número: "));

    console.log(`Tabla de multiplicar del ${num}:`);

    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }

    rl.close();

}

main();



