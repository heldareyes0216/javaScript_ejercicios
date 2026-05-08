const readline = require("readline");

const rl = readline.createInterface ({
    input: process.stdin,
    output: process.stdout 
})

function preguntar(pregunta) {
    return new Promise(resolve => rl.question(pregunta, resolve));
}

async function main() {
    
    let valorCompra = parseInt(await preguntar("ingres el valor de su compra: "));

    if (valorCompra >= 10000) {
        valorCompra *= 0.9;
        console.log("Se le aplicó en 10% de descuento en su compra");
    } 
    console.log("Total a pagar", valorCompra)
    
}

main();