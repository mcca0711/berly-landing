// Berly price and checkout links: the single place to change them.
//
// Launch price $349 until the end of January 31, 2027 (Pacific time), then $449.
// The switch happens automatically in the browser at LAUNCH_ENDS_UTC. On
// February 1, 2027 also deactivate the $349 payment link in Stripe, so an old
// open page cannot still sell at the launch price.
//
// BEFORE DEPLOYING: paste the two Stripe payment link URLs below. While a link
// is empty, buy buttons fall back to the pricing section instead of a checkout.
(function () {
  'use strict';

  var LAUNCH_LINK = 'https://buy.stripe.com/7sYbJ1gr1fCcaO16H4eZ202'; // Stripe payment link for $349 (launch price)
  var REGULAR_LINK = ''; // Stripe payment link for $449
  var LAUNCH_ENDS_UTC = Date.parse('2027-02-01T08:00:00Z'); // midnight Pacific, start of Feb 1

  var launch = Date.now() < LAUNCH_ENDS_UTC;
  var link = launch ? LAUNCH_LINK : REGULAR_LINK;

  function apply() {
    document.querySelectorAll('[data-buy-link]').forEach(function (a) {
      if (link) {
        a.setAttribute('href', link);
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener');
      } else {
        // No checkout link yet: stay on this page and go to the pricing section.
        a.setAttribute('href', '/#pricing');
        a.removeAttribute('target');
      }
    });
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
