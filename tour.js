/* ڕێنیشاندەری «؟»: یەک جار خۆکارانە بۆ سەردانی نوێ، دواتر تەنها بە دوگمە */
(function () {
  "use strict";
  var STEPS = [
    [null, "👋", "بەخێربێیت بۆ ڕۆما کافێ", "لە چەند چرکەیەکدا فێری مینووەکە دەبیت."],
    ["#app .cats", "🗂️", "بەشەکان", "دەستلێدان لە هەر بەشێک دەتباتە کاڵاکانی. دەتوانیت لە سەرەوە بگەڕێیت."],
    ["#app .card:not(.sk-card)", "➕", "هەڵبژاردن", "➕ دەیخاتە لیستەکەت، ♡ دەیپارێزێت. دەستلێدانی کارت وردەکاری و قەبارە دەکاتەوە."],
    [".od-bar button:nth-child(2)", "🧾", "لیستەکەم", "ژمارە و کۆی نرخ ببینە، پاشان «دروستکردنی QR» دابگرە."],
    [".od-bar button:nth-child(1)", "🎲", "نازانم چی بخۆم", "دڵنیا نیت؟ با ئێمە شتێکت بۆ هەڵبژێرین."],
    [null, "📱", "QR ـەکە پیشانی کاپتن بدە", "سکانی دەکات و داواکارییەکەت دەگاتە مێزەکەت. نۆشی گیانت!"]
  ];
  var css = document.createElement("style");
  css.textContent = ".tr{position:fixed;inset:0;z-index:995}.tr-hole{position:fixed;border-radius:18px;box-shadow:0 0 0 3px #f4ea2a,0 0 0 9999px #040816d9;transition:all .35s cubic-bezier(.3,1,.4,1);pointer-events:none}" +
    ".tr-card{position:fixed;left:12px;right:12px;max-width:420px;margin:auto;padding:18px;border-radius:24px;background:#fff;color:#0c1735;text-align:center;box-shadow:0 20px 60px #0008;animation:tr-in .3s}" +
    "@keyframes tr-in{from{transform:translateY(14px);opacity:0}}.tr-card i{font-style:normal;font-size:40px}.tr-card h3{margin:4px 0;font-size:19px}.tr-card p{margin:0 0 12px;line-height:1.8;color:#46527a}" +
    ".tr-dots{display:flex;justify-content:center;gap:6px;margin-bottom:12px}.tr-dots b{width:7px;height:7px;border-radius:9px;background:#d5dbec;transition:width .3s}.tr-dots b.on{width:24px;background:#0a6cf0}" +
    ".tr-row{display:flex;gap:8px}.tr-row button{flex:1;font:inherit;font-weight:700;padding:11px;border:0;border-radius:14px;cursor:pointer;background:#eef1f9;color:#0c1735}.tr-row button.go{flex:2;background:linear-gradient(120deg,#f4ea2a,#8cf04a)}";
  document.head.appendChild(css);
  var box;
  function el(t, c, x, fn) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; if (fn) n.onclick = fn; return n; }
  function close() { if (box) box.remove(); box = null; window.scrollTo({ top: 0, behavior: "smooth" }); }
  function show(i) {
    if (!box) { box = el("div", "tr"); box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); document.body.appendChild(box); }
    var s = STEPS[i], t = s[0] && document.querySelector(s[0]), last = i === STEPS.length - 1;
    box.textContent = "";
    var hole = el("div", "tr-hole"), card = el("div", "tr-card"), dots = el("div", "tr-dots"), row = el("div", "tr-row");
    STEPS.forEach(function (_, k) { dots.appendChild(el("b", k === i ? "on" : "")); });
    row.appendChild(el("button", "", i ? "گەڕانەوە" : "دواتر", function () { if (i) show(i - 1); else close(); }));
    row.appendChild(el("button", "go", last ? "دەست پێ بکە ✓" : "دواتر ◀".replace("دواتر", "بەردەوامبە"), function () { if (last) close(); else show(i + 1); }));
    card.appendChild(el("i", "", s[1])); card.appendChild(el("h3", "", s[2])); card.appendChild(el("p", "", s[3])); card.appendChild(dots); card.appendChild(row);
    if (i && !last) card.appendChild(el("small", "", "✕ داخستن", close));
    box.appendChild(hole); box.appendChild(card);
    if (t && t.matches(".card")) window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - 90, behavior: "instant" });
    var r = t && t.getBoundingClientRect();
    if (!r || !r.width) { hole.style.cssText = "left:50%;top:50%;width:0;height:0;box-shadow:0 0 0 9999px #040816d9"; card.style.top = "22vh"; return; }
    hole.style.cssText = "left:" + (r.left - 4) + "px;top:" + (r.top - 4) + "px;width:" + (r.width + 8) + "px;height:" + (r.height + 8) + "px";
    /* کارتەکە هەمیشە بەتەواوی لەناو شاشە دەمێنێتەوە */
    var h = card.offsetHeight, below = r.bottom + 16, above = r.top - h - 16;
    card.style.top = Math.max(8, below + h <= innerHeight - 8 ? below : above >= 8 ? above : innerHeight - h - 8) + "px";
  }
  var tries = 0;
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
  var wait = setInterval(function () {
    if (++tries > 20) return clearInterval(wait);
    if (!document.querySelector("#app .card:not(.sk-card)") || !document.querySelector(".od-bar") || document.querySelector(".sheet.on,.sv,.od")) return;
    clearInterval(wait);
    try { if (!localStorage.getItem("rm_tour")) { localStorage.setItem("rm_tour", "1"); show(0); } } catch (e) { }
  }, 600);
})();
