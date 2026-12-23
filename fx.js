/* دیمەنی بۆنەکان: بەفر، گالیسکە، دیاری، ئاگر، فانۆس، ئاگربازی و دەنگ */
(function () {
  "use strict";
  var root, raf, au, btn;
  var SKY = { newyear: "snow", newroz: "ember", eid: "fire", adha: "fire", flag: "conf", party: "conf" };
  var TUNE = { newyear: "E4 E4 E4- E4 E4 E4- E4 G4 C4 D4 E4=", newroz: "A4 C5 D5 E5- D5 C5 D5 E5 A4=", eid: "D5 F5 A5- G5 F5 E5 D5=", adha: "D5 F5 A5- G5 F5 E5 D5=", flag: "C4 E4 G4 C5- G4 C5=", party: "G4 G4 C5 E5 G5- E5 G5=" };
  function el(c, t, css) { var n = document.createElement("div"); n.className = c; if (t) n.innerHTML = t; if (css) n.style.cssText = css; return n; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function play(name) {
    au = au || new (window.AudioContext || window.webkitAudioContext)(); au.resume();
    var t = au.currentTime + 0.05;
    TUNE[name].split(" ").forEach(function (s) {
      var semi = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 }[s[0]] + (s[1] - 4) * 12;
      var len = s[2] === "=" ? 0.8 : s[2] === "-" ? 0.5 : 0.25;
      [1, 2].forEach(function (m) {
        var o = au.createOscillator(), g = au.createGain();
        o.frequency.value = 440 * Math.pow(2, semi / 12) * m;
        g.gain.setValueAtTime(0.09 / (m * m), t); g.gain.exponentialRampToValueAtTime(0.001, t + len + 0.25);
        o.connect(g); g.connect(au.destination); o.start(t); o.stop(t + len + 0.3);
      });
      t += len;
    });
  }
  function sky(kind) {
    var c = document.createElement("canvas"), x = c.getContext("2d"), W, H, P = [], B = [], n = 0;
    function size() { W = c.width = innerWidth; H = c.height = innerHeight; }
    size(); addEventListener("resize", size);
    for (var i = 0; i < (kind === "fire" ? 0 : Math.min(140, innerWidth / 6)); i++) P.push({ x: rnd(0, W), y: rnd(0, H), r: rnd(1, 4.5), v: rnd(0.4, 1.8), a: rnd(0, 6), c: "hsl(" + rnd(0, 360) + ",90%,62%)" });
    (function step() {
      raf = requestAnimationFrame(step);
      if (!c.isConnected && n > 2) return;
      n++; x.clearRect(0, 0, W, H);
      P.forEach(function (p) {
        p.a += 0.02; p.x += Math.sin(p.a) * 0.6; p.y += kind === "ember" ? -p.v : p.v;
        if (p.y > H + 9) p.y = -9; if (p.y < -9) p.y = H + 9;
        x.fillStyle = kind === "snow" ? "rgba(255,255,255,.85)" : kind === "ember" ? "rgba(255," + (90 + p.r * 30 | 0) + ",20,.8)" : p.c;
        x.beginPath();
        if (kind === "conf") x.ellipse(p.x, p.y, p.r * 1.6, p.r * Math.abs(Math.sin(p.a * 3)), p.a, 0, 7); else x.arc(p.x, p.y, p.r * 0.8, 0, 7);
        x.fill();
      });
      if ((kind === "fire" || kind === "conf") && n % 90 === 1) {
        var cx = rnd(W * 0.15, W * 0.85), cy = rnd(H * 0.1, H * 0.45), h = rnd(0, 360);
        for (var k = 0; k < 48; k++) { var an = k / 48 * 6.283, s = rnd(1.5, 3.5); B.push({ x: cx, y: cy, dx: Math.cos(an) * s, dy: Math.sin(an) * s, l: 70, h: h }); }
      }
      B = B.filter(function (b) { b.x += b.dx; b.y += b.dy; b.dy += 0.03; b.l--; x.fillStyle = "hsla(" + b.h + ",95%,65%," + b.l / 70 + ")"; x.fillRect(b.x, b.y, 3, 3); return b.l > 0; });
    })();
    return c;
  }
  window.RomaFx = function (name) {
    cancelAnimationFrame(raf); if (root) root.remove(); if (btn) btn.remove(); root = btn = null;
    if (!name || !SKY[name]) return;
    btn = document.createElement("button"); btn.className = "fx-snd"; btn.textContent = "🎵"; btn.setAttribute("aria-label", "ئاوازی بۆنە"); btn.onclick = function () { play(name); }; document.body.appendChild(btn);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root = el("fx"); root.appendChild(sky(SKY[name]));
    var add = function (c, t, css) { root.appendChild(el(c, t, css)); };
    var hang = function (items, c) { var s = ""; for (var i = 0; i < 14; i++) s += "<i style='animation-delay:-" + i * 0.3 + "s;--c:hsl(" + i * 67 + ",95%,60%)'>" + (items || "") + "</i>"; add(c, s); };
    if (name === "newyear") {
      add("fx-sleigh", "<span>🦌</span><span>🦌</span><span>🦌</span><b>〰</b><span class='s'><em>🎅</em>🛷</span><small>🎁 ✨</small>");
      hang("", "fx-lights");
      add("fx-ground", "<svg viewBox='0 0 1000 100' preserveAspectRatio='none'><path fill='#eef6ff' d='M0 60Q150 15 320 55T650 50T1000 45V100H0Z'/></svg><span style='left:3%'>🎄</span><span style='left:11%'>🎁</span><span style='right:12%'>⛄</span><span style='right:3%'>🎄</span>");
    } else if (name === "newroz") {
      add("fx-ground", "<svg viewBox='0 0 1000 100' preserveAspectRatio='none'><path fill='#14532d' d='M0 100V60L150 10L290 70L450 20L620 75L800 5L1000 65V100Z'/></svg><span class='flame' style='left:12%'>🔥</span><span class='flame' style='right:14%'>🔥</span><span style='left:40%'>🌷🌷</span><span style='right:34%'>🌼🌷</span>");
    } else if (name === "eid" || name === "adha") {
      hang("🏮", "fx-hang"); add("fx-moon", "🌙");
    } else if (name === "flag") {
      var rays = ""; for (var i = 0; i < 21; i++) rays += "<path d='M45 30L43 22L45 14L47 22Z' transform='rotate(" + i * 360 / 21 + " 45 30)'/>";
      add("fx-flag", "<svg viewBox='0 0 90 60'><path fill='#ed2024' d='M0 0h90v20H0z'/><path fill='#fff' d='M0 20h90v20H0z'/><path fill='#278e43' d='M0 40h90v20H0z'/><g fill='#febd11'>" + rays + "<circle cx='45' cy='30' r='9'/></g></svg>");
    } else hang("🎈", "fx-hang");
    document.body.appendChild(root);
  };
})();
