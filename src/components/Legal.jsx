import { controller, site } from '../content'

function Page({ title, children }) {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <a href="#" className="text-sm text-accent hover:underline">&larr; Back to home</a>
      <h1 className="mt-6 font-display text-4xl font-semibold">{title}</h1>
      <div className="mt-8 space-y-4 text-muted">{children}</div>
    </article>
  )
}

function Row({ label, children }) {
  return (
    <div>
      <dt className="inline">{label}: </dt>
      <dd className="inline text-ink">{children}</dd>
    </div>
  )
}

export function Impressum() {
  return (
    <Page title="Legal notice (Impressum)">
      <p className="text-sm">Information according to §5 of the German Digital Services Act (DDG, formerly §5 TMG)</p>
      <dl className="space-y-1">
        <Row label="Name">{controller.name}</Row>
        <Row label="Address">{controller.street}, {controller.cityLine}</Row>
        <Row label="Email">
          <a className="text-accent hover:underline" href={`mailto:${controller.email}`}>{controller.email}</a>
        </Row>
        <Row label="Phone">{site.phone}</Row>
        <Row label="VAT identification number (§ 27a UStG)">{controller.vatId}</Row>
        <Row label="Business identification number (Wirtschafts-ID)">{controller.wirtschaftsId}</Row>
      </dl>
      <h2 className="pt-4 text-xl font-semibold text-ink">Responsible for content</h2>
      <p>Responsible for content per §18(2) of the German Interstate Media Treaty (MStV): the person named above.</p>
      <h2 className="pt-4 text-xl font-semibold text-ink">Liability for content</h2>
      <p>
        As a service provider, we are responsible for our own content on these pages under general law, per §7(1) DDG. Under §§8–10 DDG,
        however, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances indicating
        unlawful activity. Obligations to remove or block the use of information under general law remain unaffected; liability in this
        respect is only possible from the point in time at which we become aware of a specific infringement. Upon becoming aware of any
        such infringement, we will remove the relevant content immediately.
      </p>
      <h2 className="pt-4 text-xl font-semibold text-ink">Liability for links</h2>
      <p>
        Our site may contain links to external third-party websites over whose content we have no influence. We therefore cannot assume any
        liability for this external content; the respective provider or operator of the linked page is always responsible for it. Upon
        becoming aware of any legal violations, we will remove such links immediately.
      </p>
      <h2 className="pt-4 text-xl font-semibold text-ink">Copyright</h2>
      <p>
        Content and works created by the operator of this site are subject to German copyright law. Reproduction, editing, distribution, or
        any use outside the limits of copyright law requires the prior written consent of the respective author or creator.
      </p>
    </Page>
  )
}

