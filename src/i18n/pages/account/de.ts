import type { AccountStrings } from './en';

// App labels (Account, Forgot password?, delete account) stay as the app shows them.
const account: AccountStrings = {
  meta: {
    title: 'Tarif verwalten',
    description: 'Kaufen Sie einen PassKeel-Tarif mit der E-Mail-Adresse Ihres PassKeel-Kontos; der Tarif richtet sich nach der E-Mail-Adresse. Ändern oder kündigen Sie ihn im Kundenportal von Polar.',
  },
  hero: {
    eyebrow: 'Konto',
    title: 'Ihren <span class="grad">PassKeel-Tarif</span> verwalten',
    lead: 'Ihr Tarif richtet sich nach der E-Mail-Adresse, mit der Sie bezahlen. Konten werden in der PassKeel-App erstellt; Abonnements werden im Kundenportal von Polar verwaltet.',
    crumb: 'Tarif verwalten',
  },
  billing: {
    title: 'Tarif verwalten',
    steps: [
      '<b class="text-ink">Kaufen Sie auf der <a href="{pricing}" class="link">Preisseite</a></b> mit der E-Mail-Adresse Ihres PassKeel-Kontos. Die E-Mail-Adresse geben Sie beim Bezahlvorgang von Polar ein; eine Anmeldung hier ist nicht nötig.',
      '<b class="text-ink">Der Tarif richtet sich nach der E-Mail-Adresse.</b> Gibt es ein Konto mit dieser E-Mail-Adresse, wechselt es innerhalb von Sekunden in den neuen Tarif, und die App übernimmt ihn beim nächsten Abgleich mit dem Server.',
      '<b class="text-ink">Neue E-Mail-Adresse?</b> Laden Sie PassKeel aus dem Microsoft Store herunter und erstellen Sie Ihr Konto in der App mit derselben E-Mail-Adresse; der Tarif wird angewendet, sobald Sie die Adresse bestätigt haben.',
    ],
    portalButton: 'Abonnement verwalten',
    download: 'PassKeel herunterladen',
    note: 'Um ein Abonnement zu ändern oder zu kündigen, schreiben Sie von der E-Mail-Adresse, mit der Sie bezahlt haben, an <a href="mailto:support@passkeel.com" class="link">support@passkeel.com</a>.',
    noteWithPortal: '„Abonnement verwalten“ öffnet das Kundenportal von Polar: Melden Sie sich dort mit der E-Mail-Adresse an, mit der Sie bezahlt haben (per Einmalcode), und ändern oder kündigen Sie dann Ihren Tarif und sehen Sie Ihre Rechnungen ein.',
  },
  cards: [
    { title: 'Tarif ändern oder kündigen', text: 'Im Kundenportal von Polar: Melden Sie sich dort mit der E-Mail-Adresse an, mit der Sie bezahlt haben (Sie erhalten einen Einmalcode). Nach einer Kündigung behalten Sie Ihren Tarif bis zum Ende des bezahlten Zeitraums, danach gilt der Tarif Free. Es wird nichts gelöscht.' },
    { title: 'Quittungen und Rechnungen', text: 'Polar, unser Zahlungsanbieter und Verkäufer (Merchant of Record), sendet Ihnen die Quittungen per E-Mail. Rechnungen finden Sie auch im Kundenportal.' },
    { title: 'Doppelt gekauft oder mit der falschen E-Mail-Adresse?', text: 'Schreiben Sie an <a href="mailto:support@passkeel.com" class="link">support@passkeel.com</a>. Doppelte Käufe erstatten wir, und wir können einen Tarif auf das richtige Konto übertragen.' },
    { title: 'Ihr Konto verwalten Sie in der App', text: 'Öffnen Sie <b>Account</b> im Menü (oder mit Strg+9): E-Mail-Adresse und Bestätigung, Tarif und Nutzung, Ihre Computer, Anmeldesitzungen, Zwei-Schritt-Anmeldung und Kontolöschung.' },
    { title: 'Passwort vergessen', text: 'Wählen Sie auf der Anmeldeseite der App <b>Forgot password?</b>. Wir senden Ihnen einen Link zur einmaligen Verwendung per E-Mail; Ihre synchronisierten Profile bleiben nach dem Zurücksetzen nutzbar.' },
    { title: 'Konto löschen', text: 'In der App: Account &gt; delete account. Es gibt eine Karenzzeit von 7 Tagen; danach werden Ihre Daten gelöscht, und synchronisierte Profile werden unlesbar. Kündigen Sie zuvor ein laufendes kostenpflichtiges Abonnement im Kundenportal.' },
  ],
};

export default account;
