/* ============================================================
   PERSOANA 2 · Sesiunea 23: api.js

   Adresele serverului și cum arată răspunsurile: vezi FISA-API.md

   De scris:
   [ ] cautaOras(nume)
         cere serverului de orașe coordonatele unui oraș
         întoarce { nume, tara, lat, lon }, sau null dacă orașul nu există
   [ ] aduPrognoza(lat, lon)
         cere serverului de vreme prognoza pentru acele coordonate
         întoarce { acum: { temp, cod }, zile: [{ data, max, min, cod }, ...] }, sau null
         ("daily" vine ca patru liste paralele; tu le pui într-un array de obiecte)
         temperaturile le rotunjești cu Math.round, ca să apară „3°”, nu „2.5°”

   Ajutor: o funcție mică, aduJson(adresa), care face fetch și întoarce null când raspuns.ok e false.

   Test în Console (F12): await cautaOras("Cluj")  și  await cautaOras("xqzxqz")
   ============================================================ */

async function aduJson(adresa) {
  const raspuns = await fetch(adresa);
  if (!raspuns.ok) return null;
  return raspuns.json();
}

async function cautaOras(nume) {
  const adresa =
    "https://geocoding-api.open-meteo.com/v1/search?name=" +
    encodeURIComponent(nume) +
    "&count=1&language=ro";
  const date = await aduJson(adresa);
  if (!date || !date.results) return null;

  const gasit = date.results[0];
  return {
    nume: gasit.name,
    tara: gasit.country,
    lat: gasit.latitude,
    lon: gasit.longitude,
  };
}

async function aduPrognoza(lat, lon) {
  const adresa =
    "https://api.open-meteo.com/v1/forecast?latitude=" +
    lat +
    "&longitude=" +
    lon +
    "&current=temperature_2m,weather_code" +
    "&daily=temperature_2m_max,temperature_2m_min,weather_code" +
    "&timezone=auto&forecast_days=6";
  const date = await aduJson(adresa);
  if (!date || !date.current || !date.daily) return null;

  const zile = [];
  for (let i = 0; i < date.daily.time.length; i++) {
    zile.push({
      data: date.daily.time[i],
      max: Math.round(date.daily.temperature_2m_max[i]),
      min: Math.round(date.daily.temperature_2m_min[i]),
      cod: date.daily.weather_code[i],
    });
  }

  return {
    acum: {
      temp: Math.round(date.current.temperature_2m),
      cod: date.current.weather_code,
    },
    zile: zile,
  };
}
