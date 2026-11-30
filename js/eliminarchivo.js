function eliminarchivo(archivo, listaArchivos, agregadoridentificador, itemArchivo) {
    if (agregadoridentificador == "docimg_"){
        var confirmacion = confirm("¿Estás seguro de que deseas eliminar el archivo " + archivo.nombre + ".img?");
    }
    if (agregadoridentificador == "doctxt_"){
        var confirmacion = confirm("¿Estás seguro de que deseas eliminar el archivo " + archivo.nombre + ".txt?");
    }
    if (confirmacion) {
        // Eliminar el archivo de localStorage
        localStorage.removeItem(agregadoridentificador + archivo.nombre);

        var archivo1 = JSON.stringify(archivo);
        // Guardar el contenido en localStorage con el nombre del documento como clave
        localStorage.setItem("papelera_" + agregadoridentificador + archivo.nombre, archivo1);

        //eliminameos el archivo de la lista
        itemArchivo.remove();
    }
}