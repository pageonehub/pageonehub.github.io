/* Page One library: genre filter, A to Z / year sort, title filter */
(function () {
  'use strict';
  var grid = document.getElementById('libgrid');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.bcard'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var sortBtn = document.getElementById('sortBtn');
  var search = document.getElementById('libSearch');
  var empty = document.getElementById('libempty');
  var genre = 'all', sort = 'title', asc = true;

  function apply() {
    var q = (search && search.value || '').trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (card) {
      var g = card.getAttribute('data-genre');
      var hay = card.textContent.toLowerCase();
      var ok = (genre === 'all' || g === genre) && (!q || hay.indexOf(q) !== -1);
      card.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    if (empty) empty.hidden = shown > 0;
    var list = cards.slice().sort(function (a, b) {
      var ka = sort === 'year' ? +a.getAttribute('data-year') : a.getAttribute('data-title');
      var kb = sort === 'year' ? +b.getAttribute('data-year') : b.getAttribute('data-title');
      return (ka > kb ? 1 : ka < kb ? -1 : 0) * (asc ? 1 : -1);
    });
    list.forEach(function (card) { grid.appendChild(card); });
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('is-on'); });
      chip.classList.add('is-on');
      genre = chip.getAttribute('data-filter');
      apply();
    });
  });

  if (sortBtn) {
    sortBtn.addEventListener('click', function () {
      if (sort === 'title') { sort = 'year'; asc = true; sortBtn.textContent = 'Oldest first'; }
      else if (sort === 'year' && asc) { asc = false; sortBtn.textContent = 'Newest first'; }
      else { sort = 'title'; asc = true; sortBtn.textContent = 'A to Z'; }
      apply();
    });
  }

  if (search) search.addEventListener('input', apply);
  apply();
})();
