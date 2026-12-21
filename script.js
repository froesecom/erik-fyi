(function () {
  var body = document.body;
  if (!body.classList.contains("home")) return;

  // dim (weak) and bright (strong) ends of the flash range
  var BG_DIM = [40, 40, 40];
  var BG_BRIGHT = [235, 235, 235];
  var FG_DIM = [110, 110, 110];
  var FG_BRIGHT = [255, 255, 255];

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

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
    body.classList.add("flash");
    setTimeout(function () {
      body.classList.remove("flash");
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

  // eyes: dead black most of the time, occasionally rise to red and fade back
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

  setTimeout(glowEyes, rand(3000, 9000));
})();
