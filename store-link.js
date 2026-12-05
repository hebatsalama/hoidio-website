/*
 * Sends a phone straight to its own app store: iPhone and iPad to the App Store,
 * Android to Google Play. Other devices stay on the page and see both buttons.
 * The short wait lets the page view be counted (ga.js) before leaving.
 */
(function () {
  var ua = navigator.userAgent || '';
  var url = '';
  if (/android/i.test(ua)) {
    url = 'https://play.google.com/store/apps/details?id=com.hoidio.app';
  } else if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) {
    url = 'https://apps.apple.com/app/hoidio/id6831315840';
  }
  if (url) {
    setTimeout(function () { window.location.replace(url); }, 400);
  }
})();
