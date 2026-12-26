/* Pruebas del enlace para compartir. Se corren con: node --test */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { enlaceCon, mensajeDelEnlace } = require("../JS/enlace.js");

const PAGINA = "https://ejemplo.co/encriptador/";
const ida = (mensaje) => mensajeDelEnlace(new URL(enlaceCon(mensaje, PAGINA)).hash);

test("el mensaje llega igual al otro lado", () => {
  for (const mensaje of ["Nobers ventermobers", "¿Ñ & ü? 100% + #1", "dos\nrenglones 🙂"]) {
    assert.equal(ida(mensaje), mensaje);
  }
});

test("el mensaje va después del numeral, que no viaja al servidor", () => {
  const enlace = new URL(enlaceCon("gaitober", PAGINA));
  assert.equal(enlace.search, "");
  assert.equal(enlace.pathname, "/encriptador/");
});

test("una dirección sin mensaje, o con otro numeral, no trae nada", () => {
  assert.equal(mensajeDelEnlace(""), null);
  assert.equal(mensajeDelEnlace("#clave"), null);
});
