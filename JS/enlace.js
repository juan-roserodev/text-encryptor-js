/*
  El enlace para compartir lleva el mensaje en clave después del numeral.
  Esa parte de la dirección no viaja al servidor: solo la lee la página.
  La clave nunca va en el enlace; quien lo recibe usa la suya.
*/

function enlaceCon(mensaje, pagina = location.origin + location.pathname) {
  return `${pagina}#${new URLSearchParams({ mensaje })}`;
}

/* Devuelve el mensaje que trae la dirección, o null si no trae ninguno. */
function mensajeDelEnlace(numeral) {
  return new URLSearchParams(numeral.slice(1)).get("mensaje");
}

if (typeof module !== "undefined") {
  module.exports = { enlaceCon, mensajeDelEnlace };
}
