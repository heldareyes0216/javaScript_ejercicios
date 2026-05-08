const readline = require("readline");

const rl = readline.createInterface ({
    input: process.stdin,
    output: process.stdout
})

function preguntar(pregunta) {
    return new Promise(resolve => rl.question(pregunta, resolve));
}

async function main() {

    let usuario = await preguntar("ingrese su usuario: ");
    let contraseña = parseInt(await preguntar("ingrese su contraseña: "));

    if (usuario === "admin" && contraseña === 1234) {
        console.log ("Acceso correcto");
    } else {
        console.log("Acceso denegado")
    }

    rl.close()

}

main();