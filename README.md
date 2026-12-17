# Vremea

Aplicație de vreme pentru un oraș: cardul de azi, prognoza pe 5 zile, filtru, temperaturi în °C sau °F și ultimele 5 orașe căutate. Datele vin de la Open-Meteo, fără cheie.

## Cum o pornești

Deschide `index.html` cu Live Server, sau în WAMP la `http://localhost/0-itschool/weather-app/`.

Scrie un oraș și apasă **Caută**. La încărcare se caută ultimul oraș salvat, sau Cluj-Napoca.

## Ce face fiecare parte

- Header, formular, validare, filtru de zile, orașe recente: `validare.js`, `filtrare.js`, `app.js`, `css/header.css`
- Căutarea pe server, cea mai caldă zi, salvarea orașelor: `api.js`, `cautare.js`, `gasire.js`, `stocare.js`, `css/azi.css`
- Carduri, stări, conversia °C / °F: `randare.js`, `stari.js`, `conversie.js`, `css/prognoza.css`
