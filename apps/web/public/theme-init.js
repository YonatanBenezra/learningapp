(function () {
  try {
    var k = "ai-warss-theme";
    var t = localStorage.getItem(k);
    var pref = t === "light" || t === "dark" || t === "system" ? t : "dark";
    var theme =
      pref === "system"
        ? window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark"
        : pref;
    var r = document.documentElement;
    r.setAttribute("data-theme", theme);
    r.classList.toggle("dark", theme === "dark");
    r.style.colorScheme = theme;
    if (theme === "dark") {
      r.style.backgroundColor = "#070e1e";
    } else {
      r.style.backgroundColor = "#f4f4f2";
    }
  } catch (e) {}
})();
