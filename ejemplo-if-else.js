//Código para comprobar si se ha aprobado o reprobado

const nota = prompt("Ingrese su nota: "); //Se solicita que se ingrese la nota
if(nota >= 61) //Se evalua si la nota es mayor o igual a 61
    {
    console.log("Usted ha aprobado"); //Si la nota ingresada es igual o mayor a 61 se muestra este mensaje
}
else{
    console.log("Usted ha reprobado");//Si la nota ingresada es menor a 61 se muestra este mensaje
}
