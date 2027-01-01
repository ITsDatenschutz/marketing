# Anzeigen Januar 2027 – „Passwort-Manager statt Klebezettel“

Status: **entwurf** (Monatslauf 2027-01-01). Nicht angelegt, nicht aktiv: Es ist kein Anzeigen-Connector verbunden. Anlegen und Aktivieren macht nur der Nutzer.
Kampagne: `2027-01-passwort-manager` · Laufzeit-Vorschlag: 14 Tage, Mo 11.01. – So 24.01.2027 (nach den Feiertagen, „guter Vorsatz fürs neue Jahr“ passt noch [Vermutung])

## Warum dieses Reel?
Basis: organische Zahlen Dezember (`content/kennzahlen.md`, Metricool, Abruf 01.01.2027).
- **Passwort-Manager (18.12.)** ist das stärkste Reel aus dem Redaktionsplan, das für Anzeigen taugt: IG 124 Aufrufe (Reichweite 115) + FB 69 = 193. [Sicher]
- Vor ihm lagen nur Reels, die für Anzeigen ausscheiden [Wahrscheinlich]:
  - **„Gratis-WLAN auf dem Weihnachtsmarkt“ (09.12.)**, 378 Aufrufe (IG 137, FB 241), und **„Gewinnspiel zu Weihnachten“ (06.12.)**, 245 Aufrufe: beide nicht aus dem Redaktionsplan, keine Reel-JSON im Repository, saisonal vorbei.
  - **Rechnung per Mail (05.12.)**, 228 Aufrufe (IG 206): Urteil nicht rechtskräftig, Haftungsaussage. Für bezahlte Reichweite zu riskant.
  - **Laptop gestohlen (22.12.)**, 175: enthält die 72-h-Frist, die der Digital-Omnibus ändern könnte.
- Schwachstelle ist der Einstieg: IG-Reel-View-Rate nur 12,9 % (Dezember-Schnitt ca. 27 %), also sind fast 9 von 10 in den ersten 3 Sekunden weitergewischt. Genau das testen die Hook-Varianten. [Sicher: Zahl; Wahrscheinlich: Deutung]
- Thema ohne Rechtsaussage über Pflichten, Fristen oder Bußgelder, nicht saisonal, nicht vom Digital-Omnibus betroffen.
- Vorbehalt: Stichprobe von wenigen hundert Aufrufen; der Gewinner ist eine Tendenz, kein belastbares Ergebnis. [Sicher]

## Varianten (nur die Hook-Szene unterscheidet sich)
| Variante | Datei | Einstieg | Länge | utm_content |
|---|---|---|---|---|
| A (Kontrolle) | `passwort-manager-hook-a.json` | „Hand aufs Herz:“ – „Die Passwörter kleben am Monitor.“ (wie organisch) | 21,4 s | `hook-a` |
| B | `passwort-manager-hook-b.json` | „Kennen Sie das?“ – „Wie war das Passwort nochmal?“ – „Jeden Montag.“ (Alltagsfrust statt Ertappt-Gefühl) | 22,0 s | `hook-b` |
| C | `passwort-manager-hook-c.json` | „Betrieb in Oberfranken?“ – „Passwort: Firma2027!“ – „Wirklich?“ (regional + Jahreswechsel) | 20,8 s | `hook-c` |

Videos liegen nicht im Repository (per Datei verschickt).

## Meta (Facebook/Instagram)
- **Primärtext** (108/125 Zeichen):
  `Weniger Passwort-Suche im Team, besser geschützte Konten: So gelingt der Umstieg auf einen Passwort-Manager.`
- **Überschrift** (34/40 Zeichen): `Passwort-Manager statt Klebezettel`
- **CTA:** Mehr dazu
- **Ziel-URL** (je Variante `utm_content` anpassen):
  `https://www.its-datenschutz.de/?utm_source=meta&utm_medium=paid&utm_campaign=2027-01-passwort-manager&utm_content=hook-a#kontakt`
- **Kampagnenziel:** Traffic (Link-Klicks). Keine Optimierung auf Conversions oder Landingpage-Aufrufe (kein Pixel).
- Platzierungen: Facebook- und Instagram-Reels, Feed. Advantage+-Zielgruppe **aus**.

## LinkedIn
- **Einleitungstext** (133/150 Zeichen):
  `Zettel am Monitor, überall dasselbe Passwort, Excel-Liste? Ein Passwort-Manager bringt Ordnung ins Team. Ihr Partner aus Oberfranken.`
- **Überschrift** (54/70 Zeichen): `Passwort-Manager: mehr Ordnung, weniger Suchen im Team`
- **Ziel-URL:**
  `https://www.its-datenschutz.de/?utm_source=linkedin&utm_medium=paid&utm_campaign=2027-01-passwort-manager&utm_content=hook-a#kontakt`
- LinkedIn ist seit Dezember in Metricool verbunden (organische Posts 05.12., 25.12., 29.12.). Für Anzeigen braucht es zusätzlich den LinkedIn Campaign Manager; ob der eingerichtet ist, ist offen.

## Zielgruppe
- **Region:** Bayreuth, Bamberg, Hof, Kulmbach, Wunsiedel, Coburg, Forchheim, Kronach, Lichtenfels, jeweils + 25 km Radius
- **Meta:** Alter 28–65+, keine Interessen-Eingrenzung (Region trägt), Sprache Deutsch
- **LinkedIn:** Senioritätsstufen „Owner“, „CXO“, „Partner“ (Inhaber, Geschäftsführung, Vorstand); Unternehmensgröße 1–200
- **Ausgeschlossen (CLAUDE.md Regel 6):** kein Meta-Pixel, kein LinkedIn Insight Tag, kein Retargeting, keine Custom Audiences, keine Lookalikes auf Basis von Websitebesuchern oder Kundenlisten

## Budgetvorschlag (Rahmen weiter offen, Konzept: 300–500 €/Monat Test)
| Kanal | Budget 14 Tage | pro Tag | Anmerkung |
|---|---|---|---|
| Meta | 200 € | ca. 14,30 € | 3 Varianten in einer Anzeigengruppe; nach 5 Tagen schwächste Variante pausieren |
| LinkedIn | 140 € (optional) | 10 € | nur, wenn Campaign Manager steht; Variante mit der besten Meta-Hook-Rate |
| **Gesamt** | **200–340 €** | | In Metricool sind für Nov./Dez. keine Meta-Ads-Kampagnen zu sehen. Vor einer Erhöhung erst einmal eine Kampagne wirklich laufen lassen und auswerten. |

## Messung
Nur über UTM (`utm_campaign=2027-01-passwort-manager`, `utm_content=hook-…`) und Kontaktanfragen. In Meta zusätzlich Hook-Rate (3-Sekunden-Aufrufe / Impressionen) je Variante vergleichen, das ist der eigentliche Testwert. Ergebnis trägt der Monatslauf Februar in `content/kennzahlen.md` ein.

## Faktencheck
Keine Rechtsaussagen über Pflichten, Fristen oder Bußgelder in Video und Texten; Praxisempfehlungen wie im organischen Reel (BSI „Passwort-Manager“, Verbraucherzentrale „Sind Passwort-Manager sinnvoll?“, siehe `content/captions/2026-12-18-it-sicherheit-passwort-manager.md`). Gewinn für den Betrieb („weniger Passwort-Suche“, „Ordnung“) gezeigt, nicht versprochen; keine verbotenen Versprechen (CLAUDE.md Regel 3). „Firma2027!“ in Hook C ist ein erfundenes Beispiel, keine Kundendaten (Regel 5). Kein Produkt genannt. | geprüft am 2027-01-01
