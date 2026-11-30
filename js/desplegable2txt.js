function desplegable2txt() {
  // Creamos el segundo desplegable
  desplegable2 = document.createElement("div");
  desplegable2.classList.add("desplegable2");
  desplegable2.classList.add("cerrardiv2");
  desplegable2.id = "desplegabletexto2";

  // Crear la barra superior del desplegable
  var barraSuperior2 = document.createElement("div");
  barraSuperior2.classList.add("barra-superior");
  desplegable2.appendChild(barraSuperior2);

  // Creamos el título del segundo desplegable
  var titulo2 = document.createElement("h2");
  titulo2.textContent = inputNombre.value + ".txt";

  // Creamos el botón para cerrar el segundo desplegable
  var btnCerrar2 = document.createElement("button");
  btnCerrar2.textContent = "X";
  btnCerrar2.classList.add("btn-cerrar");
  btnCerrar2.addEventListener("click", function () {
    if (txtInput.value === "") {
      desplegable2.parentNode.removeChild(desplegable2);
    }
    else {
      // Creamos el tercer desplegable
      desplegable3 = document.createElement("div");
      desplegable3.classList.add("desplegable3");
      desplegable2.classList.add("cerarrdiv3");
      desplegable3.id = "desplegabletexto3";


      // Creamos el mensaje de confirmación
      var mensaje = document.createElement("p");
      mensaje.textContent = "¿Estás seguro de cerrar sin guardar?";

      // Creamos el botón para salir
      var btnSalir3 = document.createElement("button2");
      btnSalir3.textContent = "Salir";
      btnSalir3.classList.add("btnSalir3");
      btnSalir3.addEventListener("click", function () {
        var elementos = document.querySelectorAll('.cerrardiv1');
        for (var i = 0; i < elementos.length; i++) {
          elementos[i].parentNode.removeChild(elementos[i]);
        }

        // Elimino el contenido que estabamos guardando porque ya no lo necesitamos al cerrar el archivo
        localStorage.removeItem('contenidotexto_' + inputNombre.value);

        document.body.removeChild(desplegable2);
        document.body.removeChild(desplegable3);
        localStorage.removeItem("editText");
      });

      // Creamos el botón para guardar
      var btnGuardar3 = document.createElement("button1");
      btnGuardar3.textContent = "Guardar";
      btnGuardar3.classList.add("btnGuardar3");
      btnGuardar3.addEventListener("click", function () {
        // Obtenemos la fecha y hora de guardado
        var fechaHora = new Date().toLocaleString();
        // Obtenemos el tamaño del archivo
        var tamano = inputNombre.value.length + txtInput.value.length;

        if ((tamanofinal + tamano) > 1000) {
          alert("No se puede guardar este archivo, el almacenamiento esta lleno, hay " + (tamanofinal + tamano - 1000) + " Bytes sobrantes");
        }
        else {

          var nombreDoc = inputNombre.value;
          var contenido = txtInput.value;

          // Guardar el contenido en localStorage con el nombre del documento como clave
          localStorage.setItem("documento_" + nombreDoc, contenido);
          localStorage.setItem("documento_fecha_" + nombreDoc, fechaHora);
          alert("Archivo guardado correctamente\nFecha y hora: " + fechaHora + "\nTamaño: " + tamano + " bytes");

          var elementos = document.querySelectorAll('.cerrardiv1');
          for (var i = 0; i < elementos.length; i++) {
            elementos[i].parentNode.removeChild(elementos[i]);
          }

          // Elimino el contenido que estabamos guardando porque ya no lo necesitamos al cerrar el archivo
          localStorage.removeItem('contenidotexto_' + inputNombre.value);


          // Cerramos el segundo desplegable y eliminamos todo el contenido

          document.body.removeChild(desplegable2);
          document.body.removeChild(desplegable3);
        }
      });

      // Creamos el botón para cancelar
      var btnCancelar3 = document.createElement("button3");
      btnCancelar3.textContent = "Cancelar";
      btnCancelar3.classList.add("btnCancelar3");
      btnCancelar3.addEventListener("click", function () {
        var elementos = document.querySelectorAll('.cerrardiv1');
        for (var i = 0; i < elementos.length; i++) {
          elementos[i].parentNode.removeChild(elementos[i]);
        }
        document.body.removeChild(desplegable3);
      });

      // Añadimos los elementos al tercer desplegable
      desplegable3.appendChild(mensaje);
      desplegable3.appendChild(btnSalir3);
      desplegable3.appendChild(btnGuardar3);
      desplegable3.appendChild(btnCancelar3);

      // Añadimos el tercer desplegable al body
      document.body.appendChild(desplegable3);
    }
  });

  // Creamos el input para escribir el contenido del archivo
  var txtInput = document.createElement("textarea");
  // Guardar el contenido en el localStorage cada 10 segundos

  localStorage.setItem('contenidotexto_' + inputNombre.value, inputNombre.value); //Guardo el contenido en el localStorage para poder ver desde el explorador si hay algun archivo de texto editandose


  // Creamos el botón para guardar el archivo
  var btnGuardar = document.createElement("button2");
  btnGuardar.textContent = "Guardar";
  btnGuardar.addEventListener("click", function () {
    // Obtenemos la fecha y hora de guardado
    var fechaHora = new Date().toLocaleString();
    // Obtenemos el tamaño del archivo
    var tamano = inputNombre.value.length + txtInput.value.length;

    if ((tamanofinal + tamano) > 1000) {
      alert("No se puede guardar este archivo, el almacenamiento esta lleno, hay " + (tamanofinal + tamano - 1000) + " Bytes sobrantes");
    }
    else {

      var nombreDoc = inputNombre.value;
      var contenido = txtInput.value;

      // Guardar el contenido en localStorage con el nombre del documento como clave
      localStorage.setItem("documento_" + nombreDoc, contenido);
      localStorage.setItem("documento_fecha_" + nombreDoc, fechaHora);
      alert("Archivo guardado correctamente\nFecha y hora: " + fechaHora + "\nTamaño: " + tamano + " bytes");

      var elementos = document.querySelectorAll('.cerrardiv1');
      for (var i = 0; i < elementos.length; i++) {
        elementos[i].parentNode.removeChild(elementos[i]);
      }

      // Elimino el contenido que estabamos guardando porque ya no lo necesitamos al cerrar el archivo
      localStorage.removeItem('contenidotexto_' + inputNombre.value);

      // Cerramos el segundo desplegable y eliminamos todo el contenido
      desplegable2.parentNode.removeChild(desplegable2);
    }
  });

  // Añadimos los elementos al segundo desplegable
  barraSuperior2.appendChild(titulo2);
  barraSuperior2.appendChild(btnCerrar2);
  desplegable2.appendChild(barraSuperior2);
  desplegable2.appendChild(txtInput);
  var guardar = false;
  txtInput.addEventListener("input", function () {
    if (txtInput.value === "" && guardar == true) {
      desplegable2.removeChild(btnGuardar);
      guardar = false;
    }
    else {
      desplegable2.appendChild(btnGuardar);
      guardar = true;
    }
  });

  // Añadimos el segundo desplegable al body
  document.body.appendChild(desplegable2);

  localStorage.setItem('editText', inputNombre.value);
  // guardar contenido inicial vacío para coordinación con explorador
  localStorage.setItem("documento_" + inputNombre.value, '');
  localStorage.setItem("documento_fecha_" + inputNombre.value, new Date().toLocaleString());
}