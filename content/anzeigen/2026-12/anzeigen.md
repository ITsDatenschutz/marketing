# Anzeigen Dezember 2026 – „Zugriffsrechte aufräumen“

Status: **entwurf** (Monatslauf 2026-12-01). Nicht angelegt, nicht aktiv: Es ist kein Anzeigen-Connector verbunden. Anlegen und Aktivieren macht nur der Nutzer.
Kampagne: `2026-12-zugriffsrechte` · Laufzeit-Vorschlag: 14 Tage, Mo 07.12. – So 20.12.2026 (vor der Feiertagspause; zwischen den Jahren ist mit weniger Reichweite und Anfragen zu rechnen [Vermutung])

## Warum dieses Reel?
Basis: organische Zahlen November (`content/kennzahlen.md`, Metricool, Abruf 01.12.2026).
- **Zugriffsrechte (17.11.)** hatte die meisten Aufrufe des Monats: IG 260 (Reichweite 236), FB 31, zusammen 291. Kein anderes Reel aus dem Redaktionsplan kam über 260. [Sicher]
- Schwachstelle ist der Einstieg: Reel-View-Rate nur 19,9 %, also sind rund 80 % in den ersten 3 Sekunden weitergewischt. Genau das testen die Hook-Varianten. [Sicher: Zahl; Wahrscheinlich: Deutung]
- Thema ohne Rechtsaussage über Pflichten, Fristen oder Bußgelder, nicht saisonal, nicht vom Digital-Omnibus betroffen. Taugt deshalb für bezahlte Reichweite.
- Verworfen als Basis: **Datenpanne (20.11.)**, zweitbestes Reel (IG 155 + FB 99), aber die 72-h-Frist könnte sich mit dem Digital-Omnibus ändern (96 h im Gespräch). **Feier-Fotos (13.11.)** hatte die beste View-Rate (37 %), ist aber saisonal und enthält eine Rechtsaussage (Einwilligung). [Wahrscheinlich]
- Vorbehalt: Die Abstände sind klein (Stichprobe von 100–260 Aufrufen pro Reel). Der Gewinner ist eine Tendenz, kein belastbares Ergebnis. [Sicher]

## Varianten (nur die Hook-Szene unterscheidet sich)
| Variante | Datei | Einstieg | Länge | utm_content |
|---|---|---|---|---|
| A (Kontrolle) | `zugriffsrechte-hook-a.json` | „Wer hat eigentlich Zugriff?“ – „Der Azubi von 2019? Immer noch.“ (wie organisch) | 23,6 s | `hook-a` |
| B | `zugriffsrechte-hook-b.json` | „Kurze Frage an Sie:“ – „Wer kommt noch an Ihre Daten?“ – „Sind Sie sicher?“ | 24,6 s | `hook-b` |
| C | `zugriffsrechte-hook-c.json` | „Betrieb in Oberfranken?“ – „Ex-Kollege liest noch mit.“ – „Keiner merkt es.“ | 23,6 s | `hook-c` |

Videos liegen nicht im Repository (per Datei verschickt).

## Meta (Facebook/Instagram)
- **Primärtext** (≤ 125 Zeichen):
  `Hat der Ex-Kollege noch Zugriff? So räumen Sie Zugänge in 3 Schritten auf. Für Betriebe und Vereine in Oberfranken.`
- **Überschrift** (≤ 40 Zeichen): `Zugriffsrechte in 3 Schritten aufräumen`
- **CTA:** Mehr dazu
- **Ziel-URL** (je Variante `utm_content` anpassen):
  `https://www.its-datenschutz.de/?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-zugriffsrechte&utm_content=hook-a#kontakt`
- **Kampagnenziel:** Traffic (Link-Klicks). Keine Optimierung auf Conversions oder Landingpage-Aufrufe (kein Pixel).
- Platzierungen: Facebook- und Instagram-Reels, Feed. Advantage+-Zielgruppe **aus**.

## LinkedIn
- **Einleitungstext** (≤ 150 Zeichen):
  `Wer hat bei Ihnen noch Zugriff? Ex-Kollegen, alte Freigabelinks, Sammel-Logins: So räumen Sie in 3 Schritten auf. Ihr Partner aus Oberfranken.`
- **Überschrift** (≤ 70 Zeichen): `Zugriffsrechte aufräumen – IT-Sicherheit, die hilft statt bremst`
- **Ziel-URL:**
  `https://www.its-datenschutz.de/?utm_source=linkedin&utm_medium=paid&utm_campaign=2026-12-zugriffsrechte&utm_content=hook-a#kontakt`
- Voraussetzung: LinkedIn-Unternehmensseite + Campaign Manager. LinkedIn ist in Metricool weiterhin nicht verbunden (keine Daten im November). Bis dahin nur Meta.

## Zielgruppe
- **Region:** Bayreuth, Bamberg, Hof, Kulmbach, Wunsiedel, Coburg, Forchheim, Kronach, Lichtenfels, jeweils + 25 km Radius
- **Meta:** Alter 28–65+, keine Interessen-Eingrenzung (Region trägt), Sprache Deutsch
- **LinkedIn:** Senioritätsstufen „Owner“, „CXO“, „Partner“ (Inhaber, Geschäftsführung, Vorstand); Unternehmensgröße 1–200
- **Ausgeschlossen (CLAUDE.md Regel 6):** kein Meta-Pixel, kein LinkedIn Insight Tag, kein Retargeting, keine Custom Audiences, keine Lookalikes auf Basis von Websitebesuchern oder Kundenlisten

## Budgetvorschlag (Rahmen weiter offen, Konzept: 300–500 €/Monat Test)
| Kanal | Budget 14 Tage | pro Tag | Anmerkung |
|---|---|---|---|
| Meta | 200 € | ca. 14,30 € | 3 Varianten in einer Anzeigengruppe; nach 5 Tagen schwächste Variante pausieren |
| LinkedIn | – | – | erst, wenn die Unternehmensseite steht (dann 140 €, 10 €/Tag, Variante mit der besten Meta-Klickrate) |
| **Gesamt** | **200 €** | | Ob die November-Kampagne lief, ist in Metricool nicht zu sehen (keine Meta-Ads-Daten). Vor einer Erhöhung erst Ergebnis November abwarten. |

## Messung
Nur über UTM (`utm_campaign=2026-12-zugriffsrechte`, `utm_content=hook-…`) und Kontaktanfragen. Zusätzlich in Meta: Hook-Rate (3-Sekunden-Aufrufe / Impressionen) je Variante vergleichen, das ist der eigentliche Testwert. Ergebnis trägt der Monatslauf Januar in `content/kennzahlen.md` ein.

## Faktencheck
Keine Rechtsaussagen über Pflichten, Fristen oder Bußgelder in Video und Texten; Praxisempfehlungen wie im organischen Reel (BSI IT-Grundschutz ORP.4, Art. 32 DSGVO, siehe `content/captions/2026-11-17-it-sicherheit-zugriffsrechte.md`). Keine verbotenen Versprechen (geprüft gegen CLAUDE.md Regel 3). Hook C nennt Oberfranken nur als Region, keine Kundendaten (Regel 5). | geprüft am 2026-12-01
