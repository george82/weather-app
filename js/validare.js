/* ============================================================
   PERSOANA 1 · Sesiunea 23: validare.js

   De scris: valideazaOras(text)
   - primește ce a scris omul în câmpul de oraș
   - întoarce "" (șir gol) dacă textul e bun
   - întoarce mesajul de eroare dacă nu e bun

   Reguli de verificat, în ordine, fiecare cu mesajul ei clar:
   [ ] câmp gol (după ce scoți spațiile de la capete)
   [ ] mai puțin de 2 litere
   [ ] conține o cifră
       Ajutor: un for de la 0 la 9; la fiecare pas verifici cu includes dacă textul are cifra

   Test în Console (F12): valideazaOras("") și valideazaOras("Cluj")
   Fișa funcțiilor echipei: vezi GHID-SESIUNI.md
   ============================================================ */

document.getElementById("camp-oras").value = "";

function valideazaOras(text) {
  if (text.trim() === "") {
    document.getElementById("eroare-oras").textContent =
      "Câmpul este obligatoriu";
    console.log("Câmpul este obligatoriu");
    return "Câmpul este obligatoriu";
  }
  if (text.length < 2) {
    document.getElementById("eroare-oras").textContent =
      "Câmpul trebuie să conțină cel puțin 2 litere";
    console.log("Câmpul trebuie să conțină cel puțin 2 litere");
    return "Câmpul trebuie să conțină cel puțin 2 litere";
  }

  let containsNumber = false;

  for (let i = 0; i <= 9; i++) {
    if (text.includes(i.toString())) {
      containsNumber = true;
      break;
    }
  }

  if (containsNumber) {
    document.getElementById("eroare-oras").textContent =
      "Câmpul nu trebuie să conțină cifre";
    console.log("Câmpul nu trebuie să conțină cifre");
    return "Câmpul nu trebuie să conțină cifre";
  }

  document.getElementById("eroare-oras").textContent = "";
  console.log("Orasul este valid");
  return "";
}
