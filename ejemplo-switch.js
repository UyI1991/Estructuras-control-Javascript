// Ingrese dos numeros
let numero1 = Number(prompt("Ingresa el valor del primer numero: "));
let numero2 = Number(prompt("Ingresa el valor del segundo numero: "));

// Elija un signo de operacion para ejecutar
const operator = prompt("Ingresa un operador (+, -, * o / ): ");

switch(operator) {

    //Al seleccionar el operador + se suman los dos valores ingresados
    case "+":
        resultado = numero1 + numero2;
        console.log(`${numero1} + ${numero2} = ${resultado}`);
        break;

    //Al seleccionar el operador - se restan los dos valores ingresados
    case "-":
        resultado = numero1 - numero2;
        console.log(`${numero1} - ${numero2} = ${resultado}`);
        break;

    //Al seleccionar el operador * se multiplican los dos valores ingresados
    case "*":
        resultado = numero1 * numero2;
        console.log(`${numero1} * ${numero2} = ${resultado}`);
        break;

    //Al seleccionar el operador / se dividen los dos valores ingresados
    case "/":
        resultado = numero1 / numero2;
        console.log(`${numero1} / ${numero2} = ${resultado}`);
        break;

    //Si el operador ingresado no es ninguno se muestra el siguiente mensaje
    default:
        console.log("Operacion Invalida");
}