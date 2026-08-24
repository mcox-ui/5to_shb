// console.log("Hola mundo!")

// let pasajero = 1;

// while (pasajero <= 4) {

//     let categoria = prompt("Pasajero " + pasajero + " - Ingrese su categoría (Basic / Medium / Pro):").toLowerCase();

//     let costo;

//     if(categoria === "basic") {
//         costo = "AR$ 50.000,00"
//     } else if (categoria === "medium") {
//         costo = "AR$ 85.500"
//     } else if (categoria === "pro") {
//         costo = "AR$ 120.000,00"
//     } else {
//         costo = "categoria invalida"
//     }

//     // console.log("Puede pasar, su asiento es el: " + pasajero);
//     console.log("Asiento: " + pasajero + " | Ticket: " + categoria + " | Total a cobrar: " + costo);

//     pasajero ++;
// }

// console.warn("----Ejecucion finalizada----");
// console.error("----Ejecucion finalizada----");

// ---------------------------------------------------

let palabraMagica = "¡Ábrete, sésamo!"; // Base de datos

let intento = prompt("Dígame, ¿cuál es la Palabra Mágica?")

while(intento != palabraMagica){

    alert("Esa palabra es incorrecta")
    console.error("Esa palabra es incorrecta")

    intento = prompt("Inténtelo nuevamente")

}

alert("¡Bienvenido a La Caverna De Los 40 Ladrones!")
console.log("¡Bienvenido a La Caverna De Los 40 Ladrones!")


console.warn("----Ejecucion finalizada----");
