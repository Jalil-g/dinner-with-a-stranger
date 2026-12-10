// Facts the privacy note needs that only the organizers can supply.
// PLACEHOLDERS: fill these in before anyone real signs up. They render
// verbatim (brackets included) so a missing value is obvious on the page.
export const ORGANIZERS = "[organizer names]";
export const CONTACT_EMAIL = "[contact email]";
export const RETENTION = "[until the end of the term]";

/** True once every placeholder above has been replaced. */
export const PRIVACY_FACTS_FILLED = ![ORGANIZERS, CONTACT_EMAIL, RETENTION].some((v) => v.startsWith("["));
