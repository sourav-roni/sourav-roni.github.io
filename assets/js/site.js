// Theme switch: remembers the choice; until one is made the page follows the browser (light if none).
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function isDark() {
    var t = root.getAttribute('data-theme');
    return t ? t === 'dark' : mq.matches;
  }
  function sync() { btn.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme'); }
  btn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    sync();
  });
  sync();
})();

// Private visit counter: one invisible request per page view on the live site only.
// The count is not shown anywhere on the page; check it at https://hits.sh/sourav-roni.github.io/
(function () {
  if (location.hostname !== 'sourav-roni.github.io') return;
  var img = new Image();
  img.referrerPolicy = 'no-referrer';
  img.src = 'https://hits.sh/sourav-roni.github.io.svg';
})();
