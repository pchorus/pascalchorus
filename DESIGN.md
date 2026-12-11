---
name: Pascal Chorus – Software-Entwicklung
description: Eine ruhige Karte der Euregio – Kartenpapier, Waldgrün, Höhenlinien und eine einzige Ortsmarke in Straßen-Orange.
colors:
  paper: '#eceee6'
  paper-raised: '#e3e7dc'
  forest: '#1f2a24'
  forest-raised: '#27342d'
  ink-soft: '#36443c'
  muted: '#4a5a50'
  line: '#c7cfbf'
  moss: '#2e5e4e'
  moss-bright: '#3b7561'
  mint: '#8fc7ae'
  mint-bright: '#b2dcc8'
  road: '#e07a3f'
  contour: '#b9c4b0'
  water: '#9db7c9'
  fog: '#e8ece4'
  fog-soft: '#c9d3c9'
  fog-muted: '#9fb0a5'
  line-dark: '#3a4a40'
  error: '#a2231b'
typography:
  display:
    fontFamily: 'Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(2.25rem, 1.7rem + 2.4vw, 4rem)'
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: '-0.025em'
  headline:
    fontFamily: 'Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(1.75rem, 1.5rem + 1.1vw, 2.5rem)'
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: '-0.025em'
  title:
    fontFamily: 'Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(1.375rem, 1.25rem + 0.5vw, 1.75rem)'
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: '-0.025em'
  lead:
    fontFamily: 'Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(1.1875rem, 1.1rem + 0.4vw, 1.375rem)'
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: 'Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem)'
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: 'Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(0.875rem, 0.85rem + 0.1vw, 0.9375rem)'
    fontWeight: 500
    letterSpacing: '0em'
rounded:
  none: '0px'
  focus: '2px'
  field: '6px'
  pill: '999px'
  full: '50%'
spacing:
  xs: '0.5rem'
  s: '1rem'
  m: '1.5rem'
  l: 'clamp(2rem, 1.5rem + 2vw, 3rem)'
  xl: 'clamp(3rem, 2rem + 4vw, 5.5rem)'
  2xl: 'clamp(3.5rem, 2.5rem + 4vw, 6rem)'
  page-pad: 'clamp(1.25rem, 5vw, 5rem)'
components:
  action-pill:
    backgroundColor: '{colors.moss}'
    textColor: '#ffffff'
    typography: '{typography.body}'
    rounded: '{rounded.pill}'
    padding: '1rem 1.75rem'
  action-pill-hover:
    backgroundColor: '{colors.moss-bright}'
  action-pill-dark:
    backgroundColor: '{colors.mint}'
    textColor: '{colors.forest}'
    rounded: '{rounded.pill}'
    padding: '1rem 1.75rem'
  action-pill-dark-hover:
    backgroundColor: '{colors.mint-bright}'
  quiet-link:
    textColor: '{colors.forest}'
    typography: '{typography.body}'
    padding: '0.4rem 0'
  input-field:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.forest}'
    typography: '{typography.body}'
    rounded: '{rounded.field}'
    padding: '0.85rem 1rem'
  feature-panel:
    backgroundColor: '{colors.paper-raised}'
    rounded: '{rounded.none}'
    padding: 'clamp(3rem, 2rem + 4vw, 5.5rem) clamp(2rem, 1.5rem + 2vw, 3rem)'
  nav-link:
    textColor: '{colors.ink-soft}'
    typography: '{typography.body}'
    padding: '0.5rem 0'
  dark-band:
    backgroundColor: '{colors.forest}'
    textColor: '{colors.fog}'
    padding: '1.5rem clamp(2rem, 1.5rem + 2vw, 3rem)'
  route-station:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.forest}'
    typography: '{typography.label}'
    rounded: '{rounded.full}'
    size: '2.5rem'
---

# Design System: Pascal Chorus – Software-Entwicklung

## Overview

**Creative North Star: „Dreiländereck“**

Die Seite ist eine ruhige, schematische Karte der Euregio mit Herzogenrath als Ausgangspunkt. Helles Kartenpapier trägt den Inhalt, Waldgrün ist zugleich Tinte und Grund der dunklen Abschnitte, Höhenlinien und Wege sind das einzige Ornament. Alles ist flach gedruckt: keine Schatten, keine Verläufe als Effekt, keine Texturen außer Linien, die aus der Karte selbst stammen.

