// Se crea la variable para almacenar la elección del usuario
let eleccionUsuario; 

do {
    // Muestra el menú de opciones para elegir una acción
    eleccionUsuario = prompt(
        "Elige una opción:\n1. Iniciar un nuevo juego\n2. Cargar juego guardado\n3. Configuración\n4. Salir"
    );

    // Procesa la elección del usuario utilizando una estructura switch
    switch (eleccionUsuario) {
        case "1":
            console.log("Iniciando nuevo juego…");
            break;
        case "2":
            console.log("Cargando juego guardado…");
            break;
        case "3":
            console.log("Abriendo configuración…");
            break;
        case "4":
            console.log("!Adios!");
            break;
        default:
            // Muestra un mensaje de error si la elección no es válida
            console.log("Elección inválida, por favor intente de nuevo.");
    }
} while (eleccionUsuario !== "4"); // Se repite el menú hasta que el usuario elija la opción 4