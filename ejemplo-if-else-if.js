//Codigo para comprobar el acceso de un usuario

let usuario = "admin"; //Se asigna el valor admin a la variable usuario
let clave = "1234"; //Se asigna el valor 1234 a la variable clave

if (usuario === "admin") //Se evalua el valor de la variable usuario
    {
    if (clave === "1234") //Se evalua el valor de la variable clave
        {
        console.log("Acceso concedido."); //Se muestra este mensaje si el valor de la variable clave es igual a 1234
    } else {
        console.log("Clave incorrecta."); //Se muestra este mensaje si el valor de la variable clave no es igual a 1234
    }
} else {
    console.log("Usuario no reconocido."); //Se muestra este mensaje si el valor de la variable usuario no es igual a admin
}