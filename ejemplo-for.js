//Se tiene un arreglo de varios números
var numeros = [1, 4, 44, 64, 55, 24, 32, 55, 19, 17, 74, 22, 23];

//Se crea una variable para almacenar los números pares
var NumerosPar = [];

//Se crea una variable para almacenar los números impares
var NumerosImpar = [];

//Se utiliza un ciclo for para recorrer el arreglo de números almacenados previamente
for (var i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 != 1) //Si el número se divide entre 2 y el resultado es diferente a 1, entonces es un número par
        {
        NumerosPar.push(numeros[i]);
    } else 
        {
        NumerosImpar.push(numeros[i]);
    }
}

console.log("Los números pares son: " + NumerosPar); // Se muestran los números pares
console.log("Los números impares son: " + NumerosImpar); // Se muestran los números impares