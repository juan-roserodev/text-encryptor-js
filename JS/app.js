/* La pantalla: lee lo que se escribe, llama al cifrado y pinta el resultado. */

const VOCALES = ["a", "e", "i", "o", "u"];
const GUARDADO = "encriptador-clave";

const entrada = document.getElementById("entrada");
const salida = document.getElementById("salida");
const aviso = document.getElementById("aviso");
const sugerencia = document.getElementById("sugerencia");
const restaurar = document.getElementById("restaurar");
const whatsapp = document.getElementById("whatsapp");
const sobre = document.getElementById("sobre");
const original = document.getElementById("original");
const trasluz = document.getElementById("trasluz");
const codigos = [...document.querySelectorAll("[data-para]")];

let clave = leerClave();
let anteriores = [];

function modo() {
  return document.querySelector('input[name="modo"]:checked').value;
}

function leerClave() {
  try {
    const guardada = JSON.parse(localStorage.getItem(GUARDADO));
    const sirve = guardada && VOCALES.every((v) => typeof guardada[v] === "string" && guardada[v][0] === v);
    return sirve ? guardada : { ...CLAVE_DEL_RETO };
  } catch {
    return { ...CLAVE_DEL_RETO };
  }
}

function guardarClave() {
  try {
    localStorage.setItem(GUARDADO, JSON.stringify(clave));
  } catch {
    /* sin permiso para guardar, la clave dura lo que dure la página abierta */
  }
}

/* Lo que dice la pantalla en cada modo */
const TEXTOS = {
  encriptar: {
    entrada: "Tu mensaje",
    ejemplo: "Escribe algo con vocales",
    salida: "Así queda",
    vacio: "Aquí sale tu mensaje en clave.",
    cuenta: ["vocal cambiada", "vocales cambiadas"],
  },
  desencriptar: {
    entrada: "El mensaje que te llegó",
    ejemplo: "Pégalo aquí",
    salida: "Esto decía",
    vacio: "Aquí sale lo que decía el mensaje.",
    cuenta: ["vocal en clave", "vocales en clave"],
  },
};

function actualizar() {
  const encriptando = modo() === "encriptar";
  const partes = encriptando ? encriptar(entrada.value, clave) : desencriptar(entrada.value, clave);
  const resultado = unir(partes);
  const vacio = entrada.value.trim() === "";

  if (hayLuz()) ponerLuz(false);
  sobre.classList.toggle("sobre--abierto", !encriptando);
  sobre.classList.toggle("sobre--largo", resultado.length > 120);
  rotular(partes);
  pintar(partes);

  document.getElementById("copiar").disabled = vacio;
  trasluz.hidden = !encriptando;
  trasluz.disabled = vacio;
  whatsapp.hidden = vacio || !encriptando;
  whatsapp.href = `https://wa.me/?text=${encodeURIComponent(`${resultado}\n\nLéelo aquí: ${enlaceCon(resultado)}`)}`;

  avisar(partes, encriptando, vacio);
}

function rotular(partes) {
  const textos = TEXTOS[modo()];
  const cuantas = partes.filter((parte) => parte.vocal && !parte.suelta).length;

  document.getElementById("etiqueta-entrada").textContent = textos.entrada;
  entrada.placeholder = textos.ejemplo;
  document.getElementById("titulo-salida").textContent = textos.salida;
  salida.dataset.vacio = textos.vacio;
  document.getElementById("cuantas").textContent = cuantas;
  document.getElementById("cuantas-texto").textContent = textos.cuenta[cuantas === 1 ? 0 : 1];
  document.getElementById("remite").textContent = `Clave: ${Object.values(clave).join(", ")}`;
}

/* ---------- El trasluz ---------- */

/* Con la luz detrás se lee la carta que va adentro: el mensaje como se escribió. */
function ponerLuz(prendida) {
  sobre.classList.toggle("sobre--luz", prendida);
  original.textContent = prendida ? entrada.value : "";
  document.getElementById("titulo-salida").textContent = prendida ? "Al trasluz" : TEXTOS.encriptar.salida;
  salida.ariaHidden = prendida ? "true" : null;
  trasluz.querySelector("span").textContent = prendida ? "Volver a la clave" : "Ver al trasluz";
}

function hayLuz() {
  return sobre.classList.contains("sobre--luz");
}

