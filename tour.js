/* ڕێنمایی «؟»: دیمەنی جوڵاو بۆ هەر کارێک. یەک جار خۆکارانە، دواتر تەنها بە دوگمە */
(function () {
    "use strict";
    var card = function (extra) { return "<div class='d-card'><span class='d-img'>☕</span><span class='d-tx'><b>ئایس لاتێ</b><small>3,000 دینار</small></span>" + extra + "</div>"; };
    var STEPS = [
        ["بەخێربێیت ☕", "مینووی ڕۆما کافێ لە مۆبایلەکەتدا. با لە چەند چرکەیەکدا پیشانت بدەین.", "<div class='d-hero'>☕</div>"],
        ["کاڵا بدۆزەرەوە", "بەشێک هەڵبژێرە یان ناوی کاڵاکە بنووسە.", "<div class='d-search'>🔍 <span class='d-type'>لاتێ...</span></div><div class='d-chips'><i>سارد</i><i>گەرم</i><i>شیرینی</i></div>"],
        ["زیادکردن بۆ لیست", "➕ دابگرە. ئەگەر چەند قەبارەی هەبوو، دانەیەک هەڵبژێرە.", card("<span class='d-plus'>➕</span>") + "<div class='d-sizes'><i>بچووک 3,000</i><i class='pick'>گەورە 4,000 ❤</i></div><span class='d-tap a'>👆</span>"],
        ["دڵخوازەکانت", "♡ دابگرە تا دواتر خێرا بیدۆزیتەوە، لە «دڵخوازەکانم».", card("<span class='d-heart'><u>♡</u><s>❤</s></span>") + "<span class='d-tap b'>👆</span>"],
        ["QR دروست بکە", "لە خوارەوە «🧾 لیستەکەم» بکەرەوە، ژمارەکان ببینە و «دروستکردنی QR» دابگرە.", "<div class='d-list'><p><span>ئایس لاتێ ×2</span><b>6,000</b></p><p><span>کێک ×1</span><b>2,500</b></p><div class='d-make'>✨ دروستکردنی QR</div></div><div class='d-qr'></div>"],
        ["پیشانی کاپتنی بدە", "کاپتن سکانی دەکات و داواکارییەکەت دەگاتە مێزەکەت.", "<div class='d-scan'><div class='d-qr on'></div><span></span></div><div class='d-ok'>✓ وەرگیرا</div>"],
        ["زانیاری کافێ", "لە خوارەوەی مینوو: وایفای، کاتی دەوام، تەلەفۆن، ناونیشان و سۆشیال میدیا.", "<div class='d-info'><i>📶<small>وایفای</small></i><i>🕒<small>دەوام</small></i><i>📞<small>پەیوەندی</small></i><i>📍<small>شوێن</small></i><i>📸<small>سۆشیال</small></i></div>"]
    ];
    var css = document.createElement("style");
    css.textContent = [
        ".tr{position:fixed;inset:0;z-index:995;background:#030716b8;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);display:flex;align-items:flex-end;justify-content:center;animation:tr-fade .3s}",
        ".tr-sheet{width:min(100%,460px);max-height:96vh;overflow:auto;border-radius:32px 32px 0 0;background:linear-gradient(180deg,#17245a,#0a1130);color:#fff;padding:14px 20px calc(20px + env(safe-area-inset-bottom));text-align:center;animation:tr-up .45s cubic-bezier(.2,.9,.3,1)}",
        ".tr-top{display:flex;align-items:center;gap:10px}.tr-bar{flex:1;display:flex;gap:4px}.tr-bar i{flex:1;height:4px;border-radius:4px;background:#ffffff22}.tr-bar i.on{background:linear-gradient(90deg,#8cf04a,#f4ea2a)}",
        ".tr button{font:inherit;cursor:pointer;border:0;color:#fff;background:#ffffff14}.tr-top button{padding:5px 12px;border-radius:20px;font-size:13px}",
        ".tr-stage{position:relative;height:230px;margin:14px 0;border-radius:26px;background:radial-gradient(circle at 50% 20%,#2b47a8,#0c1540);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;overflow:hidden;animation:tr-in .4s}",
        ".tr h3{margin:0 0 4px;font-size:21px;color:#fff}.tr p.tr-text{margin:0 auto 16px;max-width:340px;min-height:54px;line-height:1.8;color:#c3cdf5}",
        ".tr-row{display:flex;gap:10px}.tr-row button{padding:14px;border-radius:18px;font-weight:700}.tr-row .go{flex:1;background:linear-gradient(120deg,#f4ea2a,#8cf04a);color:#0c1735}",
        ".d-hero{font-size:96px;animation:float 2s ease-in-out infinite alternate}",
        ".d-search{width:80%;padding:12px;border-radius:16px;background:#fff;color:#0c1735;text-align:start}.d-type{display:inline-block;overflow:hidden;white-space:nowrap;vertical-align:bottom;animation:type 2.4s steps(7) infinite}",
        ".d-chips,.d-sizes{display:flex;gap:8px}.d-chips i,.d-sizes i{font-style:normal;padding:8px 14px;border-radius:14px;background:#ffffff1f;animation:chip 3s infinite}.d-chips i:nth-child(2){animation-delay:1s}.d-chips i:nth-child(3){animation-delay:2s}",
        ".d-card{display:flex;align-items:center;gap:12px;width:84%;padding:12px;border-radius:20px;background:#fff;color:#0c1735;text-align:start}.d-img{font-size:34px}.d-tx{flex:1}.d-tx b,.d-tx small{display:block}",
        ".d-plus{width:42px;height:42px;border-radius:50%;background:#8cf04a;display:grid;place-items:center;animation:press 2.6s infinite}.d-sizes i{animation:none;opacity:0;animation:show 2.6s infinite}.d-sizes .pick{background:#ff2d6f}",
        ".d-heart{position:relative;width:42px;height:42px;font-size:30px}.d-heart u,.d-heart s{position:absolute;inset:0;text-decoration:none}.d-heart s{color:#ff2d6f;opacity:0;animation:show 2.6s infinite}",
        ".d-tap{position:absolute;font-size:38px;animation:tap 2.6s infinite}.d-tap.a{left:11%;top:40%}.d-tap.b{left:11%;top:54%}",
        ".d-list{position:absolute;width:80%;padding:14px;border-radius:20px;background:#fff;color:#0c1735;animation:hide 5s infinite}.d-list p{display:flex;justify-content:space-between;margin:4px 0}.d-make{margin-top:8px;padding:10px;border-radius:14px;background:#8cf04a;font-weight:700;animation:press 5s infinite}",
        ".d-qr{width:150px;height:150px;border-radius:18px;background:#fff;padding:8px}.d-qr img{width:100%;height:100%;image-rendering:pixelated}.d-qr:not(.on){opacity:0;animation:qr 5s infinite}",
        ".d-scan{position:relative;padding:14px;border:4px solid #8cf04a;border-radius:24px}.d-scan span{position:absolute;left:8px;right:8px;top:12px;height:3px;background:#f4ea2a;box-shadow:0 0 14px 4px #f4ea2a99;animation:scan 1.6s ease-in-out infinite alternate}.d-ok{padding:4px 16px;border-radius:20px;background:#0f9d58;animation:show 3.2s infinite}",
        ".d-info{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;padding:0 16px}.d-info i{font-style:normal;font-size:30px;width:86px;padding:12px 0;border-radius:20px;background:#ffffff17;animation:pop .5s both}.d-info small{display:block;font-size:12px}",
        ".d-info i:nth-child(2){animation-delay:.1s}.d-info i:nth-child(3){animation-delay:.2s}.d-info i:nth-child(4){animation-delay:.3s}.d-info i:nth-child(5){animation-delay:.4s}",
        "@keyframes tr-fade{from{opacity:0}}@keyframes tr-up{from{transform:translateY(100%)}}@keyframes tr-in{from{opacity:0;transform:scale(.95)}}@keyframes float{to{transform:translateY(-14px)}}@keyframes type{from{width:0}60%,100%{width:4.5em}}",
        "@keyframes chip{0%,30%{background:#f4ea2a;color:#0c1735}34%,100%{background:#ffffff1f;color:#fff}}@keyframes press{30%{transform:scale(.86)}38%{transform:scale(1.08)}}@keyframes show{0%,32%{opacity:0;transform:translateY(8px)}45%,92%{opacity:1;transform:none}}",
        "@keyframes tap{0%{transform:translate(30px,60px);opacity:0}20%{opacity:1}30%{transform:scale(.85)}45%{transform:none;opacity:1}65%,100%{opacity:0}}@keyframes hide{0%,40%{opacity:1}48%,92%{opacity:0;transform:scale(.8)}}@keyframes qr{0%,44%{opacity:0;transform:scale(.4)}54%,92%{opacity:1;transform:none}}@keyframes scan{to{top:calc(100% - 16px)}}@keyframes pop{from{opacity:0;transform:scale(.4)}}",
        "@media (max-height:640px){.tr-stage{height:190px}}"
    ].join("");
    document.head.appendChild(css);
    var box, step = 0, x0 = null;
    function el(t, c, x, fn) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; if (fn) n.onclick = fn; return n; }
    function close() { if (box) box.remove(); box = null; }
    function show(i) {
        if (i < 0 || i >= STEPS.length) return;
        if (!box) {
            box = el("div", "tr"); box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
            box.ontouchstart = function (e) { x0 = e.touches[0].clientX; };
            box.ontouchend = function (e) { var d = x0 === null ? 0 : e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 60) show(step + (d > 0 ? 1 : -1)); };
            document.body.appendChild(box);
        } else box.style.animation = "none";
        var first = !box.firstChild, s = STEPS[i], last = i === STEPS.length - 1; step = i; box.textContent = "";
        var sheet = el("div", "tr-sheet"), top = el("div", "tr-top"), bar = el("div", "tr-bar"), stage = el("div", "tr-stage"), row = el("div", "tr-row");
        if (!first) sheet.style.animation = "none";
        STEPS.forEach(function (_, k) { bar.appendChild(el("i", k <= i ? "on" : "")); });
        top.appendChild(bar); top.appendChild(el("button", "tr-skip", "دواتر ✕", close));
        stage.innerHTML = s[2];   /* دەقی نەگۆڕی خۆمان، هیچ داتایەکی دەرەکی تێدا نییە */
        var qr = stage.querySelector(".d-qr");
        if (qr && window.qrcode) { var q = window.qrcode(0, "M"); q.addData(location.href.split("?")[0]); q.make(); var m = el("img"); m.src = q.createDataURL(4, 0); m.alt = "QR"; qr.appendChild(m); }
        if (i) row.appendChild(el("button", "", "گەڕانەوە", function () { show(i - 1); }));
        row.appendChild(el("button", "go", last ? "دەست پێ بکە ✓" : "بەردەوامبە", function () { if (last) close(); else show(i + 1); }));
        sheet.appendChild(top); sheet.appendChild(stage); sheet.appendChild(el("h3", "", s[0])); sheet.appendChild(el("p", "tr-text", s[1])); sheet.appendChild(row);
        box.appendChild(sheet);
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