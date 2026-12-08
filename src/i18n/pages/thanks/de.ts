import type { ThanksStrings } from './en';

const thanks: ThanksStrings = {
  meta: {
    title: 'Zahlung erhalten',
    description: 'Ihr PassKeel-Tarif richtet sich nach der E-Mail-Adresse, die Sie beim Bezahlen angegeben haben.',
  },
  hero: {
    eyebrow: 'Vielen Dank',
    title: 'Zahlung erhalten. <span class="grad">Bitte prüfen Sie Ihre E-Mails.</span>',
    lead: 'Wir haben eine Nachricht an die E-Mail-Adresse gesendet, die Sie beim Bezahlen angegeben haben. Ihr Tarif gehört zu dieser E-Mail-Adresse.',
  },
  nextAria: 'Wie es weitergeht',
  existing: {
    title: 'Sie haben bereits ein PassKeel-Konto mit dieser E-Mail-Adresse?',
    text: 'Ihr Tarif ist aktiv. Öffnen Sie PassKeel: Ihre neuen Limits kommen innerhalb einer Minute an, beim nächsten Abgleich der App mit dem Server.',
  },
  newUser: {
    title: 'Neu bei PassKeel?',
    text: 'Laden Sie PassKeel aus dem Microsoft Store herunter und erstellen Sie Ihr Konto mit derselben E-Mail-Adresse; Ihr Tarif wird angewendet, sobald Sie die Adresse bestätigt haben.',
  },
  footer: 'Polar, unser Zahlungsanbieter und Verkäufer (Merchant of Record), sendet Ihnen die Quittung separat. Versehentlich eine andere E-Mail-Adresse verwendet oder doppelt bezahlt? Schreiben Sie an <a href="mailto:support@passkeel.com" class="link">support@passkeel.com</a>, und wir kümmern uns darum.',
};

export default thanks;
