# Wochenlauf (jeden Montag früh)

Ziel: Bis Montagmorgen liegen **freigabefertige Reel-Entwürfe** für die kommenden Termine (Dienstag und Freitag) beim Nutzer, die ihn höchstens 15 Minuten kosten.

## 1. Lage prüfen
- Lies `CLAUDE.md`, `content/redaktionsplan.md` und `content/themen-backlog.md`.
- Gibt es freigegebene Reels aus der Vorwoche, die noch nicht `geplant` sind? Dann erinnere den Nutzer am Ende daran.
- Welches Format lief zuletzt? Wähle Formate, die nicht direkt wiederholen (Dienstag und Freitag zählen als zwei Termine).
- **Schwerpunkte (CLAUDE.md):** Dienstag = `it-sicherheit`. Freitag rotiert, etwa jeder zweite Freitag = `gewinn`. Bereits freigegebene oder geplante Reels werden dafür nicht umgebaut.

## 2. Themen finden (max. 20 Minuten Recherche)
Quellen, jeweils nur Neues seit dem letzten Lauf:
- Datenschutzkonferenz (DSK): neue Beschlüsse, Orientierungshilfen
- BayLDA: Pressemitteilungen, Tätigkeitsbericht
- EuGH / BGH: Urteile zu DSGVO, Schadensersatz, Auskunft
- IT-Sicherheit: BSI-Warnungen, aktuelle Phishing-Wellen
- Skill `datenschutzarchiv-suche` für Fälle aus Tätigkeitsberichten (gute „Mythos“- und „Nein vs. Ja“-Stoffe)
- `content/themen-backlog.md` (dort notiert der Nutzer Kundenfragen und Ideen)
- Blogs großer Datenschutz-Anbieter und Fachportale als Themenradar: dr-datenschutz.de, datenschutzticker.de, 2b-advice.com, activemind.de, heydata.eu. Nur als Anregung: Jede Aussage prüfst du an der Primärquelle (Norm, Beschluss, Urteil), nicht am Blog. Inhalte nie übernehmen, nur das Thema.

Auswahlkriterien: Betrifft es kleine und mittlere Betriebe, Vereine oder Gemeinden? Lässt es sich in 15 Sekunden **positiv** lösen („so geht's“)? Wird klar, was der Betrieb davon hat (Vertrauen, Tempo, Ordnung, weniger Ausfall)? Wenn nicht, ist es kein Reel.

## 3. Entwürfe bauen
**Menge:** Veröffentlicht wird dienstags und freitags. Zähle im Redaktionsplan die Entwürfe und freigegebenen Reels für kommende Termine. Sind es **6 oder mehr** (drei Wochen), baust du **2** neue Entwürfe, sonst so viele, dass wieder 6 Termine abgedeckt sind (höchstens 4 pro Lauf). Jeder neue Entwurf bekommt den nächsten freien Dienstag oder Freitag als Datum. Formate: nie zwei gleiche hintereinander, innerhalb einer Woche nie dasselbe.

Für jedes Thema:
1. Reel-JSON nach Schema (`reels/src/types.ts`), mit `quellen` und `cover` (Vorschaubild: `kategorie`, `titel`, `akzent`, siehe `types.ts`)
2. Captions-Datei mit LinkedIn-, Facebook- und Instagram-Version
3. Rendern mit `--stills` (erzeugt immer auch `out/<name>-cover.jpg`), alle Szenenbilder **und das Cover** prüfen, Fehler beheben
4. Eintrag in `content/redaktionsplan.md` mit Status `entwurf`

## 4. Faktencheck
Prüfe jede rechtliche Aussage gegen ihre Quelle. Für jede Aussage notierst du in der Caption-Datei unter „Faktencheck“: Aussage → Quelle → geprüft am.

## 5. Abgeben
- Commit und Push nach `main`: `Wochenlauf KW xx: 3 Entwürfe`
- Schicke die MP4s **zusammen mit ihren Vorschaubildern** (`out/<name>-cover.jpg`) mit je einer Zeile: Format, Thema, warum jetzt. Kein Video ohne Cover verschicken: Der Nutzer gibt Video und Cover gemeinsam frei.
- Push-Benachrichtigung: „Reel-Entwürfe für KW xx liegen zur Freigabe bereit.“
- Bitte um Antwort im Stil: „1 freigeben, 2 Hook ändern auf …, 3 verwerfen“

## 6. Nach der Freigabe (wenn der Nutzer in dieser Sitzung antwortet)
Nur bei **ausdrücklicher Freigabe** eines bestimmten Reels („1 freigeben“). Unklare Antworten wie „sieht gut aus“ oder „ok“ führen zu einer Rückfrage, nicht zur Planung.

1. Gewünschte Änderungen umsetzen, neu rendern und alle Szenenbilder prüfen. Wenn der Inhalt geändert wurde, schickst du das Video erneut und wartest auf die erneute Freigabe.
2. **Video öffentlich ablegen:** Klone `ITsDatenschutz/reels-medien` (add_repo, access "push") und kopiere die finale MP4 nach `JJJJ/<dateiname>.mp4`. Danach Commit und Push. **Verwende die URL mit Commit-Kennung**, nicht `main`, weil der Download-Server neue Dateien unter `main` minutenlang als 404 zwischenspeichert: `https://raw.githubusercontent.com/ITsDatenschutz/reels-medien/<commit-sha>/JJJJ/<dateiname>.mp4` (sha via `git rev-parse HEAD`). Lege das Vorschaubild `out/<name>-cover.jpg` daneben (`JJJJ/<dateiname>-cover.jpg`, gleicher Commit). Prüfe mit `curl -sI`, dass beide HTTP 200 liefern. Ohne erreichbare Cover-URL wird nicht eingeplant. **Dort landen niemals Entwürfe.**
3. **Termin bestimmen:** Es ist der Tag aus dem Dateinamen (Dienstag oder Freitag). Die Uhrzeit liefert `getBestTimeToPostByNetwork` (Metricool, brandId `7559109`, Zeitzone Europe/Berlin) für diesen Tag, gewählt wird die beste Stunde zwischen 9 und 13 Uhr. Ohne Daten gilt: Facebook und Instagram 11:00, LinkedIn 8:00.
4. **In Metricool einplanen** mit `createScheduledPost`: ein Post pro Netzwerk, Text aus der Captions-Datei, `media` = öffentliche URL, `videoThumbnailUrl` = öffentliche Cover-URL (Pflicht, sonst zeigt das Profilraster ein dunkles Standbild), `autoPublish: true`, `draft: false`. Facebook: `facebookData.type = "REEL"`. Instagram: `instagramData.type = "REEL"`. Plane nur Netzwerke ein, die in `getBrandSettings` verbunden sind.
5. Status im Redaktionsplan auf `geplant` setzen, mit Terminen und `plannerUrl` in den Notizen. Danach Commit und Push in `marketing`.
6. Kontrolle: Rufe danach `getScheduledPosts` für den Tag auf und prüfe, dass **jeder** neue Post (vor allem Instagram) ein `videoThumbnailUrl` hat. Fehlt es, sag es dem Nutzer sofort.
7. Bestätigung an den Nutzer: je Netzwerk Datum, Uhrzeit, Planner-Link und „Vorschaubild gesetzt“, dazu der Hinweis: „Bis zum Termin in Metricool stoppbar.“
