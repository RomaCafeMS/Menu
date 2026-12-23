/* لیستی داواکاری + QR + «نازانم چی بخۆم» */
(function () {
    "use strict";
    var menu = [], cart = [];
    try { cart = JSON.parse(localStorage.getItem("rm_cart")) || []; } catch (e) { }
    function el(t, c, x, fn) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; if (fn) n.onclick = fn; return n; }
    function money(n) { return Number(n).toLocaleString("en-US") + " دینار"; }
    function find(id) { for (var i = 0; i < menu.length; i++) for (var j = 0; j < menu[i].vars.length; j++) if (menu[i].vars[j].id === id) return { it: menu[i], v: menu[i].vars[j] }; }
    function out(it, v) { return it.o === true || v.o === true; }
    function label(f) { return f.it.n + (f.v.n ? " — " + f.v.n : ""); }
    function save() { try { localStorage.setItem("rm_cart", JSON.stringify(cart)); } catch (e) { } var n = cart.reduce(function (a, l) { return a + l.q; }, 0); mine.textContent = "🧾 لیستەکەم" + (n ? " (" + n + ")" : ""); }
    function change(id, d) {
        var l = cart.filter(function (x) { return x.id === id; })[0];
        if (!l) { if (d < 0 || cart.length >= 30) return; cart.push(l = { id: id, q: 0 }); }
        l.q = Math.min(20, l.q + d);
        if (l.q <= 0) cart.splice(cart.indexOf(l), 1);
        save();
    }
    var box;
    function close() { if (box) box.remove(); box = null; }
    function open(title) {
        close(); box = el("div", "od"); var p = el("div", "od-p");
        p.appendChild(el("button", "od-x", "✕", close)); p.appendChild(el("h3", "", title)); box.appendChild(p);
        box.onclick = function (e) { if (e.target === box) close(); };
        document.body.appendChild(box); return p;
    }
    function choose(it) {
        var p = open(it.n);
        it.vars.forEach(function (v) {
            var row = el("div", "od-row"), l = cart.filter(function (x) { return x.id === v.id; })[0];
            row.appendChild(el("span", "", (v.n || it.n) + " • " + money(v.p)));
            if (out(it, v)) row.appendChild(el("em", "", "نەماوە"));
            else row.appendChild(el("button", "od-heart" + (l ? " on" : ""), l ? "❤ " + l.q : "♡ زیادکردن", function () { change(v.id, 1); choose(it); }));
            p.appendChild(row);
        });
        p.appendChild(el("button", "od-main", "تەواو", close));
    }
    function list() {
        var p = open("🧾 لیستی داواکارییەکەم"), total = 0, code = [];
        cart.forEach(function (l) {
            var f = find(l.id); if (!f) return;
            var row = el("div", "od-row"), gone = out(f.it, f.v);
            row.appendChild(el("span", "", label(f) + (gone ? " (نەماوە)" : "")));
            var c = el("div"); c.appendChild(el("button", "", "−", function () { change(l.id, -1); list(); })); c.appendChild(el("b", "", l.q)); c.appendChild(el("button", "", "+", function () { change(l.id, 1); list(); }));
            row.appendChild(c); p.appendChild(row);
            if (!gone) { total += f.v.p * l.q; code.push(l.id + "." + l.q); }
        });
        if (!code.length) { p.appendChild(el("p", "", "هێشتا هیچت هەڵنەبژاردووە. دوگمەی ➕ ی سەر کاڵاکان دابگرە.")); return; }
        p.appendChild(el("div", "od-total", "کۆی گشتی: " + money(total)));
        p.appendChild(el("button", "od-main", "✨ دروستکردنی QR", function () { qr(code.join(","), total); }));
        p.appendChild(el("button", "", "سڕینەوەی لیست", function () { cart = []; save(); close(); }));
    }
    function qr(items, total) {
        var body = "RM1|" + Math.floor(Date.now() / 60000).toString(36) + "|" + items;
        var sum = 0; for (var i = 0; i < body.length; i++) sum = (sum * 31 + body.charCodeAt(i)) % 1679616;
        var q = window.qrcode(0, "M"); q.addData(body + "|" + sum.toString(36)); q.make();
        var p = open("پیشانی کاپتنی بدە"), card = el("div", "od-qr"), logo = el("img"), im = el("img", "code");
        logo.src = "logo.svg"; logo.alt = ""; im.src = q.createDataURL(8, 16); im.alt = "QR";
        card.appendChild(logo); card.appendChild(im); card.appendChild(el("b", "", money(total))); card.appendChild(el("small", "", "بۆ ٣ کاتژمێر کار دەکات"));
        p.appendChild(card); p.appendChild(el("button", "", "گەڕانەوە", list));
    }
    function random() {
        var all = menu.filter(function (it) { return it.vars.some(function (v) { return !out(it, v); }); });
        if (!all.length) return;
        var p = open("🎲 بزانین چیت بۆ دەردەچێت"), pic = el("div", "od-frame"), name = el("h2"), n = 0, mine = box;
        p.appendChild(pic);
        var ready = {}; all.forEach(function (it) { if (it.img) { var m = new Image(); m.alt = ""; m.src = it.img; ready[it.img] = m; } }); p.appendChild(name);
        (function roll() {
            if (box !== mine) return;
            var it = all[Math.floor(Math.random() * all.length)];
            name.textContent = it.n; pic.textContent = "";
            var photo = it.img && ready[it.img];
            if (photo && !(photo.complete && !photo.naturalWidth)) pic.appendChild(photo); else pic.textContent = it.n.charAt(0);
            if (++n < 22) return setTimeout(roll, 50 + n * n * 0.8);
            p.classList.add("win");
            p.appendChild(el("button", "od-main", "➕ خستنە لیستەکەم", function () { choose(it); }));
            p.appendChild(el("button", "", "🎲 دووبارە", random));
        })();
    }
    var bar = el("div", "od-bar"), dice = el("button", "", "🎲 نازانم چی بخۆم", random), mine = el("button", "", "", list);
    bar.appendChild(dice); bar.appendChild(mine);
    function plus() {
        Array.prototype.forEach.call(document.querySelectorAll("#app .card .fav"), function (f) {
            var card = f.closest(".card"); if (card.querySelector(".od-add")) return;
            var it = menu.filter(function (x) { return x.n === f.getAttribute("data-n"); })[0]; if (!it) return;
            var b = el("button", "od-add", "➕"); b.setAttribute("aria-label", "خستنە لیست");
            b.onclick = function (e) { e.stopPropagation(); if (it.vars.length > 1 || out(it, it.vars[0])) return choose(it); change(it.vars[0].id, 1); b.textContent = "✓"; setTimeout(function () { b.textContent = "➕"; }, 900); };
            card.appendChild(b);
        });
    }
    function load() {
        fetch("menu.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (d) {
            menu = []; (d.categories || []).forEach(function (c) { (c.items || []).forEach(function (it) { if ((it.vars || []).length && it.vars[0].id) menu.push(it); }); });
            if (!menu.length) return;
            if (!bar.isConnected) document.body.appendChild(bar);
            save(); plus();
        }).catch(function () { });
    }
    new MutationObserver(plus).observe(document.getElementById("app"), { childList: true, subtree: true });
    load(); setInterval(function () { if (!document.hidden) load(); }, 90000);
})();
/* کاتێک پەنجەرەی کاڵا کراوەیە، دوگمە هەڵواسراوەکان دەشاردرێنەوە تاکو قەبارە و نرخ دانەپۆشن */
(function () {
    function check() {
        var open = !!document.querySelector(".sheet.on");
        if (open !== document.body.classList.contains("od-sheet")) document.body.classList.toggle("od-sheet", open);
    }
    new MutationObserver(check).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
    check();
})();