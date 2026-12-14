/*
 * Where each "Book Now" button on a /book-service/... page sends people.
 *
 * Key   = the last part of the page address (reikimaster.ca/book-service/<key>/)
 * Value = the Calendly event link for that session or package.
 *
 * Anything not listed here opens Sharon's main Calendly page, which lists every
 * event type. To give a package its own booking + payment link, create the event
 * in Calendly (Event type > Collect payments with Stripe or PayPal), copy its link,
 * and add or update a line below.
 */
window.BOOKING_LINKS = {
  "_default": "https://calendly.com/sharoncampbell",

  // Reiki healing (in person)
  "one-hour-reiki-session-old":       "https://calendly.com/sharoncampbell/reiki-healing",
  "four-reiki-sessions-package":      "https://calendly.com/sharoncampbell/reiki-bundle-4-sessions",
  "eight-reiki-sessions-package":     "https://calendly.com/sharoncampbell/reiki-bundle-8-sessions",
  "12-reiki-sessions-package":        "https://calendly.com/sharoncampbell/reiki-bundle-12-sessions",

  // Distance Reiki
  "one-hour-distance-reiki-session":  "https://calendly.com/sharoncampbell/distance-reiki-healing-session",
  "4-distance-reiki-sessions-package":"https://calendly.com/sharoncampbell/distance-reiki-bundle-4-sessions",
  "8-distance-reiki-sessions-package":"https://calendly.com/sharoncampbell/distance-reiki-bundle-8-sessions",
  "12-distance-reiki-sessions-package":"https://calendly.com/sharoncampbell/distance-reiki-bundle-12-sessions"

  // Not yet in Calendly (they use the _default link until added):
  // one-chakra-balancing-session, 4-chakra-balancing-sessions, 8-chakra-balancing-sessions,
  // 12-chakra-balancing-sessions, one-mental-emotional-clearing-session,
  // 4-mental-emotional-clearing-sessions, 8-mental-emotional-clearing-sessions,
  // 12-mental-emotional-clearing-sessions, one-hour-equine-reiki-session,
  // four-equine-reiki-sessions, 8-equine-reiki-sessions-package, 12-equine-reiki-sessions,
  // one-integrated-session, 4-integrated-sessions, 8-integrated-sessions,
  // 12-integrated-sessions, reiki-package-1, reiki-package-2, reiki-package-3, reiki-package-4
};
