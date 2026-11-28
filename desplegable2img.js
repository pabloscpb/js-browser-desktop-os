function desplegable2img() {
  // Crea el botón de cierre del desplegable
  var botonCerrar = document.createElement("button");
  botonCerrar.innerHTML = "X";
  botonCerrar.className = "btn-cerrar";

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
      desplegable.appendChild(btnGuardar5);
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
      // Guardar el contenido en localStorage con el nombre del documento como clave
      localStorage.setItem("documentos_" + nombreDoc, contenido);
      localStorage.setItem("documentos_fecha_" + nombreDoc, fechaHora);
      localStorage.setItem("documentos_tamano_" + nombreDoc, tamano);
      alert("Archivo guardado correctamente\nFecha y hora: " + fechaHora + "\nTamaño: " + tamano + " bytes");
      //cerrar el desplegable
      document.body.removeChild(desplegable);
    }
  });

  // Cierra el desplegable al hacer clic en el botón de cierre mirando si el archivo se ha modificado o no para guardarlo
  botonCerrar.onclick = function () {
    var contador = 0;
    var archivoModificado = false;
    tiles.forEach(tile => {
      if (tile.style.backgroundColor != 'white') {
        archivoModificado = true;
        contador = contador + 1;
      } else {
        contador = contador;
      }
    });
    // Verificar si el archivo ha sido modificado
    if (archivoModificado) {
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
        if ((tamano + tamanofinal) > 1000) {
          alert("No se puede guardar este archivo, el almacenamiento esta lleno, hay " + (tamanofinal + tamano - 1000) + " Bytes sobrantes");
        }
        else {
          // Guardar el contenido en localStorage con el nombre del documento como clave
          localStorage.setItem("documentos_" + nombreDoc, contenido);
          localStorage.setItem("documentos_fecha_" + nombreDoc, fechaHora);
          localStorage.setItem("documentos_tamano_" + nombreDoc, tamano);
          alert("Archivo guardado correctamente\nFecha y hora: " + fechaHora + "\nTamaño: " + tamano + " bytes");
          //cerrar el desplegable
          var elementos = document.querySelectorAll('.cerrardivs');
          for (var i = 0; i < elementos.length; i++) {
            elementos[i].parentNode.removeChild(elementos[i]); //elimino todos los desplegables de imagen que se han creado debajo del que he pasado a primer plano a la vez que cierro este
          }
          document.body.removeChild(desplegable);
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
      document.body.removeChild(desplegable);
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
}