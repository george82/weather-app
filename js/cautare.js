/* ============================================================
   PERSOANA 2 · Sesiunea 23: cautare.js

   De scris: async function cautaVremea(text)
   [ ] arată starea „Se încarcă…”
   [ ] într-un try: cautaOras(text)  ->  dacă e null, spune „Nu am găsit orașul” și oprește-te
   [ ] aduPrognoza(lat, lon)         ->  dacă e null, spune că serverul nu răspunde și oprește-te
   [ ] deseneazaAzi(...) și deseneazaZile(...)
   [ ] golește mesajul de stare
   [ ] într-un catch (greseala): „Nu merge conexiunea la internet.”
       și, tot acolo, console.error(greseala). Atenție: catch prinde și greșelile din codul
       vostru; fără linia asta nu mai apare nimic roșu în Console

   Sesiunea 24:
   [ ] două variabile la nivelul de sus, ultimulOras și ultimaPrognoza (inițial null);
       după ce cererile au mers, le pui pe cele noi, ca să le poată citi și ceilalți
   [ ] în loc de deseneazaAzi și deseneazaZile, cheamă arataInUnitate() (Persoana 3),
       apoi arataFiltru() (Persoana 1) și arataCeaMaiCalda() (tu)
   [ ] după ce a mers, salvează orașul (salveazaOras) și redesenează butoanele (deseneazaRecente)
   ============================================================ */

let latitude = 0;
let longitude = 0;

async function cautaVremea(oras) {
  console.log("Cautare vremea pentru oras: " + oras);
  let city =
    "https://geocoding-api.open-meteo.com/v1/search?name=" +
    oras +
    "&count=1&language=ro";

  fetch(city)
    .then(async (response) => await response.json())
    .then(async (data) => {
      latitude = data.results[0].latitude;
      longitude = data.results[0].longitude;
      let url =
        "https://api.open-meteo.com/v1/forecast?latitude=" +
        latitude +
        "&longitude=" +
        longitude +
        "&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=Europe%2FBerlin";

      fetch(url)
        .then(async (response) => await response.json())
        .then(async (data) => {
          console.log(data);
        });
    })
    .catch((error) => console.error("Error:", error));
}
