(function (global) {
  "use strict";

  var DEFAULT_HUE = 130;
  var THEME_KEY = "fuwari-theme";
  var HUE_KEY = "fuwari-hue";

  var SUN_ICON =
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>';
  var MOON_ICON = '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>';
  var AUTO_ICON = '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>';

  function getTheme() {
    try {
      return localStorage.getItem(THEME_KEY) || "light";
    } catch (e) {
      return "light";
    }
  }

  function getHue() {
    try {
      var raw = localStorage.getItem(HUE_KEY);
      if (raw !== null) {
        var parsed = parseInt(raw, 10);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 360) return parsed;
      }
    } catch (e) {}
    var cssVal = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--hue"), 10);
    return !Number.isNaN(cssVal) && cssVal >= 0 && cssVal <= 360 ? cssVal : DEFAULT_HUE;
  }

  function applyHue(hue, persist) {
    if (persist === undefined) persist = true;
    var n = parseInt(hue, 10);
    var v = Number.isNaN(n) ? DEFAULT_HUE : Math.max(0, Math.min(360, n));
    document.documentElement.style.setProperty("--hue", String(v));
    var rangeEl = document.getElementById("hueRange");
    var valEl = document.getElementById("hueVal");
    if (rangeEl) rangeEl.value = String(v);
    if (valEl) valEl.textContent = String(v);
    if (persist) {
      try {
        localStorage.setItem(HUE_KEY, String(v));
      } catch (e) {}
    }
    return v;
  }

  function resetHue() {
    return applyHue(DEFAULT_HUE, true);
  }

  function applyTheme(mode, persist) {
    if (persist === undefined) persist = true;
    var m = mode === "dark" || mode === "auto" ? mode : "light";
    var isDark =
      m === "dark" ||
      (m === "auto" && global.matchMedia && global.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", Boolean(isDark));
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, m);
      } catch (e) {}
    }
    document.querySelectorAll(".theme-opt").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-theme") === m);
    });
    var icon = document.getElementById("themeIcon");
    if (icon) {
      icon.innerHTML = m === "dark" ? MOON_ICON : m === "auto" ? AUTO_ICON : SUN_ICON;
    }
    return m;
  }

  function bindControls(opts) {
    opts = opts || {};
    var hueBtn = document.getElementById("hueBtn");
    var themeBtn = document.getElementById("themeBtn");
    var huePanel = document.getElementById("huePanel");
    var themePanel = document.getElementById("themePanel");
    var hueRange = document.getElementById("hueRange");
    var hueReset = document.getElementById("hueReset");

    function closePopovers() {
      if (huePanel) huePanel.classList.remove("show");
      if (themePanel) themePanel.classList.remove("show");
      if (hueBtn) hueBtn.classList.remove("open");
      if (themeBtn) themeBtn.classList.remove("open");
    }

    if (hueBtn && huePanel) {
      hueBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = !huePanel.classList.contains("show");
        closePopovers();
        if (open) {
          huePanel.classList.add("show");
          hueBtn.classList.add("open");
        }
      });
      huePanel.addEventListener("click", function (e) { e.stopPropagation(); });
    }

    if (themeBtn && themePanel) {
      themeBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = !themePanel.classList.contains("show");
        closePopovers();
        if (open) {
          themePanel.classList.add("show");
          themeBtn.classList.add("open");
        }
      });
      themePanel.addEventListener("click", function (e) { e.stopPropagation(); });
    }

    document.addEventListener("click", closePopovers);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closePopovers();
    });

    if (hueRange) {
      hueRange.addEventListener("input", function (e) {
        applyHue(e.target.value, true);
      });
    }
    if (hueReset) {
      hueReset.addEventListener("click", function () {
        var v = resetHue();
        if (typeof opts.onHueReset === "function") opts.onHueReset(v);
      });
    }

    document.querySelectorAll(".theme-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyTheme(btn.getAttribute("data-theme"), true);
        closePopovers();
      });
    });

    if (global.matchMedia) {
      var mq = global.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function () {
        if (getTheme() === "auto") applyTheme("auto", false);
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  function init(opts) {
    applyHue(getHue(), false);
    applyTheme(getTheme(), false);
    bindControls(opts);
  }

  global.FuwariTheme = {
    DEFAULT_HUE: DEFAULT_HUE,
    getTheme: getTheme,
    getHue: getHue,
    applyTheme: applyTheme,
    applyHue: applyHue,
    resetHue: resetHue,
    bindControls: bindControls,
    init: init
  };
})(window);
