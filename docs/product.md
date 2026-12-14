# Pascal Chorus Software-Entwicklung und -Vertrieb

Ich bin Pascal Chorus und habe ein Kleingewerbe für Software-Entwicklung und -Vertrieb. Ich möchte eine neue Homepage erstellen auf pascalchorus.de, um meine Leistungen zu präsentieren und Kunden zu gewinnen.
Aktuell ist dort bereits eine Webseite deployed. Diese kann inhaltliche Anhaltspunkte geben, soll aber vollständig überarbeitet werden und professioneller und clean aussehen.

## Inhalt

- Leistungen: Eine Seite mit detaillierteren Informationen über die Leistungen, die ich anbiete.
  - Individuelle Software-Lösungen
    - Webseiten und Webapps
    - Prozessoptimierung und -automatisierung
  - Software-Beratung
  - Unterstützung in Software-Projekten
  - Technologieschwerpunkte: Angular, Vue/Nuxt, Python Django, Postgres
- Über mich: Eine Seite bzw. eine Sektion sollte mich und meine bisherige Karriere beschreiben. Dazu kannst Du als Vorlage die aktuelle Seite https://pascalchorus.de/ueber-mich/ nutzen.
- Social Links
  - LinkedIn: https://www.linkedin.com/in/pascal-chorus-6303071a2
  - Xing: https://www.xing.com/profile/Pascal_Chorus
  - GitHub: https://github.com/pchorus
  - X: https://x.com/pascalchorus
- Ein Kontaktformular und meine Adresse, Telefonnummer und E-Mail-Adresse, siehe dazu auch https://pascalchorus.de/kontakt/.

## Technik

- Mehrsprachigkeit vorsehen: zunächst wird die Seite auf Deutsch umgesetzt, später kann sie auf Englisch übersetzt werden.

### Frontend

- Vue mit Nuxt
- SEO-optimiert: jede Seite soll statisch vorgeneriert zur Verfügung stehen
- Aktuell ist die Seite auf Netlify deployed. Dort ist auch der DNS mit Einträgen für E-Mail. Wir können es dort einfach liegen lassen oder auf AWS Amplify wechseln.

## Codestyle

- Use Oxlint and Oxfmt
- Implement unit tests for components

## Entscheidungen (Stand 08.12.2026)

### Positionierung & Zielgruppe

- Primär: kleine und mittlere Unternehmen in der Region Aachen. Persönliche Präsenz vor Ort ist ein bewusstes Argument (Termine vor Ort, kurze Wege).
- Sekundär: Unterstützung von Entwicklungsteams deutschlandweit, remote.
- Die hauptberufliche Anstellung erscheint nur im Werdegang (Über mich), nicht prominent auf Startseite oder Leistungsseite.
- Ansprache: „Sie“.
- Gewünschter Eindruck: „erfahren & verlässlich“. No-Go: „zu bieder“; ebenso nicht verspielt. Design „Dreiländereck“ (Dez. 2026): helles Kartenpapier mit dunkelgrünen Abschnitten, Regionalkarte im Einstieg; zuvor verworfen: zu hell/verspielt (Runde 1–2) und zu dunkel/kühl/unpersönlich (Blaustein).
- Der M.Sc. Artificial Intelligence (Universität Maastricht) wird als Glaubwürdigkeitsanker für die KI-Themen genutzt.

### Leistungen

Drei Leistungen, KI zieht sich als Querschnittsthema durch alle drei (keine eigene vierte Leistung „KI“):

