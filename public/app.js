// Utrecht Audio Tours – small progressive enhancements. The site works without this file.
(function () {
  // Filters on the comparison table
  var filterBox = document.querySelector('[data-filters]');
  if (filterBox) {
    var rows = Array.prototype.slice.call(document.querySelectorAll('[data-tour-row]'));
    var empty = document.querySelector('[data-empty]');
    var tests = {
      all: function () { return true; },
      short: function (r) { return r.dataset.short === '1'; },
      free: function (r) { return r.dataset.free === '1'; },
      multi: function (r) { return r.dataset.multi === '1'; },
      offline: function (r) { return r.dataset.offline === '1'; }
    };
    filterBox.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      filterBox.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      var test = tests[btn.dataset.filter] || tests.all;
      var shown = 0;
      rows.forEach(function (r) { var ok = test(r); r.hidden = !ok; if (ok) shown++; });
      if (empty) empty.hidden = shown !== 0;
    });
  }

  // Tabs on the contact page
  var tabs = document.querySelectorAll('[role="tab"]');
  function show(id) {
    tabs.forEach(function (t) {
      var on = t.getAttribute('aria-controls') === id;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () { show(t.getAttribute('aria-controls')); history.replaceState(null, '', '#' + t.id.replace('tab-', '')); });
  });
  if (tabs.length && location.hash === '#submit') show('panel-submit');

  // Friendly form submission (works with Formspree or any endpoint that accepts form posts)
  document.querySelectorAll('form[data-ajax]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      if (form.action.indexOf('[FORM_ID]') !== -1) { e.preventDefault(); alertBox(form, 'The form is not connected yet.', true); return; }
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(); form.reset(); alertBox(form, 'Thank you! We received your message and will reply soon.'); })
        .catch(function () { alertBox(form, 'Something went wrong. Please try again or email us.', true); })
        .then(function () { btn.disabled = false; });
    });
  });
  function alertBox(form, text, isError) {
    var box = form.querySelector('[data-status]');
    box.textContent = text;
    box.style.color = isError ? '#9B2C1F' : '#0A4C44';
  }
})();
