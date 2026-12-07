(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  root.classList.add("js");

  /* ---------- Theme ---------- */
  var themeToggle = doc.querySelector("[data-theme-toggle]");
  function currentTheme() {
    return root.getAttribute("data-theme") === "night" ? "night" : "day";
  }
  function syncThemeLabel() {
    if (!themeToggle) return;
    var night = currentTheme() === "night";
    themeToggle.setAttribute("aria-label", night ? "切换为日间阅读" : "切换为夜读模式");
    themeToggle.setAttribute("title", night ? "切换为日间阅读" : "夜读");
    themeToggle.setAttribute("aria-pressed", night ? "true" : "false");
  }
  syncThemeLabel();
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = currentTheme() === "night" ? "day" : "night";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("tingyuxuan-theme", next); } catch (e) {}
      syncThemeLabel();
    });
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = doc.querySelector("[data-nav-toggle]");
  var nav = doc.querySelector("[data-nav]");
  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
  if (navToggle && nav) {
    navToggle.addEventListener("click", function (event) {
      event.stopPropagation();
      var open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });
    doc.addEventListener("click", function (event) {
      if (!nav.classList.contains("open")) return;
      if (!nav.contains(event.target) && !navToggle.contains(event.target)) closeNav();
    });
    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeNav();
    });
  }

  /* ---------- Mark the current section ---------- */
  var path = window.location.pathname.replace(/\/+$/, "");
  var page = path.split("/").pop() || "index.html";
  doc.querySelectorAll("[data-nav] a[data-section]").forEach(function (link) {
    var section = link.getAttribute("data-section");
    var isPost = page.indexOf(".html") > -1 && page !== "index.html" && page !== "about.html" && page !== "posts.html";
    var matched =
      (section === "home" && (page === "" || page === "index.html")) ||
      (section === "posts" && (page === "posts.html" || isPost)) ||
      (section === "about" && page === "about.html");
    if (matched) link.setAttribute("aria-current", "page");
  });

  /* ---------- Reveal on scroll ---------- */
  var revealItems = doc.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  /* ---------- Reading progress + back to top ---------- */
  var progress = doc.querySelector("[data-progress]");
  var backTop = doc.querySelector("[data-back-top]");
  function updateScrollUI() {
    if (progress) {
      var scrollTop = window.scrollY || doc.documentElement.scrollTop;
      var height = doc.documentElement.scrollHeight - window.innerHeight;
      var ratio = height > 0 ? Math.min(1, Math.max(0, scrollTop / height)) : 0;
      progress.style.width = (ratio * 100).toFixed(2) + "%";
    }
    if (backTop) {
      backTop.classList.toggle("show", (window.scrollY || 0) > 520);
    }
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      updateScrollUI();
      ticking = false;
    });
  }, { passive: true });
  updateScrollUI();

  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Footer year ---------- */
  doc.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
