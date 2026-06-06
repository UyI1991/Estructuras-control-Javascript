// Se solicita que se ingrese una Contraseña
let contraseña = prompt("Crea una contraseña (mínimo 8 caracteres):");

// Se solicita una contraseña mientras la longitud sea sea menor a 8 caracteres
while (contraseña.length < 8) {
    console.log("La contraseña \"" + contraseña + "\" es muy corta.");

    // Se solicita nuevamente una contraseña que cumpla el mínimo de caracteres
    contraseña = prompt("Crea una contraseña (mínimo 8 caracteres):");
}

// Una vez que se ingresa una contraseña de 8 o mas caracteres, se muestra un mensaje de éxito.
console.log("La contraseña se ha creado exitosamente.");
