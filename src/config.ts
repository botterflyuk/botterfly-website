/**
 * Site facts. Company number and the Formspree endpoint are the two
 * values the owner is expected to fill in. Everything else on the site
 * reads from this file.
 */

/** Shown in the footer and the privacy policy. */
export const companyNumber = "[to be added]";

/**
 * Paste a Formspree endpoint here, or leave this blank and set
 * PUBLIC_FORMSPREE_ENDPOINT for the build (see .env.example and DEPLOY.md).
 * Example: https://formspree.io/f/abcdwxyz
 * A blank or invalid value shows mailto links instead of the form.
 */
const FORMSPREE_ENDPOINT = "";

export const site = {
  name: "BOTTERFLY",
  legalName: "BOTTERFLY Ltd",
  url: "https://botterfly.co.uk",
  locale: "en-GB",
  email: "hello@botterfly.co.uk",
  instagramHandle: "@botterfly.8",
  instagramUrl: "https://www.instagram.com/botterfly.8/",
  companyNumber,
  copyrightYear: 2026,
  tagline: "Integrating Humans, Assets and Robotics.",
  description:
    "BOTTERFLY designs, deploys and monitors service robots, patrol robots, cleaning robots and AI video analytics for UK offices, warehouses and hospitality sites — all from a single live view.",
  address: {
    street: "71-75 Shelton Street",
    district: "Covent Garden",
    city: "London",
    postcode: "WC2H 9JQ",
    country: "United Kingdom",
    countryCode: "GB",
  },
} as const;

export const mailto = `mailto:${site.email}`;

export const assessmentMailto = `mailto:${site.email}?subject=${encodeURIComponent("Site assessment")}`;

function readFormEndpoint(): string {
  const fromEnv = (import.meta.env.PUBLIC_FORMSPREE_ENDPOINT ?? "").trim();
  const raw = fromEnv || FORMSPREE_ENDPOINT.trim();
  if (!raw) return "";
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return "";
    return url.toString();
  } catch {
    return "";
  }
}

/** Empty string means the contact block should use mailto. */
export const formEndpoint = readFormEndpoint();

export const addressLines = [
  site.address.street,
  site.address.district,
  `${site.address.city} ${site.address.postcode}`,
  site.address.country,
];

export const nav = [
  { href: "#solutions", label: "Solutions" },
  { href: "#robots", label: "Robots" },
  { href: "#software", label: "Software" },
  { href: "#industries", label: "Industries" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;
