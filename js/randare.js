/* ============================================================
   PERSOANA 3 · Sesiunea 23 și 24: randare.js

   COD_VREME, vremeDinCod, deseneazaAzi, deseneazaZile, deseneazaRecente.
   Iconițele sunt emoji, nu imagini.
   ============================================================ */

const COD_VREME = {
  0: { text: "Cer senin", icoana: "☀️" },
  1: { text: "Mai mult senin", icoana: "🌤️" },
  2: { text: "Parțial noros", icoana: "⛅" },
  3: { text: "Noros", icoana: "☁️" },
  45: { text: "Ceață", icoana: "🌫️" },
  48: { text: "Ceață", icoana: "🌫️" },
  51: { text: "Burniță", icoana: "🌦️" },
  53: { text: "Burniță", icoana: "🌦️" },
  55: { text: "Burniță", icoana: "🌦️" },
  56: { text: "Burniță înghețată", icoana: "🌧️" },
  57: { text: "Burniță înghețată", icoana: "🌧️" },
  61: { text: "Ploaie", icoana: "🌧️" },
  63: { text: "Ploaie", icoana: "🌧️" },
  65: { text: "Ploaie puternică", icoana: "🌧️" },
  66: { text: "Ploaie înghețată", icoana: "🌧️" },
  67: { text: "Ploaie înghețată", icoana: "🌧️" },
  71: { text: "Ninsoare", icoana: "🌨️" },
  73: { text: "Ninsoare", icoana: "🌨️" },
  75: { text: "Ninsoare puternică", icoana: "❄️" },
  77: { text: "Ninsoare măruntă", icoana: "🌨️" },
  80: { text: "Averse", icoana: "🌦️" },
  81: { text: "Averse", icoana: "🌦️" },
  82: { text: "Averse puternice", icoana: "⛈️" },
  85: { text: "Averse de ninsoare", icoana: "🌨️" },
  86: { text: "Averse de ninsoare", icoana: "🌨️" },
  95: { text: "Furtună", icoana: "⛈️" },
  97: { text: "Furtună", icoana: "⛈️" },
  96: { text: "Furtună cu grindină", icoana: "⛈️" },
  99: { text: "Furtună cu grindină", icoana: "⛈️" },
};

function vremeDinCod(cod) {
  return COD_VREME[cod] ?? { text: "Necunoscut", icoana: "❓" };
}

function dataDinText(dataIso) {
  return new Date(dataIso + "T12:00:00");
}

function dataLunga(dataIso) {
  return dataDinText(dataIso).toLocaleDateString("ro-RO", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function numeZi(dataIso) {
  return dataDinText(dataIso)
    .toLocaleDateString("ro-RO", { weekday: "short" })
    .replace(".", "")
    .toLowerCase();
}

function deseneazaAzi(oras, prognoza) {
  const vreme = vremeDinCod(prognoza.acum.cod);
  const azi = prognoza.zile[0];

  document.querySelector("#azi-oras").textContent = oras.nume;
  document.querySelector("#azi-data").textContent = dataLunga(azi.data);
  document.querySelector("#azi-icoana").textContent = vreme.icoana;
  document.querySelector("#azi-temp").textContent = prognoza.acum.temp + "°";
  document.querySelector("#azi-descriere").textContent = vreme.text;
  document.querySelector("#azi-min").textContent = azi.min + "°";
  document.querySelector("#azi-max").textContent = azi.max + "°";
}

function deseneazaZile(zile) {
  const container = document.querySelector("#zile");
  container.textContent = "";

  zile.slice(1).forEach((zi) => {
    const card = document.createElement("div");
    card.className = "zi";

    const nume = document.createElement("p");
    nume.className = "zi-nume";
    nume.textContent = numeZi(zi.data);

    const icoana = document.createElement("p");
    icoana.className = "zi-icoana";
    icoana.textContent = vremeDinCod(zi.cod).icoana;

    const temp = document.createElement("p");
    temp.className = "zi-temp";

    const maxim = document.createElement("span");
    maxim.className = "maxim";
    maxim.textContent = zi.max + "°";

    const minim = document.createElement("span");
    minim.className = "minim";
    minim.textContent = zi.min + "°";

    temp.append(maxim, minim);
    card.append(nume, icoana, temp);
    container.append(card);
  });
}

function deseneazaRecente(orase) {
  const lista = orase ?? citesteOraseRecente();
  const container = document.querySelector("#recente");
  container.textContent = "";

  lista.forEach((nume) => {
    const buton = document.createElement("button");
    buton.type = "button";
    buton.className = "recent";
    buton.dataset.oras = nume;
    buton.textContent = nume;
    container.append(buton);
  });
}
