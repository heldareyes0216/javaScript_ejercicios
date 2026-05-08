
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function preguntar(pregunta) {
    return new Promise(resolve => rl.question(pregunta, resolve));
}

async function main() {
    let cantidad = parseInt(await preguntar("¿cuantas personas desea registrar? "));

    for (let i = 0; i < cantidad; i++){
        console.log(`ingresaste ${cantidad} persona(s)`);
    }

    let nombre = await preguntar("¿cual es su nombre? ");

    let edad;
    while (true) {
        edad = parseInt(await preguntar("ingrese su edad: "))

        if (!isNaN(edad)) {
            if (edad >= 15) {
                console.log("puede seguir adelante");
            } else {
                console.log("para participar debe ser mayor o tener 15 años");
            }
            break;
        } else {
            console.log("error: debe ingresar un numero valido");
        }
    }

    let conocimientos;
    while(true) {
        conocimientos = await preguntar("¿tiene conocimientos basicos (si/no)? "); 

        if (conocimientos.toLowerCase() === "si") {
            console.log("puede seguir adelante");
            break;

        } else if (conocimientos.toLowerCase() === "no") {
           break; 
        } else {
            console.log("debe ingresar solo 'si' o 'no'");
        }
    }


    if (edad < 15 || conocimientos.toLowerCase() === "no") {
        console.log("no cumple los requisitos para participar");
    } else {
        console.log("felicidades pude hacer parte del taller");
    }

    rl.close();
}

main();