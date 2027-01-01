# AchterhAAl

Open `index.html` in de hoofdmap. Zolang er één spel is, opent de eerste zaak direct. Bij het tweede spel wordt deze pagina het keuzemenu. De directe links naar de spellen blijven gelijk.

## Spellen

- [01 · De verdwenen server](spellen/01-de-verdwenen-server/index.html) — hoofdstuk 1 (detectivebureau) en hoofdstuk 2 (stadsplein)

## Een spel toevoegen

1. Maak onder `spellen/` een map met een vast nummer en een korte titel in kleine letters, bijvoorbeeld `02-titel-van-de-zaak/`. Gebruik koppeltekens in plaats van spaties. Houd alle hoofdstukken van dezelfde zaak bij elkaar.
2. Geef het spel een eigen `index.html`, `css/spel.css`, `js/spel.js` en `afbeeldingen/`. Voeg `audio/` of `data/` toe zodra die bestanden nodig zijn. Gebruik relatieve paden. Vanuit CSS begint het pad naar een afbeelding met `../afbeeldingen/`.
3. Gebruik per spel een unieke sleutel voor de voortgang, bijvoorbeeld `achterhaal.zaak02.v1`. Zaak 01 behoudt `achterhaal.kantoor.v1` voor bestaande spelers.
4. Link vanuit het keuzemenu naar de nieuwe indexpagina en voeg de zaak hierboven toe. Gebruik voor de terugweg vanuit het spel `../../index.html` zodra het keuzemenu bestaat.
5. Test de directe link en de route via de hoofdpagina. Controleer of de voortgang van beide spellen apart wordt bewaard.

Bestanden die meerdere spellen gebruiken krijgen een plek in `gedeeld/` naast `spellen/` zodra ze nodig zijn. De centrale spraakmodule blijft op de bestaande sprAAk-site.

## Overstappen vanaf versie 1

Plaats de inhoud van de zip in de hoofdmap van de repository en vervang de oude indexpagina. Na controle kan de oude `bureau.png` uit de hoofdmap weg. De afbeelding staat nu in de spelmap.
