/* ستۆری، ئاگاداری، پڕفرۆش، ڕووکاری بۆنەکان — هەمووی لە live.json دێت */
(function () {
    "use strict";
    var D = {}, last = "", box, fx = "";
    var app = document.getElementById("app");
    function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
    function on(o) { var n = Date.now(); return o && o.off !== true && (!o.from || n >= Date.parse(o.from)) && (!o.to || n <= Date.parse(o.to)); }
    function img(p) { return /^(stories|img)\/[\w\-./]+\.(webp|jpe?g|png|mp4|webm)$/i.test(p || "") && p.indexOf("..") < 0 ? p : ""; }
    function get(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } }
    function vid(p) { return /\.(mp4|webm)$/i.test(p || ""); }
    function sid(s) { return String(s.id || s.title); }

    var FX = { newyear: ["❄", "✦", "❅"], newroz: ["🌷", "🔥", "🌼"], eid: ["🌙", "✨", "⭐"], adha: ["🕌", "✨", "🌙"], jli: ["✨"], love: ["❤"], birthday: ["🎈", "✨", "🎁"], flag: ["☀️"], party: ["🎉", "🎈", "🎊"] };
    function season() {
        var t = (D.themes || []).filter(on)[0], name = t && FX[t.name] ? t.name : "";
        var root = document.documentElement;
        var pic = name && img(t.image);
        if (pic) root.style.setProperty("--hero", "linear-gradient(#0007,#0002),url('" + pic + "') center/cover"); else root.style.removeProperty("--hero");
        music();
        if (name) root.setAttribute("data-season", name); else root.removeAttribute("data-season");
        if (fx === name || !window.RomaFx) return;
        fx = name; window.RomaFx(name);
    }

    var song = new Audio(), note, started = false, muted = false;
    try { muted = localStorage.getItem("rm_music") === "off"; } catch (e) { }
    song.loop = true; song.volume = 0.35;
    function sync() {
        if (!note) return;
        note.textContent = muted || song.paused ? "🔇" : "🎶";
    }
    function start() { if (!muted && note && !document.hidden && !document.querySelector(".sv")) { var p = song.play(); if (p) p.then(sync).catch(sync); } }
    function music() {
        var m = (D.music || []).filter(function (x) { return on(x) && /^stories\/[\w-]+\.(mp3|m4a)$/i.test(x.image || ""); })[0];
        if (!m) { song.pause(); if (note) note.remove(); note = null; document.body.classList.remove("has-music"); return; }
        if (!note) {
            note = el("button", "fx-music", "🔇"); note.setAttribute("aria-label", "گۆرانی");
            note.onclick = function () { muted = !song.paused; try { localStorage.setItem("rm_music", muted ? "off" : "on"); } catch (e) { } if (muted) song.pause(); else start(); sync(); };
            document.body.appendChild(note); document.body.classList.add("has-music");
        }
        if (song.getAttribute("src") !== m.image) { song.src = m.image; if (started) start(); }
        sync();
    }
    document.addEventListener("click", function (e) { if (!started && note) { started = true; if (e.target !== note) start(); } });
    document.addEventListener("visibilitychange", function () { if (document.hidden) song.pause(); else if (started) start(); });
    song.onpause = song.onplay = sync;

    function view(list, i) {
        var v = el("div", "sv"), timer, left = 0, start;
        function close() { clearTimeout(timer); v.remove(); draw(); if (started) start(); }
        function go(n) { clearTimeout(timer); if (n < 0) n = 0; if (n >= list.length) return close(); i = n; show(); }
        function run(ms) { left = ms; start = Date.now(); timer = setTimeout(function () { go(i + 1); }, ms); }
        function show() {
            var s = list[i], ms = (s.seconds || 6) * 1000, seen = get("rm_seen");
            if (seen.indexOf(sid(s)) < 0) { seen.push(sid(s)); try { localStorage.setItem("rm_seen", JSON.stringify(seen.slice(-60))); } catch (e) { } }
            v.textContent = "";
            var bars = el("div", "sv-bars");
            list.forEach(function (_, k) { var b = el("b", k < i ? "done" : k === i ? "now" : ""), f = el("i"); if (k === i) f.style.animationDuration = ms + "ms"; b.appendChild(f); bars.appendChild(b); });
            var clip = null;
            if (img(s.image)) { var m = el(vid(s.image) ? "video" : "img"); m.src = s.image; m.alt = ""; if (vid(s.image)) { clip = m; m.playsInline = true; m.autoplay = true; } v.appendChild(m); }
            var tx = el("div", "sv-tx"); tx.appendChild(el("h3", "", s.title)); if (s.text) tx.appendChild(el("p", "", s.text));
            var x = el("button", "sv-x", "✕"); x.onclick = function (e) { e.stopPropagation(); close(); };
            v.appendChild(bars); v.appendChild(tx); v.appendChild(x);
            if (!clip) return run(ms);
            var bar = bars.children[i].firstChild; bar.style.animation = "none";
            clip.ontimeupdate = function () { if (clip.duration) bar.style.width = clip.currentTime / clip.duration * 100 + "%"; };
            clip.onended = clip.onerror = function () { go(i + 1); };
            var pr = clip.play(); if (pr) pr.catch(function () { clip.muted = true; clip.play(); });
        }
        var down = 0;
        v.onpointerdown = function (e) { if (e.target.tagName === "BUTTON") return; down = Date.now(); clearTimeout(timer); v.classList.add("pause"); var c = v.querySelector("video"); if (c) c.pause(); };
        v.onpointerup = function (e) {
            if (!down) return;
            var held = Date.now() - down; down = 0; v.classList.remove("pause");
            var c = v.querySelector("video"); if (c) c.play();
            if (held > 250) return c ? null : run(Math.max(300, left - (Date.now() - held - start)));
            go(e.clientX > innerWidth / 2 ? i - 1 : i + 1);
        };
        v.onpointercancel = function () { if (down) { down = 0; v.classList.remove("pause"); run(3000); } };
        v.oncontextmenu = function (e) { e.preventDefault(); };
        song.pause(); document.body.appendChild(v); show();
    }

    var turn = 0, hold = 0;
    function spin() {
        var top = box && box.querySelector(".lv-top"); if (!top) return;
        var c = top.children.length, step = 360 / c;
        Array.prototype.forEach.call(top.children, function (b, i) {
            var a = (i - turn) * step, depth = (Math.cos(a * Math.PI / 180) + 1) / 2;
            b.style.transform = "translateX(" + Math.sin(a * Math.PI / 180) * -125 + "px) scale(" + (0.62 + depth * 0.42) + ")";
            b.style.opacity = 0.35 + depth * 0.65; b.style.zIndex = Math.round(depth * 10);
        });
    }
    setInterval(function () { if (!document.hidden && Date.now() > hold) { turn++; spin(); } }, 2600);
    function credit() {
        var f = app.querySelector("footer.foot"); if (!f || f.querySelector(".dev")) return;
        var d = el("div", "dev"), me = el("img", "dev-me"), logo = el("img", "dev-logo");
        me.src = "dev.jpg"; me.alt = "هۆشیار حسێن محمد"; logo.src = "cortexa.jpg"; logo.alt = "Cortexa";
        me.onclick = function () { me.classList.add("big"); setTimeout(function () { me.classList.remove("big"); }, 1600); };
        d.appendChild(logo); d.appendChild(me); d.appendChild(el("b", "", "هۆشیار حسێن محمد")); d.appendChild(el("small", "", "گەشەپێدەر"));
        f.appendChild(d); var pw = f.querySelector(".pw"); if (pw) pw.remove();
    }

    function draw() {
        var main = app.querySelector("main.wrap"); if (!main || main.querySelector(".sk-card")) return;
        if (box) box.remove();
        box = el("div", "live");
        var h = new Date().getHours();
        box.appendChild(el("p", "lv-hi", h >= 5 && h < 12 ? "بەیانیت باش ☕ قاوەیەکی گەرم؟" : h >= 12 && h < 17 ? "نیوەڕۆت باش 🥤 شتێکی سارد؟" : "ئێوارەت باش 🌙 بە خێر بێیت"));

        var st = (D.stories || []).filter(on), seen = get("rm_seen");
        if (st.length) {
            var row = el("div", "lv-st");
            st.forEach(function (s, i) {
                var b = el("button", seen.indexOf(sid(s)) > -1 ? "seen" : ""), r = el("span");
                if (img(s.image)) { var m = el(vid(s.image) ? "video" : "img"); m.src = s.image + (vid(s.image) ? "#t=0.1" : ""); m.muted = true; m.preload = "metadata"; r.appendChild(m); } else r.textContent = s.emoji || "☕";
                b.appendChild(r); b.appendChild(el("small", "", s.title)); b.onclick = function () { view(st, i); }; row.appendChild(b);
            });
            box.appendChild(row);
        }
        var t = (D.themes || []).filter(on)[0];
        if (t && t.title) { var card = el("div", "lv-season", t.title); if (t.text) card.appendChild(el("p", "", t.text)); box.appendChild(card); }
        if (t && t.name === "flag") { var fl = el("img", "lv-flag"); fl.src = "flag.svg"; fl.alt = "ئاڵای کوردستان"; box.appendChild(fl); }
        if (t && t.name === "adha") box.appendChild(el("div", "lv-adha", "🐑 قوربانی  •  🍖 دابەشکردنی گۆشت  •  🤲 خێر و چاکە  •  🏠 سەردانی خزمان"));
        (D.banners || []).filter(on).forEach(function (a) {
            var o = el("div", "lv-offer"), left = a.to ? Math.ceil((Date.parse(a.to) - Date.now()) / 36e5) : 0;
            o.appendChild(el("i", "", "🎁")); var tx = el("div"); tx.appendChild(el("em", "", "ئۆفەری تایبەت")); tx.appendChild(el("b", "", a.text));
            if (left > 0) tx.appendChild(el("small", "", "⏳ " + (left > 48 ? Math.ceil(left / 24) + " ڕۆژ" : left + " کاتژمێر") + " ماوە"));
            o.appendChild(tx); box.appendChild(o);
        });

        var top = el("div", "lv-top"), n = 0;
        (D.top || []).slice(0, 5).forEach(function (name) {
            var f = Array.prototype.filter.call(main.querySelectorAll(".card .fav"), function (x) { return x.getAttribute("data-n") === name; })[0];
            if (!f) return;
            var card = f.closest(".card"), b = el("button"), pic = card.querySelector("img");
            b.appendChild(el("b", "", ++n)); if (pic) { var m = el("img"); m.src = pic.src; m.alt = ""; b.appendChild(m); }
            b.appendChild(el("span", "", name)); var me = n - 1; b.onclick = function () { var c = top.children.length, front = ((turn % c) + c) % c; if (front === me) card.click(); else { turn += ((me - front + c + (c >> 1)) % c) - (c >> 1); hold = Date.now() + 6000; spin(); } }; top.appendChild(b);
        });
        if (n) { box.appendChild(el("h4", "", "🔥 پڕفرۆشەکانی ئەم هەفتەیە")); box.appendChild(top); }
        main.insertBefore(box, main.firstChild);
        turn = 0; spin();
    }

    function load() {
        fetch("live.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.text() : "{}"; }).then(function (t) {
            var d = JSON.parse(t), sig = t + JSON.stringify([d.stories, d.banners, d.themes, d.music].map(function (a) { return (a || []).map(on); }));
            D = d; season(); if (sig !== last) { last = sig; draw(); }
        }).catch(function () { });
    }
    new MutationObserver(function () { credit(); if (!box || !box.isConnected) { var m = app.querySelector("main.wrap"); if (m && m.querySelector(".card:not(.sk-card)")) draw(); } }).observe(app, { childList: true, subtree: true });
    load(); setInterval(function () { if (!document.hidden) load(); }, 60000);
})();