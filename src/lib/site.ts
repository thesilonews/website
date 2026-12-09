// Site settings Ryan fills in. Every value marked TO FILL is empty on purpose: the page that needs it shows a plain
// "not set up yet" line instead of a broken button, and `bun scripts/check-build.ts` lists what is still empty.

export const SITE = {
  name: "The Silo",
  url: "https://thesilonews.com",
  description: "Sources for every Silo video: the record behind each thing we say about Kimball, Cheyenne and the Nebraska Panhandle.",
  contactEmail: "ryan@spatialstoriesmedia.com",
  // The map of the Morrill Fire, carried over from the old site's header.
  fireMapUrl: "https://morrillfire.thesilonews.com",
} as const;

export const SUPPORT = {
  // TO FILL: the Stripe Payment Link for a one-time gift where the customer chooses the amount
  // (Stripe Dashboard: Payment Links, New, "Customers choose what to pay"). Paste the https://buy.stripe.com/... URL.
  giveOnceUrl: "",
  // TO FILL: the Stripe Payment Link for a $5 monthly subscription (a recurring $5/month price).
  monthlyUrl: "",
} as const;

export const NEWSLETTER = {
  // TO FILL: the Buttondown username (the part after buttondown.com/ on the newsletter's public page).
  // The form posts straight to Buttondown's embed endpoint, so the site needs no server or API key.
  buttondownUsername: "thesilonews",
} as const;

/** The Buttondown embed form endpoint, or null until the username is filled in. */
export function buttondownAction(username: string = NEWSLETTER.buttondownUsername): string | null {
  const u = username.trim();
  if (!u) return null;
  if (!/^[A-Za-z0-9_-]+$/.test(u)) throw new Error(`NEWSLETTER.buttondownUsername has characters Buttondown does not allow: "${u}"`);
  return `https://buttondown.com/api/emails/embed-subscribe/${u}`;
}

/** A Stripe Payment Link, or null when it is not filled in yet. Throws on anything that is not a Stripe link. */
export function stripeLink(url: string): string | null {
  const u = url.trim();
  if (!u) return null;
  let parsed: URL;
  try {
    parsed = new URL(u);
  } catch {
    throw new Error(`SUPPORT link is not a URL: "${u}"`);
  }
  // buy.stripe.com, or a custom Payment Links domain on thesilonews.com if Ryan sets one up in Stripe.
  if (parsed.protocol !== "https:" || !/(^|\.)(stripe\.com|thesilonews\.com)$/.test(parsed.hostname)) {
    throw new Error(`SUPPORT link must be an https Stripe Payment Link (buy.stripe.com or a thesilonews.com payments domain): "${u}"`);
  }
  return parsed.toString();
}
