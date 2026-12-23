/* دیمەنی بۆنەکان: بەفر، گالیسکە، دیاری، ئاگر، فانۆس، ئاگربازی و دەنگ */
(function () {
    "use strict";
    var root, raf, au, btn;
    var SKY = { newyear: "snow", newroz: "ember", eid: "fire", adha: "fire", flag: "conf", party: "conf", jli: "conf", love: "fire", birthday: "conf" };
    var TUNE = { newyear: "E4 E4 E4- E4 E4 E4- E4 G4 C4 D4 E4=", newroz: "A4 C5 D5 E5- D5 C5 D5 E5 A4=", eid: "D5 F5 A5- G5 F5 E5 D5=", adha: "D5 F5 A5- G5 F5 E5 D5=", birthday: "G4 G4 A4- G4- C5- B4= G4 G4 A4- G4- D5- C5=", love: "E4 G4 C5- B4 A4 G4- A4 G4 E4 F4 G4=", jli: "A4 C5 E5- D5 C5 A4=", flag: "C4 E4 G4 C5- G4 C5=", party: "G4 G4 C5 E5 G5- E5 G5=" };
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
        } else {
            var rays = ""; for (var i = 0; i < 21; i++) rays += "<path d='M45 30L43 21L45 13L47 21Z' transform='rotate(" + i * 360 / 21 + " 45 30)'/>";
            var flag = "<svg viewBox='0 0 110 130'><rect x='4' y='4' width='5' height='126' fill='#c9a36a'/><g class='wave'><image href='flag.svg' x='9' y='8' width='90' height='60'/></g></svg>";
            var fire = "<svg viewBox='0 0 120 130'><ellipse cx='60' cy='122' rx='55' ry='8' fill='#ff7a00' opacity='.35'/><path class='fl' fill='#e8380d' d='M60 8C78 40 108 60 96 92C86 120 34 120 24 92C14 62 46 56 60 8Z'/><path class='fl fl2' fill='#ff9d00' d='M60 38C70 62 90 74 80 98C72 116 48 116 40 98C32 78 52 70 60 38Z'/><path class='fl' fill='#ffe45c' d='M60 66C66 80 76 90 70 104C65 112 55 112 50 104C44 92 56 84 60 66Z'/><g stroke='#6b3a17' stroke-width='11' stroke-linecap='round'><path d='M14 102L104 124M106 102L16 124'/></g></svg>";
            var man = "<svg viewBox='0 0 60 130'><circle cx='30' cy='22' r='11' fill='#e8b48a'/><path fill='#222' d='M17 18Q30 0 43 18L40 13H20Z'/><path stroke='#fff' stroke-width='4' stroke-dasharray='3 3' d='M18 14H42'/><path fill='#6d5a3f' d='M16 36H44L50 72H10Z'/><path fill='#c8102e' d='M14 68H46V80H14Z'/><path fill='#6d5a3f' d='M14 80H46L52 112L38 124L30 96L22 124L8 112Z'/><path fill='#222' d='M10 122h13v7H8zM37 122h13l2 7H37z'/></svg>";
            var woman = "<svg viewBox='0 0 70 130'><path fill='#2a140c' d='M20 18Q35 2 50 18L54 56H16Z'/><circle cx='35' cy='24' r='11' fill='#eebb94'/><path fill='#f5b82e' d='M23 16Q35 0 47 16Z'/><path stroke='#f5b82e' stroke-width='3' stroke-dasharray='1 4' stroke-linecap='round' d='M24 17H46'/><path fill='#b3175c' d='M24 36H46L66 124H4Z'/><path fill='#14735a' d='M24 36L14 80L30 58ZM46 36L56 80L40 58Z'/><path stroke='#f5b82e' stroke-width='4' stroke-dasharray='5 3' fill='none' d='M22 66H48M9 112H61'/></svg>";
            var lamp = "<svg viewBox='0 0 30 60' width='30'><path stroke='#e9c46a' d='M15 0V14'/><path fill='#e9c46a' d='M6 20L15 12L24 20ZM8 46H22L15 58Z'/><path fill='#ffdf7e' stroke='#b8860b' stroke-width='2' d='M7 20H23L26 33L23 46H7L4 33Z'/></svg>";
            var art = function (svg, css) { add("fx-art", svg, css); };
            if (name === "newroz") { art(fire, "left:50%;margin-left:-60px"); art(flag, "left:2%"); art(flag, "right:2%"); }
            else if (name === "flag") { art(flag, "left:2%;height:220px"); art(flag, "right:2%;height:220px"); }
            else if (name === "jli") { art(man, "left:3%"); art(woman, "left:18%"); art(woman, "right:18%"); art(man, "right:3%"); }
            else if (name === "love") {
                var hs = "", icons = ["❤️", "💖", "💕", "🌹", "💘"];
                for (var j = 0; j < 18; j++) hs += "<i style='left:" + rnd(2, 94) + "%;font-size:" + rnd(16, 36) + "px;animation-duration:" + rnd(7, 14) + "s;animation-delay:-" + rnd(0, 14) + "s'>" + icons[j % 5] + "</i>";
                add("fx-love", hs);
                art("<svg viewBox='0 0 140 130'><g class='beat'><path fill='#ff2d6f' d='M70 118C-20 62 18-6 70 34C122-6 160 62 70 118Z'/><path fill='#ff8fb3' d='M32 34Q44 20 58 30Q38 34 30 52Q24 44 32 34Z'/></g></svg>", "left:50%;margin-left:-55px;height:105px");
                add("fx-ground", "<span style='left:4%'>🌹🌹</span><span style='left:22%'>🕯️</span><span style='right:22%'>🕯️</span><span style='right:4%'>🌹💐</span>");
            } else if (name === "birthday") {
                hang("🎈", "fx-hang");
                var cake = "<svg viewBox='0 0 120 130'><path stroke='#fff' stroke-width='5' d='M36 46V28M60 46V22M84 46V28'/><g fill='#ffb300'><ellipse class='fl' cx='36' cy='20' rx='5' ry='9'/><ellipse class='fl fl2' cx='60' cy='13' rx='5' ry='9'/><ellipse class='fl' cx='84' cy='20' rx='5' ry='9'/></g><rect x='24' y='44' width='72' height='34' rx='8' fill='#ff7eb6'/><rect x='10' y='76' width='100' height='46' rx='10' fill='#8e5bd9'/><path stroke='#fff' stroke-width='7' stroke-linecap='round' fill='none' d='M28 50q8 12 16 0t16 0t16 0t16 0M16 84q11 14 22 0t22 0t22 0t22 0'/></svg>";
                art(cake, "left:50%;margin-left:-60px"); add("fx-ground", "<span style='left:5%'>🎁</span><span style='left:18%'>🎉</span><span style='right:18%'>🥳</span><span style='right:5%'>🎁</span>");
            } else if (name === "adha") {
                hang(lamp, "fx-hang"); add("fx-moon", "🌙");
                add("fx-ground", "<svg viewBox='0 0 1000 100' preserveAspectRatio='none'><path fill='#2f6b3a' d='M0 100V55Q200 30 420 60T1000 45V100Z'/></svg><span style='left:3%'>🕌</span><span class='hop' style='left:20%'>🐑</span><span class='hop' style='left:36%;animation-delay:-.5s'>🐏</span><span style='left:52%'>🍖</span><span style='right:22%'>🤲</span><span style='right:4%'>🌴</span>");
            } else if (name === "eid") {
                hang(lamp, "fx-hang"); add("fx-moon", "🌙");
                add("fx-ground", "<svg viewBox='0 0 1000 100' preserveAspectRatio='none'><path fill='#e9c46a' d='M0 100V75H120V40L130 20L140 40V75H360Q360 20 450 5Q540 20 540 75H760V40L770 20L780 40V75H1000V100Z'/></svg>");
            } else { hang("🎈", "fx-hang"); add("fx-moon", "🪩"); }
        }
        document.body.appendChild(root);
    };
})();
addEventListener("scroll", function () { document.body.classList.toggle("lv-down", window.pageYOffset > 150); }, { passive: true });