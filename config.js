/* HolidayHub connection settings.
   The one place that says where the app connects. Loaded by index.html,
   planner.html and corfu2026.html before anything else runs. */
window.HOLIDAYHUB_CONFIG = {
  // Where the Supabase API lives (today: the Supabase cloud project).
  url: 'https://dvrbanhjauioaravcwsz.supabase.co',

  // The public API key. Safe to ship in the page: the database's
  // row-level security rules do the protecting, not this key.
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR2cmJhbmhqYXVpb2FyYXZjd3N6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAxMzI4MDgsImV4cCI6MjA5NTcwODgwOH0.H-AJwVmq8eTpUy1uqENT0FUnnqb5DCXr3DVQy5i2xBE',

  // The one account that can sign in until invitations exist (Stage 6).
  ownerEmail: 'joshua_isaac@me.com'
};
