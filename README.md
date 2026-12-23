# Phuket im Januar

Seite für Freunde mit Karte, Orten, Öffnungszeiten und Merkliste. Läuft über GitHub Pages, funktioniert nach dem ersten Öffnen auch ohne Empfang.

- `index.html` ist das fertige Ergebnis und eigenständig. Nicht von Hand ändern.
- Inhalte pflegen: `bau/build.js` (Orte und Termine), Aussehen: `bau/tpl.html`. Danach `node bau/build.js` ausführen.
- Aufgenommen werden nur Orte mit mindestens 4,4 Sternen und mehr als 50 Bewertungen bei Google.
- Die Seite ist öffentlich: keine Unterkünfte, Buchungen, Reisedaten oder Telefonnummern von Personen eintragen.
- Nach jeder Änderung `node bau/test.js .` ausführen und den Cache-Namen in `sw.js` hochzählen.

## Karte

Eigene Karte ohne Kartendienst: `bau/map.json` (Küste, Wald, Strände, Straßen, steckt in `index.html`), `karte/netz.js` (kleine Straßen, lädt beim Heranzoomen), `karte/relief.webp` und `ufer.webp` (Schattierung), `karte/sat.webp` und `karte/s*-*.webp` (Satellitenbild, lädt erst beim Umschalten).

Neu erzeugen, nur bei Bedarf: die Skripte in `bau/karte/` in einem leeren Arbeitsordner der Reihe nach ausführen (Python mit pyarrow, shapely, rasterio, scipy, pillow; Skript 1 je einmal mit segment, land, land_use, land_cover, water). Ergebnis: `karte.json` wird `bau/map.json`, `netz.js` und `karte/` kommen nach `karte/`.

Quellen: © OpenStreetMap-Mitwirkende und Overture Maps (Release 2026-12-16), enthält veränderte Copernicus-Sentinel-Daten (07.03.2023, 03.02.2024, 13.01.2026), Höhen aus Terrain Tiles von Mapzen (unter anderem SRTM).

## Fotos

Die Bilder in `fotos/` stammen von Wikimedia Commons, sind zugeschnitten und verkleinert. Fotografen, Lizenzen und Quellen stehen in `bau/fotos.json` und auf der Seite unter „Fotos und Lizenzen“. Bilder unter CC BY-SA bleiben auch in dieser Fassung unter derselben Lizenz.
