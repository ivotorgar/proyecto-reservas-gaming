const recursoActual = "PC-01";

const franjasDia = [
  "10:00-11:00",
  "11:00-12:00",
  "16:00-17:00",
  "17:00-18:00",
  "18:00-19:00",
  "19:00-20:00"
];

const diasBloqueados = [
  "2026-12-25",
  "2027-01-01",
  "2027-01-06",
  "2027-02-28"
];

const reservasPrueba = [
  { recurso: "PC-01", fecha: "2027-01-14", franja: "10:00-11:00", usuario: "alopez" },
  { recurso: "PC-01", fecha: "2027-01-14", franja: "11:00-12:00", usuario: "mgarcia" },
  { recurso: "PC-01", fecha: "2027-01-14", franja: "16:00-17:00", usuario: "jruiz" },
  { recurso: "PC-01", fecha: "2027-01-14", franja: "17:00-18:00", usuario: "cperez" },
  { recurso: "PC-01", fecha: "2027-01-14", franja: "18:00-19:00", usuario: "lserrano" },
  { recurso: "PC-01", fecha: "2027-01-14", franja: "19:00-20:00", usuario: "dnavarro" },

  // Días con reservas parciales
  { recurso: "PC-01", fecha: "2027-01-07", franja: "16:00-17:00", usuario: "mgarcia" },
  { recurso: "PC-01", fecha: "2027-01-12", franja: "10:00-11:00", usuario: "alopez" },
  { recurso: "PC-01", fecha: "2027-01-12", franja: "11:00-12:00", usuario: "jruiz" },
  { recurso: "PC-01", fecha: "2027-02-03", franja: "18:00-19:00", usuario: "cperez" },
  { recurso: "PC-01", fecha: "2028-02-10", franja: "17:00-18:00", usuario: "ptorres" }
];