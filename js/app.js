/* ============================================================
   PERSOANA 1 · Sesiunea 23 și 24: app.js

   Ascultă formularul și lista de orașe recente.
   La pornire caută ultimul oraș salvat, sau Cluj-Napoca.
   ============================================================ */

document.querySelector("#formular-oras").addEventListener("submit", function (event) {
  event.preventDefault();

  const text = document.querySelector("#camp-oras").value.trim();
  const mesaj = valideazaOras(text);

  if (mesaj !== "") {
    arataEroare(mesaj);
    return;
  }

  arataEroare("");
  cautaVremea(text);
});

document.querySelector("#recente").addEventListener("click", function (event) {
  const buton = event.target.closest("button");
  if (!buton || !buton.dataset.oras) return;

  document.querySelector("#camp-oras").value = buton.dataset.oras;
  arataEroare("");
  cautaVremea(buton.dataset.oras);
});

const orasePornire = citesteOraseRecente();
deseneazaRecente(orasePornire);
cautaVremea(orasePornire[0] || "Cluj-Napoca");
