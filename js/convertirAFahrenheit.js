function convertirAFaherenheit (celsius){
    return (celsius * 9/5) + 32;
}


for (let i = 1; i <= 5; i++){
    let temperatura = parseFloat(prompt("Ingresa la temperatura en Celsius#" + i));
    if (!isNaN(temperatura)){
        let fahrenheit = cconvertirAFaherenheit(temperatura);
         console.log("Temperatura en Fahrenheit: " + fahrenheit.toFixed(2));

    } else {
       console.log("Temperatura en Fahrenheit: " + fahrenheit.toFixed(2));

    }
}