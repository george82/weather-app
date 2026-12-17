/* ============================================================
   PERSOANA 2 · Sesiunea 23 și 24: cautare.js

   cautaVremea(text) leagă validarea de cereri și de desenare.
   ultimulOras și ultimaPrognoza se scriu doar aici; ceilalți le citesc.
   ============================================================ */

let ultimulOras = null;
let ultimaPrognoza = null;

async function cautaVremea(text) {
  arataEroare("");
  arataStare("Se încarcă…");

  try {
    const oras = await cautaOras(text);
    if (oras === null) {
      arataStare("Nu am găsit orașul.");
      return;
    }

    const prognoza = await aduPrognoza(oras.lat, oras.lon);
    if (prognoza === null) {
      arataStare("Serverul nu răspunde.");
      return;
    }

    ultimulOras = oras;
    ultimaPrognoza = prognoza;

    arataInUnitate();
    arataFiltru();
    arataCeaMaiCalda();
    salveazaOras(oras.nume);
    deseneazaRecente();
    arataStare("");
  } catch (greseala) {
    console.error(greseala);
    arataStare("Nu merge conexiunea la internet.");
  }
}