export function Privacy() {
  return (
    <Page title="Datenschutzerklärung / Privacy policy">
      {/* a button, not a link: the part after "#" chooses the page */}
      <button type="button" className="text-sm text-accent hover:underline" onClick={() => document.getElementById('en').scrollIntoView()}>
        English version below
      </button>
      <div lang="de" id="de" className="space-y-4">
      <h2 className="pt-6 font-display text-2xl font-semibold text-ink">Datenschutzerklärung</h2>
      <p><strong className="text-ink">Verantwortlicher:</strong> Dr. Sergio Vargas – biodatum.io, Nadistr. 06, 80809 München, <a className="text-accent hover:underline" href={`mailto:${controller.email}`}>{controller.email}</a></p>
      <h2 className="pt-4 text-xl font-semibold text-ink">Hosting</h2>
      <p>Diese Website und der Pipeline Builder (builder.biodatum.io) werden auf GitHub Pages bereitgestellt (GitHub, Inc., USA, bzw. GitHub B.V., Niederlande). Beim Aufruf protokolliert und speichert GitHub Ihre IP-Adresse zu Sicherheitszwecken. Wir haben keinen Zugriff auf diese Daten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist die sichere und zuverlässige Bereitstellung der Website. Dabei können Daten in die USA übermittelt werden. GitHub ist nach dem EU-U.S. Data Privacy Framework zertifiziert (Art. 45 DSGVO) und verwendet außerdem Standardvertragsklauseln (Art. 46 DSGVO). Einzelheiten: <a className="text-accent hover:underline" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</a>.</p>
      <h2 className="pt-4 text-xl font-semibold text-ink">Cookies und Tracking</h2>
      <p>Diese Website setzt keine Cookies und verwendet keine Analysedienste und keine Schriftarten oder Skripte von Drittanbietern.</p>
      <h2 className="pt-4 text-xl font-semibold text-ink">Pipeline Builder</h2>
      <p>Der Pipeline Builder läuft in Ihrem Browser. Er speichert Ihre Pipeline und Anzeigeeinstellungen im lokalen Speicher (Local Storage) Ihres Browsers, damit sie beim nächsten Besuch noch vorhanden sind. Diese Speicherung ist für den von Ihnen gewünschten Dienst erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Die Daten werden nicht an uns übertragen. Sie können sie löschen, indem Sie die Websitedaten im Browser löschen.</p>
      <p><strong className="text-ink">Links zum Teilen:</strong> Die Pipeline steht im Link hinter dem Zeichen „#“. Dieser Teil wird vom Browser nicht an den Server gesendet. Wer den Link erhält, kann die Pipeline sehen.</p>
      <h2 className="pt-4 text-xl font-semibold text-ink">SangerWeb</h2>
      <p>SangerWeb (sanger.biodatum.io) wird ebenfalls auf GitHub Pages bereitgestellt und läuft in Ihrem Browser. Die von Ihnen geöffneten Dateien werden dort verarbeitet und nicht an uns übertragen. Primerliste, Farbschema und Trimm-Einstellung werden im lokalen Speicher Ihres Browsers gespeichert (§ 25 Abs. 2 Nr. 2 TDDDG). Sie können sie löschen, indem Sie die Websitedaten im Browser löschen.</p>
      <h2 className="pt-4 text-xl font-semibold text-ink">Anfrage einer Pipeline</h2>
      <p>Übermittelt wird nur, was Sie selbst absenden. Bitte geben Sie keine Probennamen, Patientendaten, Dateipfade oder andere vertrauliche Daten an.</p>
      <ul className="list-disc space-y-2 pl-5"><li><strong className="text-ink">Über GitHub:</strong> Mit dem Öffnen von GitHub wird der vorausgefüllte Text einschließlich Ihrer Pipeline als Teil der Webadresse an GitHub übertragen, auch wenn Sie die Anfrage anschließend nicht absenden. Eine abgesendete Anfrage (Issue) ist mit Ihrem GitHub-Namen öffentlich sichtbar. Für GitHub gilt dessen Datenschutzerklärung.</li><li><strong className="text-ink">Per E-Mail:</strong> Ihr E-Mail-Programm öffnet eine Nachricht an uns, die Ihre Pipeline enthält. Sie wird erst übertragen, wenn Sie sie absenden.</li></ul>
      <p>Wir verarbeiten die Anfrage, um sie zu beantworten (Art. 6 Abs. 1 lit. b und f DSGVO).</p>
      <h2 className="pt-4 text-xl font-semibold text-ink">KI-Skill</h2>
      <p>Der Skill wird in Ihrem Browser erzeugt und heruntergeladen. Verwendet ihn ein KI-Assistent, kann dieser die aktuelle Werkzeugliste von builder.biodatum.io abrufen; dabei gilt der Abschnitt „Hosting“. Was Sie dem Assistenten mitteilen, verarbeitet dessen Anbieter nach eigenen Bedingungen; wir erhalten es nicht.</p>
      <h2 className="pt-4 text-xl font-semibold text-ink">Kontakt</h2>
      <p>Wenn Sie uns eine E-Mail schreiben, verarbeiten wir Ihre Nachricht und Adresse zur Beantwortung (Art. 6 Abs. 1 lit. b und f DSGVO) und löschen sie, sobald die Sache erledigt ist, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.</p>
      {site.bookingUrl && (<>
      <h2 className="pt-4 text-xl font-semibold text-ink">Terminbuchung</h2>
      <p>Wenn Sie einen Termin buchen, werden Sie auf eine Buchungsseite von Google Kalender weitergeleitet (Google Ireland Ltd. / Google LLC). Google verarbeitet die dort eingegebenen Daten (Name, E-Mail, Nachricht) und Ihre Nutzungsdaten nach eigener Datenschutzerklärung. Wir verwenden Ihre Angaben nur für den Termin (Art. 6 Abs. 1 lit. b DSGVO). Google LLC ist nach dem EU-U.S. Data Privacy Framework zertifiziert. Sie können stattdessen auch per E-Mail Kontakt aufnehmen.</p>
      </>)}
      <h2 className="pt-4 text-xl font-semibold text-ink">Ihre Rechte</h2>
      <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit. <strong className="text-ink">Sie können einer Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO jederzeit widersprechen (Art. 21 DSGVO).</strong> Sie haben außerdem das Recht, sich bei einer Aufsichtsbehörde zu beschweren (in Bayern: Bayerisches Landesamt für Datenschutzaufsicht, BayLDA).</p>
      </div>
      <div lang="en" id="en" className="space-y-4">
      <h2 className="pt-6 font-display text-2xl font-semibold text-ink">Privacy policy</h2>
      <p><strong className="text-ink">Controller:</strong> Dr. Sergio Vargas – biodatum.io, Nadistr. 06, 80809 Munich, Germany, <a className="text-accent hover:underline" href={`mailto:${controller.email}`}>{controller.email}</a></p>
      <h2 className="pt-4 text-xl font-semibold text-ink">Hosting</h2>
      <p>This website and the Pipeline Builder (builder.biodatum.io) are hosted on GitHub Pages (GitHub, Inc., USA, or GitHub B.V., Netherlands). When you visit, GitHub logs and stores your IP address for security purposes. We have no access to this data. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest is providing the website securely and reliably. Data may be transferred to the USA. GitHub is certified under the EU-U.S. Data Privacy Framework (Art. 45 GDPR) and also uses standard contractual clauses (Art. 46 GDPR). See <a className="text-accent hover:underline" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub's privacy statement</a> for details.</p>
      <h2 className="pt-4 text-xl font-semibold text-ink">Cookies and tracking</h2>
      <p>This site sets no cookies and uses no analytics and no third-party fonts or scripts.</p>
      <h2 className="pt-4 text-xl font-semibold text-ink">Pipeline Builder</h2>
      <p>The Pipeline Builder runs in your browser. It saves your pipeline and display settings in your browser's local storage so that they are still there when you return. This storage is necessary for the service you asked for (section 25(2) no. 2 TDDDG). The data is not sent to us. You can delete it by clearing the site data in your browser.</p>
      <p><strong className="text-ink">Share links:</strong> the pipeline is held in the link after the "#" sign. Browsers do not send that part to the server. Anyone who has the link can see the pipeline.</p>
      <h2 className="pt-4 text-xl font-semibold text-ink">SangerWeb</h2>
      <p>SangerWeb (sanger.biodatum.io) is also hosted on GitHub Pages and runs in your browser. The files you open are processed there and are not sent to us. It saves your primer list, colour theme and trim setting in your browser's local storage (section 25(2) no. 2 TDDDG). You can delete them by clearing the site data in your browser.</p>
      <h2 className="pt-4 text-xl font-semibold text-ink">Requesting a pipeline</h2>
      <p>Only what you send yourself reaches us. Please do not include sample names, patient information, file paths or other confidential data.</p>
      <ul className="list-disc space-y-2 pl-5"><li><strong className="text-ink">Via GitHub:</strong> opening GitHub sends the prefilled text, your pipeline included, to GitHub as part of the web address, even if you then do not submit the request. A submitted request (issue) is publicly visible with your GitHub name. <a className="text-accent hover:underline" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub's privacy statement</a> applies.</li><li><strong className="text-ink">Via email:</strong> your email program opens a message to us that holds your pipeline. It is transmitted only when you send it.</li></ul>
      <p>We process the request to answer it (Art. 6(1)(b) and (f) GDPR).</p>
      <h2 className="pt-4 text-xl font-semibold text-ink">AI skill</h2>
      <p>The skill is assembled and downloaded in your browser. An AI assistant that uses it may fetch the current tool list from builder.biodatum.io; the section "Hosting" applies. What you tell the assistant is processed by its provider under the provider's own terms; we do not receive it.</p>
      <h2 className="pt-4 text-xl font-semibold text-ink">Contact</h2>
      <p>If you email us, we process your message and address to answer you (Art. 6(1)(b) and (f) GDPR) and delete them once the matter is closed, unless legal retention duties apply.</p>
      {site.bookingUrl && (<>
      <h2 className="pt-4 text-xl font-semibold text-ink">Appointment booking</h2>
      <p>If you book a call, you are directed to a Google Calendar booking page (Google Ireland Ltd. / Google LLC). Google processes the data you enter there (name, email, message) and your usage data under its own privacy policy. We use your details only for the appointment (Art. 6(1)(b) GDPR). Google LLC is certified under the EU-U.S. Data Privacy Framework. You can contact us by email instead.</p>
      </>)}
      <h2 className="pt-4 text-xl font-semibold text-ink">Your rights</h2>
      <p>You have the right of access, rectification, erasure, restriction of processing and data portability. <strong className="text-ink">You may object at any time to processing based on Art. 6(1)(f) GDPR (Art. 21 GDPR).</strong> You also have the right to complain to a supervisory authority (in Bavaria: the Bavarian State Office for Data Protection Supervision, BayLDA).</p>
      </div>
    </Page>
  )
}
