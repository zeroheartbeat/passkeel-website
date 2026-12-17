// /pricing strings that the browser needs (live plan numbers, the comparison toggle, checkout messages), English.
// The page's script imports client-en/de/fr and picks one by <html lang>; keep these files small.
// `plan` is the plan text of src/lib/plans.ts (cards and comparison table, built and refreshed live).
import { PLAN_TEXT_EN, type PlanText } from '../../../lib/plans';

const client = {
  plan: PLAN_TEXT_EN as PlanText,
  showCompare: 'Show detailed comparison',
  hideCompare: 'Hide detailed comparison',
  seatsBetween: 'Choose between {min} and {max} members.',
  seatsAtLeast: 'Choose at least {min} members.',
  opening: 'Opening checkout…',
  /** Shown when the server gives no message of its own. */
  httpError: 'Checkout couldn’t start (HTTP {status}). Try again in a minute.',
  retryAfter: 'Try again in {s} seconds.',
  unreachable: 'Can’t reach the PassKeel service right now. Try again in a minute.',
  choose: 'Choose {plan}',
  /** A plan that sells extra members; {n} = members included. */
  noteSeats: 'From {n} members. Secure checkout by Polar; cancel any time.',
  note: 'Secure checkout by Polar; cancel any time.',
  footOpen: 'Prices in US dollars, before any taxes. Polar, our payment provider and merchant of record, sends receipts and invoices; change or cancel a plan in Polar’s customer portal. Launch prices are locked for early customers for as long as they stay subscribed.',
  /** The FAQ question whose answer changes once checkout is open (must equal faq.items[0].q in en.ts). */
  faqQ: 'Can I buy a paid plan today?',
  faqA: 'Yes. Choose a plan above and pay securely through Polar, our merchant of record, with the e-mail of your PassKeel account. The plan follows that e-mail: if you already have an account, it changes within seconds; if not, create your account in the PassKeel app with the same e-mail and the plan is applied once you confirm it. Launch prices are locked for as long as you stay subscribed.',
};

export type PricingClientStrings = typeof client;
export default client;
