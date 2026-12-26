const meses = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
];
const diasSemana = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

const hoy = new Date();
const anioHoy = hoy.getFullYear();
const mesHoy = hoy.getMonth();
const diaHoy = hoy.getDate();

let anioActual = anioHoy;
let mesActual = mesHoy;
let fechaElegida = "";

const tabla = document.getElementById("tabla-calendario");
const selectMes = document.getElementById("cal-mes");
const selectAnio = document.getElementById("cal-anio");
const btnPrev = document.getElementById("cal-prev");
const btnNext = document.getElementById("cal-next");
const aviso = document.getElementById("cal-mensaje");
const inputFecha = document.getElementById("reserva-fecha");
const selectFranja = document.getElementById("reserva-franja");
const listaFranjas = document.getElementById("reservas-dia");

function isoFecha(anio, mes, dia) {
  return (
    anio +
    "-" +
    String(mes + 1).padStart(2, "0") +
    "-" +
    String(dia).padStart(2, "0")
  );
}

function cargarSelectores() {
  for (let i = 0; i < meses.length; i++) {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = meses[i];
    selectMes.appendChild(opt);
  }

  for (let a = anioHoy - 1; a <= anioHoy + 3; a++) {
    const opt = document.createElement("option");
    opt.value = a;
    opt.textContent = a;
    selectAnio.appendChild(opt);
  }
}

function estadoDia(anio, mes, dia) {
  const fecha = isoFecha(anio, mes, dia);
  const hoyTexto = isoFecha(anioHoy, mesHoy, diaHoy);
  const diaSem = new Date(anio, mes, dia).getDay();

  let ocupadas = 0;
  for (let i = 0; i < reservasPrueba.length; i++) {
    if (reservasPrueba[i].recurso === recursoActual && reservasPrueba[i].fecha === fecha) {
      ocupadas++;
    }
  }

  if (fecha < hoyTexto || diasBloqueados.includes(fecha) || diaSem === 0 || diaSem === 6) {
    return { clase: "dia-no-disponible", texto: "No disp.", reservable: false };
  }
  if (ocupadas >= franjasDia.length) {
    return { clase: "dia-completo", texto: "Completo", reservable: false };
  }
  return { clase: "dia-libre", texto: "Libre", reservable: true };
}

function dibujarCalendario() {
  selectMes.value = mesActual;
  selectAnio.value = anioActual;
  tabla.innerHTML = "";

  const ultimoDia = new Date(anioActual, mesActual + 1, 0).getDate();
  const inicioSemana = (new Date(anioActual, mesActual, 1).getDay() + 6) % 7;

  const filaMes = document.createElement("tr");
  const thMes = document.createElement("th");
  thMes.colSpan = 7;
  thMes.className = "cal-titulo";
  thMes.textContent = meses[mesActual] + " " + anioActual;
  filaMes.appendChild(thMes);
  tabla.appendChild(filaMes);

  const filaSem = document.createElement("tr");
  for (let i = 0; i < diasSemana.length; i++) {
    const th = document.createElement("th");
    th.className = "cal-semana";
    th.textContent = diasSemana[i];
    filaSem.appendChild(th);
  }
  tabla.appendChild(filaSem);

  let dia = 1;
  for (let f = 0; f < 6; f++) {
    if (dia > ultimoDia) break;
    const tr = document.createElement("tr");

    for (let c = 0; c < 7; c++) {
      const td = document.createElement("td");
      const celdaIndex = f * 7 + c;

      if (celdaIndex < inicioSemana || dia > ultimoDia) {
        td.className = "cal-dia dia-fuera";
      } else {
        const fecha = isoFecha(anioActual, mesActual, dia);
        const info = estadoDia(anioActual, mesActual, dia);

        td.className = "cal-dia " + info.clase;
        td.dataset.fecha = fecha;
        td.dataset.reservable = info.reservable ? "1" : "0";

        if (anioActual === anioHoy && mesActual === mesHoy && dia === diaHoy) {
          td.classList.add("dia-hoy");
        }
        if (fecha === fechaElegida) {
          td.classList.add("dia-seleccionado");
        }

        td.innerHTML =
          '<span class="cal-num">' + dia + "</span>" +
          '<span class="cal-marca">' + info.texto + "</span>";
        dia++;
      }
      tr.appendChild(td);
    }
    tabla.appendChild(tr);
  }
}

function pintarFranjas(fecha) {
  const ocupadas = [];
  for (let i = 0; i < reservasPrueba.length; i++) {
    if (reservasPrueba[i].recurso === recursoActual && reservasPrueba[i].fecha === fecha) {
      ocupadas.push(reservasPrueba[i].franja);
    }
  }

  selectFranja.innerHTML = "";
  listaFranjas.innerHTML = "";

  for (let i = 0; i < franjasDia.length; i++) {
    const franja = franjasDia[i];
    const estaOcupada = ocupadas.includes(franja);

    const opt = document.createElement("option");
    opt.value = franja;
    opt.textContent = estaOcupada ? franja + " (Ocupada)" : franja;
    opt.disabled = estaOcupada;
    selectFranja.appendChild(opt);

    const li = document.createElement("li");
    li.className = "list-group-item small";
    li.textContent = franja + (estaOcupada ? " - Ocupada" : " - Libre");
    listaFranjas.appendChild(li);
  }
}

function alSeleccionar(celda) {
  const fecha = celda.dataset.fecha;

  if (celda.dataset.reservable !== "1") {
    aviso.className = "alert alert-warning py-2 small";
    aviso.textContent = "El día " + fecha + " no se puede reservar.";
    return;
  }

  const anterior = tabla.querySelector(".dia-seleccionado");
  if (anterior) anterior.classList.remove("dia-seleccionado");

  celda.classList.remove("dia-hover");
  celda.classList.add("dia-seleccionado");
  fechaElegida = fecha;
  inputFecha.value = fecha;

  const [a, m, d] = fecha.split("-");
  const textoFecha = d + " de " + meses[Number(m) - 1] + " de " + a;
  console.log("Día seleccionado: " + textoFecha);

  aviso.className = "alert alert-info py-2 small";
  aviso.textContent = "Día seleccionado: " + textoFecha;
  pintarFranjas(fecha);
}

function alEntrar(celda) {
  if (celda.dataset.reservable === "1" && !celda.classList.contains("dia-seleccionado")) {
    celda.classList.add("dia-hover");
  }
}

function alSalir(celda) {
  celda.classList.remove("dia-hover");
}

function moverMes(delta) {
  const d = new Date(anioActual, mesActual + delta, 1);
  anioActual = d.getFullYear();
  mesActual = d.getMonth();
  dibujarCalendario();
}

cargarSelectores();
dibujarCalendario();

btnPrev.addEventListener("click", function () { moverMes(-1); });
btnNext.addEventListener("click", function () { moverMes(1); });
selectMes.addEventListener("change", function () {
  mesActual = Number(selectMes.value);
  dibujarCalendario();
});
selectAnio.addEventListener("change", function () {
  anioActual = Number(selectAnio.value);
  dibujarCalendario();
});

iniciarDelegacionCalendario(tabla, alSeleccionar, alEntrar, alSalir);