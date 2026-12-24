/* ڕێنمایی «؟»: دیمەنی جوڵاو بۆ هەر کارێک. یەک جار خۆکارانە، دواتر تەنها بە دوگمە */
(function () {
    "use strict";
    /* هەر هەنگاوێک: [ناونیشان، دەق، دیمەن، جوڵەکان: (کات، هەڵبژێر، پۆل)] */
    var item = function (add) { return "<div class='m-card'><span class='m-img'>🧋</span><span class='m-tx'><b>ئایس لاتێ</b><small>3,000 دینار</small></span>" + (add || "") + "</div>"; };
    var bar = "<div class='m-bar'><span>🎲 نازانم چی بخۆم</span><span class='m-mine'>🧾 لیستەکەم<em>1</em></span></div>";
    var STEPS = [
        ["بەخێربێیت بۆ ڕۆما", "چەند چرکەیەک و فێری هەموو شتێک دەبیت.", "<img class='m-logo' src='logo.svg' alt=''><div class='m-brand'>ڕۆما کافێ</div><div class='m-orn'>✦ ☕ ✦</div>", []],
        ["کاڵاکەت بدۆزەرەوە", "بەشێک هەڵبژێرە، یان ناوی بنووسە.", "<div class='m-search'>🔍 <span>ئایس لاتێ</span></div><div class='m-chips'><i>گەرم</i><i class='sel'>سارد</i><i>شیرینی</i></div>" + item(), [[900, ".m-card", "glow"]]],
        ["➕ بیخە لیستەکەت", "➕ دابگرە، کاڵاکە دەچێتە «لیستەکەم».", item("<span class='m-plus'>➕</span>") + bar + "<span class='m-fly'>🧋</span><span class='m-hand h1'>👆</span>", [[700, ".m-hand", "tap"], [1500, ".m-plus", "press"], [1700, ".m-fly", "go"], [2600, ".m-mine", "got"]]],
        ["قەبارە و دڵخواز", "چەند قەبارەی هەبوو، دانەیەک هەڵبژێرە. ♡ بۆ دڵخوازەکان.", item("<span class='m-heart'>♡</span>") + "<div class='m-sizes'><i>بچووک 3,000</i><i class='big'>گەورە 4,000</i></div>", [[900, ".big", "pick"], [1900, ".m-heart", "love"]]],
        ["✨ QR دروست بکە", "«لیستەکەم» بکەرەوە، پاشان «دروستکردنی QR» دابگرە.", "<div class='m-panel'><h4>🧾 لیستی داواکارییەکەم</h4><p><span>ئایس لاتێ — گەورە</span><b>1</b></p><p><span>کێکی شوکولاتە</span><b>1</b></p><div class='m-total'>کۆی گشتی: 6,500</div><div class='m-make'>✨ دروستکردنی QR</div></div><div class='m-qr'><img src='logo.svg' alt=''><span class='code'></span><small>ڕۆما کافێ</small></div><span class='m-hand h2'>👆</span>", [[900, ".m-hand", "tap"], [1800, ".m-make", "press"], [2300, ".m-panel", "away"], [2400, ".m-hand", "hide"], [2500, ".m-qr", "in"]]],
        ["🤵 کاپتن بانگ بکە", "کاپتن بانگ بکە و ئەم QR ـەی پیشان بدە. سکانی دەکات و دەگاتە مێزەکەت.", "<div class='m-qr in'><img src='logo.svg' alt=''><span class='code'></span><small>ڕۆما کافێ</small></div><div class='m-cap'>🤵📱</div><div class='m-ok'>✓ داواکارییەکەت وەرگیرا</div>", [[800, ".m-qr", "scan"], [800, ".m-cap", "in"], [2600, ".m-ok", "in"]]],
        ["لەگەڵمان بە", "لە خوارەوەی مینوو: وایفای، دەوام، تەلەفۆن، شوێن و سۆشیال میدیا.", "<div class='m-info'><i>📶<small>وایفای</small></i><i>🕒<small>دەوام</small></i><i>📞<small>پەیوەندی</small></i><i>📍<small>شوێن</small></i><i>📸<small>سۆشیال</small></i></div>", []]
    ];
    var css = document.createElement("style");
    css.textContent = [
        ".tr{position:fixed;inset:0;z-index:995;background:#050817c9;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);display:flex;align-items:flex-end;justify-content:center;animation:tr-fade .35s}",
        ".tr-sheet{width:min(100%,440px);max-height:97vh;overflow:auto;border-radius:36px 36px 0 0;border-top:1px solid #e9c77b99;background:linear-gradient(180deg,#14204a,#090e26);color:#fdf6e6;padding:14px 20px calc(18px + env(safe-area-inset-bottom));text-align:center;animation:tr-up .5s cubic-bezier(.2,.9,.3,1)}",
        ".tr-top{display:flex;align-items:center;gap:12px}.tr-bar{flex:1;display:flex;gap:5px}.tr-bar i{flex:1;height:3px;border-radius:3px;background:#ffffff1f}.tr-bar i.on{background:linear-gradient(90deg,#c9973f,#f7e3a8)}",
        ".tr button{font:inherit;cursor:pointer;border:1px solid #e9c77b44;color:#f7e3a8;background:transparent}.tr-top button{padding:4px 12px;border-radius:20px;font-size:12px}",
        ".tr-stage{position:relative;height:270px;margin:14px 0;border-radius:30px;border:1px solid #e9c77b55;background:radial-gradient(circle at 50% 0,#2a3c85,#0b1234 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;overflow:hidden}",
        ".tr-stage>*{animation:tr-in .45s both}.tr h3{margin:0 0 4px;font-size:21px;color:#f7e3a8}.tr p.tr-text{margin:0 auto 14px;max-width:330px;min-height:56px;line-height:1.9;color:#cdd3ee}",
        ".tr-row{display:flex;gap:10px}.tr-row button{padding:13px 18px;border-radius:30px;font-weight:700}.tr-row .go{flex:1;border:0;color:#1b1405;background:linear-gradient(120deg,#f7e3a8,#d9aa52,#f7e3a8);box-shadow:0 8px 24px #d9aa5244}",
        ".m-logo{width:118px;padding:14px;border-radius:30px;border:1px solid #e9c77b;background:#0c1735;box-shadow:0 0 40px #e9c77b55}.m-brand{font-size:24px;font-weight:800;color:#f7e3a8}.m-orn{color:#d9aa52;letter-spacing:8px}",
        ".m-search{width:82%;padding:10px 16px;border-radius:30px;background:#fffaf0;color:#14204a;text-align:start}.m-chips,.m-sizes{display:flex;gap:8px}.m-chips i,.m-sizes i{font-style:normal;padding:6px 16px;border-radius:30px;border:1px solid #e9c77b55;transition:.35s}.m-chips .sel,.m-sizes .pick{background:#e9c77b;color:#1b1405}",
        ".m-card{display:flex;align-items:center;gap:12px;width:86%;padding:10px 12px;border-radius:22px;background:#fffaf0;color:#14204a;text-align:start;transition:.4s}.m-card.glow{box-shadow:0 0 0 3px #d9aa52,0 0 30px #d9aa52aa}.m-img{font-size:30px;width:52px;height:52px;display:grid;place-items:center;border-radius:16px;background:#f1e4c6}.m-tx{flex:1}.m-tx b,.m-tx small{display:block}",
        ".m-plus{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#8cf04a;transition:.2s}.press{transform:scale(.85);filter:brightness(1.15)}.m-heart{font-size:30px;transition:.3s}.m-heart.love{color:#e0245e;transform:scale(1.35)}",
        ".m-bar{display:flex;gap:8px;margin-top:44px;font-size:13px}.m-bar span{position:relative;padding:9px 14px;border-radius:16px;background:#1b2a63;border:1px solid #ffffff22}.m-mine em{position:absolute;top:-9px;left:-6px;width:22px;height:22px;border-radius:50%;background:#e0245e;font-style:normal;transform:scale(0);transition:.35s cubic-bezier(.3,2,.5,1)}.m-mine.got{box-shadow:0 0 0 2px #e9c77b}.m-mine.got em{transform:scale(1)}",
        ".tr-stage .m-fly{position:absolute;right:14%;top:30%;font-size:30px;opacity:0;animation:none;transition:all .8s cubic-bezier(.5,-.4,.6,1)}.tr-stage .m-fly.go{opacity:1;right:64%;top:66%;transform:scale(.5)}",
        ".tr-stage .m-hand{position:absolute;font-size:40px;z-index:3;opacity:0;animation:none;transition:all .8s}.h1{left:12%;top:80%}.tr-stage .h1.tap{opacity:1;top:40%}.h2{left:42%;top:96%}.tr-stage .h2.tap{opacity:1;top:78%}.tr-stage .m-hand.hide{opacity:0}",
        ".m-panel{width:86%;padding:12px 14px;border-radius:24px;background:#fffaf0;color:#14204a;transition:.45s}.m-panel h4{margin:0 0 4px}.m-panel p{display:flex;justify-content:space-between;margin:3px 0;padding:5px 10px;border-radius:10px;background:#f4ead2}.m-total{font-weight:800;margin:4px}.m-make{padding:9px;border-radius:30px;font-weight:800;background:linear-gradient(120deg,#f4ea2a,#8cf04a);transition:.2s}.tr-stage .m-panel.away{opacity:0;transform:scale(.7);animation:none}",
        ".tr-stage .m-qr{position:absolute;display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 16px;border-radius:24px;background:#fff;border:4px solid #d9aa52;color:#14204a;opacity:0;transform:scale(.4) rotate(-8deg);animation:none;transition:all .6s cubic-bezier(.3,1.5,.5,1)}.tr-stage .m-qr.in{opacity:1;transform:none}.m-qr>img{width:44px;padding:4px;border-radius:10px;background:#0c1735}.m-qr .code img{width:132px;height:132px;image-rendering:pixelated;display:block}",
        ".m-qr.scan::after{content:'';position:absolute;left:8px;right:8px;top:14%;height:3px;background:#e0245e;box-shadow:0 0 14px 4px #e0245e88;animation:scan 1.1s ease-in-out infinite alternate}",
        ".tr-stage .m-cap{position:absolute;left:4%;bottom:10px;font-size:40px;opacity:0;transform:translateX(-60px);animation:none;transition:.6s}.tr-stage .m-cap.in{opacity:1;transform:none}.tr-stage .m-ok{position:absolute;top:8px;padding:4px 16px;border-radius:30px;background:#12804a;opacity:0;animation:none;transition:.4s;z-index:4}.tr-stage .m-ok.in{opacity:1}",
        ".m-info{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;padding:0 14px}.m-info i{font-style:normal;font-size:28px;width:88px;padding:14px 0;border-radius:24px;border:1px solid #e9c77b55;background:#ffffff0d}.m-info small{display:block;font-size:12px;color:#f7e3a8}",
        "@keyframes tr-fade{from{opacity:0}}@keyframes tr-up{from{transform:translateY(100%)}}@keyframes tr-in{from{opacity:0;transform:translateY(12px)}}@keyframes scan{to{top:90%}}",
        "@media (max-height:640px){.tr-stage{height:230px}}"
    ].join("");
    document.head.appendChild(css);
    var box, step = 0, x0 = null, timers = [];
    function el(t, c, x, fn) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; if (fn) n.onclick = fn; return n; }
    function stop() { timers.forEach(clearTimeout); timers = []; }
    function close() { stop(); if (box) box.remove(); box = null; }
    function show(i) {
        if (i < 0 || i >= STEPS.length) return;
        if (!box) {
            box = el("div", "tr"); box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
            box.ontouchstart = function (e) { x0 = e.touches[0].clientX; };
            box.ontouchend = function (e) { var d = x0 === null ? 0 : e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 60) show(step + (d > 0 ? 1 : -1)); };
            document.body.appendChild(box);
        } else box.style.animation = "none";
        var first = !box.firstChild, s = STEPS[i], last = i === STEPS.length - 1; step = i; stop(); box.textContent = "";
        var sheet = el("div", "tr-sheet"), top = el("div", "tr-top"), bar = el("div", "tr-bar"), stage = el("div", "tr-stage"), row = el("div", "tr-row");
        if (!first) sheet.style.animation = "none";
        STEPS.forEach(function (_, k) { bar.appendChild(el("i", k <= i ? "on" : "")); });
        top.appendChild(bar); top.appendChild(el("button", "tr-skip", "دواتر ✕", close));
        stage.innerHTML = s[2];   /* دەقی نەگۆڕی خۆمان، هیچ داتایەکی دەرەکی تێدا نییە */
        var qr = stage.querySelector(".code");
        if (qr && window.qrcode) { var q = window.qrcode(0, "M"); q.addData(location.href.split("?")[0]); q.make(); var m = el("img"); m.src = q.createDataURL(4, 0); m.alt = "QR"; qr.appendChild(m); }
        if (i) row.appendChild(el("button", "", "گەڕانەوە", function () { show(i - 1); }));
        row.appendChild(el("button", "go", last ? "دەست پێ بکە ✓" : "بەردەوامبە", function () { if (last) close(); else show(i + 1); }));
        sheet.appendChild(top); sheet.appendChild(stage); sheet.appendChild(el("h3", "", s[0])); sheet.appendChild(el("p", "tr-text", s[1])); sheet.appendChild(row);
        box.appendChild(sheet);
        /* جوڵەکان بە ڕیز، و هەر ٥ چرکە دووبارە دەبنەوە */
        s[3].forEach(function (a) { timers.push(setTimeout(function () { var n = stage.querySelector(a[1]); if (n) n.classList.add(a[2]); }, a[0])); });
        if (s[3].length > 1) timers.push(setTimeout(function () { if (step === i && box) show(i); }, 5200));
    }
    function setup() {
        var snd = document.querySelector('#app .icon-btn[aria-label="دەنگ"]');
        if (snd && !snd.parentNode.querySelector(".tr-q")) {
            var q = el("button", "icon-btn tr-q", "؟", function () { show(0); });
            q.type = "button"; q.setAttribute("aria-label", "ڕێنمایی"); q.style.cssText = "font-size:22px;font-weight:800";
            snd.parentNode.insertBefore(q, snd);
        }
    }
    new MutationObserver(setup).observe(document.getElementById("app"), { childList: true, subtree: true });
    setup();
    var tries = 0, wait = setInterval(function () {
        if (++tries > 20) return clearInterval(wait);
        if (!document.querySelector("#app .card:not(.sk-card)") || document.querySelector(".sheet.on,.sv,.od")) return;
        clearInterval(wait);
        try { if (!localStorage.getItem("rm_tour")) { localStorage.setItem("rm_tour", "1"); show(0); } } catch (e) { }
    }, 600);
})();