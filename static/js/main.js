(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (!header || !toggle) return;

  function close() {
    header.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', function () {
    var open = header.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  Array.prototype.forEach.call(
    header.querySelectorAll('.primary-nav a'),
    function (link) { link.addEventListener('click', close); }
  );

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });

  var mq = window.matchMedia('(min-width: 861px)');
  if (mq.addEventListener) {
    mq.addEventListener('change', function (e) { if (e.matches) close(); });
  }
})();
