/* Set data-theme before first paint: stored choice, else system preference. */
(function () {
  var t = null;
  try { t = localStorage.getItem("roam-theme"); } catch (e) {}
  if (t !== "light" && t !== "dark") {
    t = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  document.documentElement.dataset.theme = t;
})();
