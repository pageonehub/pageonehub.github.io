/* Page One site search: filters the static index in assets/js/search-index.js */
(function () {
  'use strict';
  var data = window.PO_INDEX || [];
  var input = document.getElementById('q');
  var results = document.getElementById('results');
  var count = document.getElementById('count');
  if (!input || !results) return;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function render(q) {
    q = (q || '').trim().toLowerCase();
    results.innerHTML = '';
    if (!q) {
      count.textContent = 'Type a title, an author or a topic.';
      return;
    }
    var terms = q.split(/\s+/);
    var hits = data.filter(function (item) {
      var hay = (item.t + ' ' + item.d + ' ' + item.k + ' ' + item.w).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    });
    count.textContent = hits.length
      ? hits.length + (hits.length === 1 ? ' result' : ' results') + ' for “' + q + '”'
      : 'Nothing matched “' + q + '”. Try a shorter word, or browse the library.';
    hits.forEach(function (item) {
      var a = document.createElement('a');
      a.className = 'result';
      a.href = item.u;
      a.innerHTML = '<span class="result__kind">' + esc(item.k) + '</span>' +
                    '<span class="result__title">' + esc(item.t) + '</span>' +
                    '<span class="result__desc">' + esc(item.d) + '</span>';
      results.appendChild(a);
    });
  }

  var qs = new URLSearchParams(window.location.search).get('q') || '';
  input.value = qs;
  render(qs);
  input.addEventListener('input', function () { render(input.value); });
})();
