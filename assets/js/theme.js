(function () {
  try {
    var saved = localStorage.getItem("tingyuxuan-theme");
    if (saved === "night" || saved === "day") {
      document.documentElement.setAttribute("data-theme", saved);
    }
  } catch (e) { /* storage may be unavailable */ }
})();
