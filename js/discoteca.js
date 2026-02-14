let edad = parseInt(promt("Ingresa a tu edad"));
let permiso = prompt("Tienes permiso de tus padres?"(si/no));

if (edad >= 18 || (edad >= 15 && edad <= 17 && permiso === "si")){
    alert("Felicidades, puedes ingresar a la discoteca");
} else {
    alert("por favor retorna a tu hogar, eres menor de edad");
}