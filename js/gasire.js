/* ============================================================
   PERSOANA 2 · Sesiunea 24: gasire.js

   ziCeaMaiCalda, arataCeaMaiCalda, cautaInRecente.
   ============================================================ */

function ziCeaMaiCalda(zile) {
  let ceaMaiBuna = zile[0];

  zile.forEach((zi) => {
    if (zi.max > ceaMaiBuna.max) {
      ceaMaiBuna = zi;
    }
  });

  return ceaMaiBuna;
}

function arataCeaMaiCalda() {
  if (!ultimaPrognoza) return;

  const zi = ziCeaMaiCalda(ultimaPrognoza.zile);
  const inFahrenheitAcum = unitate === "F";
  const grade = inFahrenheitAcum ? celsiusInFahrenheit(zi.max) : zi.max;
  const simbol = inFahrenheitAcum ? "°F" : "°C";

  document.querySelector("#cea-mai-calda").textContent =
    "Cea mai caldă zi: " + numeZi(zi.data) + ", " + grade + simbol;
}

function cautaInRecente(text) {
  const cautat = text.trim().toLowerCase();
  return citesteOraseRecente().filter((oras) =>
    oras.toLowerCase().includes(cautat),
  );
}

document.querySelector("#camp-oras").addEventListener("input", function (event) {
  deseneazaRecente(cautaInRecente(event.target.value));
});