Hell und dunkel wechseln bewusst. Helle Papierabschnitte tragen Leistungen, Projekte, Ablauf und Porträt; waldgrüne Abschnitte (Leistungsband unter dem Hero, KI-Abschnitt, Abschluss, Footer) setzen ruhige Gewichte dazwischen. Die Dichte ist großzügig, aber nicht leer: zwölfspaltiges Denken in Verhältnissen wie 6/6, 5/7, 7/5, 4/4/4, dazwischen Haarlinien wie Höhenlinien.

Verworfen ist der Vorgänger „Blaustein“ (dunkel, kühl, Messing, Hanken Grotesk) als zu düster, zu kühl, zu leer und unpersönlich, ebenso das austauschbare Freelancer-Template und der kühle Dark-Tech-Look. Die Überschriften bleiben auf Wunsch des Nutzers maßvoll; Display endet bei 4rem.

**Key Characteristics:**

- Kartenpapier als Grund, Waldgrün als Tinte und als Grund dunkler Abschnitte, Moosgrün für Aktionen.
- Straßen-Orange ausschließlich für die Ortsmarke und für Wege.
- Eine Schrift: Schibsted Grotesk in 400, 500 und 700, selbst gehostet.
- Linien statt Schatten: Haarlinien, gestrichelte Grenzen, Höhenlinienfelder.
- Grüne Pillen als einzige Aktionsform; alles andere ist eckig oder ein Kreis.
- Eine Signaturbewegung: Wege und Flüsse zeichnen sich nach, die Ortsmarke erscheint zuletzt.

## Colors

Eine gedämpfte Landkartenpalette aus Papier, Wald und Moos, in der genau ein warmer Ton als Ortsmarke leuchtet.

### Primary

- **Moosgrün** (`moss`): Aktionspillen, hervorgehobener zweiter Teil von Überschriften (`strong` in h1/h2), Fokusring, aktiver Navigationsunterstrich, Textauswahl, Reichweitenkreis „vor Ort“ und Landesgrenzen in der Karte.
- **Helles Moosgrün** (`moss-bright`): Hover der Aktionspille und Hover von Projekttiteln auf hellem Grund.
- **Lichtung** (`mint`) und **Helle Lichtung** (`mint-bright`): dieselbe Rolle wie Moos, aber auf Waldgrün. In `.theme-dark` wird `--accent` zu Lichtung und `--on-accent` zu Waldgrün, die Pille wird dort also hell mit dunkler Schrift.

### Secondary

- **Höhenlinie** (`contour`): Höhenlinien in der Karte und das Höhenlinienfeld unter dunklen Abschnitten (dort mit 16 % Deckkraft).
- **Wasserblau** (`water`): nur Flüsse in der Karte (Maas, Rur). Nirgends sonst.

### Tertiary

- **Straßen-Orange** (`road`): die Ortsmarke Herzogenrath (Karte und Ortsmarken-Zeile mit 20-%-Hof), die Autobahnen der Karte und die Route der Ablaufschritte (3px Linie, 3px Ring der Stationen). Nie für Text, Flächen, Aktionen oder Hervorhebungen.

### Neutral

