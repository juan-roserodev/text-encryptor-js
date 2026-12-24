/*
  El cifrado, separado de la pantalla para poder probarlo solo.

  La regla: cada vocal se cambia por su código y todo lo demás queda igual.
  Los códigos siempre empiezan por su propia vocal ("ai", "enter"...). Gracias a eso
  el camino de vuelta no tiene dudas: al encontrar una vocal ya se sabe qué código sigue.
*/

const CLAVE_DEL_RETO = { a: "ai", e: "enter", i: "imes", o: "ober", u: "ufat" };

/* "Á" -> "a", "ü" -> "u". Devuelve null si no es una vocal. */
function vocalDe(letra) {
  const base = letra.normalize("NFD")[0].toLowerCase();
  return "aeiou".includes(base) ? base : null;
}

/*
  Las dos funciones devuelven el texto en partes, no de una vez,
  para que la pantalla pueda pintar cada vocal de su color:
  { antes: "a", despues: "ai", vocal: "a" }
*/
function encriptar(texto, clave = CLAVE_DEL_RETO) {
  return [...texto.normalize("NFC")].map((letra) => {
    const vocal = vocalDe(letra);
    // Se conserva la letra original, así no se pierden las mayúsculas ni las tildes.
    const despues = vocal ? letra + clave[vocal].slice(1) : letra;
    return { antes: letra, despues, vocal };
  });
}

function desencriptar(texto, clave = CLAVE_DEL_RETO) {
  const letras = [...texto.normalize("NFC")];
  const partes = [];

  for (let i = 0; i < letras.length; i++) {
    const letra = letras[i];
    const vocal = vocalDe(letra);
    if (!vocal) {
      partes.push({ antes: letra, despues: letra, vocal: null });
      continue;
    }

    const resto = clave[vocal].slice(1);
    const siguiente = letras.slice(i + 1, i + 1 + resto.length).join("");
    if (siguiente.toLowerCase() === resto) {
      partes.push({ antes: letra + siguiente, despues: letra, vocal });
      i += resto.length; // salta el resto del código, que ya se leyó
    } else {
      partes.push({ antes: letra, despues: letra, vocal, suelta: true });
    }
  }
  return partes;
}

/* Un texto parece encriptado si tiene vocales y todas vienen con su código. */
function pareceEncriptado(texto, clave = CLAVE_DEL_RETO) {
  const vocales = desencriptar(texto, clave).filter((parte) => parte.vocal);
  return vocales.length > 0 && vocales.every((parte) => !parte.suelta);
}

function unir(partes) {
  return partes.map((parte) => parte.despues).join("");
}

/* En el navegador son funciones globales; en las pruebas se importan con require. */
if (typeof module !== "undefined") {
  module.exports = { CLAVE_DEL_RETO, encriptar, desencriptar, pareceEncriptado, unir };
}
