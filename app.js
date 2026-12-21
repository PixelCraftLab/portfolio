(function () {
  "use strict";

  /* mobile menu */
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open menu");
      }
    });
  }

  /* reveal on scroll */
  var revealables = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealables.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealables.forEach(function (el, index) {
      el.style.transitionDelay = Math.min(index % 4, 3) * 60 + "ms";
      observer.observe(el);
    });
  }

  /* copy email */
  var copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    var label = copyBtn.textContent;
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email") || "";
      var done = function () {
        copyBtn.textContent = "Copied";
        setTimeout(function () {
          copyBtn.textContent = label;
        }, 1600);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, fallback);
      } else {
        fallback();
      }

      function fallback() {
        var input = document.createElement("textarea");
        input.value = email;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        try {
          document.execCommand("copy");
          done();
        } catch (error) {
          window.location.href = "mailto:" + email;
        }
        document.body.removeChild(input);
      }
    });
  }
})();

/* ---------- hero parallax with damped spring (ported from the previous site) ----------
   Original: motion/react useSpring(scrollYProgress, { damping: 60 }) with
   useTransform ranges [0, 0.5] -> mountain-3 70%, planets -20%, mountain-2 30%, mountain-1 0%.
   Same stiffness/mass defaults (100 / 1) and the same damping value. */
(function () {
  var layers = [
    { sel: ".bg-m3", to: 70 },
    { sel: ".bg-planets", to: -20 },
    { sel: ".bg-m2", to: 30 },
    { sel: ".bg-m1", to: 0 }
  ].map(function (l) {
    return { el: document.querySelector(l.sel), to: l.to };
  }).filter(function (l) { return !!l.el; });

  if (!layers.length) return;

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  var STIFFNESS = 100;
  var DAMPING = 60;
  var MASS = 1;

  var value = 0;
  var velocity = 0;
  var last = 0;

  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    var p = window.scrollY / max;
    return p < 0 ? 0 : p > 1 ? 1 : p;
  }

  function map(p, to) {
    var t = p >= 0.5 ? to : (p / 0.5) * to;
    return to >= 0 ? Math.min(to, Math.max(0, t)) : Math.max(to, Math.min(0, t));
  }

  function frame(now) {
    if (!last) last = now;
    var dt = Math.min(0.064, (now - last) / 1000);
    last = now;

    var target = progress();
    var accel = (STIFFNESS * (target - value) - DAMPING * velocity) / MASS;
    velocity += accel * dt;
    value += velocity * dt;

    for (var i = 0; i < layers.length; i++) {
      var y = map(value, layers[i].to);
      layers[i].el.style.transform = "translate3d(0," + y.toFixed(3) + "%,0)";
    }
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
