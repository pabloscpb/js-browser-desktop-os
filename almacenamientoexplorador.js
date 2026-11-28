function almacenamientoexplorador(tamanofinal) {
  // Obtener los archivos  de texto guardados en localStorage

  for (var i = 0; i < localStorage.length; i++) {
    var clave = localStorage.key(i);
    if (clave.startsWith("doctxt_")) {

      var nombre1 = clave.substring(7);
      // Obtener la cadena JSON almacenada en localStorage
      var doctxt = localStorage.getItem("doctxt_"+nombre1);

      // Convertir la cadena JSON en un objeto JavaScript
      var doctxt1 = JSON.parse(doctxt);

      // Acceder a las propiedades del objeto
      var tamano = doctxt1.tamano;

      tamanofinal = tamanofinal + tamano;
    }
  }

  // Obtener los archivos  de imagen guardados en localStorage
  for (var i = 0; i < localStorage.length; i++) {
    var clave = localStorage.key(i);
    if (clave.startsWith("docimg_")) {
      var nombre1 = clave.substring(7);
      // Obtener la cadena JSON almacenada en localStorage
      var docimg = localStorage.getItem("docimg_"+nombre1);

      // Convertir la cadena JSON en un objeto JavaScript
      var docimg1 = JSON.parse(docimg);

      // Acceder a las propiedades del objeto
      var tamano = docimg1.tamano;

      tamanofinal = tamanofinal + tamano;
    }
  }

  // Obtener los archivos  de texto guardados en localStorage
  for (var i = 0; i < localStorage.length; i++) {
    var clave = localStorage.key(i);
    if (clave.startsWith("papelera_doctxt_") ) {
      var nombre1 = clave.substring(16);
      var doctxt = localStorage.getItem("papelera_doctxt_"+nombre1);

      // Convertir la cadena JSON en un objeto JavaScript
      var doctxt1 = JSON.parse(doctxt);

      // Acceder a las propiedades del objeto
      var tamano = doctxt1.tamano;

      tamanofinal = tamanofinal + tamano;
    }
  }


  // Obtener los archivos  de imagen guardados en localStorage
  for (var i = 0; i < localStorage.length; i++) {
    var clave = localStorage.key(i);
    if (clave.startsWith("papelera_docimg_") ) {
      var nombre1 = clave.substring(16);
      var doctxt = localStorage.getItem("papelera_docimg_"+nombre1);

      // Convertir la cadena JSON en un objeto JavaScript
      var doctxt1 = JSON.parse(doctxt);

      // Acceder a las propiedades del objeto
      var tamano = doctxt1.tamano;

      tamanofinal = tamanofinal + tamano;
    }
  }

  return tamanofinal;
}
