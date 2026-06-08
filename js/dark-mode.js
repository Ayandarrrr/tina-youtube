/**
 * FakeTube — Dark mode toggle only
 */

(function () {
  "use strict";

  const darkModeBtn = document.getElementById("dark-mode-btn");

  const saved = localStorage.getItem("faketube-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (saved === "dark" || (!saved && prefersDark)) {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  darkModeBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";

    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    localStorage.setItem("faketube-theme", next);
  });
})();
