<script setup lang="ts">
const { t } = useI18n();
usePageSeo('privacyPage.meta.title');
</script>

<!-- Rechtstext: vor Veröffentlichung fachlich prüfen lassen. Stand: Dezember 2026. -->
<template>
  <div class="container">
    <header class="page-head">
      <h1 class="page-title">{{ t('privacyPage.title') }}</h1>
    </header>
    <div class="prose legal">
      <p>
        Der Schutz Ihrer Daten ist mir wichtig. Diese Webseite kommt ohne Cookies aus und nutzt nur eine datensparsame
        Besucherstatistik, die Sie nicht persönlich erkennt. Im Folgenden erfahren Sie, welche Daten anfallen und was
        mit ihnen geschieht.
      </p>

      <h2>Verantwortlicher</h2>
      <p>
        {{ contact.name }}<br />
        {{ contact.street }}<br />
        {{ contact.city }}<br />
        E-Mail: <a :href="`mailto:${contact.email}`">{{ contact.email }}</a><br />
        Telefon: <a :href="contact.phoneHref">{{ contact.phone }}</a>
      </p>

      <h2>Hosting und Server-Logfiles</h2>
      <p>
        Diese Webseite wird bei Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA, gehostet. Beim Aufruf der
        Seite verarbeitet Netlify technisch notwendige Daten, insbesondere Ihre IP-Adresse, Datum und Uhrzeit des
        Abrufs, die aufgerufene Adresse, die übertragene Datenmenge sowie Browser- und Betriebssystemangaben. Diese
        Daten sind erforderlich, um die Webseite auszuliefern und ihre Sicherheit zu gewährleisten.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt in einer sicheren und
        zuverlässigen Bereitstellung der Webseite. Da Netlify Daten auch in den USA verarbeiten kann, stützt sich die
        Übermittlung auf die Standardvertragsklauseln der EU-Kommission beziehungsweise, soweit vorhanden, auf eine
        Zertifizierung nach dem EU-US Data Privacy Framework. Netlify verarbeitet die Daten in meinem Auftrag; Grundlage
        ist der Auftragsverarbeitungsvertrag (Data Processing Addendum) von Netlify gemäß Art. 28 DSGVO.
      </p>

      <h2>Kontaktformular und Kontakt per E-Mail</h2>
      <p>
        Wenn Sie mir über das Kontaktformular schreiben, werden Ihr Name, gegebenenfalls Ihr Unternehmen, Ihre
        E-Mail-Adresse und Ihre Nachricht über den Formulardienst von Netlify übermittelt und gespeichert, damit ich
        Ihre Anfrage bearbeiten kann. Gleiches gilt für Angaben, die Sie mir per E-Mail oder Telefon mitteilen.
      </p>
      <p>
        Zum Schutz vor Spam prüft Netlify eingehende Formularnachrichten mit dem Dienst Akismet der Automattic Inc., 60
        29th Street #343, San Francisco, CA 94110, USA. Dabei werden der Inhalt Ihrer Nachricht sowie technische Angaben
        wie Ihre IP-Adresse und Browserkennung an Akismet übermittelt und auch in den USA verarbeitet. Rechtsgrundlage
        ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt darin, Spam auszufiltern. Für die Übermittlung
        in die USA gilt das oben zu Netlify Gesagte entsprechend.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf einen Vertrag zielt, im Übrigen Art. 6
        Abs. 1 lit. f DSGVO. Ich lösche Ihre Angaben, sobald Ihre Anfrage abschließend bearbeitet ist und keine
        gesetzlichen Aufbewahrungspflichten entgegenstehen.
      </p>

      <h2>Besucherstatistik mit Plausible Analytics</h2>
      <p>
        Um zu verstehen, welche Inhalte gelesen werden und wie Besucher auf diese Webseite finden, nutze ich Plausible
        Analytics der Plausible Insights OÜ, Västriku tn 2, 50403 Tartu, Estland. Plausible setzt keine Cookies und legt
        keine Informationen auf Ihrem Gerät ab, um Sie wiederzuerkennen.
      </p>
      <p>
        Erfasst werden die aufgerufene Seite, die verweisende Webseite, Browser, Betriebssystem und Gerätetyp, das Land
        beziehungsweise die Region sowie Lesetiefe und Verweildauer. Außerdem zähle ich, wie oft das Kontaktformular
        abgeschickt wird, wie oft E-Mail-Adresse und Telefonnummer angeklickt werden und welche Links zu anderen
        Webseiten genutzt werden. Ihre IP-Adresse und die vollständige Browserkennung werden nicht gespeichert. Sie
        fließen nur in eine verschlüsselte Kennung (Hashwert) ein, deren Grundlage täglich gelöscht und erneuert wird.
        Dadurch lassen sich Besuche weder über mehrere Tage noch über verschiedene Webseiten hinweg einer Person
        zuordnen.
      </p>
      <p>
        Die Anfragen an Plausible laufen über die Adresse dieser Webseite und werden von Netlify an Plausible
        weitergeleitet. Plausible speichert die Daten ausschließlich in der Europäischen Union, auf Servern der Hetzner
        Online GmbH in Deutschland und der UpCloud Ltd in Finnland. Plausible verarbeitet die Daten in meinem Auftrag
        auf Grundlage eines Auftragsverarbeitungsvertrags gemäß Art. 28 DSGVO.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt darin, mein Angebot anhand
        zusammengefasster Nutzungszahlen zu verbessern. Sie können der Erfassung jederzeit widersprechen: Mit dem
        folgenden Schalter schließen Sie Ihren Browser von der Erfassung aus. Die Einstellung wird nur in Ihrem Browser
        gespeichert und gilt, bis Sie sie zurücknehmen oder Ihre Browserdaten löschen. Auch ein Inhalts- oder
        Werbeblocker verhindert die Erfassung.
      </p>
      <AnalyticsOptOut />

      <h2>Keine Cookies, keine Werbung</h2>
      <p>
        Diese Webseite setzt keine Cookies und verwendet keine Marketing- oder Werbedienste. Schriftarten werden direkt
        von diesem Server geladen; es findet keine Verbindung zu Servern von Google oder anderen Schriftanbietern statt.
      </p>

      <h2>Links zu sozialen Netzwerken</h2>
      <p>
        Auf dieser Webseite finden Sie einfache Links zu meinen Profilen bei LinkedIn, Xing, GitHub und X. Es werden
        keine Inhalte dieser Dienste eingebettet. Erst wenn Sie einem Link folgen, gelangen Sie auf die Seite des
        jeweiligen Anbieters; dort gelten dessen Datenschutzbestimmungen.
      </p>

      <h2>Verschlüsselung</h2>
      <p>
        Die Verbindung zu dieser Webseite ist per TLS verschlüsselt. Sie erkennen das an „https://“ in der Adresszeile
        Ihres Browsers.
      </p>

      <h2>Ihre Rechte</h2>
      <p>Sie haben jederzeit das Recht auf</p>
      <ul>
        <li>Auskunft über die zu Ihrer Person gespeicherten Daten (Art. 15 DSGVO),</li>
        <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO),</li>
        <li>Löschung (Art. 17 DSGVO) und Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO),</li>
        <li>Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO).</li>
      </ul>
      <p>
        Wenden Sie sich dazu einfach an die oben genannten Kontaktdaten. Außerdem können Sie sich bei einer
        Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel bei der Landesbeauftragten für Datenschutz und
        Informationsfreiheit Nordrhein-Westfalen.
      </p>

      <p class="legal__date">Stand: Dezember 2026</p>
    </div>
  </div>
</template>

<style scoped>
.legal {
  padding-bottom: var(--space-2xl);
}

.legal__date {
  margin-top: 2.5em;
  color: var(--muted);
}
</style>
