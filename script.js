const prompt = require("prompt-sync")();

let celsius = Number(prompt("Ingrese la tempetura (número) grados Celsius: "))

function kelvin() {
    let gradosKelvin = celsius + 273.15
    console.log("Grados Kelvin: ", gradosKelvin);
    return gradosKelvin
}

function fahrenheit() {
    let gradosFahrenheit = (1.8 * celsius) + 32
    console.log("Grados Fahrenheit: ", gradosFahrenheit);
    return gradosFahrenheit
}

kelvin()
fahrenheit()

