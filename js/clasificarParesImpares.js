function clasificarParesImpares(inicio, fin){
    for (let i = inicio; i <= fin; i++){
        if ( i % 2 === 0){
            console.log(i + " es par");
        }
        else{
            console.log(i = " es impar ");
        }
    }
}

let inicio = parseInt(prompt("Ingresa numero Inicial"));
let fin = parseInt(prompt("Ingresa  numero final"));

clasificarParesImpares(inicio, fin);