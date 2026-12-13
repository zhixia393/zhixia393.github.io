/*
  Sign-in guard for app pages. Load it first in <head>, before anything else:
    <script src="/guard.js"></script>

  If no saved sign-in is found, the visitor is sent to the home page to sign in,
  then returned to the page they asked for.

  This is a convenience gate, not real security. GitHub Pages serves every file
  to anyone, so the page source can still be fetched directly. Data is protected
  by Supabase row-level security, not by this file.
*/
(function () {
  var KEY = 'sb-hzhtiuoqlsxeomecttgd-auth-token'; // supabase-js v2 default storage key
  var HOME = '/';

  function signedIn() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || 'null');
      // A refresh token means supabase-js can renew the session even if the access token has expired.
      return !!(s && (s.refresh_token || s.access_token));
    } catch (e) {
      // Storage blocked (some private modes): don't lock the person out of their own page.
      return true;
    }
  }

  // Let Supabase email links (confirm, password reset) through so the page can finish them.
  function authLink() {
    return /(access_token|refresh_token|error_description|type=recovery)=/.test(location.hash) ||
      /[?&](code|token_hash|error_description)=/.test(location.search);
  }

  function toSignIn() {
    var here = location.pathname + location.search + location.hash;
    location.replace(HOME + '?next=' + encodeURIComponent(here));
  }

  window.siteGuard = { signedIn: signedIn, toSignIn: toSignIn };

  if (!signedIn() && !authLink()) {
    document.documentElement.style.visibility = 'hidden';
    toSignIn();
    return;
  }

  // Signing out in another tab removes the saved session: leave this page too.
  window.addEventListener('storage', function (e) {
    if ((e.key === KEY || e.key === null) && !signedIn()) toSignIn();
  });
})();
