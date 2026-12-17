/* ============================================================
   PERSOANA 1 · Sesiunea 24: filtrare.js

   filtreazaZile întoarce un array nou și nu schimbă array-ul primit.
   arataFiltru scrie numele zilelor în #rezultat-filtru.
   ============================================================ */

const CODURI_PLOAIE = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82];

function filtreazaZile(zile, tip) {
  if (tip === "toate") {
    return zile.slice();
  }

  if (tip === "ploaie") {
    return zile.filter((zi) => CODURI_PLOAIE.includes(zi.cod));
  }

  if (tip === "calde") {
    return zile.filter((zi) => zi.max >= 10);
  }

  return [];
}

function arataFiltru() {
  const rezultat = document.querySelector("#rezultat-filtru");
  if (!ultimaPrognoza) {
    rezultat.textContent = "";
    return;
  }

  const tip = document.querySelector("#filtru-zile").value;
  const gasite = filtreazaZile(ultimaPrognoza.zile.slice(1), tip);

  if (gasite.length === 0) {
    rezultat.textContent = "Nicio zi.";
    return;
  }

  rezultat.textContent = gasite.map((zi) => numeZi(zi.data)).join(", ");
}

document.querySelector("#filtru-zile").addEventListener("change", arataFiltru);
