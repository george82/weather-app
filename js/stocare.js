/* ============================================================
   PERSOANA 2 · Sesiunea 24: stocare.js

   Lista de orașe recente stă în localStorage, maximum 5, fără dubluri.
   ============================================================ */

function citesteOraseRecente() {
  const text = localStorage.getItem("orase-recente");
  if (!text) return [];

  const lista = JSON.parse(text);
  if (!Array.isArray(lista)) return [];

  return lista.filter((oras) => typeof oras === "string" && oras !== "");
}

function salveazaOras(nume) {
  const orase = citesteOraseRecente().filter((oras) => oras !== nume);
  orase.unshift(nume);
  localStorage.setItem("orase-recente", JSON.stringify(orase.slice(0, 5)));
}
