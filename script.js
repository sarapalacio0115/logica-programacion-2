function temperatura() {
    let entrada;
    let celsius;

    while (true) {
        entrada = prompt("¿Qué valor quieres convertir a Celsius? ");

        celsius = Number(entrada);

        if (!isNaN(celsius)) {
            break; 
        } else {
            alert("Oops, esto no es un número.");
        }
    }

    let kelvin = celsius + 273.15;
    let fahrenheit = (celsius * 9/5) + 32;
    
    console.log("Grados Fahrenheit: " + fahrenheit);
    console.log("Grados Kelvin: " + kelvin);
    
}

temperatura();
