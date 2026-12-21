(function () {
  var body = document.body;

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  // ---------- lightning (every page) ----------

  var BG_DIM = [40, 40, 40];
  var BG_BRIGHT = [235, 235, 235];
  var FG_DIM = [110, 110, 110];
  var FG_BRIGHT = [255, 255, 255];

  function lerp(a, b, t) {
    return [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t)
    ];
  }

  function rgb(c) {
    return "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")";
  }

  function flash(duration, intensity) {
    body.style.setProperty("--flash-bg", rgb(lerp(BG_DIM, BG_BRIGHT, intensity)));
    body.style.setProperty("--flash-fg", rgb(lerp(FG_DIM, FG_BRIGHT, intensity)));
    body.style.setProperty("--photo-level", intensity.toFixed(2));
    body.classList.add("flash");
    setTimeout(function () {
      body.classList.remove("flash");
      body.style.setProperty("--photo-level", 0);
    }, duration);
  }

  function strike() {
    var flickers = 1 + Math.floor(Math.random() * 3); // 1-3 flickers per strike
    var t = 0;

    for (var i = 0; i < flickers; i++) {
      (function () {
        var duration = rand(50, 240);
        var intensity = Math.pow(Math.random(), 0.6); // skew toward brighter, but wide range
        setTimeout(function () {
          flash(duration, intensity);
        }, t);
        t += duration + rand(30, 200);
      })();
    }

    // erratic gap before the next strike: mostly a lull, occasionally quick succession
    var gap = Math.random() < 0.35 ? rand(900, 2800) : rand(3000, 8000);
    setTimeout(strike, t + gap);
  }

  setTimeout(strike, rand(1500, 4000));

  // ---------- eyes: dead black most of the time, occasionally rise to red and fade back ----------
  // runs on every page so the menu icon's eye and the home mark's eye (when both present) glow in sync

  var EYE_BLACK = "#050505";
  var EYE_RED = "#8a1414";

  function setEyeDuration(seconds) {
    body.style.setProperty("--eye-duration", seconds + "s");
  }

  function glowEyes() {
    var riseTime = rand(1.8, 3.2);
    var holdTime = rand(600, 2200);
    var fadeTime = rand(2.5, 4.5);

    setEyeDuration(riseTime);
    body.style.setProperty("--eye-color", EYE_RED);

    setTimeout(function () {
      setEyeDuration(fadeTime);
      body.style.setProperty("--eye-color", EYE_BLACK);
    }, riseTime * 1000 + holdTime);

    var next = rand(6000, 20000);
    setTimeout(glowEyes, riseTime * 1000 + holdTime + fadeTime * 1000 + next);
  }

  setTimeout(glowEyes, rand(800, 2000));

  // ---------- menu ----------

  var menuBtn = document.getElementById("menu-btn");
  var menuPanel = document.getElementById("menu-panel");

  if (menuBtn && menuPanel) {
    var closeMenu = function () {
      menuPanel.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    };

    var openMenu = function () {
      menuPanel.hidden = false;
      menuBtn.setAttribute("aria-expanded", "true");
    };

    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (menuPanel.hidden) {
        openMenu();
      } else {
        closeMenu();
      }
    });

    document.addEventListener("click", function (e) {
      if (!menuPanel.hidden && !menuPanel.contains(e.target) && e.target !== menuBtn) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menuPanel.hidden) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  // ---------- email link (assembled on click, kept out of page source) ----------

  var emailLink = document.querySelector(".email-link");
  if (emailLink) {
    emailLink.addEventListener("click", function (e) {
      e.preventDefault();
      var user = ["i", "t", "s"].join("");
      var domain = ["erik", "fyi"].join(".");
      window.location.href = "mailto:" + user + "@" + domain;
    });
  }
})();
