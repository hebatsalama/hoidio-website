/*
 * Website statistics (Google Analytics 4), set up without cookies.
 * - Nothing is stored on the visitor's device: no cookies, no local or session storage.
 *   Google Analytics 4 has no built-in cookieless switch, so this file gives
 *   document.cookie an in-memory stand-in on this page. GA writes its _ga cookies there,
 *   they vanish when the page closes, and the browser never stores them.
 *   (The site itself uses no cookies, so nothing else is affected.)
 *   Tested 4 Dec 2026: page views reach GA, browser cookie jar and storage stay empty.
 * - analytics_storage is "granted" so GA4 shows the visits in its reports. Ad storage and
 *   all other consent types stay denied. Each page load counts as a new visitor.
 * - No Google signals, no ad personalisation, no user IDs, no advertising features.
 * - Counts visits, pages viewed, where visitors came from (e.g. Google, LinkedIn) and country/device.
 * The app itself sends nothing to Google Analytics. See the privacy policy, "Website statistics".
 */
(function () {
  var jar = {};
  try {
    Object.defineProperty(document, 'cookie', {
      configurable: true,
      get: function () {
        return Object.keys(jar).map(function (k) { return k + '=' + jar[k]; }).join('; ');
      },
      set: function (value) {
        var m = /^\s*([^=;]+)=([^;]*)/.exec(String(value));
        if (!m) return;
        var name = m[1].trim();
        var exp = /;\s*expires=([^;]+)/i.exec(value);
        var maxAge = /;\s*max-age=(-?\d+)/i.exec(value);
        if ((exp && new Date(exp[1]) < new Date()) || (maxAge && +maxAge[1] <= 0)) {
          delete jar[name];
        } else {
          jar[name] = m[2];
        }
      }
    });
  } catch (e) {
    return; // could not guarantee no cookies: do not load statistics at all
  }
  window.__hoidioNoCookies = true;
})();
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: window.__hoidioNoCookies ? 'granted' : 'denied',
  functionality_storage: 'denied',
  personalization_storage: 'denied',
  security_storage: 'denied'
});
gtag('js', new Date());
gtag('config', 'G-91C7M618EW', {
  allow_google_signals: false,
  allow_ad_personalization_signals: false
});
/* Count taps on App Store / Google Play buttons ("store_click"), with which store and where
   on the page (header, hero, closing, other), so we can see where visitors stop. */
document.addEventListener('click', function (e) {
  var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
  if (!a) return;
  var store = /apps\.apple\.com/.test(a.href) ? 'app_store' : /play\.google\.com/.test(a.href) ? 'google_play' : '';
  if (!store) return;
  var place = a.closest('[data-place]');
  gtag('event', 'store_click', { store: store, place: place ? place.getAttribute('data-place') : 'other' });
});
