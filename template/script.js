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
