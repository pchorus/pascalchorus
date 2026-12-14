// Alle Texte der Seite. Englisch folgt später als en.ts mit identischer Struktur.
// Hinweis: In vue-i18n-Nachrichten haben @ { } | eine Sonderbedeutung – Kontaktdaten stehen daher in app/utils/site.ts.
export default {
  nav: {
    home: 'Startseite',
    services: 'Leistungen',
    projects: 'Projekte',
    about: 'Über mich',
    contact: 'Kontakt',
    menu: 'Menü',
    close: 'Schließen',
    main: 'Hauptnavigation',
    skip: 'Zum Inhalt springen',
  },
  footer: {
    tagline: 'Software-Entwicklung und Beratung aus der Region Aachen.',
    social: 'Profile',
    legal: 'Rechtliches',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
  },
  cta: {
    primary: 'Erstgespräch vereinbaren',
    services: 'Leistungen ansehen',
    projects: 'Alle Projekte',
    about: 'Mehr über mich',
  },
  services: {
    develop: {
      name: 'Entwickeln',
      short: 'Webapps · Automatisierung · KI-Funktionen',
      claim: 'Software, die genau zu Ihren Abläufen passt.',
      items: [
        'Webseiten und Webanwendungen',
        'Prozessoptimierung und Automatisierung',
        'KI-Funktionen in Ihrer Software',
      ],
    },
    advise: {
      name: 'Beraten',
      short: 'Architektur · Reviews · KI-Beratung',
      claim: 'Entscheidungen, die auch in fünf Jahren noch tragen.',
      items: ['Architektur und Technologiewahl', 'Code- und Projekt-Reviews', 'KI-Beratung'],
    },
    support: {
      name: 'Begleiten',
      short: 'Teams verstärken · auch remote',
      claim: 'Verstärkung für Ihr Entwicklungsteam – gern auch remote.',
      items: ['Mitarbeit in bestehenden Teams', 'Frontend-Lead auf Zeit', 'KI-gestützte Entwicklung im Team einführen'],
    },
  },
  home: {
    meta: {
      title: 'Pascal Chorus – Software-Entwicklung und KI-Beratung in der Region Aachen',
      description:
        'Individuelle Webanwendungen, Prozessautomatisierung und pragmatische KI für kleine und mittlere Unternehmen in Aachen und Umgebung. Persönlich, vor Ort, mit 20 Jahren Erfahrung.',
    },
    hero: {
      titleStart: 'Software aus der Region –',
      titleEnd: 'für Ihren Betrieb.',
      lead: 'Ich entwickle Webanwendungen, automatisiere Abläufe und setze KI dort ein, wo sie sich lohnt – für kleine und mittlere Unternehmen in der Region Aachen. Persönlich, vor Ort und mit 20 Jahren Erfahrung.',
      jump: 'Leistungen im Überblick',
      note: 'Das Erstgespräch gern bei Ihnen vor Ort – in der StädteRegion Aachen und darüber hinaus.',
      map: 'Karte der Euregio Aachen–Maastricht–Lüttich. Mein Standort Herzogenrath liegt nördlich von Aachen; Heinsberg, Düren, Eupen, Maastricht und Lüttich sind in der Nähe.',
    },
    services: {
      title: 'Entwickeln, beraten, begleiten.',
      lead: 'Drei Wege, wie ich Ihr Unternehmen unterstütze – vom ersten Gespräch bis zum laufenden Betrieb.',
      more: 'Mehr zu {name}',
    },
    ai: {
      title: 'KI, pragmatisch.',
      lead: 'Künstliche Intelligenz ist kein Selbstzweck. Meinen Master in Artificial Intelligence habe ich 2009 in Maastricht abgeschlossen. Heute setze ich KI dort ein, wo sie messbar Arbeit abnimmt – und rate ab, wo sie es nicht tut.',
      points: [
        {
          title: 'In Ihrer Software',
          text: 'Dokumente automatisch auslesen und einordnen, Anfragen vorsortieren, Firmenwissen durchsuchbar machen – eingebettet in die Abläufe, die Sie schon haben.',
        },
        {
          title: 'In Ihrer Entscheidung',
          text: 'Gemeinsam schauen wir, ob sich KI für Sie lohnt: was sie bringt, was sie kostet, welches Modell zu Ihnen passt und wie Ihre Daten dabei gut aufgehoben bleiben – bevor Sie Geld investieren.',
        },
        {
          title: 'In meiner Arbeit',
          text: 'KI-gestützte Entwicklung macht mich schneller. Automatisierte Tests, Reviews und Erfahrung sorgen dafür, dass die Qualität trotzdem stimmt.',
        },
      ],
    },
    projects: {
      title: 'Ausgewählte Projekte',
      lead: 'Von der Bankanwendung mit vier Jahren Produktivbetrieb bis zur Webseite für den Betrieb um die Ecke.',
    },
    process: {
      title: 'So arbeite ich.',
      lead: 'Ein klarer Ablauf, damit Sie jederzeit wissen, wo Ihr Projekt steht.',
      note: 'Automatisierte Tests, Code-Reviews und moderne Werkzeuge sorgen dafür, dass Ihre Software schnell entsteht und lange hält.',
    },
    about: {
      title: 'Über mich',
      text: 'Ich bin Pascal Chorus und entwickle seit rund 20 Jahren Software – angefangen mit Unternehmenssoftware in C++, seit über zehn Jahren im Web. Heute liegt mein Schwerpunkt auf Webanwendungen und dem sinnvollen Einsatz von KI. Ich lebe in Herzogenrath und bin in der Region Aachen schnell bei Ihnen.',
      tech: 'Schwerpunkte: Angular, Vue und Nuxt, Python mit Django, PostgreSQL.',
      place: 'Herzogenrath, StädteRegion Aachen',
    },
    contact: {
      title: 'Lassen Sie uns über Ihr Projekt sprechen.',
      text: 'Das Erstgespräch ist kostenlos und unverbindlich – am Telefon, per Video oder bei Ihnen vor Ort.',
    },
  },
  process: [
    {
      name: 'Analyse',
      text: 'Wir klären gemeinsam, welches Problem die Software lösen soll und wer damit arbeitet – gern bei Ihnen vor Ort.',
    },
    {
      name: 'Vorschlag',
      text: 'Sie erhalten einen konkreten Vorschlag mit Lösungsweg, Aufwand und Zeitplan.',
    },
    {
      name: 'Umsetzung',
      text: 'In kurzen Abständen sehen Sie Zwischenergebnisse und können früh nachsteuern.',
    },
    {
      name: 'Betrieb',
      text: 'Nach dem Start kümmere ich mich um Updates, Überwachung und Datensicherung.',
    },
  ],
  projects: {
    bank: {
      title: 'Digitale Dokumentenstrecke für ein regionales Bankhaus',
      client: 'Regionales Bankhaus',
      period: '2021 – 2025',
      summary:
        'Bankkunden laden ihre Unterlagen – vom Ausweis über Gehaltsabrechnungen bis zu Kredit- und Immobiliendokumenten – schon vor dem Beratungstermin selbst hoch. Der Berater geht mit vollständigen Unterlagen ins Gespräch, und die Dokumente liegen von Beginn an digital vor, statt in der Filiale eingescannt zu werden.',
      facts: ['Rund vier Jahre im produktiven Einsatz', 'Anforderung, Architektur, Umsetzung, Betrieb aus einer Hand'],
      task: 'Unterlagen für Kredit- und Immobilienberatungen kamen auf Papier in die Filiale und mussten dort ordnerweise eingescannt werden. Beratungstermine begannen oft mit fehlenden Dokumenten.',
      solution:
        'Eine Web-Anwendung, über die Kunden ihre Unterlagen vorab sicher hochladen. Berater sehen auf einen Blick, was vollständig ist und was noch fehlt.',
      role: 'Verantwortung über den gesamten Lebenszyklus: Anforderungsklärung mit dem Auftraggeber, Architektur, Implementierung, Deployment und Betrieb.',
    },
    formelfritz: {
      title: 'Formelfritz',
      kind: 'Eigenes Produkt',
      summary:
        'Digitale Formelsammlung für Schule und Studium: Formeln finden, eigene Listen zusammenstellen und als kompakten Formelzettel drucken.',
      task: 'Klassische Formelsammlungen lassen sich nicht auf die eigene Klausur zuschneiden, Suchmaschinen liefern verstreute Ergebnisse.',
      solution:
        'Eine für Smartphones optimierte Webapp mit über 500 erklärten Mathe-Formeln, persönlichen Listen, PDF-Export und einem Freemium-Modell mit Pro-Abo.',
      role: 'Idee, Konzeption, Design, Entwicklung und Betrieb.',
    },
    andaction: {
      title: 'And Action',
      kind: 'Eigenes Produkt',
      summary:
        'Release- und Deployment-Dashboard für GitHub-Teams: Deployments auslösen und sehen, welcher Stand in welcher Umgebung läuft.',
      task: 'Im eigenen Entwicklungsteam fehlte ein Überblick, welcher Commit wo läuft, und ein einfacher Weg, Deployments über viele Repositories zu steuern.',
      solution:
        'Ein Dashboard, das täglich im Team im Einsatz ist – von Anfang an allgemeingültig gebaut und öffentlich für jedes Team verfügbar, das auf GitHub arbeitet.',
      role: 'Idee, Konzeption, Entwicklung und Betrieb.',
    },
    yoga: {
      title: 'Mirkas Yogahäuschen',
      kind: 'Webseite',
      summary: 'Webseite für ein Yoga-Studio mit Kursplan, Events, Gutscheinen und Newsletter.',
    },
    loosen: {
      title: 'Loosen',
      kind: 'Webseite',
      summary:
        'Webseite für eine Schaustellerfamilie aus Würselen in achter Generation – Autoscooter, Gastronomie und Termine.',
    },
    labels: {
      task: 'Aufgabe',
      solution: 'Lösung',
      role: 'Meine Rolle',
      visit: 'Webseite besuchen',
      featured: 'Referenzprojekt',
    },
  },
  servicesPage: {
    meta: {
      title: 'Leistungen – Pascal Chorus',
      description:
        'Software entwickeln, beraten, begleiten: Webanwendungen, Prozessautomatisierung, KI-Funktionen, Architektur- und KI-Beratung sowie Verstärkung für Entwicklungsteams.',
    },
    title: 'Leistungen',
    lead: 'Ob neue Webanwendung, automatisierter Ablauf oder Unterstützung für Ihr Team: Sie haben einen Ansprechpartner, der zuhört, offen berät und Software mit Sorgfalt baut, damit sie Ihnen lange gute Dienste leistet.',
    develop: {
      intro:
        'Ich entwickle Software, die auf Ihre Abläufe zugeschnitten ist – statt Ihre Abläufe an Standardsoftware anzupassen.',
      blocks: [
        {
          title: 'Webseiten und Webanwendungen',
          text: 'Vom schnellen, gut auffindbaren Internetauftritt bis zur Webanwendung mit Benutzerkonten, Datenbank und Schnittstellen zu Ihren bestehenden Systemen. Barrierearm, auf Smartphone und Desktop und für Suchmaschinen optimiert.',
        },
        {
          title: 'Prozessoptimierung und Automatisierung',
          text: 'Wo heute Listen abgetippt, Dateien hin- und hergeschickt oder Daten doppelt gepflegt werden, steckt Potenzial. Ich analysiere Ihre Abläufe und automatisiere, was sich lohnt – von kleinen Helfern bis zur durchgängigen digitalen Strecke.',
        },
        {
          title: 'KI-Funktionen in Ihrer Software',
          text: 'Dokumente automatisch auslesen und einordnen, Anfragen vorsortieren, Assistenten, die auf Ihrem Firmenwissen antworten: Ich integriere KI dort, wo sie zuverlässig Arbeit abnimmt – mit Blick auf Datenschutz, Kosten und Nachvollziehbarkeit.',
        },
      ],
    },
    advise: {
      intro:
        'Gute Software beginnt mit guten Entscheidungen. Ich helfe Ihnen, die richtigen zu treffen – unabhängig und ohne Verkaufsinteresse an einem bestimmten Produkt.',
      blocks: [
        {
          title: 'Architektur und Technologiewahl',
          text: 'Welche Technik passt zu Ihrem Vorhaben, Ihrem Team und Ihrem Budget? Ich bewerte Optionen, zeige Risiken auf und entwerfe eine Architektur, die mit Ihren Anforderungen wachsen kann.',
        },
        {
          title: 'Code- und Projekt-Reviews',
          text: 'Ein unabhängiger Blick auf bestehende Software oder ein laufendes Projekt: Wo stehen Sie, wo liegen Risiken, und was sind die nächsten sinnvollen Schritte?',
        },
        {
          title: 'KI-Beratung',
          text: 'Wo lohnt sich KI in Ihrem Unternehmen wirklich? Ich bewerte Anwendungsfälle, vergleiche Modelle und Anbieter, achte darauf, dass Ihre Daten gut geschützt bleiben, und rechne mit Ihnen durch, was es kostet.',
        },
      ],
    },
    support: {
      intro:
        'Ihr Team braucht Verstärkung oder Erfahrung an einer bestimmten Stelle? Ich arbeite mich schnell ein und packe mit an – vor Ort in der Region Aachen oder deutschlandweit remote.',
      blocks: [
        {
          title: 'Mitarbeit in bestehenden Teams',
          text: 'Mehrjährige Erfahrung in agilen Teams mit Scrum: Ich übernehme Aufgaben im Frontend, unterstütze im Backend mit Python und Django und bringe Struktur in Tests und Qualitätssicherung.',
        },
        {
          title: 'Frontend-Lead auf Zeit',
          text: 'Als langjähriger Team Lead Frontend helfe ich, Architektur, Standards und Abläufe im Frontend aufzusetzen oder zu verbessern – und gebe das Wissen an Ihr Team weiter.',
        },
        {
          title: 'KI-gestützte Entwicklung im Team einführen',
          text: 'KI-Werkzeuge können Entwicklungsteams deutlich schneller machen – wenn Arbeitsweise, Reviews und Tests mitwachsen. Ich zeige Ihrem Team, wie das in der Praxis funktioniert.',
        },
      ],
    },
    process: {
      title: 'So arbeite ich',
      lead: 'Ob agil in kurzen Schritten oder mit festem Zeitplan und klar umrissenem Ziel: Sie wissen jederzeit, wo Ihr Projekt steht.',
      quality:
        'Automatisierte Unit- und End-to-End-Tests, statische Codeanalyse und Code-Reviews sichern die Qualität vom ersten Tag an. KI-gestützte Werkzeuge beschleunigen die Entwicklung – die Verantwortung für jede Zeile Code bleibt bei mir.',
    },
    tech: {
      title: 'Technologien',
      lead: 'Meine Schwerpunkte – für andere Technologien sprechen Sie mich gern an.',
      groups: [
        { name: 'Frontend', items: 'TypeScript, Angular, Vue, Nuxt, HTML, CSS' },
        { name: 'Backend', items: 'Python, Django, PostgreSQL, Node.js' },
        { name: 'KI', items: 'Integration von Sprachmodellen, Dokumentenverarbeitung, KI-gestützte Entwicklung' },
        { name: 'Betrieb', items: 'Amazon Web Services, Netlify, GitHub Actions' },
      ],
    },
  },
  projectsPage: {
    meta: {
      title: 'Projekte – Pascal Chorus',
      description:
        'Ausgewählte Projekte: digitale Dokumentenstrecke für ein regionales Bankhaus, eigene Produkte wie Formelfritz und And Action sowie Webseiten für Unternehmen aus der Region.',
    },
    title: 'Projekte',
    lead: 'Eine Auswahl an Projekten für Kunden und eigenen Produkten – jeweils mit Aufgabe, Lösung und meiner Rolle.',
    products: 'Eigene Produkte',
    websites: 'Webseiten',
  },
  aboutPage: {
    meta: {
      title: 'Über mich – Pascal Chorus',
      description:
        'Pascal Chorus, Software-Entwickler aus Herzogenrath: rund 20 Jahre Erfahrung, M.Sc. Artificial Intelligence, Schwerpunkt Webanwendungen und KI.',
    },
    title: 'Über mich',
    paragraphs: [
      'Ich bin Pascal Chorus, lebe in Herzogenrath in der StädteRegion Aachen und entwickle seit rund 20 Jahren Software.',
      'Angefangen habe ich 2005 bei der INFORM GmbH in Aachen, wo ich über Jahre Unternehmenssoftware für Windows in C++ geschrieben habe. Ich habe Scientific Programming an der FH Aachen und anschließend Artificial Intelligence an der Universität Maastricht studiert.',
      'Seit über zehn Jahren liegt mein Fokus auf der Web-Entwicklung: zunächst als Fullstack-Entwickler, seit 2017 mit Schwerpunkt auf Frontend-Architektur mit Angular, ergänzt um Backend-Entwicklung mit Python, Django und PostgreSQL. Als Team Lead verantworte ich heute das Frontend eines Fintech-Unternehmens in Köln.',
      'Neben meiner Festanstellung entwickle ich Software für eigene Kunden und eigene Produkte – von der Webseite für den Betrieb vor Ort bis zur Bankanwendung, die vier Jahre produktiv im Einsatz war. Und weil sich die Werkzeuge gerade so schnell verändern wie lange nicht, beschäftige ich mich intensiv damit, wie KI Software und Softwareentwicklung besser macht.',
    ],
    portraitAlt: 'Porträt von Pascal Chorus',
    skills: {
      title: 'Kenntnisse',
      groups: [
        { name: 'Frontend', items: 'TypeScript, JavaScript, Angular, Vue, Nuxt, HTML, CSS' },
        { name: 'Backend', items: 'Python, Django, PostgreSQL, Node.js, Java' },
        {
          name: 'KI',
          items: 'Integration von Sprachmodellen, KI-gestützte Entwicklung, M.Sc. Artificial Intelligence',
        },
        { name: 'Betrieb', items: 'Amazon Web Services, Netlify, GitHub Actions' },
        { name: 'Arbeitsweise', items: 'Agile Entwicklung mit Scrum, automatisierte Tests, Code-Reviews' },
        { name: 'Sprachen', items: 'Deutsch (Muttersprache), Englisch (sehr gut)' },
      ],
    },
    career: {
      title: 'Werdegang',
      entries: [
        { period: 'seit 12/2020', text: 'Team Lead Frontend, moneymeets GmbH, Köln' },
        { period: '04/2017 – 11/2020', text: 'Senior Frontend Developer, moneymeets GmbH, Köln' },
        { period: '10/2009 – 03/2017', text: 'Full-Stack-Softwareentwickler, INFORM GmbH, Aachen' },
        { period: '07/2009', text: 'Master of Science, Artificial Intelligence, Universität Maastricht' },
        { period: '08/2008', text: 'Bachelor of Science, Scientific Programming, FH Aachen' },
        {
          period: '2005 – 2008',
          text: 'Ausbildung zum Mathematisch-technischen Assistenten (IHK), INFORM GmbH, Aachen',
        },
      ],
    },
  },
  contactPage: {
    meta: {
      title: 'Kontakt – Pascal Chorus',
      description: 'Kontakt zu Pascal Chorus: kostenloses Erstgespräch zu Ihrem Software-Projekt in der Region Aachen.',
    },
    title: 'Kontakt',
    lead: 'Erzählen Sie mir kurz, worum es geht. Ich melde mich in der Regel innerhalb von zwei Werktagen bei Ihnen.',
    direct: 'Direkt',
    place: 'Herzogenrath – das Erstgespräch gern auch bei Ihnen vor Ort.',
    phone: 'Telefon',
    email: 'E-Mail',
    form: {
      title: 'Nachricht schreiben',
      name: 'Ihr Name',
      company: 'Unternehmen (optional)',
      email: 'Ihre E-Mail-Adresse',
      message: 'Ihre Nachricht',
      privacy: 'Ihre Angaben verwende ich ausschließlich, um Ihre Anfrage zu beantworten. Mehr dazu in der',
      privacyLink: 'Datenschutzerklärung',
      submit: 'Nachricht senden',
      sending: 'Wird gesendet …',
      errors: {
        name: 'Bitte geben Sie Ihren Namen ein.',
        email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein, damit ich Ihnen antworten kann.',
        message: 'Bitte schreiben Sie mir kurz, worum es geht.',
        send: 'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie mir direkt eine E-Mail.',
      },
    },
  },
  sentPage: {
    meta: { title: 'Nachricht gesendet – Pascal Chorus' },
    title: 'Vielen Dank für Ihre Nachricht.',
    text: 'Ich melde mich in der Regel innerhalb von zwei Werktagen bei Ihnen.',
    back: 'Zur Startseite',
  },
  imprintPage: {
    meta: { title: 'Impressum – Pascal Chorus' },
    title: 'Impressum',
  },
  privacyPage: {
    meta: { title: 'Datenschutz – Pascal Chorus' },
    title: 'Datenschutzerklärung',
    optOut: {
      included: 'Ihre Besuche werden in diesem Browser anonym in der Statistik gezählt.',
      excluded: 'Ihre Besuche werden in diesem Browser nicht erfasst.',
      exclude: 'Nicht mehr erfassen',
      allow: 'Erfassung wieder zulassen',
    },
  },
  errorPage: {
    notFound: {
      meta: { title: 'Seite nicht gefunden – Pascal Chorus' },
      code: 'Fehler 404',
      title: 'Diese Seite gibt es nicht.',
      text: 'Vielleicht hat sich die Adresse geändert oder es ist ein Tippfehler darin. Von der Startseite aus finden Sie alles Wichtige.',
    },
    generic: {
      meta: { title: 'Fehler – Pascal Chorus' },
      code: 'Fehler {code}',
      title: 'Da ist etwas schiefgelaufen.',
      text: 'Bitte versuchen Sie es in einem Moment noch einmal. Wenn das Problem bleibt, erreichen Sie mich direkt per E-Mail oder Telefon.',
    },
    home: 'Zur Startseite',
    contact: 'Kontakt aufnehmen',
  },
};
