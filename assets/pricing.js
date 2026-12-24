// Berly price and checkout links: the single place to change them.
//
// Launch price $349 until the end of January 31, 2027 (Pacific time), then $449.
// The switch happens automatically in the browser at LAUNCH_ENDS_UTC. On
// February 1, 2027 also deactivate the $349 payment link in Stripe, so an old
// open page cannot still sell at the launch price.
//
// BEFORE DEPLOYING: paste the two Stripe payment link URLs below. While a link
// is empty, buy buttons fall back to the pricing section instead of a checkout.
//
// Buyers reach a link only through buy.html, where they agree to the terms and
// confirm a business purchase from outside Quebec.
(function () {
  'use strict';

  var LAUNCH_LINK = 'https://buy.stripe.com/7sYbJ1gr1fCcaO16H4eZ202'; // Stripe payment link for $349 (launch price)
  var REGULAR_LINK = ''; // Stripe payment link for $449
  var LAUNCH_ENDS_UTC = Date.parse('2027-02-01T08:00:00Z'); // midnight Pacific, start of Feb 1

  var launch = Date.now() < LAUNCH_ENDS_UTC;
  var link = launch ? LAUNCH_LINK : REGULAR_LINK;

  function apply() {
    // Buy buttons open the agreement page (/buy). Only that page opens Stripe.
    document.querySelectorAll('[data-buy-link]').forEach(function (a) {
      // No checkout link yet: stay on the site and go to the pricing section.
      a.setAttribute('href', link ? '/buy' : '/#pricing');
      a.removeAttribute('target');
    });
    var button = document.querySelector('[data-checkout]');
    if (button) {
      var boxes = Array.prototype.slice.call(document.querySelectorAll('[data-agree]'));
      var agreed = function () { return boxes.every(function (b) { return b.checked; }); };
      var refresh = function () { button.disabled = !link || !agreed(); };
      boxes.forEach(function (b) { b.addEventListener('change', refresh); });
      button.addEventListener('click', function () {
        if (link && agreed()) window.location.href = link;
      });
      refresh();
    }
    document.querySelectorAll('[data-price-now]').forEach(function (el) {
      el.textContent = launch ? '$349' : '$449';
    });
    document.querySelectorAll('[data-price-terms]').forEach(function (el) {
      el.textContent = launch
        ? 'Launch price until January 31, 2027 (US Pacific time). $449 from February 1, 2027.'
        : 'One-time price.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', apply);
  } else {
    apply();
  }
})();
