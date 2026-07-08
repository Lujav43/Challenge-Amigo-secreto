const nombres = [];


function limpiar() {
  document.getElementById("amigo").value = " ";
}

function lista() {
  let len = nombres.length;

  let text = "";
  for (let i = 0; i < len; i++) {
    text += nombres[i] + "<br>";
  }
  document.getElementById("listaAmigos").innerHTML = text;
}

function agregarAmigo() {
  var nombre = document.getElementById("amigo").value;

  if (nombre.length < 1) {
    alert("Por favor, inserte un nombre")
  }
  else {
    nombres.push(nombre);
    lista();
    limpiar();

  }

}

function sortearAmigo() {

  if (nombres.length >= 2) {
    document.getElementById("resultado").innerHTML =
      nombres[Math.floor(Math.random() * nombres.length)];
  }

  else {
    alert("Por favor, ingresa mas de un nombre para realizar el sorteo")
  }

}