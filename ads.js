/*
 * Advertising measurement (Meta Pixel), home pages only, set up without cookies and without a banner.
 * - Tells Meta that a page of hoidio.com was opened, and when a store button is tapped,
 *   so we can see whether our Facebook and Instagram ads bring visitors.
 * - Nothing is stored on the visitor's device. This file runs only when ga.js has put its
 *   in-memory stand-in for document.cookie in place, so the pixel's _fbp / _fbc cookies live
 *   only in the page's memory and vanish when it closes. It also gives the pixel in-memory
 *   stand-ins for local and session storage. (The site itself uses neither.)
 * - No advanced matching (no names, emails or phone numbers), and automatic collection of
 *   button texts and page metadata is turned off.
 * - Visitors whose browser sends Global Privacy Control or Do Not Track are not measured.
 * The app itself contains no Meta Pixel. See the privacy policy, "Advertising measurement".
 * No consent banner: decided by Ahmed on 6 Dec 2026 after legal advice.
 */
(function () {
  if (!window.__hoidioNoCookies) return; // cookies could reach the browser: do not load
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;

  function memoryStore() {
    var data = {};
    return {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null; },
      setItem: function (k, v) { data[k] = String(v); },
      removeItem: function (k) { delete data[k]; },
      clear: function () { data = {}; },
      key: function (i) { return Object.keys(data)[i] || null; },
      get length() { return Object.keys(data).length; }
    };
  }
  try {
    Object.defineProperty(window, 'localStorage', { configurable: true, value: memoryStore() });
    Object.defineProperty(window, 'sessionStorage', { configurable: true, value: memoryStore() });
  } catch (e) {
    return; // could not guarantee that nothing is stored: do not load
  }

  var PIXEL = '1810966210179693';
  var fbq = window.fbq = function () {
    fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
  };
  window._fbq = fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(s);

  fbq('set', 'autoConfig', false, PIXEL);
  fbq('init', PIXEL);
  fbq('track', 'PageView');

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var store = /apps\.apple\.com/.test(a.href) ? 'app_store' : /play\.google\.com/.test(a.href) ? 'google_play' : '';
    if (store) fbq('trackCustom', 'StoreClick', { store: store });
  });
})();
