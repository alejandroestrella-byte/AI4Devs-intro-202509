Usando ChatGPT



Crea una página web con lógica en javascript que invierta el orden de una cadena de texto, . Ejemplo: si introduzco AI4Devs devuelve sveD4AI. Entrega el codigo javascript y html en archivos separados. La accion debe ocurrir al ir escribiendo en la caja de texto y el boton de ejecutar debe aparecer a partir de ecribir mas de 3 caracteres
ChatGPT said:

Perfecto 🚀. Te dejo un ejemplo sencillo con dos archivos separados:

index.html (estructura de la página)

script.js (lógica en JavaScript)

La funcionalidad:

Al escribir en la caja de texto, automáticamente se invierte la cadena y se muestra en pantalla.

Si el usuario escribe más de 3 caracteres, aparece el botón "Ejecutar".

📄 index.html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Invertir Texto</title>
</head>
<body>
  <h2>Invertir el orden de una cadena</h2>
  
  <input type="text" id="texto" placeholder="Escribe aquí..." />
  <button id="ejecutar" style="display:none;">Ejecutar</button>
  
  <p><strong>Texto invertido:</strong> <span id="resultado"></span></p>

  <script src="script.js"></script>
</body>
</html>

📄 script.js
const inputTexto = document.getElementById("texto");
const resultado = document.getElementById("resultado");
const btnEjecutar = document.getElementById("ejecutar");

function invertirCadena(cadena) {
  return cadena.split("").reverse().join("");
}

inputTexto.addEventListener("input", () => {
  const valor = inputTexto.value;
  resultado.textContent = invertirCadena(valor);

  // Mostrar/ocultar botón dependiendo de la longitud
  if (valor.length > 3) {
    btnEjecutar.style.display = "inline-block";
  } else {
    btnEjecutar.style.display = "none";
  }
});

// Acción del botón (opcional: volver a invertir o hacer algo extra)
btnEjecutar.addEventListener("click", () => {
  alert("Texto invertido: " + resultado.textContent);
});


¿Quieres que el botón Ejecutar simplemente muestre el resultado en un alert (como ahora) o que ejecute otra acción específica (por ejemplo, copiar al portapapeles o reiniciar el input)?

You said:
despliega el resultado en un campo de texto en vez de un alert
ChatGPT said:

¡Perfecto! 🔥
Vamos a modificar el código para que el botón Ejecutar despliegue el resultado en un campo de texto (no un alert).

📄 index.html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Invertir Texto</title>
</head>
<body>
  <h2>Invertir el orden de una cadena</h2>
  
  <input type="text" id="texto" placeholder="Escribe aquí..." />
  <button id="ejecutar" style="display:none;">Ejecutar</button>
  
  <p><strong>Texto invertido:</strong></p>
  <input type="text" id="resultado" readonly />

  <script src="script.js"></script>
</body>
</html>

📄 script.js
const inputTexto = document.getElementById("texto");
const resultado = document.getElementById("resultado");
const btnEjecutar = document.getElementById("ejecutar");

function invertirCadena(cadena) {
  return cadena.split("").reverse().join("");
}

inputTexto.addEventListener("input", () => {
  const valor = inputTexto.value;
  resultado.value = invertirCadena(valor);

  // Mostrar/ocultar botón dependiendo de la longitud
  if (valor.length > 3) {
    btnEjecutar.style.display = "inline-block";
  } else {
    btnEjecutar.style.display = "none";
  }
});

// Acción del botón: mostrar el resultado en el campo de texto
btnEjecutar.addEventListener("click", () => {
  resultado.value = invertirCadena(inputTexto.value);
});


Con esto:

Mientras escribes, el campo Resultado se actualiza automáticamente.

Si escribes más de 3 caracteres, aparece el botón Ejecutar, que también rellena el campo de resultado con la cadena invertida.
