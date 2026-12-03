/* HolidayHub connection settings: SELF-HOSTED version.
   At cut-over (Stage 3) this file replaces config.js on the server:
       cp config.selfhosted.js config.js
   after you have pasted the ANON_KEY from /opt/stacks/supabase-project/.env below. */
window.HOLIDAYHUB_CONFIG = {
  // The API is served from the same address as the app, whatever that address is
  // (holidayhub.jlab.internal now, your public domain later). Nothing to edit here.
  url: window.location.origin,

  // Paste the value of ANON_KEY from /opt/stacks/supabase-project/.env between the quotes.
  key: 'PASTE_ANON_KEY_HERE',

  // The one account that can sign in until invitations exist (Stage 6).
  ownerEmail: 'joshua_isaac@me.com'
};
