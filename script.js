(function () {
  var btn = document.getElementById('acc-btn');
  var panel = document.getElementById('acc-panel');
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    panel.hidden = open;
  });

  var targets = Array.prototype.slice.call(document.querySelectorAll('.panel, .acc-btn'));
  function clearGlow() { targets.forEach(function (t) { t.classList.remove('glow'); }); }
  document.addEventListener('click', function (e) {
    var hit = e.target.closest('.panel, .acc-btn');
    clearGlow();
    if (hit) hit.classList.add('glow');
  });
})();
