let zindex = 1;
var listaArchivos;

function explorador() {

  //compruebo si el explorador estaba abierto ya
  var desplegable = document.getElementById("desplegableexplorador");
  if (desplegable !== null) {
    zindex += 1;
    desplegable.style.zIndex = zindex; // El desplegable ya está abierto, le asigno un z-index mayor para traerlo a primer plano
    listaArchivos = desplegable.querySelector(".lista-archivos");
    listaArchivos.innerHTML = ""; // Vaciar la lista de archivos
  } else {
    // Crear el elemento contenedor del desplegable, ya que el desplegable no estaba abierto,
    desplegable = document.createElement("div");
    desplegable.id = "desplegableexplorador";
    document.body.appendChild(desplegable);
    // Crear la barra superior del desplegable
    var barraSuperior = document.createElement("div");
    barraSuperior.classList.add("barra-superior");
    desplegable.appendChild(barraSuperior);

    // Crear el título de la aplicación
    var titulo = document.createElement("h1");
    titulo.textContent = "Explorador de archivos";
    barraSuperior.appendChild(titulo);

    // Crear el botón de cerrar
    var btnCerrar = document.createElement("button");
    btnCerrar.textContent = "X";
    btnCerrar.classList.add("btn-cerrar");
    barraSuperior.appendChild(btnCerrar);

    // Crear la lista de archivos
    listaArchivos = document.createElement("ul");
    listaArchivos.classList.add("lista-archivos");
    desplegable.appendChild(listaArchivos);

    desplegable.style.overflowY = "scroll";

  }

  //obtenemos el tamaño de todos los archivos, papelera y explorador
  var tamanofinal = 0;
  tamanofinal = almacenamientoexplorador(tamanofinal);
  // Obtener los archivos  de texto guardados en localStorage

  var archivosTextoGuardados = [];

  for (var i = 0; i < localStorage.length; i++) {
    var clave = localStorage.key(i);
    if (clave.startsWith("doctxt_")) {

      var nombre1 = clave.substring(7);
      // Obtener la cadena JSON almacenada en localStorage
      var doctxt = localStorage.getItem("doctxt_"+nombre1);

      // Convertir la cadena JSON en un objeto JavaScript
      var doctxt1 = JSON.parse(doctxt);

      // Acceder a las propiedades del objeto
      var nombre = doctxt1.nombre;
      var contenido = doctxt1.contenido;
      var fechaHora = doctxt1.fechaHora;
      var tamano = doctxt1.tamano;

      //Guardamos el archivo de esta manera
      archivosTextoGuardados.push({
        nombre: nombre,
        fechaHora: fechaHora,
        tamano: tamano,
        contenido: contenido
      });
    }
  }

  // Obtener los archivos  de imagen guardados en localStorage
  var archivosImagenGuardados = [];
  for (var i = 0; i < localStorage.length; i++) {
    var clave = localStorage.key(i);
    if (clave.startsWith("docimg_")) {
      var nombre1 = clave.substring(7);
      // Obtener la cadena JSON almacenada en localStorage
      var docimg = localStorage.getItem("docimg_"+nombre1);

      // Convertir la cadena JSON en un objeto JavaScript
      var docimg1 = JSON.parse(docimg);

      // Acceder a las propiedades del objeto
      var nombre = docimg1.nombre;
      var contenido = docimg1.contenido;
      var fechaHora = docimg1.fechaHora;
      var tamano = docimg1.tamano;

    //Guardamos el archivo de esta manera
      archivosImagenGuardados.push({
        nombre: nombre,
        fechaHora: fechaHora,
        tamano: tamano,
        contenido: contenido
      });
    }
  }

  // Ordenar los archivos por fechaHora descendente
  archivosTextoGuardados.sort(function (a, b) {
    return new Date(b.fechaHora) - new Date(a.fechaHora);
  });

  // Agregar los archivos de imagen a la lista
  archivosImagenGuardados.forEach(function (archivo) {
    var itemArchivo = document.createElement("li");
    itemArchivo.classList.add("item-archivo");
    itemArchivo.textContent = archivo.nombre + ".img" + " (" + archivo.tamano + " bytes) - " + archivo.fechaHora;

    // Creamos el botón para editar el archivo
    var btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    itemArchivo.appendChild(btnEditar);

    // Crear botón de eliminación
    var deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "eliminar";
    deleteBtn.classList.add("delete-btn");
    itemArchivo.appendChild(deleteBtn);

    listaArchivos.appendChild(itemArchivo);

    // Agregar el boton para eliminar el archivo
    deleteBtn.addEventListener("click", function () {

      //usamos la funcion eliminarchivo para eliminar los archivos de imagen gracias a su
      var agregadoridentificador = "docimg_";
      eliminarchivo(archivo, listaArchivos, agregadoridentificador, itemArchivo);
    });
    // Listener para el botón de editar
    btnEditar.addEventListener("click", function () {
      var nombreimg = localStorage.getItem("nombreimg_");
      var desplegableimg = document.getElementById("desplegableimagen");
      // Comporbamos si hay un archivo de imagen editándose en ese momento
      if (desplegableimg !== null) {
        zindex += 1;
        desplegableimg.style.zIndex = zindex;
        if ((archivo.nombre) == nombreimg) {
          return;
        }
        else {
          var alerta = confirm("¿Desea cerrar el archivo " + nombreimg + "?")
          if (alerta) {
            document.body.removeChild(desplegableimg);
            document.body.removeChild(desplegable);
            desplegableimg.querySelector('#btn-cerrarr').click();
            // Crear el nuevo desplegable
            var desplegable2 = document.createElement("div");
            desplegable2.id = "desplegableimagen";

            // Crear la barra superior del desplegable
            var barraSuperior7 = document.createElement("div");
            barraSuperior7.classList.add("barra-superior");

            // Agregar el desplegable al cuerpo del documento
            document.body.appendChild(desplegable2);

            // Crea el botón de cierre del desplegable
            var botonCerrar = document.createElement("button");
            botonCerrar.innerHTML = "X";
            botonCerrar.className = "btn-cerrar";
            botonCerrar.id = "btn-cerrarr";

            // Agrega el botón de cierre al desplegable
            desplegable2.appendChild(botonCerrar);

            // Creamos el título del desplegable
            var titulo2 = document.createElement("h1");
            titulo2.textContent = archivo.nombre + ".img";
            localStorage.setItem("nombreimg_", (archivo.nombre));
            barraSuperior7.appendChild(titulo2);

            // Agrega el botón de cierre al desplegable
            barraSuperior7.appendChild(botonCerrar);

            desplegable2.appendChild(barraSuperior7);
          }
        }
      }
      else {

        // Crear el nuevo desplegable
        var desplegable2 = document.createElement("div");
        desplegable2.id = "desplegableimagen";

        // Crear la barra superior del desplegable
        var barraSuperior7 = document.createElement("div");
        barraSuperior7.classList.add("barra-superior");

        // Agregar el desplegable al cuerpo del documento
        document.body.appendChild(desplegable2);

        // Crea el botón de cierre del desplegable
        var botonCerrar = document.createElement("button");
        botonCerrar.innerHTML = "X";
        botonCerrar.className = "btn-cerrar";
        botonCerrar.id = "btn-cerrarr";

        // Agrega el botón de cierre al desplegable
        desplegable2.appendChild(botonCerrar);

        // Creamos el título del desplegable
        var titulo2 = document.createElement("h1");
        titulo2.textContent = archivo.nombre + ".img";
        localStorage.setItem("nombreimg_", (archivo.nombre));
        barraSuperior7.appendChild(titulo2);

        // Agrega el botón de cierre al desplegable
        barraSuperior7.appendChild(botonCerrar);

        desplegable2.appendChild(barraSuperior7);
      }

      // Obtener el string del localStorage
      let matrixString = localStorage.getItem("docimg_" + archivo.nombre);

      // Parsear el string JSON a un objeto JavaScript
      let matrixObjeto = JSON.parse(matrixString);

      // Acceder al array de colores
      let matrizcolores = matrixObjeto.contenido.split(',');


      // Agrega el botón de cierre al desplegable
      barraSuperior7.appendChild(botonCerrar);

      desplegable2.appendChild(barraSuperior7);

      // Creamos el botón para guardar
      var btnGuardar5 = document.createElement("button");
      btnGuardar5.innerHTML = "Guardar";
      btnGuardar5.className = "btnGuardar3";

      // Crear el elemento <div id="canvas"></div>
      const canvas = document.createElement("div");
      canvas.id = "canvas";

      // Crear el elemento <div id="color-picker"></div>
      const colorPicker = document.createElement("div");
      colorPicker.id = "color-picker";

      // Crear los elementos <div class="color"></div> dentro de <div id="color-picker"></div>
      const colores = ["red", "blue", "green", "yellow", "white"];
      colores.forEach((color) => {
        const divColor = document.createElement("div");
        divColor.className = "color";
        divColor.style.backgroundColor = color;
        colorPicker.appendChild(divColor);
      });

      // Crear el elemento <div id="tools"></div>
      const tools = document.createElement("div");
      tools.id = "tools";

      // Crear los elementos <button></button> dentro de <div id="tools"></div>
      const brush = document.createElement("button");
      brush.id = "brush";
      brush.textContent = "Pincel";
      tools.appendChild(brush);

      const bucket = document.createElement("button");
      bucket.id = "bucket";
      bucket.textContent = "Cubo";
      tools.appendChild(bucket);

      const erase = document.createElement("button");
      erase.id = "erase";
      erase.textContent = "Borrar";
      tools.appendChild(erase);

      // Agregar los elementos creados al DOM
      desplegable2.appendChild(canvas);
      desplegable2.appendChild(colorPicker);
      desplegable2.appendChild(tools);

      let currentColor = 'white';
      let isPainting = false;

      // Generar baldosas en el lienzo
      for (let i = 0; i < 64; i++) {
        const tile = document.createElement('div');
        tile.classList.add('tile');
        tile.style.backgroundColor = matrizcolores[i];
        canvas.appendChild(tile);
      }


      // Agregar event listeners a las baldosas
      const tiles = document.querySelectorAll('.tile');
      tiles.forEach(tile => {
        tile.addEventListener('mousedown', () => {
          isPainting = true;
          desplegable2.appendChild(btnGuardar5);
          paintTile(tile);
        });

        tile.addEventListener('mouseover', () => {
          if (isPainting) {
            paintTile(tile);
          }
        });

        tile.addEventListener('mouseup', () => {
          isPainting = false;
        });
      });

      const colors = document.querySelectorAll('.color');

      // Agregar event listeners a los elementos de la paleta y herramientas
      colors.forEach(color => {
        color.addEventListener('click', () => {
          currentColor = color.style.backgroundColor;
        });
      });

      //pincel
      brush.addEventListener('click', () => {
        bucket.classList.remove('active');
        brush.classList.add('active');
      });

      //cubo
      bucket.addEventListener('click', () => {
        brush.classList.remove('active');
        bucket.classList.add('active');
      });

      //borrar
      erase.addEventListener('click', () => {
        tiles.forEach(tile => {
          tile.style.backgroundColor = 'white';
        });
      });

      archivoModificado = false;
      for (let i = 0; i < 64; i++) {
        if (tiles[i].style.backgroundColor != matrizcolores[i]) {
          archivoModificado = true;
        }
        else {
          archivomodificado = false;
        }
      }

      // Hacemos que se guarde el archivo al clickar en el boton de guardar
      btnGuardar5.addEventListener("click", function () {
        var contadorrr = 0;
        tiles.forEach(tile => {
          if (tile.style.backgroundColor != 'white') {
            contadorrr = contadorrr + 1;
          } else {
            contadorrr = contadorrr;
          }
        });


        // Guardar los cambios en el archivo
        // Obtenemos la fecha y hora de guardado
        var fechaHora = new Date().toLocaleString();
        // Obtenemos el tamaño del archivo
        var nombreDoc = archivo.nombre;
        var tamanoa = nombreDoc.length + contadorrr;

        // Crear un string vacío para almacenar los colores
        let contenido = '';
        // Recorrer los elementos y agregar el color de fondo al string
        tiles.forEach(tile => {
          let colorr = tile.style.backgroundColor;
          contenido += colorr + ',';
        });
        //verificamos si hay espacio suficiente para guardarlo
        if (tamanofinal + (tamanoa - archivo.tamano) > 1000) {
          alert("No se puede guardar este archivo, el almacenamiento esta lleno, hay " + (tamanofinal + (tamanoa - archivo.tamano) - 1000) + " Bytes sobrantes");
        }
        else {
          //creamos el objeto imagen
          const img = {
            nombre: nombreDoc,
            contenido: contenido,
            fechaHora: fechaHora,
            tamano: tamanoa
          };
          
          //convertimos el objeto en json
          const docimg = JSON.stringify(img);
    
          // Guardar la cadena JSON en localStorage
          localStorage.setItem("docimg_"+nombreDoc, docimg);
          // Guardar el contenido en localStorage con el nombre del documento como clave
          localStorage.setItem("imgactual", contenido);
          //cogemos la variable contenido para comparar con la guardada a la hora de cerrar el desplegable
          matrixObjeto = JSON.parse(docimg);
          matrizcolores = matrixObjeto.contenido.split(',');
          alert("Archivo guardado correctamente\nFecha y hora: " + fechaHora + "\nTamaño: " + tamanoa + " bytes");
          //cerrar el desplegable
          desplegable2.removeChild(btnGuardar5);
        }
      });
      // Cierra el desplegable al hacer clic en el botón de cierre mirando si el archivo se ha modificado o no para guardarlo
      botonCerrar.onclick = function () {
        var contador = 0;
        var archivoModificado = false;
        //comprobamos si se ha cambiado o no el archivo desde el ultimo guardado
        for (let i = 0; i < 64; i++) {
          if (tiles[i].style.backgroundColor != matrizcolores[i]) {
            archivoModificado = true;
          }
        }
        //contamos el numero de cuadrados pintadas
        tiles.forEach(tile => {
          if (tile.style.backgroundColor != 'white') {
            contador = contador + 1;
          } else {
            contador = contador;
          }
        });
        if (contador == 0){
          archivoModificado = false;
        }
        // Verificar si el archivo ha sido modificado
        if (archivoModificado) {
          // Mostrar un mensaje para guardar o descartar los cambios
          var respuesta = confirm("¿Desea guardar los cambios en el archivo?");

          if (respuesta) {
            // Guardar los cambios en el archivo
            // Obtenemos la fecha y hora de guardado
            var fechaHora = new Date().toLocaleString();
            // Obtenemos el tamaño del archivo
            var nombreDoc = archivo.nombre;
            var tamanoa = nombreDoc.length + contador;
            // Función para almacenar la matriz de colores en un string

            // Crear un string vacío para almacenar los colores
            let contenido = '';
            // Recorrer los elementos y agregar el color de fondo al string
            tiles.forEach(tile => {
              let colorr = tile.style.backgroundColor;
              contenido += colorr + ',';
            });
            if (tamanofinal + (tamanoa - archivo.tamano) > 1000) {
              alert("El almacenamiento esta lleno, no se puede aumentar tanto el tamaño del archivo hay " + (tamanofinal + (tamanoa - archivo.tamano) - 1000) + " Bytes sobrantes");
            }
            else {
              //creamos el objeto de los archivos de imagen
              const img = {
                nombre: nombreDoc,
                contenido: contenido,
                fechaHora: fechaHora,
                tamano: tamanoa
              };
              
              //convertimos el objeto a JSON
              const docimg = JSON.stringify(img);
        
              // Guardar la cadena JSON en localStorage
              localStorage.setItem("docimg_"+nombreDoc, docimg);
              // Guardar el contenido en localStorage con el nombre del documento como clave
              localStorage.setItem("imgactual", contenido);
              alert("Archivo guardado correctamente\nFecha y hora: " + fechaHora + "\nTamaño: " + tamanoa + " bytes");
              //cerrar el desplegable y llamar a la funcion explorador de nuevo para que se refresque la lista con los nuevos datos
              document.body.removeChild(desplegable2);
              document.body.removeChild(desplegable);
              explorador();

            }
          }
          else {
            // Descartar los cambios y cerrar el desplegable y llamar a la funcion explorador de nuevo para que se refresque la lista con los nuevos datos
            document.body.removeChild(desplegable2);
            document.body.removeChild(desplegable);
            explorador();

          }
        } else {
          // El archivo no ha sido modificado, simplemente cerrar el desplegable y llamar a la funcion explorador de nuevo para que se refresque la lista con los nuevos datos
          document.body.removeChild(desplegable2);
          document.body.removeChild(desplegable);
          explorador();
        }
      };

      // Función para pintar una baldosa
      function paintTile(tile) {
        if (brush.classList.contains('active')) {
          tile.style.backgroundColor = currentColor;
        }
        else if (bucket.classList.contains('active')) {
          fillArea(tile);
        }
      }

      // Función para rellenar un área de baldosas del mismo color
      function fillArea(startTile) {
        const startColor = startTile.style.backgroundColor;
        const queue = [startTile];
        const visited = new Set();

        while (queue.length > 0) {
          const tile = queue.shift();
          visited.add(tile);

          tile.style.backgroundColor = currentColor;

          const neighbors = getNeighbors(tile);
          neighbors.forEach(neighbor => {
            if (!visited.has(neighbor) && neighbor.style.backgroundColor === startColor) {
              queue.push(neighbor);
            }
          });
        }
      }

      // Función para obtener las baldosas adyacentes a una baldosa dada
      function getNeighbors(tile) {
        const row = parseInt(tile.dataset.row);
        const col = parseInt(tile.dataset.col);
        const neighbors = [];

        if (row > 0) {
          neighbors.push(tiles[(row - 1) * 8 + col]);
        }

        if (row < 7) {
          neighbors.push(tiles[(row + 1) * 8 + col]);
        }

        if (col > 0) {
          neighbors.push(tiles[row * 8 + col - 1]);
        }

        if (col < 7) {
          neighbors.push(tiles[row * 8 + col + 1]);
        }

        return neighbors;
      }

      // Asignar coordenadas a cada baldosa usando atributos data
      tiles.forEach((tile, index) => {
        tile.dataset.row = Math.floor(index / 8);
        tile.dataset.col = index % 8;
      });

    });
  });

  // Agregar los archivos de texto a la lista
  archivosTextoGuardados.forEach(function (archivo) {
    var itemArchivo = document.createElement("li");
    itemArchivo.classList.add("item-archivo");
    itemArchivo.textContent = archivo.nombre + ".txt" + " (" + archivo.tamano + " bytes) - " + archivo.fechaHora;

    // Creamos el botón para editar el archivo
    var btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    itemArchivo.appendChild(btnEditar);

    // Crear botón de eliminación
    var deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Eliminar";
    deleteBtn.classList.add("delete-btn");
    itemArchivo.appendChild(deleteBtn);

    listaArchivos.appendChild(itemArchivo);

    // Agregar el boton para eliminar el archivo
    deleteBtn.addEventListener("click", function () {
      var agregadoridentificador = "doctxt_";
      eliminarchivo(archivo, listaArchivos, agregadoridentificador, itemArchivo);
    });

    // Listener para el botón de editar
    btnEditar.addEventListener("click", function () {

      let archivoEnEdicion = localStorage.getItem('editText');
      //Miramos si hay un archivo en edicion
      if (archivoEnEdicion) {
        var divEditor = document.getElementById('editorTexto');
        zindex += 1;
        divEditor.style.zIndex = zindex;
        divEditor.focus();
        if (archivoEnEdicion !== archivo.nombre) {
          var result = confirm("¿Desea cerrar el archivo " + archivoEnEdicion + "?")
          if (result) {
            divEditor.querySelector('#btn-cerrar').click();
            document.body.removeChild(desplegable);
          } else {
            return;
          }
        } else {
          return;
        }
      }
      localStorage.setItem('editText', archivo.nombre);

      // Creamos el segundo desplegable con el campo de texto editable y el botón de guardar
      var desplegable2 = document.createElement("div");
      desplegable2.setAttribute("id", "editorTexto");
      desplegable2.classList.add("desplegable2");

      // Crear la barra superior del desplegable
      var barraSuperior6 = document.createElement("div");
      barraSuperior6.classList.add("barra-superior");
      desplegable2.appendChild(barraSuperior6);

      // Creamos el título del segundo desplegable
      var titulo2 = document.createElement("h2");
      titulo2.textContent = archivo.nombre + ".txt";

      // Creamos el botón para cerrar el segundo desplegable
      var btnCerrar2 = document.createElement("button7");
      btnCerrar2.textContent = "X";
      btnCerrar2.id = "btn-cerrar";
      btnCerrar2.addEventListener("click", function () {
        const contenidoactualtxtexp = localStorage.getItem("txtexpactual");
        if (txtInpute.value === archivo.contenido || txtInpute.value == contenidoactualtxtexp) {
          document.body.removeChild(desplegable2);
        }
        else {
          var respuesta = confirm("¿Desea guardar los cambios en el archivo?");
          if (respuesta) {
            var contenido1 = txtInpute.value;
            var tamanoa = archivo.nombre.length + contenido1.length;

            if (tamanofinal + (tamanoa - archivo.tamano) > 1000) {
              alert("El almacenamiento esta lleno, no se puede aumentar tanto el tamaño del archivo hay " + (tamanofinal + (tamanoa - archivo.tamano) - 1000) + " Bytes sobrantes");
            }
            else {
              // Guardar el contenido en localStorage con el nombre del documento como clave
              //creamos el objeto y guardamos el contenido en localstorage para comprobar si ha quedado guardado
              localStorage.setItem("txtexpactual", contenido1);
              const txt = {
                nombre: archivo.nombre,
                contenido: contenido1,
                fechaHora: archivo.fechaHora,
                tamano: tamanoa
              };
              // Convertir el objeto en una cadena JSON
              const doctxt = JSON.stringify(txt);

              // Guardar la cadena JSON en localStorage
              localStorage.setItem("doctxt_"+archivo.nombre, doctxt);

              alert("Archivo actualizado correctamente\nTamaño: " + tamanoa + " bytes");

              // Cerramos el segundo desplegable y eliminamos todo el contenido
              document.body.removeChild(desplegable2);
            }
          }
          else {
            document.body.removeChild(desplegable2);
          }
        }
        localStorage.removeItem("editText");
      });

      // Creamos el input para escribir el contenido del archivo
      var txtInpute = document.createElement("textarea");
      var doctxt = localStorage.getItem("doctxt_"+archivo.nombre);
      var doctxt1 = JSON.parse(doctxt);
      txtInpute.value = doctxt1.contenido;
      const contenido1 = doctxt1.contenido;
      localStorage.setItem("txtexpactual", contenido1);
      //var content = localStorage.getItem("documento_" + archivo.nombre);

      // Creamos el botón para guardar el archivo
      var btnGuardar = document.createElement("button2");
      btnGuardar.textContent = "Guardar";
      btnGuardar.addEventListener("click", function () {
        var contenido1 = txtInpute.value;
        //comprobamos que podamos guardar la informacion segun su tamaño
        var tamanoa = archivo.nombre.length + contenido1.length;
        if (tamanofinal + (tamanoa - archivo.tamano) > 1000) {
          alert("El almacenamiento esta lleno, no se puede aumentar tanto el tamaño del archivo hay " + (tamanofinal + (tamanoa - archivo.tamano) - 1000) + " Bytes sobrantes");
        }
        else {
          // Guardar el contenido en localStorage con el nombre del documento como clave
          const txt = {
            nombre: archivo.nombre,
            contenido: contenido1,
            fechaHora: archivo.fechaHora,
            tamano: tamanoa
          };
          // Convertir el objeto en una cadena JSON
          const doctxt = JSON.stringify(txt);
  
          // Guardar la cadena JSON en localStorage
          localStorage.setItem("doctxt_"+archivo.nombre, doctxt);

          localStorage.setItem("txtexpactual", contenido1);
          alert("Archivo actualizado correctamente\nTamaño: " + tamanoa + " bytes");

          //cerrar el desplegable
          
          desplegable2.removeChild(btnGuardar);
        }
      });

      // Añadimos los elementos al segundo desplegable
      barraSuperior6.appendChild(titulo2);
      barraSuperior6.appendChild(btnCerrar2);
      desplegable2.appendChild(barraSuperior6);
      desplegable2.appendChild(txtInpute);
      var guardar = false;
      //comprobamos si se ha modificado para mostrar o no el boton de guardar
      txtInpute.addEventListener("input", function () {
        const contenidoactualtxtexp = localStorage.getItem("txtexpactual");
        if ((txtInpute.value == "" || txtInpute.value == contenidoactualtxtexp) && guardar == true) {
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
    });
  });

  // Agregar evento de click al botón de cerrar
  btnCerrar.addEventListener("click", function () {
    document.body.removeChild(desplegable);
  });

  // Almacenamiento
  var Almacenamiento = document.createElement("h4");
  Almacenamiento.textContent = "Espacio ocupado: " + tamanofinal + " sobre 1000 Bytes";
  desplegable.appendChild(Almacenamiento);

  // Definimos los valores para el gráfico
  var totalSize = 1000;
  var dataSize = tamanofinal;

  // Calculamos el porcentaje de ocupación
  var percentFilled = (dataSize / totalSize) * 100;

  // Almacenamiento2
  var Almacenamiento2 = document.createElement("h4");
  percentFilled = percentFilled.toFixed(2); // Formatear a dos decimales
  Almacenamiento2.textContent = percentFilled + " % de ocupación de la memoria";
  desplegable.appendChild(Almacenamiento2);

  var canvas = document.createElement('canvas');
  var ctx = canvas.getContext('2d');

  // Establecemos las dimensiones del canvas
  canvas.width = 300;
  canvas.height = 200;

  // Definimos los colores para el gráfico
  var bgColor = "#ffffff";
  var fillColor = "#008000";
  var strokeColor = "#000000";

  // Dibujamos el fondo del gráfico
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Dibujamos la silueta del gráfico
  ctx.beginPath();
  ctx.arc(canvas.width / 2, canvas.height / 2, canvas.width / 3 - 10, 0, Math.PI * 2);
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Dibujamos la barra del gráfico
  ctx.beginPath();
  ctx.arc(canvas.width / 2, canvas.height / 2, canvas.width / 3 - 10, 0, percentFilled / 100 * Math.PI * 2);
  ctx.lineTo(canvas.width / 2, canvas.height / 2);
  ctx.closePath();
  ctx.fillStyle = fillColor;
  ctx.fill();

  desplegable.appendChild(canvas);
}

function papelera() {
  //compruebo si la papelera estaba abierta ya
  var desplegable = document.getElementById("desplegablepapelera");
  if (desplegable !== null) {
    zindex += 1;
    desplegable.style.zIndex = zindex; // El desplegable ya está abierto, le asigno un z-index mayor para traerlo a primer plano
  } else {
    // Crear el elemento contenedor del desplegable, ya que la papelera no estaba abierta
    desplegable = document.createElement("div");
    desplegable.id = "desplegablepapelera";
    document.body.appendChild(desplegable);

    // Crear la barra superior del desplegable
    var barraSuperior = document.createElement("div");
    barraSuperior.classList.add("barra-superior");
    desplegable.appendChild(barraSuperior);

    // Crear el título de la aplicación
    var titulo = document.createElement("h1");
    titulo.textContent = "Papelera de reciclaje";
    barraSuperior.appendChild(titulo);

    // Crear el botón de cerrar
    var btnCerrar = document.createElement("button");
    btnCerrar.textContent = "X";
    btnCerrar.classList.add("btn-cerrar");
    barraSuperior.appendChild(btnCerrar);

    // Crear la lista de archivos
    var listaArchivosEliminados = document.createElement("ul");
    listaArchivosEliminados.classList.add("lista-archivos");
    desplegable.appendChild(listaArchivosEliminados);

    desplegable.style.overflowY = "scroll";
  }

  //Obtenemos el tamaño total de los archivos
  var tamanofinal = 0;
  tamanofinal = almacenamientoexplorador(tamanofinal);

  // Obtener los archivos  de texto guardados en localStorage
  var archivosTextoGuardados = [];
  

  for (var i = 0; i < localStorage.length; i++) {
    var clave = localStorage.key(i);
    if (clave.startsWith("papelera_doctxt_")) {

      var nombre1 = clave.substring(16);
      // Obtener la cadena JSON almacenada en localStorage
      var doctxt = localStorage.getItem("papelera_doctxt_"+nombre1);

      // Convertir la cadena JSON en un objeto JavaScript
      var doctxt1 = JSON.parse(doctxt);

      // Acceder a las propiedades del objeto
      var nombre = doctxt1.nombre;
      var contenido = doctxt1.contenido;
      var fechaHora = doctxt1.fechaHora;
      var tamano = doctxt1.tamano;

      //Guardamos los archivos de la siguiente manera
      archivosTextoGuardados.push({
        nombre: nombre,
        fechaHora: fechaHora,
        tamano: tamano,
        contenido: contenido
      });
    }
  }


  // Obtener los archivos  de imagen guardados en localStorage
  var archivosImagenGuardados = [];
  for (var i = 0; i < localStorage.length; i++) {
    var clave = localStorage.key(i);
    if (clave.startsWith("papelera_docimg_")) {
      var nombre1 = clave.substring(16);
      // Obtener la cadena JSON almacenada en localStorage
      var doctxt = localStorage.getItem("papelera_docimg_"+nombre1);

      // Convertir la cadena JSON en un objeto JavaScript
      var doctxt1 = JSON.parse(doctxt);

      // Acceder a las propiedades del objeto
      var nombre = doctxt1.nombre;
      var contenido = doctxt1.contenido;
      var fechaHora = doctxt1.fechaHora;
      var tamano = doctxt1.tamano;

      //Guardamos los archivos de la siguiente manera
      archivosImagenGuardados.push({
        nombre: nombre,
        fechaHora: fechaHora,
        tamano: tamano,
        contenido: contenido
      });
    }
  }


  // Agregar los archivos de imagen a la lista
  archivosImagenGuardados.forEach(function (archivo) {
    var itemArchivoo = document.createElement("li");
    itemArchivoo.classList.add("item-archivo");
    itemArchivoo.textContent = archivo.nombre + ".img" + " (" + archivo.tamano + " bytes) - " + archivo.fechaHora;

    // Creamos el botón para restaurar el archivo
    var btnRestaurar = document.createElement("button");
    btnRestaurar.textContent = "Restaurar";
    itemArchivoo.appendChild(btnRestaurar);

    // Crear botón de eliminación
    var deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Eliminar";
    deleteBtn.classList.add("delete-btn");
    itemArchivoo.appendChild(deleteBtn);

    listaArchivosEliminados.appendChild(itemArchivoo);

    // Agregar el boton para eliminar el archivo
    deleteBtn.addEventListener("click", function () {
      var confirmacion = confirm("¿Estás seguro de que deseas eliminar el archivo " + archivo.nombre + ".img?");
      if (confirmacion) {
        // Eliminar el archivo de localStorage
        localStorage.removeItem("papelera_docimg_" + archivo.nombre);
        // Eliminar el archivo de la lista de archivos
        listaArchivosEliminados.removeChild(itemArchivoo);
      }
    });

    // Listener para el botón de restaurar
    btnRestaurar.addEventListener("click", function () {
      var confirmacion = confirm("¿Estás seguro de que deseas restaurar el archivo " + archivo.nombre + ".img?");
      if (confirmacion) {
        // Verificar que el nombre del archivo sea único en el explorador
        if (localStorage.getItem("documentos_" + archivo.nombre) !== null) {
          alert("Ya existe un archivo en el explorador con ese nombre.");
          return;
        } else {
          //Comprobamos que quepa el archivo en el sistema.
          if ((tamanofinal + archivo.tamano) > 1000) {
            alert("Al recuperar el archivo se excedería el almacenamiento, " + (tamanofinal + archivo.tamano) - 1000 + "Bytes sobrantes.")
          }
          else {
            //eliminamos el archivo de la papelera y lo incluimos en el explorador
            localStorage.removeItem("papelera_docimg_" + archivo.nombre);
            var archivo1 = JSON.stringify(archivo);
            localStorage.setItem("docimg_" + archivo.nombre, archivo1);
            itemArchivoo.remove();
            alert("El archivo se ha restaurado con éxito.");
          }
        }
      }
    });
  });

  // Agregar los archivos de texto a la lista
  archivosTextoGuardados.forEach(function (archivo) {
    var itemArchivoo = document.createElement("li");
    itemArchivoo.classList.add("item-archivo");
    itemArchivoo.textContent = archivo.nombre + ".txt" + " (" + archivo.tamano + " bytes) - " + archivo.fechaHora;

    // Creamos el botón para restaurar el archivo
    var btnRestaurar = document.createElement("button");
    btnRestaurar.textContent = "Restaurar";
    itemArchivoo.appendChild(btnRestaurar);

    // Crear botón de eliminación
    var deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Eliminar";
    deleteBtn.classList.add("delete-btn");
    itemArchivoo.appendChild(deleteBtn);

    listaArchivosEliminados.appendChild(itemArchivoo);

    // Agregar el boton para eliminar el archivo
    deleteBtn.addEventListener("click", function () {
      var confirmacion = confirm("¿Estás seguro de que deseas eliminar el archivo " + archivo.nombre + ".txt?");
      if (confirmacion) {
        // Eliminar el archivo de localStorage
        localStorage.removeItem("papelera_doctxt_" + archivo.nombre);

        // Eliminar el archivo de la lista de archivos
        listaArchivosEliminados.removeChild(itemArchivoo);
      }
    });

    // Listener para el botón de restaurar
    btnRestaurar.addEventListener("click", function () {
      var confirmacion = confirm("¿Estás seguro de que deseas restaurar el archivo " + archivo.nombre + ".txt?");
      if (confirmacion) {
        // Verificar que el nombre del archivo sea único en el explorador
        if (localStorage.getItem("documento_" + archivo.nombre) !== null) {
          alert("Ya existe un archivo en el explorador con ese nombre.");
          return;
        } else {
          //Verifica que quepa el archivo en el archivo
          if ((tamanofinal + archivo.tamano) > 1000) {
            alert("Al recuperar el archivo se excedería el almacenamiento, " + ((tamanofinal + archivo.tamano) - 1000) + " Bytes sobrantes.")
          }
          else {
            //eliminamos el archivo de la papelera y lo incluimos en el explorador
            localStorage.removeItem("papelera_doctxt_" + archivo.nombre);
            var archivo1 = JSON.stringify(archivo);
            localStorage.setItem("doctxt_" + archivo.nombre, archivo1);
            itemArchivoo.remove();
          }
        }
      }
    });
  });

  // Agregar evento de click al botón de cerrar
  btnCerrar.addEventListener("click", function () {
    document.body.removeChild(desplegable);
  });

  // Almacenamiento
  var Almacenamiento = document.createElement("h4");
  Almacenamiento.textContent = "Espacio ocupado: " + tamanofinal + " sobre 1000 Bytes";
  desplegable.appendChild(Almacenamiento);

  // Definimos los valores para el gráfico
  var totalSize = 1000;
  var dataSize = tamanofinal;

  // Calculamos el porcentaje de ocupación
  var percentFilled = (dataSize / totalSize) * 100;

  // Almacenamiento2
  var Almacenamiento2 = document.createElement("h4");
  percentFilled = percentFilled.toFixed(2); // Formatear a dos decimales
  Almacenamiento2.textContent = percentFilled + " % de ocupación de la memoria";
  desplegable.appendChild(Almacenamiento2);

  var canvas = document.createElement('canvas');
  var ctx = canvas.getContext('2d');

  // Establecemos las dimensiones del canvas
  canvas.width = 300;
  canvas.height = 200;

  // Definimos los colores para el gráfico
  var bgColor = "#ffffff";
  var fillColor = "#008000";
  var strokeColor = "#000000";

  // Dibujamos el fondo del gráfico
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Dibujamos la silueta del gráfico
  ctx.beginPath();
  ctx.arc(canvas.width / 2, canvas.height / 2, canvas.width / 3 - 10, 0, Math.PI * 2);
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Dibujamos la barra del gráfico
  ctx.beginPath();
  ctx.arc(canvas.width / 2, canvas.height / 2, canvas.width / 3 - 10, 0, percentFilled / 100 * Math.PI * 2);
  ctx.lineTo(canvas.width / 2, canvas.height / 2);
  ctx.closePath();
  ctx.fillStyle = fillColor;
  ctx.fill();

  desplegable.appendChild(canvas);
}

function txteditor() {
  var desplegable1 = document.getElementById("desplegabletexto1");
  var desplegable2 = document.getElementById("editorTexto");
  var desplegable3 = document.getElementById("desplegabletexto3");
  if (desplegable3 !== null) {
    zindex += 1;
    desplegable2.style.zIndex = zindex;
    zindex += 1;
    desplegable3.style.zIndex = zindex; // Asignar el valor deseado al z-index para que aparezca en primer plano;
  } else if (desplegable2 !== null) {
    zindex += 1;
    desplegable2.style.zIndex = zindex; // Asignar el valor deseado al z-index para que aparezca en primer plano;
  }
  else if (desplegable1 !== null) {
    zindex += 1;
    desplegable1.style.zIndex = zindex; // Asignar el valor deseado al z-index para que aparezca en primer plano;
  }
  else {
    // Creamos el primer desplegable
    desplegable1 = document.createElement("div");
    desplegable1.id = "desplegabletexto1";
    desplegable1.classList.add("cerrardiv1");

    // Creamos el título del primer desplegable
    var titulo = document.createElement("h2");
    titulo.textContent = "Nombre del Documento de texto:";

    // Crear la barra superior del desplegable
    var barraSuperior5 = document.createElement("div");
    barraSuperior5.classList.add("barra-superior");
    desplegable1.appendChild(barraSuperior5);

    // Creamos el input para introducir el nombre del documento
    var formulario = document.createElement("form")
    var inputNombre = document.createElement("input");
    inputNombre.type = "text";
    inputNombre.className = "texto-txt";
    inputNombre.placeholder = "Introduce el nombre del archivo sin espacios";

    // Creamos el botón para aceptar el nombre del documento
    var btnAceptar = document.createElement("button");
    btnAceptar.textContent = "Crear";
    btnAceptar.className = "btn-crear-txt";

    formulario.appendChild(inputNombre);
    formulario.appendChild(btnAceptar);
    desplegable1.appendChild(formulario);

    // Creamos el botón para cerrar el primer desplegable
    var btnCerrar = document.createElement("button");
    btnCerrar.textContent = "X";
    btnCerrar.classList.add("btn-cerrar");
  }


  btnCerrar.addEventListener("click", function () {
    var elementos = document.querySelectorAll('.cerrardiv1');
    for (var i = 0; i < elementos.length; i++) {
      elementos[i].parentNode.removeChild(elementos[i]);
    }
    desplegable1.parentNode.removeChild(desplegable1);
  });
  var tamanofinal = 0;
  var tamanofinal = almacenamientoexplorador(tamanofinal);

  btnAceptar.addEventListener("click", function (evento) {
    // Evita que se envíe el formulario
    evento.preventDefault();

    var nombreArchivo = inputNombre.value;

    // Verificar que el nombre del archivo no esté vacío
    if (nombreArchivo === null || nombreArchivo.trim() === "") {
      alert("El nombre del archivo no puede estar vacío.");
      return;
    }

    // Verificar que el nombre del archivo sea único
    if (localStorage.getItem("documento_" + nombreArchivo) !== null) {
      alert("Ya existe un archivo con ese nombre.");
      return;
    }

    alert("Archivo creado con éxito.");

    document.body.removeChild(desplegable1);
    // Creamos el segundo desplegable
    desplegable2 = document.createElement("div");
    desplegable2.classList.add("desplegable2");
    desplegable2.classList.add("cerrardiv2");
    desplegable2.id = "editorTexto";
    
    localStorage.setItem('editText', inputNombre.value);
    // guardar contenido inicial vacío para coordinación con explorador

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
    btnCerrar2.id = "btn-cerrar";
    //Comprueba si se ha modificado el archivo
    btnCerrar2.addEventListener("click", function () {
      const contenidoactualtxt = localStorage.getItem("txtactual");
      if (txtInput.value === "") {
        desplegable2.parentNode.removeChild(desplegable2);
      }
      else if (txtInput.value == contenidoactualtxt) {
        desplegable2.parentNode.removeChild(desplegable2);
      }
      else {
        var respuesta = confirm("¿Desea guardar los cambios en el archivo?");
        if (respuesta) {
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

            //Guardamos el archivo como objeto
            const txt = {
              nombre: nombreDoc,
              contenido: contenido,
              fechaHora: fechaHora,
              tamano: tamano
            };
            // Convertir el objeto en una cadena JSON
            const doctxt = JSON.stringify(txt);

            // Guardar la cadena JSON en localStorage
            localStorage.setItem("doctxt_"+ nombreDoc, doctxt);

            // Guardar el contenido en localStorage con el nombre del documento como clave
            localStorage.setItem("txtactual", contenido);
            
            alert("Archivo guardado correctamente\nFecha y hora: " + fechaHora + "\nTamaño: " + tamano + " bytes");

            var elementos = document.querySelectorAll('.cerrardiv1');
            for (var i = 0; i < elementos.length; i++) {
              elementos[i].parentNode.removeChild(elementos[i]);
            }

            // Elimino el contenido que estabamos guardando porque ya no lo necesitamos al cerrar el archivo
            localStorage.removeItem('contenidotexto_' + inputNombre.value);


            // Cerramos el segundo desplegable y eliminamos todo el contenido

            document.body.removeChild(desplegable2);
          }
        }
        else {
          document.body.removeChild(desplegable2);
        }
        // Creamos el tercer desplegable
        
      }
      localStorage.removeItem("editText");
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

      //comprobamos si cabe el archivo o no
      if ((tamanofinal + tamano) > 1000) {
        alert("No se puede guardar este archivo, el almacenamiento esta lleno, hay " + (tamanofinal + tamano - 1000) + " Bytes sobrantes");
      }
      else {

        var nombreDoc = inputNombre.value;
        var contenido = txtInput.value;

        //Guardamos el archivo como objeto
        const txt = {
          nombre: nombreDoc,
          contenido: contenido,
          fechaHora: fechaHora,
          tamano: tamano
        };
        // Convertir el objeto en una cadena JSON
        const doctxt = JSON.stringify(txt);

        // Guardar la cadena JSON en localStorage
        localStorage.setItem("doctxt_"+nombreDoc, doctxt);

        // Guardar el contenido en localStorage con el nombre del documento como clave
        localStorage.setItem("txtactual", contenido);
        alert("Archivo guardado correctamente\nFecha y hora: " + fechaHora + "\nTamaño: " + tamano + " bytes");

        var elementos = document.querySelectorAll('.cerrardiv1');
        for (var i = 0; i < elementos.length; i++) {
          elementos[i].parentNode.removeChild(elementos[i]);
        }

        // Elimino el contenido que estabamos guardando porque ya no lo necesitamos al cerrar el archivo
        localStorage.removeItem('contenidotexto_' + inputNombre.value);
        desplegable2.removeChild(btnGuardar);

        // Cerramos el segundo desplegable y eliminamos todo el contenido
        //desplegable2.parentNode.removeChild(desplegable2);
      }
    });

    // Añadimos los elementos al segundo desplegable
    barraSuperior2.appendChild(titulo2);
    barraSuperior2.appendChild(btnCerrar2);
    desplegable2.appendChild(barraSuperior2);
    desplegable2.appendChild(txtInput);
    //comprobamos si el archivo esta guardado o no para sacar el boton para guardar o no
    var guardar = false;
    const contenidoactualtxt = localStorage.getItem("txtactual");
    txtInput.addEventListener("input", function () {
      const contenidoactualtxt = localStorage.getItem("txtactual");
      if ((txtInput.value === "" || txtInput.value == contenidoactualtxt) && guardar == true) {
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
  });

  // Añadimos los elementos al primer desplegable
  barraSuperior5.appendChild(titulo);
  barraSuperior5.appendChild(btnCerrar);
  desplegable1.appendChild(barraSuperior5);
  desplegable1.appendChild(inputNombre);
  desplegable1.appendChild(btnAceptar);

  // Añadimos el primer desplegable al body
  document.body.appendChild(desplegable1);
}

function abrirDesplegableimagen() {

  var desplegable = document.getElementById("desplegableimagen");
  if (desplegable !== null) {
    zindex += 1;
    desplegable.style.zIndex = zindex; // Asignar el valor deseado al z-index para que aparezca en primer plano;
  }

  var tamanofinal = 0;
  tamanofinal = almacenamientoexplorador(tamanofinal);

  // Crear el nuevo desplegable
  desplegable = document.createElement("div");
  desplegable.id = "desplegableimagen";
  desplegable.classList.add("cerrardivs");

  // Creamos el botón para cerrar el primer desplegable
  var btnCerrar = document.createElement("button");
  btnCerrar.textContent = "X";
  btnCerrar.classList.add("btn-cerrar");
  desplegable.appendChild(btnCerrar);
  btnCerrar.addEventListener("click", function () {
    var elementos = document.querySelectorAll('.cerrardivs');
    for (var i = 0; i < elementos.length; i++) {
      elementos[i].parentNode.removeChild(elementos[i]);
    }
    desplegable.parentNode.removeChild(desplegable);
  });

  // Crear la barra superior del desplegable
  var barraSuperior3 = document.createElement("div");
  barraSuperior3.classList.add("barra-superior");

  // Agregar un formulario para preguntar el nombre del archivo
  var formulario = document.createElement("form");
  var label = document.createElement("h2");
  label.textContent = "Nombre del Documento de imagen:";
  var input = document.createElement("input");
  input.type = "text";
  input.className = "texto-img";
  input.placeholder = "Introduce el nombre del archivo sin espacios";
  var botonCrear = document.createElement("button");
  botonCrear.className = "btn-crear-img";
  botonCrear.type = "submit";
  botonCrear.textContent = "Crear";

  barraSuperior3.appendChild(label);
  barraSuperior3.appendChild(btnCerrar);
  desplegable.appendChild(barraSuperior3);
  formulario.appendChild(input);
  formulario.appendChild(botonCrear);

  desplegable.appendChild(formulario);

  // Agregar el desplegable al cuerpo del documento
  document.body.appendChild(desplegable);

  // Crea el archivo al hacer clic en el botón de crear
  formulario.onsubmit = function (evento) {
    evento.preventDefault(); // Evita que se envíe el formulario

    var nombreArchivo = input.value;

    // Verificar que el nombre del archivo no esté vacío
    if (nombreArchivo === null || nombreArchivo.trim() === "") {
      alert("El nombre del archivo no puede estar vacío.");
      return;
    }

    // Verificar que el nombre del archivo sea único
    if (localStorage.getItem("documentos_" + nombreArchivo) !== null) {
      alert("Ya existe un archivo con ese nombre.");
      return;
    }

    alert("Archivo creado con éxito.");

    localStorage.setItem('nombreimg_', input.value);
    // guardar contenido inicial vacío para coordinación con explorador

    // Crea el botón de cierre del desplegable
    var botonCerrar = document.createElement("button");
    botonCerrar.innerHTML = "X";
    botonCerrar.className = "btn-cerrar";
    botonCerrar.id = "btn-cerrarr";

    // Crear el título de la aplicación
    var titulo = document.createElement("h1");
    titulo.textContent = input.value + ".img";
    barraSuperior3.removeChild(label);
    barraSuperior3.appendChild(titulo);

    /// Agrega el botón de cierre al desplegable
    barraSuperior3.appendChild(botonCerrar);

    barraSuperior3.removeChild(btnCerrar);

    // Ocultar el formulario después de crear el archivo
    desplegable.removeChild(formulario);

    // Creamos el botón para guardar
    var btnGuardar5 = document.createElement("button");
    btnGuardar5.innerHTML = "Guardar";
    btnGuardar5.className = "btnGuardar3";

    // Crear el elemento <div id="canvas"></div>
    const canvas = document.createElement("div");
    canvas.id = "canvas";

    // Crear el elemento <div id="color-picker"></div>
    const colorPicker = document.createElement("div");
    colorPicker.id = "color-picker";

    // Crear los elementos <div class="color"></div> dentro de <div id="color-picker"></div>
    const colores = ["red", "blue", "green", "yellow", "white"];
    colores.forEach((color) => {
      const divColor = document.createElement("div");
      divColor.className = "color";
      divColor.style.backgroundColor = color;
      colorPicker.appendChild(divColor);
    });

    // Crear el elemento <div id="tools"></div>
    const tools = document.createElement("div");
    tools.id = "tools";

    // Crear los elementos <button></button> dentro de <div id="tools"></div>
    const brush = document.createElement("button");
    brush.id = "brush";
    brush.textContent = "Pincel";
    tools.appendChild(brush);

    const bucket = document.createElement("button");
    bucket.id = "bucket";
    bucket.textContent = "Cubo";
    tools.appendChild(bucket);

    const erase = document.createElement("button");
    erase.id = "erase";
    erase.textContent = "Borrar";
    tools.appendChild(erase);

    // Agregar los elementos creados al DOM
    desplegable.appendChild(canvas);
    desplegable.appendChild(colorPicker);
    desplegable.appendChild(tools);

    let currentColor = 'white';
    let isPainting = false;

    // Generar baldosas en el lienzo
    for (let i = 0; i < 64; i++) {
      const tile = document.createElement('div');
      tile.classList.add('tile');
      tile.style.backgroundColor = 'white';
      canvas.appendChild(tile);
    }

    // Agregar event listeners a las baldosas
    const tiles = document.querySelectorAll('.tile');
    tiles.forEach(tile => {
      tile.addEventListener('mousedown', () => {
        isPainting = true;
        paintTile(tile);
        desplegable.appendChild(btnGuardar5);
      });

      tile.addEventListener('mouseover', () => {
        if (isPainting) {
          paintTile(tile);
        }
      });

      tile.addEventListener('mouseup', () => {
        isPainting = false;
      });
    });

    const colors = document.querySelectorAll('.color');

    // Agregar event listeners a los elementos de la paleta y herramientas
    colors.forEach(color => {
      color.addEventListener('click', () => {
        currentColor = color.style.backgroundColor;
      });
    });

    brush.addEventListener('click', () => {
      bucket.classList.remove('active');
      brush.classList.add('active');
    });

    bucket.addEventListener('click', () => {
      brush.classList.remove('active');
      bucket.classList.add('active');
    });

    erase.addEventListener('click', () => {
      tiles.forEach(tile => {
        tile.style.backgroundColor = 'white';
      });
    });

    var verificaguardado = false;

    // Hacemos que se guarde el archivo al clickar en el boton de guardar
    btnGuardar5.addEventListener("click", function () {
      var contador = 0;
      tiles.forEach(tile => {
        if (tile.style.backgroundColor != 'white') {
          contador = contador + 1;
        } else {
          contador = contador;
        }
      });

      // Guardar los cambios en el archivo
      // Obtenemos la fecha y hora de guardado
      var fechaHora = new Date().toLocaleString();
      // Obtenemos el tamaño del archivo
      var nombreDoc = input.value;
      var tamano = nombreDoc.length + contador;

      // Crear un string vacío para almacenar los colores
      let contenido = '';
      // Recorrer los elementos y agregar el color de fondo al string
      tiles.forEach(tile => {
        let colorr = tile.style.backgroundColor;
        contenido += colorr + ',';
      });
      if ((tamano + tamanofinal) > 1000) {
        alert("No se puede guardar este archivo, el almacenamiento esta lleno, hay " + (tamanofinal + tamano - 1000) + " Bytes sobrantes");
      }
      else {

        //Guardamos el archivo como un objeto
        const img = {
          nombre: nombreDoc,
          contenido: contenido,
          fechaHora: fechaHora,
          tamano: tamano
        };

        const docimg = JSON.stringify(img);
  
        // Guardar la cadena JSON en localStorage
        localStorage.setItem("docimg_"+nombreDoc, docimg);

        // Guardar el contenido en localStorage con el nombre del documento como clave
        localStorage.setItem("imgactual", contenido);
        alert("Archivo guardado correctamente\nFecha y hora: " + fechaHora + "\nTamaño: " + tamano + " bytes");
        //cerrar el desplegable
        //document.body.removeChild(desplegable);
        verificaguardado = true;
        desplegable.removeChild(btnGuardar5);
      }
    });

    // Cierra el desplegable al hacer clic en el botón de cierre mirando si el archivo se ha modificado o no para guardarlo
    botonCerrar.onclick = function () {
      var contador = 0;
      var archivoModificado = false;
      //Contamos el numero de cuadrados pintados hay
      tiles.forEach(tile => {
        if (tile.style.backgroundColor != 'white') {
          archivoModificado = true;
          contador = contador + 1;
        } else {
          contador = contador;
        }
      });
      if (contador == 0){
        archivoModificado = false;
      }
      //Comprobamos si se ha modificado el archivo desde el ultimo guardado
      if (verificaguardado == true) {
        const contenidoactualimg = localStorage.getItem("imgactual");
        let matrizcolores1 = contenidoactualimg.split(',');
        var archivoModificado2 = false;
        for (let i = 0; i < 64; i++) {
          if (tiles[i].style.backgroundColor != matrizcolores1[i]) {
            archivoModificado2 = true;
          }
          else if (archivoModificado2 != true){
            archivoModificado2 = false;
          }
        }
      }
      // Verificar si el archivo ha sido modificado
      if (archivoModificado && (archivoModificado2 || verificaguardado == false)) {
        // Mostrar un mensaje para guardar o descartar los cambios
        var respuesta = confirm("¿Desea guardar los cambios en el archivo?");

        if (respuesta) {
          // Guardar los cambios en el archivo
          // Obtenemos la fecha y hora de guardado
          var fechaHora = new Date().toLocaleString();
          // Obtenemos el tamaño del archivo
          var nombreDoc = input.value;
          var tamano = nombreDoc.length + contador;
          // Función para almacenar la matriz de colores en un string

          // Crear un string vacío para almacenar los colores
          let contenido = '';
          // Recorrer los elementos y agregar el color de fondo al string
          tiles.forEach(tile => {
            let colorr = tile.style.backgroundColor;
            contenido += colorr + ',';
          });
          //Comprobamos que quepa el archivo en el sistema
          if ((tamano + tamanofinal) > 1000) {
            alert("No se puede guardar este archivo, el almacenamiento esta lleno, hay " + (tamanofinal + tamano - 1000) + " Bytes sobrantes");
          }
          else {
            //Guardamos el archivo como un objeto
            const img = {
              nombre: nombreDoc,
              contenido: contenido,
              fechaHora: fechaHora,
              tamano: tamano
            };
    
            const docimg = JSON.stringify(img);
      
            // Guardar la cadena JSON en localStorage
            localStorage.setItem("docimg_"+nombreDoc, docimg);

            // Guardar el contenido en localStorage con el nombre del documento como clave
            alert("Archivo guardado correctamente\nFecha y hora: " + fechaHora + "\nTamaño: " + tamano + " bytes");
            //cerrar el desplegable
            var elementos = document.querySelectorAll('.cerrardivs');
            for (var i = 0; i < elementos.length; i++) {
              elementos[i].parentNode.removeChild(elementos[i]); //elimino todos los desplegables de imagen que se han creado debajo del que he pasado a primer plano a la vez que cierro este
            }
            desplegable.remove();
          }
        } else {
          var elementos = document.querySelectorAll('.cerrardivs');
          for (var i = 0; i < elementos.length; i++) {
            elementos[i].parentNode.removeChild(elementos[i]);
          }
          // Descartar los cambios y cerrar el desplegable
          document.body.removeChild(desplegable);
        }
      } else {
        var elementos = document.querySelectorAll('.cerrardivs');
        for (var i = 0; i < elementos.length; i++) {
          elementos[i].parentNode.removeChild(elementos[i]);
        }
        // El archivo no ha sido modificado, simplemente cerrar el desplegable
        //document.body.removeChild(desplegable);
        desplegable.remove();
      }
      localStorage.removeItem("nombreimg_");
    };

    // Función para pintar una baldosa
    function paintTile(tile) {
      if (brush.classList.contains('active')) {
        tile.style.backgroundColor = currentColor;
      }
      else if (bucket.classList.contains('active')) {
        fillArea(tile);
      }
    }

    // Función para rellenar un área de baldosas del mismo color
    function fillArea(startTile) {
      const startColor = startTile.style.backgroundColor;
      const queue = [startTile];
      const visited = new Set();

      while (queue.length > 0) {
        const tile = queue.shift();
        visited.add(tile);

        tile.style.backgroundColor = currentColor;

        const neighbors = getNeighbors(tile);
        neighbors.forEach(neighbor => {
          if (!visited.has(neighbor) && neighbor.style.backgroundColor === startColor) {
            queue.push(neighbor);
          }
        });
      }
    }

    // Función para obtener las baldosas adyacentes a una baldosa dada
    function getNeighbors(tile) {
      const row = parseInt(tile.dataset.row);
      const col = parseInt(tile.dataset.col);
      const neighbors = [];

      if (row > 0) {
        neighbors.push(tiles[(row - 1) * 8 + col]);
      }

      if (row < 7) {
        neighbors.push(tiles[(row + 1) * 8 + col]);
      }

      if (col > 0) {
        neighbors.push(tiles[row * 8 + col - 1]);
      }

      if (col < 7) {
        neighbors.push(tiles[row * 8 + col + 1]);
      }

      return neighbors;
    }

    // Asignar coordenadas a cada baldosa usando atributos data
    tiles.forEach((tile, index) => {
      tile.dataset.row = Math.floor(index / 8);
      tile.dataset.col = index % 8;
    });

  };
}