- **Kartenpapier** (`paper`): Grund aller hellen Abschnitte; auch `theme-color` und Papierrand hinter Kartenbeschriftungen.
- **Erhabenes Papier** (`paper-raised`): hervorgehobene Projektfläche, Fallstudien-Fläche, Formularfelder, Porträt-Platzhalter.
- **Waldgrün** (`forest`): Text auf Papier und Grund dunkler Abschnitte.
- **Erhabenes Waldgrün** (`forest-raised`): erhabene Fläche innerhalb dunkler Abschnitte.
- **Weiche Tinte** (`ink-soft`): Lead, Fließtext in Abschnitten, Navigationslinks im Ruhezustand.
- **Gedämpftes Grün** (`muted`): Notizen, Meta-Zeilen, Begriffe in Definitionslisten, Datenschutzhinweis.
- **Feldlinie** (`line`): Haarlinien, Feldränder, Linkunterstreichung im Ruhezustand.
- **Nebel** (`fog`, `fog-soft`, `fog-muted`) und **Feldlinie im Wald** (`line-dark`): Text-, Sekundär-, Gedämpft- und Linienrolle in `.theme-dark`.
- **Fehlerrot** (`error`): Fehlermeldungen im Formular; der Feldrand im Fehlerzustand nutzt einen etwas helleren Ton (#b3261e).

### Named Rules

**Die Ortsmarken-Regel.** Straßen-Orange erscheint nur als Ortsmarke und als Weg (Karte, Ablaufroute). Wer Orange für einen Button, einen Link, eine Hervorhebung oder eine Fläche erwägt, nimmt Moosgrün.

**Die Rollen-Regel.** Komponenten verwenden die semantischen Rollen (`--bg`, `--bg-raised`, `--text`, `--text-soft`, `--muted`, `--line`, `--accent`, `--accent-strong`, `--on-accent`), nie die Rohfarben. Nur so stimmt eine Komponente auch unter `.theme-dark`. Rohfarben gehören in die Karte und in die Ortsmarke.

**Die Wasser-Regel.** Wasserblau gibt es nur auf der Karte.

## Typography

**Display Font:** Schibsted Grotesk (mit ui-sans-serif, system-ui, sans-serif)
**Body Font:** Schibsted Grotesk
**Label Font:** Schibsted Grotesk

**Character:** Eine einzige, kräftige Grotesk mit Zeitungsherkunft: Bold für Überschriften wirkt bestimmt und nahbar, Regular für Text bleibt sachlich. Geladen werden genau 400, 500 und 700 (latin, latin-ext) über @nuxt/fonts, selbst gehostet.

### Hierarchy

- **Display** (700, `--step-4`, Zeilenhöhe 1,08, Laufweite −0,025em): Seitentitel, KI-Titel, Abschlusstitel. Im Hero `min(--step-4, 10svh)` bei Zeilenhöhe 1,04 und höchstens 14ch.
- **Headline** (700, `--step-3`): Abschnittstitel und Titel der hervorgehobenen Projekte.
- **Title** (700, `--step-2`): Leistungsnamen, Schrittnamen, Namen im Leistungsband (dort −0,01em).
- **Lead** (400, `--step-1`, 1,55): Unterzeilen unter Titeln, in Weicher Tinte, höchstens 66ch.
- **Body** (400, `--step-0`, 1,6): Fließtext, höchstens 66ch (`--measure`). Hervorhebungen im Text mit 500, nicht 700.
- **Label** (500, `--step--1`, Laufweite 0, normale Schreibung): Meta-Zeilen, Begriffe in Definitionslisten, Footer-Überschriften, Formularlabels, Stationsnummern. Kleinere Zwischentitel (h3 in Prosa, KI-Punkte) stehen in 500 auf `--step-1`.

### Named Rules

**Die Maß-Regel.** Überschriften bleiben maßvoll: Display endet bei `--step-4` (4rem). Größer wird nichts, auch nicht im Hero.

**Die Versalien-Regel.** Keine gesperrten Versalien als Beschriftung. Einzige Ausnahme sind die Ländernamen der Karte (Belgien, Niederlande, Deutschland: 13px, 500, 0,18em, Versalien), weil Karten Länder so beschriften.

**Die Gewichts-Regel.** Es gibt nur 400, 500 und 700. Ein Gewicht, das nicht geladen ist, wird nicht verwendet.

## Layout

Ein zentrierter Container (`--page-max` 84rem plus `--page-pad` beidseitig) trägt alle Inhalte; dunkle Abschnitte laufen vollflächig, ihr Inhalt sitzt wieder im Container. Abschnitte haben `--space-2xl` Abstand oben und unten, Abschnittsköpfe sind höchstens 48rem breit und stehen `--space-xl` über ihrem Inhalt. Unterseiten beginnen mit einem Seitenkopf (oben `clamp(3rem, 2rem + 6vw, 8rem)`).

Das Raster denkt in Zwölfteln: Hero 6/6 (Karte läuft rechts in den Seitenrand), Über-mich-Teaser 5/7 (Porträt links), KI-Kopf 5/7, Abschluss 7/5, Leistungen 4/4/4, Projektliste 4/2/6, Kontakt 7/4. Der Hero füllt den ersten Bildschirm (`100svh` minus Kopfzeile) und schließt mit dem waldgrünen Leistungsband ab.

Umbrüche: 60rem (Raster werden einspaltig, Ablaufroute wird senkrecht), 52rem (Navigation wird zum Menü-Schalter, Footer zweispaltig), 40rem (Formular einspaltig, Karte zeigt nur Hauptorte in größerer Schrift, Ländernamen entfallen).

**Die Porträt-Regel.** Das Porträt steht nicht im ersten Bildschirm. Auf der Startseite erscheint es erst im Über-mich-Teaser weiter unten; der erste Eindruck gehört der Region.

**Die Wechsel-Regel.** Hell und dunkel wechseln sich ab; kein Seitenverlauf ist durchgehend dunkel. Dunkle Abschnitte setzen `.theme-dark` und erben damit alle Rollen.

## Elevation & Depth

Das System ist flach. Es gibt keine Schatten. Tiefe entsteht durch Tonwechsel (Papier zu Erhabenem Papier, Papier zu Waldgrün), durch 1px-Linien und durch das Höhenlinienfeld, das unter dunklen Abschnitten weiterläuft. Der einzige `box-shadow` im Code ist kein Schatten, sondern der 0,4rem-Hof der Ortsmarke (Orange mit 20 %) und der 1px-Fokusring im Formularfeld.

**Die Druck-Regel.** Flächen liegen flach auf dem Papier. Hervorhebung geschieht über Erhabenes Papier mit 1px Feldlinie, nie über Schatten oder Anheben beim Hover.

## Shapes

Die Formsprache ist eckig mit zwei Ausnahmen. Flächen, Panels, Porträt und Linien haben keine Rundung. Aktionen sind volle Pillen (999px). Kreise gibt es für Ortsmarke, Ablaufstationen und Kartenorte (50 %). Formularfelder tragen eine leichte Rundung (6px), der Fokusring 2px.

Linien sind das tragende Motiv: Haarlinien (1px, Feldlinie) trennen Abschnitte, Leistungen und Listeneinträge und ziehen sich beim Eintritt von links auf (1,4s). Grenzen sind gestrichelt (3/7), Wege rund verbunden. Aufzählungen nutzen kurze Striche (0,9rem × 1px), Projektfakten kleine Quadrate (0,5rem).

## Components

### Buttons

- **Shape:** volle Pille (999px).
- **Primary (Aktionspille):** Moosgrün mit weißer Schrift, 500, `--step-0`, Innenabstand 1rem × 1,75rem, Pfeil rechts mit 0,85rem Abstand.
- **Hover / Focus:** Hintergrund wechselt in 250ms zu Hellem Moosgrün, der Pfeil rückt 4px nach rechts. Fokus: 2px Moosgrün-Kontur mit 4px Abstand.
- **Auf Waldgrün:** dieselbe Pille in Lichtung mit waldgrüner Schrift (über `.theme-dark`).
- **Absenden-Button im Formular:** identisch zur Aktionspille; deaktiviert 60 % Deckkraft.

### Leiser Link

- **Style:** Text in Tinte, 500, unterstrichen in Feldlinie, Pfeil rechts (extern: schräg nach oben rechts).
- **Hover:** Unterstreichung wird Tinte, der Pfeil rückt 4px nach rechts. Sekundäre Aktion neben jeder Pille.

### Cards / Containers

- **Corner Style:** keine Rundung.
- **Background:** Erhabenes Papier (`--bg-raised`).
- **Shadow Strategy:** keine, siehe Elevation & Depth.
- **Border:** 1px Feldlinie.
- **Internal Padding:** `--space-xl` × `--space-l` (mobil `--space-l` × `--space-m`). Nur für das eine hervorgehobene Projekt bzw. die hervorgehobene Fallstudie; alle anderen Einträge stehen offen zwischen Haarlinien.

### Inputs / Fields

- **Style:** Erhabenes Papier, 1px Feldlinie, 6px Rundung, Innenabstand 0,85rem × 1rem. Label darüber in 500, `--step--1`, Weicher Tinte.
- **Hover:** Rand wird Gedämpftes Grün.
- **Focus:** Rand Moosgrün, bei Tastaturfokus zusätzlich 1px Moosgrün-Ring.
- **Error:** Rand und Meldung in Fehlerrot, Meldung in `--step--1` unter dem Feld; der erste fehlerhafte Eintrag bekommt den Fokus.

### Navigation

- **Kopfzeile:** links der Name (700, `--step-1`), rechts vier Links (500, Weiche Tinte, Abstand `clamp(1.5rem, 3vw, 2.75rem)`), darunter eine Haarlinie über die volle Breite. Hover und aktiv: Tinte; aktiv zusätzlich Unterstreichung in Moosgrün mit 0,6em Abstand. Unter 52rem ein Text-Schalter „Menü“/„Schließen“, Links senkrecht.
- **Footer:** waldgrün, dreispaltig (2/1/1), Haarlinie oben, Überschriften als Label in Gedämpftem Nebel.

### Karte der Region (Signatur)

Schematische SVG-Karte der Euregio aus echten Koordinaten: Höhenlinien, Flüsse in Wasserblau (5px, rund), gestrichelte Grenzen in Moos, Autobahnen in Straßen-Orange (3,5px, rund), Orte als waldgrüne Punkte, Reichweitenkreis „vor Ort“ in Moos (6 % Fläche), Herzogenrath als orange Marke mit Papierrand und 18-%-Hof. Beschriftungen tragen einen 5px-Papierrand, damit Linien sie nicht kreuzen. Die Karte läuft radial weich aus. Beim Laden zeichnen sich Flüsse (1,6s, 0,2s Verzögerung) und Wege (0,6s Verzögerung) nach, die Ortsmarke erscheint zuletzt (0,8s ab 1,6s); bei reduzierter Bewegung ist alles sofort da.

### Ortsmarke

Eine Zeile mit kleinem orangem Punkt (0,85rem, 0,4rem-Hof) und Text in 500. Sie wiederholt die Kartenmarke im Fließtext (Über-mich-Teaser, Kontakt) und ist neben Karte und Route der einzige Ort, an dem Orange steht.

### Ablaufroute

Vier Stationen auf einer 3px-Route in Straßen-Orange; jede Station ist ein Kreis (2,5rem) mit 3px-Ring in Orange, Papiergrund und Nummer in Label-Schrift. Die Nummern tragen Information (Reihenfolge). Unter 60rem läuft die Route senkrecht links.

### Höhenlinienfeld

Neun geschwungene Linien in Höhenlinie mit 16 % Deckkraft, 1px ohne Skalierung, am unteren Rand dunkler Abschnitte (KI rechts, Abschluss links gespiegelt). Keine Interaktion.

### Leistungsband

Waldgrünes Band unter dem Hero mit drei Sprungzielen (Entwickeln · Beraten · Begleiten): Name als Title in 700, Kurzzeile als Label in Gedämpftem Nebel, getrennt durch 1px-Linien. Hover färbt den Namen in Helle Lichtung.

## Do's and Don'ts

### Do:

- **Do** setze Text und Flächen über die semantischen Rollen, damit `.theme-dark` sie umschaltet.
- **Do** wechsle helle und waldgrüne Abschnitte ab; dunkle Abschnitte bekommen das Höhenlinienfeld.
- **Do** trenne Inhalte mit 1px-Haarlinien in Feldlinie statt mit Karten oder Schatten.
- **Do** führe jede Hauptaktion als moosgrüne Pille mit Pfeil, daneben höchstens einen leisen Link.
- **Do** halte Fließtext bei höchstens 66ch und Überschriften mit `text-wrap: balance`.
- **Do** gib jeder Bewegung einen Zustand ohne Bewegung: bei `prefers-reduced-motion` ist alles sofort vollständig.

### Don't:

- **Don't** verwende Straßen-Orange für Text, Buttons, Links, Hervorhebungen oder Flächen; es gehört der Ortsmarke und den Wegen.
- **Don't** setze Überschriften größer als `--step-4` (4rem).
- **Don't** verwende gesperrte Versalien als Beschriftung oder Kicker über Überschriften; nur die Ländernamen der Karte stehen so.
- **Don't** zeige das Porträt im ersten Bildschirm.
- **Don't** baue Schatten, Glanz oder Anheben beim Hover ein.
- **Don't** verwende Schriftgewichte außer 400, 500 und 700 oder eine zweite Schriftfamilie.
- **Don't** färbe etwas außerhalb der Karte in Wasserblau.
- **Don't** kehre zum dunklen, kühlen Blaustein-Look zurück (durchgehend dunkel, Messing, Hanken Grotesk).