- **Entwickeln**: Webseiten & Webapps, Prozessoptimierung & -automatisierung, KI-Funktionen in Software (z. B. Dokumente auslesen und klassifizieren, Assistenten auf Firmenwissen, automatisierte Abläufe)
- **Beraten**: Architektur & Technologiewahl, Code- & Projekt-Reviews, KI-Beratung (Wo lohnt sich KI? Kosten, Modellwahl, sorgsamer Umgang mit Daten)
- Keine Rechtsberatung: Datenschutz erscheint nur als technische Sorgfalt im Umgang mit Daten. DSGVO-Konformität und EU AI Act werden nicht als Leistung angeboten oder bewertet (Entscheidung 13.12.2026).
- **Begleiten**: Verstärkung bestehender Teams, Frontend-Lead / Interim, Einführung KI-gestützter Entwicklung im Team
- KI-gestützte Entwicklung erscheint zusätzlich unter „Arbeitsweise“: KI beschleunigt, Erfahrung, Tests und Reviews sichern die Qualität.
- Desktop-Anwendungen werden nicht mehr angeboten.
- Technologien als ruhige Textdarstellung statt Logo-Wand: Angular, Vue/Nuxt, Python/Django, PostgreSQL.

### Seitenstruktur

- `/` Startseite: Hero, drei Leistungen (Teaser), „KI, pragmatisch“, Ausgewählte Projekte, Arbeitsweise (Analyse → Vorschlag → Umsetzung → Betrieb), Über mich (kurz), Technologien, Kontakt-CTA
- `/leistungen` ausführlich mit Sprungmarken je Leistung
- `/projekte` Referenzen als kurze Fallstudien (Aufgabe, Lösung, Technik)
- `/ueber-mich` Werdegang, Kenntnisse, Portrait
- `/kontakt` Kontaktformular, E-Mail, Telefon, Social Links (keine Adresse)
- `/impressum` (mit Adresse), `/datenschutz`
- Englisch später unter `/en/...` (Deutsch als Standardsprache ohne Präfix)

### Referenzen

- **Digitale Dokumentenstrecke für ein regionales Bankhaus** (anonym, ohne Namensnennung): Web-Anwendung, über die Bankkunden ihre Unterlagen (Ausweis, Gehaltsabrechnungen, Kredit- und Immobiliendokumente) vor dem Beratungstermin selbst hochladen. Der Berater geht mit vollständigen Unterlagen ins Gespräch, die Dokumente liegen von Beginn an digital vor, statt in der Filiale eingescannt zu werden. Rund vier Jahre (Mai 2021 bis April 2025) produktiv im Einsatz. Verantwortung über den gesamten Lebenszyklus: Anforderungsklärung, Architektur, Implementierung, Deployment und Betrieb. Stärkste Referenz für KMU.
- formelfritz.com: eigenes Produkt (digitale Formelsammlung, Webapp mit Freemium-Modell)
- andaction.dev: eigenes Produkt, Release- und Deployment-Dashboard für GitHub-Teams. Entstanden aus dem Bedarf im eigenen Entwicklungsteam, dort täglich im Einsatz, von Anfang an allgemeingültig gebaut und öffentlich für jedes GitHub-Team verfügbar.
- mirkasyogahaeuschen.de: Webseite für ein lokales Yoga-Studio
- loosen.ac: Webseite für einen Schaustellerbetrieb aus Würselen
- Bei Mirka und Loosen: Einverständnis zur Nennung und ggf. kurzes Kundenzitat einholen (offen)

### Kontakt & Medien

- Adresse nur im Impressum; E-Mail (hey@pascalchorus.de) und Telefon auf der Kontaktseite und in der Fußzeile jeder Seite (Entscheidung 11.12.2026).
- Portrait aus dem bestehenden Fotoshooting, Original in voller Auflösung wird bereitgestellt.

### Hosting

- Bleibt auf Netlify (Kontaktformular über Netlify Forms, DNS und Mail-Einträge liegen dort).
- Besucherstatistik mit Plausible Analytics (Plausible Cloud, EU), ohne Cookies. Skript und Ereignisse laufen über Netlify-Weiterleitungen (`public/_redirects`) auf pascalchorus.de (`/p/script.js`, `/p/api/event`), nur im Produktions-Build. Ziele: Kontaktformular gesendet (Seitenaufruf `/nachricht-gesendet/`), „E-Mail Klick“, „Telefon Klick“, externe Links. Widerspruch per Schalter in der Datenschutzerklärung (Entscheidung 13.12.2026).
