/* Pruebas del cifrado. Se corren con: node --test */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { CLAVE_DEL_RETO, encriptar, desencriptar, pareceEncriptado, unir } = require("../JS/cifrado.js");

const ida = (texto, clave) => unir(encriptar(texto, clave));
const vuelta = (texto, clave) => unir(desencriptar(texto, clave));

test("cumple los ejemplos del reto", () => {
  assert.equal(ida("gato"), "gaitober");
  assert.equal(vuelta("gaitober"), "gato");
  assert.equal(ida("aeiou"), "aienterimesoberufat");
});

test("no vuelve a cambiar las vocales que trae el propio código", () => {
  // "imes" y "ober" llevan una e por dentro: no debe convertirse en "enter".
  assert.equal(ida("io"), "imesober");
});

test("conserva mayúsculas, tildes, números y signos", () => {
  assert.equal(ida("Árbol 24, ¿Ñandú?"), "Áirboberl 24, ¿Ñaindúfat?");
  assert.equal(vuelta(ida("Árbol 24, ¿Ñandú?")), "Árbol 24, ¿Ñandú?");
});

test("cualquier mensaje vuelve a ser el mismo", () => {
  const letras = [..."aeiouáéíóúüAEIOUbcdnrst ñÑ.,¿?¡!0123456789\n🙂"];
  for (let i = 0; i < 2000; i++) {
    const largo = Math.floor(Math.random() * 40);
    const texto = Array.from({ length: largo }, () => letras[Math.floor(Math.random() * letras.length)]).join("");
    assert.equal(vuelta(ida(texto)), texto);
  }
});

test("funciona con una clave propia, incluso con códigos de una sola letra", () => {
  const clave = { a: "a", e: "ex", i: "ipi", o: "oso", u: "uaaa" };
  for (const texto of ["aeiou", "murciélago", "Oía a Eva"]) {
    assert.equal(vuelta(ida(texto, clave), clave), texto);
  }
});

test("reconoce un mensaje ya encriptado", () => {
  assert.equal(pareceEncriptado("gaitober"), true);
  assert.equal(pareceEncriptado("gato"), false);
  assert.equal(pareceEncriptado("brrr"), false); // sin vocales no hay cómo saberlo
});

test("marca las vocales que no traen su código", () => {
  const sueltas = desencriptar("gaitobe").filter((parte) => parte.suelta);
  assert.deepEqual(sueltas.map((parte) => parte.vocal), ["o", "e"]);
});

test("cada código de la clave original empieza por su vocal", () => {
  for (const [vocal, codigo] of Object.entries(CLAVE_DEL_RETO)) assert.equal(codigo[0], vocal);
});
