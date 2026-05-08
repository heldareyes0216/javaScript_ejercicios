const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("ingrese su edad: " ,(edad) => {
    let age = parseInt(edad);

    if (age >= 18) {
        console.log("nPuedes ingresar");
    } else {
        console.log("Acceso denegado");
    }

    rl.close();
})


