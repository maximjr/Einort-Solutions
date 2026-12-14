/*
 * EINORT ERP landing page behaviour. Plain script, loaded deferred after GSAP 3.15.1 and
 * ScrollTrigger (Standard licence, served from this site). Everything here is an enhancement:
 * without it the page shows every section in its final state.
 *
 * - menu: mobile menu button, header state on scroll, current section in the nav
 * - tabs: the five roles (WAI-ARIA tabs, arrow keys)
 * - billing: monthly / yearly price switch
 * - motion (only without prefers-reduced-motion): hero entrance, the product frame
 *   straightening as it scrolls in (desktop), tile reveals, the offline sync sequence
 */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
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
        if (window.gsap && !reduced()) {
          window.gsap.fromTo(
            '[data-plans] .amount',
            { y: 8, opacity: 0.2 },
            { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out', stagger: 0.04 },
          );
        }
      });
    });
  }

  /* ---------- Motion ---------- */
  function reduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) {
    root.classList.add('motion-ready');
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  // If the scripts arrived late, the CSS fallback has already shown the hero: skip the entrance.
  var late = performance.now() > 1400;
  var mm = gsap.matchMedia();

  mm.add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 900px)',
    },
    function (ctx) {
      var c = ctx.conditions;
      if (!c.motion) {
        root.classList.add('motion-ready');
        return;
      }

      // Hero entrance: copy, then the product, then the floating panels.
      var enter = $$('[data-enter]');
      var stage = $('[data-stage]');
      var floats = $$('[data-float]');
      if (!late) {
        gsap.set(enter, { opacity: 0, y: 22 });
        gsap.set(stage, { opacity: 0, y: 60 });
        if (c.desktop) gsap.set(floats, { opacity: 0, y: 30, scale: 0.96 });
      }
      root.classList.add('motion-ready');
      var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (!late) {
        tl.to(enter, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 })
          .to(stage, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out' }, '-=0.45')
          .to(
            floats,
            { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.12, clearProps: 'scale' },
            '-=0.6',
          );
      }

      if (c.desktop) {
        // Floating panels drift gently once they are in.
        floats.forEach(function (el, i) {
          tl.add(
            gsap.to(el, {
              y: i % 2 ? 8 : -8,
              duration: 3.2 + i * 0.6,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
            }),
          );
        });
        // The tilted frame straightens as it scrolls into view.
        gsap.fromTo(
          '[data-frame]',
          { rotateX: 9, scale: 0.97 },
          {
            rotateX: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: stage,
              start: 'top 75%',
              end: 'top 15%',
              scrub: 0.6,
            },
          },
        );
      }

      // Feature tiles, price cards and the two ways: one gentle reveal per batch.
      gsap.set('[data-reveal]', { opacity: 0, y: 26 });
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%',
        once: true,
        onEnter: function (batch) {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.08,
            overwrite: true,
          });
        },
      });

      // Offline: the network drops, three sales wait on the device, then each is sent once.
      var sync = $('[data-sync]');
      if (sync) {
        var status = $('[data-status]', sync);
        var label = status ? $('span', status) : null;
        var tokens = $$('[data-token]', sync);
        var done = $$('[data-done]', sync);
        var ok = $('[data-ok]', sync);
        var pulse = $('[data-pulse]', sync);
        var line = $('.sync-line', sync);
        var replay = $('[data-replay]', sync);
        var vertical = function () {
          return line.offsetHeight > line.offsetWidth;
        };
        var setStatus = function (online) {
          status.classList.toggle('is-offline', !online);
          label.textContent = status.getAttribute(online ? 'data-online' : 'data-offline');
        };
        var seq = gsap.timeline({ paused: true });
        seq
          .call(function () {
            setStatus(false);
          })
          .set(tokens, { opacity: 0, x: -10 })
          .set(done, { opacity: 0, x: -10 })
          .set(ok, { opacity: 0 })
          .to(tokens, { opacity: 1, x: 0, duration: 0.45, stagger: 0.45, ease: 'power2.out' }, 0.3)
          .call(
            function () {
              setStatus(true);
            },
            null,
            '+=0.5',
          );
        tokens.forEach(function (token, i) {
          var at = 2.4 + i * 0.7;
          seq
            .fromTo(
              pulse,
              { opacity: 1, x: 0, y: 0 },
              {
                opacity: 1,
                x: function () {
                  return vertical() ? 0 : line.offsetWidth - 12;
                },
                y: function () {
                  return vertical() ? line.offsetHeight - 12 : 0;
                },
                duration: 0.55,
                ease: 'power1.inOut',
                immediateRender: false,
              },
              at,
            )
            .to(token, { opacity: 0.45, duration: 0.25 }, at)
            .to(pulse, { opacity: 0, duration: 0.15 }, at + 0.55)
            .to(done[i], { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' }, at + 0.5);
        });
        seq
          .to(ok, { opacity: 1, duration: 0.4 })
          .to(tokens, { opacity: 1, duration: 0.4 }, '+=0.6');

        ScrollTrigger.create({
          trigger: sync,
          start: 'top 70%',
          once: true,
          onEnter: function () {
            seq.play(0);
          },
        });
        if (replay) {
          var onReplay = function () {
            seq.play(0);
          };
          replay.addEventListener('click', onReplay);
          return function () {
            replay.removeEventListener('click', onReplay);
            seq.progress(1).kill();
            setStatus(true);
          };
        }
      }
    },
  );

  // Late fonts and images can move trigger positions.
  window.addEventListener('load', function () {
    ScrollTrigger.refresh();
  });
})();
