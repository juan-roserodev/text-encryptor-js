# Encriptador: manda tu mensaje en clave

Escribe un mensaje y cada vocal se cambia por un código: `gato` queda como `gaitober`. Se manda por WhatsApp con un enlace, y quien tenga la clave lo vuelve a leer.

**[Probarlo](https://juan-roserodev.github.io/text-encryptor-js/)**

[![Pruebas](https://github.com/juan-roserodev/text-encryptor-js/actions/workflows/pruebas.yml/badge.svg)](https://github.com/juan-roserodev/text-encryptor-js/actions/workflows/pruebas.yml)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-green?style=flat)](LICENSE)

![Una carta para escribir, un sobre de correo aéreo con el mensaje en clave y cinco estampillas, una por vocal](docs/captura.png)

Fue mi solución al **reto Encriptador de Texto** de Oracle Next Education (ONE) y Alura. En diciembre de 2026 rehíce la interfaz, el cifrado y la forma de compartir.

## La clave

| Vocal | Código |
|---|---|
| `a` | `ai` |
| `e` | `enter` |
| `i` | `imes` |
| `o` | `ober` |
| `u` | `ufat` |

Cada vocal tiene su estampilla y su color, y ese mismo color aparece en el mensaje. Los códigos se pueden cambiar para acordar una clave propia con alguien.

## Qué tiene

- Encripta y desencripta mientras se escribe.
- Acepta mayúsculas, tildes, números, signos y emojis. La primera versión solo aceptaba minúsculas sin acentos.
- Avisa si el mensaje pegado ya está encriptado o si a alguna vocal le falta su código.
- Pone el sobre al trasluz: se ve el mensaje original detrás del que va en clave.
- Copia el resultado o lo manda por WhatsApp con un enlace. Quien lo abre llega con el mensaje puesto; si la clave es otra, la página le muestra cuáles vocales no cuadran.
- Funciona con teclado y lector de pantalla, y respeta la opción de reducir movimiento.

## Cómo está hecho

HTML, CSS y JavaScript, sin librerías.

```
index.html
CSS/estilos.css
JS/cifrado.js    encriptar y desencriptar, sin tocar la pantalla
JS/enlace.js     arma y lee el enlace para compartir
JS/app.js        lee, pinta el resultado y maneja los botones
pruebas/         pruebas del cifrado y del enlace
```

**Qué cambió en la lógica.** Antes encadenaba cinco `replace`, uno por vocal, y el orden importaba: si la `e` iba después de la `i`, el `imes` recién puesto se volvía a cambiar. Ahora el texto se recorre una sola vez, letra por letra. Para desencriptar se aprovecha que todos los códigos empiezan por su vocal: al encontrar una, ya se sabe cuántas letras hay que saltar.

**El enlace no le cuenta nada al servidor.** El mensaje va después del `#`, la parte de la dirección que el navegador no envía. La clave tampoco va en el enlace: cada quien usa la suya.

**Sin imágenes.** Las estampillas, el borde del correo aéreo y el matasellos son CSS y SVG. El borde dentado sale de una máscara: una rejilla de huecos corrida para que caigan justo en la orilla.

## Correrlo

Se abre `index.html` en el navegador. Para las pruebas:

```bash
node --test
```

Una de ellas encripta y desencripta 2.000 mensajes al azar y revisa que todos vuelvan iguales.

> Es un juego de palabras, no seguridad de verdad. No sirve para guardar contraseñas.

## Autor

**Juan David Rosero Reyes**, desarrollador web full stack en Cali.
[Portafolio](https://juan-roserodev.github.io/) | [LinkedIn](https://www.linkedin.com/in/juan-roserodev) | [juan.rosero21@hotmail.com](mailto:juan.rosero21@hotmail.com)

Código con [licencia MIT](LICENSE). La fuente Archivo tiene licencia SIL Open Font; está en `FUENTES/`.
