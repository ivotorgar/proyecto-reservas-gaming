function iniciarDelegacionCalendario(tabla, alSeleccionar, alEntrar, alSalir) {
tabla.addEventListener("click", function (evento) {
    const celda = evento.target.closest("td[data-fecha]");
    if (!celda) return;
    alSeleccionar(celda);
});

tabla.addEventListener("mouseover", function (evento) {
    const celda = evento.target.closest("td[data-fecha]");
    if (!celda) return;
    alEntrar(celda);
});

tabla.addEventListener("mouseout", function (evento) {
    const celda = evento.target.closest("td[data-fecha]");
    if (!celda) return;
    alSalir(celda);
});
}