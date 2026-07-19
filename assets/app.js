/* MENTOR — site interactions. No dependencies. */
(function () {
  "use strict";

  /* ---- Mobile nav ---- */
  var toggle = document.getElementById("navtoggle");
  var links = document.getElementById("navlinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Hide nav on scroll down, show on scroll up ---- */
  var nav = document.getElementById("nav");
  var last = 0;
  window.addEventListener("scroll", function () {
    var y = window.scrollY || window.pageYOffset;
    if (nav) {
      if (y > last && y > 340) nav.classList.add("hide");
      else nav.classList.remove("hide");
    }
    last = y;
  }, { passive: true });

  /* ---- Scroll reveal ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Active nav link on scroll ---- */
  var navA = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href*="#"]'));
  var map = {};
  navA.forEach(function (a) {
    var parts = a.getAttribute("href").split("#");
    var id = parts[1];
    if (id && document.getElementById(id)) map[id] = a;
  });
  var ids = Object.keys(map);
  if (ids.length && "IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          navA.forEach(function (a) { a.classList.remove("active"); });
          if (map[e.target.id]) map[e.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach(function (id) { so.observe(document.getElementById(id)); });
  }

  /* ---- Reader: length toggle (The Dawn of Everything) ---- */
  var texts = {
    "5":
      "<p>The central thesis is that human societies did not evolve on a single track from small bands to large, hierarchical states. History is a range of social experiments — many overlooked by the standard story.</p>" +
      "<p>Read it as permission: the way things are arranged is a choice, not a destiny. A useful idea for a young man deciding how to live.</p>",
    "15":
      "<p>The central thesis is that human societies did not evolve on a single track from small, primitive groups to large, complex civilizations. Graeber and Wengrow argue history is marked by a diverse range of social arrangements — many overlooked or dismissed by mainstream scholarship.</p>" +
      "<p>They introduce “baseline communism”: early societies were often built on a shared sense of community and resource-sharing, challenging the idea that private property and hierarchy are inherent to human nature.</p>" +
      "<p>They also critique the “Neolithic Revolution” — the claim that farming led inevitably to inequality. Agriculture emerged in many places independently, and its adoption was not universally beneficial. Context, not destiny, shaped the choices societies made.</p>",
    "full":
      "<p>The central thesis is that human societies did not evolve through a linear progression from small, primitive groups to large, complex civilizations. Instead, Graeber and Wengrow propose that human history is marked by a diverse range of social arrangements, many of which have been overlooked or dismissed by mainstream scholarship.</p>" +
      "<p>One key concept is “baseline communism” — the idea that early human societies were often characterized by a shared sense of community and cooperation. Communal living and resource-sharing were more prevalent than previously believed, challenging the notion that private property and hierarchical structures are inherent to human nature.</p>" +
      "<p>The authors critique the traditional narrative of the “Neolithic Revolution,” which posits that the shift from hunting and gathering to agriculture marked a clear and inevitable progression. Instead, they suggest agriculture emerged in various places independently, and its adoption was not universally beneficial.</p>" +
      "<p>They emphasize context in understanding the choices different societies made — and the freedoms they experimented with, abandoned, and rediscovered.</p>" +
      "<p>For MENTOR, it is the model object: a serious book, made legible and urgent, delivered at the depth the reader chooses.</p>"
  };
  var body = document.getElementById("readerbody");
  var opts = document.getElementById("lenopts");
  if (body && opts) {
    body.style.transition = "opacity .18s ease";
    opts.addEventListener("click", function (e) {
      var btn = e.target.closest(".lenopt");
      if (!btn) return;
      opts.querySelectorAll(".lenopt").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var len = btn.getAttribute("data-len");
      body.style.opacity = 0;
      setTimeout(function () { body.innerHTML = texts[len] || texts["5"]; body.style.opacity = 1; }, 160);
    });
  }
})();
