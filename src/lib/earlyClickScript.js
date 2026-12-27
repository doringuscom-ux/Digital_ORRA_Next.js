// Runs from <head> before React loads. See useEarlyClick.js.
export const EARLY_CLICK_SCRIPT = `
(function () {
  var early = window.__earlyClicks = { ready: {}, last: null };
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-early-click]');
    var id = el && el.getAttribute('data-early-click');
    if (id && !early.ready[id]) early.last = id;
  }, true);
})();
`;
