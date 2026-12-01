/* Shared site behavior: theme toggle + copy buttons. */
(function () {
  var root = document.documentElement;
  var mq = window.matchMedia("(prefers-color-scheme: light)");

  function stored() {
    try { return localStorage.getItem("roam-theme"); } catch (e) { return null; }
  }

  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      try { localStorage.setItem("roam-theme", next); } catch (e) {}
    });
  }

  /* Follow the OS while the user has not chosen a theme explicitly. */
  mq.addEventListener("change", function (e) {
    if (stored() !== "light" && stored() !== "dark") {
      root.dataset.theme = e.matches ? "light" : "dark";
    }
  });

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var pre = btn.closest(".code").querySelector("pre");
      navigator.clipboard.writeText(pre.innerText).then(function () {
        btn.textContent = "Copied!";
        setTimeout(function () { btn.textContent = "Copy"; }, 1500);
      });
    });
  });
})();
