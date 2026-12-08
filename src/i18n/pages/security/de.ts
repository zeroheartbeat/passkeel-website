// Security page strings, German (formal "Sie"). Same shape as en.ts.
import type { SecurityStrings } from './en';

const security: SecurityStrings = {
  meta: {
    title: 'Sicherheit',
    description: 'Wie PassKeel Ihre Profile, Schlüssel und Ihr Konto schützt: Verschlüsselung vor dem Hochladen, Geheimnisse unter dem Datenschutz von Windows, Profile mit PIN-Sperre – und wie Sie eine Sicherheitslücke melden.',
  },
  hero: {
    eyebrow: 'Sicherheit',
    title: 'So werden Ihre Daten <span class="grad">geschützt</span>',
    lead: 'PassKeel verwaltet angemeldete Sitzungen – das macht es zu einem lohnenden Ziel für Angriffe. Hier steht klar und deutlich, was wir dagegen tun, einschließlich des Kompromisses, für den wir uns entschieden haben.',
    crumb: 'Sicherheit',
  },
  statements: [
    ['Verschlüsselt vor dem Hochladen', 'Profildaten und Schlüssel werden auf Ihrem Computer verschlüsselt (AES-GCM), bevor sie synchronisiert werden. Unsere Server speichern nur Chiffretext; wer lediglich eine Kopie unserer Datenbank hat, kann Ihre Profile nicht lesen.'],
    ['Ihr Passwort wird nie gesendet', 'Aus Ihrem Passwort werden auf Ihrem Computer Ihre Schlüssel abgeleitet (Argon2id). Der Server erhält nur einen Hash eines daraus abgeleiteten Anmeldeschlüssels.'],
    ['Zurücksetzen per E-Mail – offen gesagt', 'Damit Sie ein vergessenes Passwort zurücksetzen können, ohne Profile zu verlieren, bewahrt der Dienst eine versiegelte Wiederherstellungskopie Ihres Kontoschlüssels auf – unter einem Schlüssel, der getrennt von der Datenbank und ihren Backups liegt und nur zum Zurücksetzen dient. Jedes Zurücksetzen wird protokolliert und Ihnen per E-Mail mitgeteilt. PassKeel könnte synchronisierte Profile also technisch entschlüsseln.'],
    ['Geheimnisse unter Windows-Schutz', 'Speicherschlüssel, Proxy-Passwörter, API-Schlüssel und Tokens auf Ihrem Computer sind verschlüsselt und durch den Datenschutz von Windows gesichert.'],
    ['Profile mit PIN-Sperre', 'Sperren Sie ein Profil mit Ihrer 6-stelligen Konto-PIN, die bei jedem Öffnen abgefragt wird. Blenden Sie Profile aus, bis die PIN eingegeben ist.'],
    ['Aktivitäts- und Audit-Protokolle', 'Jede Änderung, jedes Öffnen, jeder Export und Import auf Ihrem Computer wird protokolliert. Teams erhalten ein Audit-Protokoll über Anmeldungen, Öffnen und Schließen, Exporte und Rechteänderungen.'],
  ],
  appTitle: 'In der App',
  app: [
    'Die lokale API lauscht nur auf 127.0.0.1, verlangt einen API-Schlüssel und weist Anfragen von Webseiten ohne Schlüssel ab',
    'Die Browser-Engine öffnet keinen Debugging-Port; Automatisierung verbindet sich nur über die tokengeschützte Bridge von PassKeel',
    'Proxy-Passwörter und Speicherschlüssel erreichen den Browser nur über eine private Pipe, nie über eine Datei oder die Befehlszeile',
    'Updates sind signiert und werden vor der Installation geprüft; schlägt ein Update fehl, wird es automatisch zurückgesetzt',
    'Wird ein Teammitglied entfernt, werden die Schlüssel der Profile, auf die es Zugriff hatte, erneuert',
    'Anmeldung in zwei Schritten mit einer Authenticator-App (TOTP)',
  ],
  serversTitle: 'Auf unseren Servern',
  servers: [
    'Server in der Europäischen Union (Frankfurt, Deutschland)',
    'Verschlüsselung bei der Übertragung und im Ruhezustand; verschlüsselte Backups werden bis zu 30 Tage aufbewahrt',
    'Es werden keine Profildaten im Klartext an den Server gesendet',
    'Profile mit der Einstellung „Nur auf diesem Computer“ erreichen uns nie',
    'Zur Sicherheit, zur Missbrauchsabwehr und für rechtmäßige Anfragen erfassen wir, welchen Computer und welche Netzwerkadresse ein Konto nutzt, wie in der Datenschutzerklärung beschrieben – niemals Ihr Surfverhalten oder Profilinhalte',
  ],
  privacyLink: 'Datenschutzerklärung lesen',
  report: {
    title: 'Eine <span class="grad">Sicherheitslücke</span> melden',
    text: 'Wenn Sie glauben, ein Sicherheitsproblem in PassKeel, der Keel Engine oder unseren Servern gefunden zu haben, schreiben Sie an {mail} mit „Security report“ im Betreff. Beschreiben Sie die Schritte zum Nachstellen und die getestete Version (in der App: Settings &gt; About &gt; Copy version details).',
    rules: [
      'Bitte geben Sie uns angemessen Zeit, das Problem zu beheben, bevor Sie es öffentlich machen.',
      'Greifen Sie nicht auf Daten anderer zu, beeinträchtigen Sie den Dienst nicht und testen Sie nicht mit Konten, die Ihnen nicht gehören.',
      'Wir bestätigen den Eingang Ihrer Meldung und halten Sie auf dem Laufenden.',
    ],
    note: 'Vor der allgemeinen Verfügbarkeit planen wir eine unabhängige Sicherheitsprüfung. Wir zeigen keine Zertifizierungen, die wir nicht haben.',
  },
};

export default security;
