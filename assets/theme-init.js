/* Theme is always auto-detected from the OS: set data-theme before first
   paint and keep it in sync when the system preference changes. */
(function () {
  var mq = window.matchMedia("(prefers-color-scheme: light)");

  /* Ignore (and clean up) any theme stored by the old manual toggle. */
  try { localStorage.removeItem("roam-theme"); } catch (e) {}

  function apply() {
    document.documentElement.dataset.theme = mq.matches ? "light" : "dark";
  }

  apply();
  if (mq.addEventListener) mq.addEventListener("change", apply);
  else if (mq.addListener) mq.addListener(apply);
})();
