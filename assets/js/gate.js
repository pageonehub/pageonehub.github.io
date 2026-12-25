/* Page One — the first-visit gate on the home page.
   First visit: the doors are closed and the page behind them is inert.
   Enter (or Escape) opens them and remembers the visit; "Enter as a guest"
   opens them without remembering, so the gate is still there next time. */
(function () {
  var gate = document.getElementById('gate');
  if (!gate) return;
  var enter = document.getElementById('enter');
  var guest = document.getElementById('guest');
  var panel = document.getElementById('gatePanel');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function entered() { return document.documentElement.classList.contains('entered'); }

  // everything except the gate itself is out of reach while the doors are shut
  var behind = [].filter.call(document.body.children, function (el) {
    return el !== gate && el.tagName !== 'SCRIPT' && el.tagName !== 'NOSCRIPT';
  });
  function lock(on) {
    behind.forEach(function (el) {
      if (on) { el.setAttribute('inert', ''); el.setAttribute('aria-hidden', 'true'); }
      else { el.removeAttribute('inert'); el.removeAttribute('aria-hidden'); }
    });
  }

  function open(remember) {
    if (entered()) return;
    document.documentElement.classList.add('entered');
    if (remember) { try { localStorage.setItem('po-gate-v1', '1'); } catch (e) {} }
    gate.setAttribute('aria-hidden', 'true');
    lock(false);
    var main = document.getElementById('main') || document.querySelector('main') || document.body;
    setTimeout(function () { try { main.focus({ preventScroll: true }); } catch (e) {} }, reduce ? 60 : 420);
  }

  if (enter) enter.addEventListener('click', function () { open(true); });
  if (guest) guest.addEventListener('click', function () { open(false); });

  document.addEventListener('keydown', function (e) {
    if (entered()) return;
    if (e.key === 'Escape') { open(true); return; }
    if (e.key === 'Tab' && enter && guest) {
      if (e.shiftKey && document.activeElement === enter) { e.preventDefault(); guest.focus(); }
      else if (!e.shiftKey && document.activeElement === guest) { e.preventDefault(); enter.focus(); }
      else if (document.activeElement !== enter && document.activeElement !== guest) { e.preventDefault(); enter.focus(); }
    }
  });

  if (!entered()) {
    lock(true);
    if (panel) setTimeout(function () { try { panel.focus({ preventScroll: true }); } catch (e) {} }, 120);
  }
})();
