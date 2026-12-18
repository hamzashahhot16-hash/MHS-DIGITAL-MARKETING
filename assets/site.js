/* scalemax:site-kit v1 — fixed starter script. Studio manages this file; edits to it are not kept. */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  function setupMenus() {
    each(doc.querySelectorAll('[data-menu-toggle]'), function (toggle) {
      var id = toggle.getAttribute('aria-controls');
      var menu = (id && doc.getElementById(id)) || doc.querySelector('[data-menu]');
      if (!menu) return;
      var set = function (open) {
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) menu.removeAttribute('hidden'); else menu.setAttribute('hidden', '');
        root.classList.toggle('menu-open', open);
      };
      toggle.addEventListener('click', function () {
        set(toggle.getAttribute('aria-expanded') !== 'true');
      });
      menu.addEventListener('click', function (event) {
        var target = event.target;
        if (target && target.closest && target.closest('a')) set(false);
      });
      doc.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
          set(false);
          toggle.focus();
        }
      });
    });
  }

  function setupReveal() {
    var items = doc.querySelectorAll('.reveal');
    if (!items.length) return;
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    // Without an observer, or for a visitor who asked for less motion, the
    // 'js' class is never added — so nothing is ever hidden.
    if (reduce || !('IntersectionObserver' in window)) return;
    // Anything already in OR ABOVE the viewport on load is shown as it is —
    // no animation for content the visitor can already see (or scrolled past).
    var viewport = window.innerHeight || root.clientHeight;
    each(items, function (el) {
      if (el.getBoundingClientRect().top < viewport) el.classList.add('is-visible');
    });
    root.classList.add('js');
    var observer = new IntersectionObserver(function (entries) {
      each(entries, function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0 });
    each(items, function (el) {
      if (!el.classList.contains('is-visible')) observer.observe(el);
    });
  }

  function setupYear() {
    var year = String(new Date().getFullYear());
    each(doc.querySelectorAll('[data-year]'), function (el) { el.textContent = year; });
  }

  function setupCurrentLink() {
    var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    each(doc.querySelectorAll('a.nav-link[href]'), function (link) {
      if (link.hasAttribute('aria-current')) return;
      var href = (link.getAttribute('href') || '').split('#')[0].split('?')[0];
      var file = (href.split('/').pop() || '').toLowerCase();
      if (!file && href === '') return;
      if ((file || 'index.html') === here) link.setAttribute('aria-current', 'page');
    });
  }

  function start() {
    var steps = [setupMenus, setupReveal, setupYear, setupCurrentLink];
    for (var i = 0; i < steps.length; i += 1) {
      // One failing step must not take the others down with it.
      try { steps[i](); } catch (error) { if (window.console) console.warn('site.js', error); }
    }
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start);
  else start();
})();
