/*
 * EINORT ERP landing page behaviour. One plain script, loaded deferred. Everything here is an
 * enhancement: without it the page shows every section in its final state.
 *
 * - menu: mobile menu button, header state on scroll, current section in the nav
 * - tabs: the five roles (WAI-ARIA tabs, arrow keys)
 * - billing: monthly / yearly price switch
 * - offline: the sync sequence, once when it comes into view and on "replay"
 *   (only without prefers-reduced-motion). All other motion is in site.css.
 */
(function () {
  'use strict';
  var doc = document;
  var $ = function (sel, el) {
    return (el || doc).querySelector(sel);
  };
  var $$ = function (sel, el) {
    return Array.prototype.slice.call((el || doc).querySelectorAll(sel));
  };

  /* ---------- Header and menu ---------- */
  var header = $('[data-header]');
  var menuBtn = $('[data-menu-btn]');
  function setMenu(open) {
    if (!header || !menuBtn) return;
    header.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', menuBtn.getAttribute(open ? 'data-close' : 'data-open'));
    doc.documentElement.style.overflow = open ? 'hidden' : '';
    doc.body.style.overflow = open ? 'hidden' : '';
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    $$('[data-menu] a').forEach(function (a) {
      a.addEventListener('click', function () {
        setMenu(false);
      });
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
    window.matchMedia('(min-width: 1100px)').addEventListener('change', function (m) {
      if (m.matches) setMenu(false);
    });
  }
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Current section in the nav
  var navLinks = $$('.menu-links a[href^="#"]');
  if ('IntersectionObserver' in window && navLinks.length) {
    var byId = {};
    navLinks.forEach(function (a) {
      byId[a.getAttribute('href').slice(1)] = a;
    });
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var link = byId[entry.target.id];
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach(function (l) {
              l.classList.remove('is-current');
            });
            link.classList.add('is-current');
          } else {
            link.classList.remove('is-current');
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    Object.keys(byId).forEach(function (id) {
      var section = doc.getElementById(id);
      if (section) io.observe(section);
    });
  }

  /* ---------- Role tabs ---------- */
  $$('[data-tabs]').forEach(function (box) {
    var tabs = $$('[role="tab"]', box);
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = doc.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.classList.toggle('is-active', on);
      });
      if (focus) tab.focus();
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        select(tab, false);
      });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp')
          next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          select(next, true);
        }
      });
    });
  });

  /* ---------- Billing switch ---------- */
  var billing = $('[data-billing]');
  if (billing) {
    var buttons = $$('button[data-period]', billing);
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var period = btn.getAttribute('data-period');
        buttons.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        $$('[data-plans] [data-m]').forEach(function (el) {
          el.textContent = el.getAttribute('data-' + period);
        });
        if (!reduced()) {
          $$('[data-plans] .amount').forEach(function (el) {
            play(el, [{ opacity: 0.2, transform: 'translateY(8px)' }, {}], 350);
          });
        }
      });
    });
  }

  /* ---------- Offline sequence ---------- */
  function reduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches || !doc.body.animate;
  }
  function play(el, frames, duration, delay) {
    return el.animate(frames, {
      duration: duration,
      delay: delay || 0,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'backwards',
    });
  }

  // The network drops, three sales wait on the device, then each is sent once.
  var sync = $('[data-sync]');
  if (sync) {
    var status = $('[data-status]', sync);
    var label = $('span', status);
    var tokens = $$('[data-token]', sync);
    var done = $$('[data-done]', sync);
    var ok = $('[data-ok]', sync);
    var pulse = $('[data-pulse]', sync);
    var line = $('.sync-line', sync);
    var replay = $('[data-replay]', sync);
    var running = [];
    var timer = 0;
    var setStatus = function (online) {
      status.classList.toggle('is-offline', !online);
      label.textContent = status.getAttribute(online ? 'data-online' : 'data-offline');
    };
    var run = function () {
      clearTimeout(timer);
      running.forEach(function (a) {
        a.cancel();
      });
      setStatus(false);
      var hidden = { opacity: 0, transform: 'translateX(-10px)' };
      var down = line.offsetHeight > line.offsetWidth;
      var end = down
        ? 'translateY(' + (line.offsetHeight - 12) + 'px)'
        : 'translateX(' + (line.offsetWidth - 12) + 'px)';
      running = [play(ok, [{ opacity: 0 }, {}], 400, 4700)];
      tokens.forEach(function (token, i) {
        var at = 2400 + i * 700;
        running.push(
          play(token, [hidden, {}], 450, 300 + i * 450),
          play(done[i], [hidden, {}], 350, at + 500),
          pulse.animate(
            [
              { opacity: 1, transform: 'none' },
              { opacity: 1, transform: end, offset: 0.8 },
              { opacity: 0, transform: end },
            ],
            { duration: 690, delay: at, easing: 'ease-in-out' },
          ),
        );
      });
      timer = setTimeout(setStatus, 2150, true);
    };
    if (!reduced() && 'IntersectionObserver' in window) {
      var seen = new IntersectionObserver(
        function (entries) {
          if (!entries[0].isIntersecting) return;
          seen.disconnect();
          run();
        },
        { rootMargin: '0px 0px -30% 0px' },
      );
      seen.observe(sync);
    }
    if (replay)
      replay.addEventListener('click', function () {
        if (!reduced()) run();
      });
  }
})();
