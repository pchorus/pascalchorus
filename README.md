# pascalchorus.de

Webseite von Pascal Chorus – Software-Entwicklung und Beratung aus der Region Aachen.
Spezifikation und Entscheidungen: [docs/product.md](docs/product.md).

## Technik

- [Nuxt 4](https://nuxt.com), statisch vorgeneriert (`nuxt generate`)
- `@nuxtjs/i18n`: Deutsch als Standardsprache ohne Präfix, Englisch vorbereitet (`i18n/locales/`)
- `@nuxt/fonts`: Schibsted Grotesk wird beim Build geladen und selbst ausgeliefert (keine Verbindung zu Google)
- `@nuxtjs/sitemap`: Sitemap unter `/sitemap.xml`
- Netlify (Hosting und Kontaktformular über Netlify Forms), siehe `netlify.toml`

## Entwicklung

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # Unit-Tests der Komponenten (Vitest + @nuxt/test-utils)
npm run lint       # Oxlint
npm run format     # Oxfmt
npm run generate   # statischer Build nach .output/public (auf Netlify nach dist/)
```

## Struktur

- `app/pages/` – Seiten (Startseite, Leistungen, Projekte, Über mich, Kontakt, Impressum, Datenschutz)
- `app/components/` – Komponenten
- `app/utils/site.ts` – Kontaktdaten, Social Links, Projekt-Links
- `i18n/locales/de.ts` – alle Texte
- `public/images/` – Porträts in Web-Größen (Originale liegen ungetrackt im Projektordner)
- `.impeccable/` – Designentscheidungen (Direction Contract, später DESIGN.md-Sidecar)

## Bilder neu erzeugen

```bash
for w in 640 960 1280; do ffmpeg -y -i portrait.jpg -vf "scale=$w:-2" -q:v 4 public/images/portrait-$w.jpg; done
for w in 480 800; do ffmpeg -y -i profil.jpg -vf "scale=$w:-2" -q:v 4 public/images/profil-$w.jpg; done
```
