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
    var bg = theme === "dark" ? "#070e1e" : "#f4f4f2";
    r.style.backgroundColor = bg;
    if (document.body) {
      document.body.style.backgroundColor = bg;
    }
    document.cookie =
      k + "=" + encodeURIComponent(pref) + ";path=/;max-age=31536000;samesite=lax";
  } catch (e) {}
})();