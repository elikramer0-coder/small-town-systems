// Prices page: tapping a plan shows what that plan includes.
// Starter is the base; Plus and Premium show what they add on top (pricing.json lists "plus" and "premium").
// Without this script the page still works: every plan's summary and every list shows, and "See what's included" jumps to the section.
(function () {
  var section = document.querySelector('[data-included]');
  if (!section) return;
  var tabs = section.querySelector('[data-plan-tabs]');
  var title = section.querySelector('[data-plan-title]');
  var nameEl = section.querySelector('[data-plan-name]');
  var shown = section.querySelectorAll('[data-show-for]');
  var heading = section.querySelector('h2');
  var panels = section.querySelectorAll('[data-plan-panel]');
  var cards = document.querySelectorAll('.plan[data-plan]');
  if (!tabs || !panels.length) return;

  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  function pick(id, ring) {
    var name = '';
    each(panels, function (p) {
      var on = p.getAttribute('data-plan-panel') === id;
      p.hidden = !on;
      if (on) name = p.querySelector('.plan-sum-name').textContent;
    });
    each(tabs.querySelectorAll('[data-pick]'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-pick') === id ? 'true' : 'false');
    });
    if (ring) each(cards, function (c) { c.classList.toggle('is-picked', c.getAttribute('data-plan') === id); });
    nameEl.textContent = name;
    each(shown, function (el) { el.hidden = (' ' + el.getAttribute('data-show-for') + ' ').indexOf(' ' + id + ' ') < 0; });
    title.hidden = false;
  }

  section.classList.add('has-plans');
  tabs.hidden = false;
  pick('starter', false);

  each(tabs.querySelectorAll('[data-pick]'), function (b) {
    b.addEventListener('click', function () { pick(b.getAttribute('data-pick'), true); });
  });

  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  each(cards, function (card) {
    card.addEventListener('click', function (e) {
      e.preventDefault();
      pick(card.getAttribute('data-plan'), true);
      section.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      if (heading) heading.focus({ preventScroll: true });
    });
  });
})();
