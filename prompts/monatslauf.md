# Monatslauf Anzeigen (am 1. jedes Monats)

Ziel: **eine** pausierte, freigabefertige Kampagne pro Monat, aufgebaut auf dem Reel, das organisch am besten lief.

## 1. Gewinner bestimmen
- Hol die Zahlen des Vormonats aus Metricool (brandId `7559109`): `getAnalyticsAvailableMetrics` für die Netzwerke facebook, instagram und linkedin mit dem Connector `reels` bzw. `posts`, danach `getAnalyticsDataByMetrics`. Trag Aufrufe, Interaktionen und Klicks pro Reel in `content/kennzahlen.md` ein. Die Spalte „Anfragen“ fragst du beim Nutzer ab.
- Fehlen Zahlen, nimm vorläufig das zuletzt veröffentlichte `nein-vs-ja`- oder `mythos`-Reel.

## 2. Varianten bauen (`content/anzeigen/JJJJ-MM/`)
- 3 Hook-Varianten des Gewinner-Reels als eigene JSON-Dateien. Alles bleibt gleich, nur die Hook-Szene ändert sich. So testen wir, welcher Einstieg trägt.
- `anzeigen.md` mit:
  - **Meta (Facebook/Instagram):** Primärtext ≤ 125 Zeichen, Überschrift ≤ 40 Zeichen, CTA „Mehr dazu“
  - Texte stellen den Gewinn für den Betrieb in den Vordergrund (siehe CLAUDE.md, Schwerpunkte), ohne Versprechen nach Regel 3
  - **LinkedIn:** Einleitungstext ≤ 150 Zeichen, Überschrift ≤ 70 Zeichen
  - **Ziel-URL** mit UTM: `https://www.its-datenschutz.de/?utm_source=<meta|linkedin>&utm_medium=paid&utm_campaign=<JJJJ-MM-kurztitel>#kontakt`
  - **Zielgruppe:** Oberfranken (Bayreuth, Bamberg, Hof, Kulmbach, Wunsiedel, Coburg, Forchheim, Kronach, Lichtenfels) plus Radius; LinkedIn nach Position (Geschäftsführung, Inhaber, Vorstand) und Unternehmensgröße 1–200
  - **Budgetvorschlag** im vom Nutzer festgelegten Rahmen, Laufzeit 14 Tage
- Kein Pixel, kein Retargeting, keine Lookalikes auf Basis von Websitebesuchern (siehe `CLAUDE.md` Regel 6).

## 3. Abgeben
- Varianten rendern und prüfen, Commit und Push
- Schicke 3 MP4s plus `anzeigen.md`
- Ist ein Anzeigen-Connector verbunden, legst du die Kampagne **pausiert** an. Aktivieren darf nur der Nutzer.

## 4. Monatsbericht (kurz, in der Antwort)
- Was lief, was nicht (aus `kennzahlen.md`)
- Eine Empfehlung für den nächsten Monat: Format, Thema oder Kanal
