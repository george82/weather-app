/* ============================================================
   PERSOANA 1 · Sesiunea 23: validare.js

   valideazaOras(text) întoarce "" dacă textul e bun,
   sau mesajul de eroare. Nu scrie în pagină: asta o face arataEroare.
   ============================================================ */

function valideazaOras(text) {
  const curat = text.trim();

  if (curat === "") {
    return "Câmpul este obligatoriu.";
  }

  if (curat.length < 2) {
    return "Scrie cel puțin 2 litere.";
  }

  for (let i = 0; i <= 9; i++) {
    if (curat.includes(String(i))) {
      return "Orașul nu poate conține cifre.";
    }
  }

  return "";
}
