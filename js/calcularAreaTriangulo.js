function calcularAreaTriangulo(base, altura) {
    return (base * altura) / 2;
}

for (let i = 1; i <= 3; i++) {

    let base = parseFloat(prompt("Ingresa la base del triángulo " + i + ": "));
    let altura = parseFloat(prompt("Ingresa la altura del triángulo " + i + ": "));

    if (base > 0 && altura > 0) {

        let area = calcularAreaTriangulo(base, altura);
        console.log("El área del triángulo " + i + " es: " + area);

    } else {

        console.log("Datos inválidos en el triángulo " + i);

    }
}