function pintar(partes) {
  // Desde aquí el texto cambió: solo lo nuevo se anima.
  let cambio = 0;
  while (cambio < partes.length && anteriores[cambio]?.despues === partes[cambio].despues) cambio++;
  const escribio = document.activeElement === entrada && partes.length > anteriores.length;

  // Cada palabra va en su propia caja: así el renglón se parte entre palabras y no entre letras.
  salida.replaceChildren();
  let palabra = null;
  partes.forEach((parte, i) => {
    if (/\s/.test(parte.antes)) {
      salida.append(parte.despues);
      palabra = null;
      return;
    }
    if (!palabra) {
      palabra = document.createElement("span");
      palabra.className = "palabra";
      salida.append(palabra);
    }
    palabra.append(parte.vocal ? crearTrozo(parte, escribio && i >= cambio) : parte.despues);
  });

  // La estampilla responde cuando se escribe una de sus vocales.
  const ultima = partes.at(-1);
  if (escribio && ultima?.vocal) saltar(ultima.vocal);
  anteriores = partes;
}

function crearTrozo(parte, esNuevo) {
  const trozo = document.createElement("mark");
  trozo.className = `trozo trozo--${parte.vocal}`;
  trozo.classList.toggle("trozo--suelta", Boolean(parte.suelta));
  trozo.classList.toggle("trozo--nueva", esNuevo);
  trozo.textContent = parte.despues;
  return trozo;
}

function saltar(vocal) {
  const letra = document.querySelector(`[data-vocal="${vocal}"] .estampilla__letra`);
  letra.classList.remove("estampilla__letra--salta");
  void letra.offsetWidth; // obliga al navegador a reiniciar la animación
  letra.classList.add("estampilla__letra--salta");
}

function avisar(partes, encriptando, vacio) {
  const sueltas = partes.filter((parte) => parte.suelta).length;
  sugerencia.hidden = true;
  aviso.textContent = "";
  if (vacio) return;

  if (encriptando && pareceEncriptado(entrada.value, clave)) {
    aviso.textContent = "Este mensaje ya parece encriptado.";
    sugerencia.hidden = false;
  } else if (!encriptando && sueltas > 0) {
    aviso.textContent =
      sueltas === 1
        ? "Una vocal no trae su código. Revisa el mensaje o la clave."
        : `${sueltas} vocales no traen su código. Revisa el mensaje o la clave.`;
  }
}

/* ---------- La clave ---------- */

function mostrarClave() {
  codigos.forEach((campo) => {
    campo.value = clave[campo.dataset.para].slice(1);
    ajustarAncho(campo);
  });
  restaurar.hidden = VOCALES.every((v) => clave[v] === CLAVE_DEL_RETO[v]);
}

function ajustarAncho(campo) {
  campo.style.setProperty("--letras", Math.max(campo.value.length, 1));
}

codigos.forEach((campo) => {
  campo.addEventListener("input", () => {
    // El código solo lleva letras: así se lee bien y se puede dictar por teléfono.
    campo.value = campo.value.toLowerCase().replace(/[^a-zñ]/g, "");
    clave[campo.dataset.para] = campo.dataset.para + campo.value;
    ajustarAncho(campo);
    guardarClave();
    restaurar.hidden = VOCALES.every((v) => clave[v] === CLAVE_DEL_RETO[v]);
    actualizar();
  });
});

restaurar.addEventListener("click", () => {
  clave = { ...CLAVE_DEL_RETO };
  guardarClave();
  mostrarClave();
  actualizar();
  codigos[0].focus();
});

/* ---------- Botones ---------- */

entrada.addEventListener("input", actualizar);
trasluz.addEventListener("click", () => ponerLuz(!hayLuz()));

document.getElementById("frases").addEventListener("click", (evento) => {
  if (evento.target.tagName !== "BUTTON") return;
  document.querySelector('input[value="encriptar"]').checked = true;
  entrada.value = evento.target.textContent;
  actualizar();
});

document.querySelectorAll('input[name="modo"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    // Al cambiar de modo, el resultado pasa a ser la entrada: ida y vuelta sin copiar y pegar.
    entrada.value = unir(anteriores);
    actualizar();
  });
});

sugerencia.addEventListener("click", () => {
  document.querySelector('input[value="desencriptar"]').checked = true;
  actualizar();
  entrada.focus();
});

document.getElementById("limpiar").addEventListener("click", () => {
  entrada.value = "";
  actualizar();
  entrada.focus();
});

document.getElementById("copiar").addEventListener("click", async (evento) => {
  const boton = evento.currentTarget;
  try {
    await navigator.clipboard.writeText(unir(anteriores));
    boton.textContent = "Copiado";
  } catch {
    boton.textContent = "Selecciónalo y cópialo";
  }
  setTimeout(() => (boton.textContent = "Copiar"), 1800);
});

/* ---------- Al abrir ---------- */

/* Quien recibe el enlace por WhatsApp llega con el mensaje puesto y listo para leer. */
function abrirEnlace() {
  const mensaje = mensajeDelEnlace(location.hash);
  if (!mensaje) return;
  document.querySelector('input[value="desencriptar"]').checked = true;
  entrada.value = mensaje;
  actualizar();
}

window.addEventListener("hashchange", abrirEnlace);
mostrarClave();
actualizar();
abrirEnlace();
