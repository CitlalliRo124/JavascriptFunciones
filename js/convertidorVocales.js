let contador = 0;
texto = texto.toLowerCase();

for(let i = 0; i <texto.length; i++){
    let letra = texto[i];
    if (
        letra === "a" ||
        letra === "e" ||
        letra === "i" ||
        letra === "o" ||
        letra === "u" 
    ){
        contador++;
    }


return contador;

}

for(let i = 1; i <= 3; i++){
    let totalVocales = contraVocales(textoUsuario);
    console.log("El texto #" + i + " tiene " + totalVocales + " vocales.")
}