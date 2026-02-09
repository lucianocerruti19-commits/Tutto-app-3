let carrito = {};
let total = 0;
let contador = 0;

function agregar(nombre, precio) {
  if (!carrito[nombre]) carrito[nombre] = {precio, cantidad: 0};

  carrito[nombre].cantidad++;
  total += precio;
  contador++;

  actualizar();
}

function quitar(nombre) {
  if (carrito[nombre]) {
    carrito[nombre].cantidad--;
    total -= carrito[nombre].precio;
    contador--;

    if (carrito[nombre].cantidad <= 0) delete carrito[nombre];

    actualizar();
  }
}

function actualizar() {
  document.getElementById("total").innerText = "$" + total;
  document.getElementById("contador").innerText = contador;
}

function vaciar() {
  carrito = {};
  total = 0;
  contador = 0;
  actualizar();
}

function pedirUno(nombre) {
  let url =
    "https://wa.me/5492644517816?text=" +
    encodeURIComponent("Hola! Quiero pedir: " + nombre);

  window.open(url, "_blank");
}

function pedidoFinal() {
  let texto = "🍔 Pedido Tutto:\n\n";

  for (let item in carrito) {
    texto += `${carrito[item].cantidad}x ${item}\n`;
  }

  texto += `\nTotal: $${total}`;

  let url =
    "https://wa.me/549TU_NUMERO?text=" +
    encodeURIComponent(texto);

  window.open(url, "_blank");
}

function mostrar(cat) {
  document.getElementById("burgers").classList.add("oculto");
  document.getElementById("pizzas").classList.add("oculto");

  document.getElementById(cat).classList.remove("oculto");

  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  event.target.classList.add("active");
}