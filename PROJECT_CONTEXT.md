# Tesla Home — Projekti kontekst ja hetkeseis

## Ülevaade

**Tesla Home** on kergekaaluline staatiline veebirakendus (avaekraan / teenuste käivitaja), mis on loodud eelkõige **2023. aasta Tesla Model Y** 15-tollise rõhtpaigutusega puuteekraani brauseri jaoks. Rakendus pakub tumeda teemaga ja suurte puutealadega kiirlinke igapäevastele navigatsiooni-, laadimis- ja abiteenustele ning kuvab päises kohalikku 24-tunni kellaaega.

## Tehnoloogiad ja arhitektuur

- **Tehnoloogiad:** ainult puhas HTML, CSS ja vanilla JavaScript (ilma raamistike, Node.js-i, npm-i ja build-tööriistadeta).
- **Varad ja sõltuvused:** väliseid JavaScripti teeke, fonte, analüütikat, küpsiseid ega backend-teenuseid ei kasutata. Kõik ikoonid on kohalikud SVG-failid.
- **Majutus ja käivitamine:** ühildub otse GitHub Pages staatilise majutusega repositooriumi juurkataloogist. Lokaalseks testimiseks piisab `index.html` avamisest või lihtsast staatilisest serverist (nt `python3 -m http.server 8000`).

## Projekti struktuur

```text
index.html                         Avaleht (päis kellaga #clock ja teenuste konteiner #dashboard)
css/style.css                      Tume UI, 3-veeruline ruudustik, puutesõbralikud kaardid ja meediapäringud (900px, 520px)
js/app.js                          Teenuste konfiguratsioon (dashboardGroups), kaartide renderdamine ja 1s kella uuendamine
assets/icons/                      8 kohalikku SVG-ikooni (waze, google-maps, abrp, laadimiskaart, plugshare, elektrkell, yr, err)
docs/requirements.md               V1 toote-eesmärk, teenused ja piirangud
docs/architecture.md               Lihtne staatiline arhitektuuriskeem
README.md                          Projekti tutvustus ja käivitamisjuhised
AGENTS.md                          Üldised arendusreeglid repositooriumile
.agents/rules/                     Google Antigravity tööruumi reeglid (project-constraints.md, tesla-ui.md)
```

## Hetkel realiseeritud funktsionaalsus (V1)

`js/app.js` failis (`dashboardGroups`) on defineeritud 3 teenuserühma kokku 8 lingiga (avaneb samas brauseri vahekaardis):

1. **Navigation:** Waze (`waze.com/live-map/`), Google Maps (`google.com/maps/`), ABRP (`web.abetterrouteplanner.com/`)
2. **Charging:** Laadmiskaart (`laadimiskaart.ee/`), PlugShare (`plugshare.com/`), Elektrkell (`elektrikell.ee/`)
3. **Utility:** Yr (`yr.no/en`), ERR (`err.ee/`)

Lisaks on `css/style.css` ja `js/app.js` koodis tugi mitteaktiivsetele kaartidele (`service.disabled` / `.is-disabled`) ning `prefers-reduced-motion` eelistusele.

## Viimased Git-commit'id (`main`)

Repositooriumis on 4 commit'i (viimane `HEAD` on `c4a8ce0`):

- `c4a8ce0` *(2026-08-14)* — **Add Elektrkell charging link**: lisas `Elektrkell` kaardi faili `js/app.js` ja ikooni `assets/icons/elektrkell.svg`.
- `2eb85d4` *(2026-08-12)* — **Implement Tesla Home V1 dashboard**: lõi V1 töölaua (`index.html`, `css/style.css`, `js/app.js`), esimesed 7 SVG-ikooni ning uuendas `README.md` ja `docs/requirements.md`.
- `37ce227` *(2026-08-12)* — **Initial Tesla Home project structure**: lõi projekti algse kataloogistruktuuri, `AGENTS.md`, `docs/requirements.md` ja `docs/architecture.md`.
- `1493aa7` *(2026-08-12)* — **Initial commit**: algne `README.md`.

## Tähelepanekud hetkeseisu kohta

- Pärast commit'i `c4a8ce0` on **Elektrkell** lisatud koodi (`js/app.js`) ja ikoonidesse, kuid `README.md` ja `docs/requirements.md` kirjeldavad endiselt vaid algset 7 teenust.
- Teenuste kuvanimed `js/app.js` failis on kujul `"Laadmiskaart"` ja `"Elektrkell"` (samas kui URL-id ja ikooninimed on `laadimiskaart` ja `elektrkell`).
