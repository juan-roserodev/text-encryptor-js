# Encriptador: disfraza las vocales

Escribe un mensaje y cada vocal se cambia por un código: `gato` queda como `gaitober`. Se manda por WhatsApp y quien tenga la clave lo vuelve a leer.

**[Probarlo](https://juan-roserodev.github.io/text-encryptor-js/)**

[![Pruebas](https://github.com/juan-roserodev/text-encryptor-js/actions/workflows/pruebas.yml/badge.svg)](https://github.com/juan-roserodev/text-encryptor-js/actions/workflows/pruebas.yml)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-green?style=flat)](LICENSE)

![El encriptador: cinco vocales de colores y un mensaje ya encriptado](docs/captura.png)

Fue mi solución al **reto Encriptador de Texto** de Oracle Next Education (ONE) y Alura. En diciembre de 2026 rehíce la interfaz y el cifrado.

## La clave

| Vocal | Código |
|---|---|
| `a` | `ai` |
| `e` | `enter` |
| `i` | `imes` |
| `o` | `ober` |
| `u` | `ufat` |

Cada vocal tiene un color, y ese mismo color aparece en el mensaje. Los códigos se pueden cambiar para acordar una clave propia con alguien.

## Qué tiene

- Encripta y desencripta mientras se escribe.
- Acepta mayúsculas, tildes, números, signos y emojis. La primera versión solo aceptaba minúsculas sin acentos.
- Avisa si el mensaje pegado ya está encriptado o si a alguna vocal le falta su código.
- Copia el resultado o lo abre en WhatsApp.
- Funciona con teclado y lector de pantalla, y respeta la opción de reducir movimiento.

## Cómo está hecho

HTML, CSS y JavaScript, sin librerías.

```
index.html
CSS/estilos.css
JS/cifrado.js    encriptar y desencriptar, sin tocar la pantalla
JS/app.js        lee, pinta el resultado y maneja los botones
pruebas/         pruebas del cifrado
```

**Qué cambió en la lógica.** Antes encadenaba cinco `replace`, uno por vocal, y el orden importaba: si la `e` iba después de la `i`, el `imes` recién puesto se volvía a cambiar. Ahora el texto se recorre una sola vez, letra por letra. Para desencriptar se aprovecha que todos los códigos empiezan por su vocal: al encontrar una, ya se sabe cuántas letras hay que saltar.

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

Código con [licencia MIT](LICENSE). Las fuentes Unbounded y Figtree tienen licencia SIL Open Font; están en `FUENTES/`.
