/* ============================================================
   PERSOANA 3 · Sesiunea 24: conversie.js

   celsiusInFahrenheit, inFahrenheit, arataInUnitate.
   unitate este "C" sau "F".
   ============================================================ */

let unitate = "C";

function celsiusInFahrenheit(grade) {
  return Math.round((grade * 9) / 5 + 32);
}

function inFahrenheit(zile) {
  return zile.map((zi) => ({
    data: zi.data,
    max: celsiusInFahrenheit(zi.max),
    min: celsiusInFahrenheit(zi.min),
    cod: zi.cod,
  }));
}

function arataInUnitate() {
  if (!ultimulOras || !ultimaPrognoza) return;

  if (unitate === "F") {
    deseneazaAzi(ultimulOras, {
      acum: {
        temp: celsiusInFahrenheit(ultimaPrognoza.acum.temp),
        cod: ultimaPrognoza.acum.cod,
      },
      zile: inFahrenheit(ultimaPrognoza.zile),
    });
    deseneazaZile(inFahrenheit(ultimaPrognoza.zile));
    return;
  }

  deseneazaAzi(ultimulOras, ultimaPrognoza);
  deseneazaZile(ultimaPrognoza.zile);
}

document.querySelector("#unitate").addEventListener("click", function () {
  unitate = unitate === "C" ? "F" : "C";
  document.querySelector("#unitate").textContent = unitate === "C" ? "°F" : "°C";
  arataInUnitate();
  arataCeaMaiCalda();
});
