/* =========================================================================
 * 人工智慧機器人實作營 NTNU Embodied AI Robotics Camp — main.js
 * 讀取 config.js 渲染內容，並處理所有捲動敘事動態。
 * 一般維護「不需要」修改此檔案，請修改 assets/js/config.js。
 * ========================================================================= */
(function () {
  "use strict";

  var C = window.CAMP_CONFIG || {};
  var doc = document, root = doc.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var wideMQ = window.matchMedia("(min-width: 900px)");
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeUrl(u) {
    u = String(u || "").trim();
    if (!u) return "";
    if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return "";
    return u;
  }
  function isPending(v) { return /待公告/.test(String(v || "")); }
  function isExternal(u) { return /^https?:/i.test(u); }
  function extAttrs(u) { return isExternal(u) ? ' target="_blank" rel="noopener noreferrer"' : ""; }
  function eventValue(label) {
    var e = (C.event || []).filter(function (x) { return x.label === label; })[0];
    return e ? e.value : "";
  }

  /* 共用捲動迴圈 */
  var frameFns = [], ticking = false;
  function onFrame(fn) { frameFns.push(fn); }
  function run() { ticking = false; for (var i = 0; i < frameFns.length; i++) frameFns[i](); }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(run); } }

  /* ---------- 品牌與活動摘要 ---------- */
  function renderBrand() {
    var s = C.site || {};
    if (s.university) $$(".js-univ").forEach(function (el) { el.textContent = s.university; });
    if (s.department) $$(".js-dept").forEach(function (el) { el.textContent = s.department; });
    if (s.departmentEn) $$(".js-dept-en").forEach(function (el) { el.textContent = s.departmentEn + (s.universityEn ? ", " + s.universityEn : ""); });
    if (s.dateShort) $$(".js-date").forEach(function (el) { el.textContent = s.dateShort; });
    var cap = eventValue("招生名額");
    if (cap) $$(".js-capacity").forEach(function (el) { el.textContent = cap; });
    var capNum = String(cap).match(/\d+/);
    $$(".js-capacity-num").forEach(function (el) { if (capNum) el.textContent = capNum[0]; else el.parentElement.hidden = true; });
    var du = safeUrl(s.departmentUrl);
    $$(".js-dept-link").forEach(function (a) { if (du) a.href = du; else a.removeAttribute("href"); });
    var logo = safeUrl(s.logo);
    $$(".js-logo").forEach(function (img) {
      if (!logo) { img.hidden = true; return; }
      img.src = logo; img.alt = ""; img.hidden = false;
      img.onerror = function () { img.hidden = true; };
    });
    var dept = safeUrl(s.deptLogo);
    $$(".js-dept-logo").forEach(function (img) {
      if (!dept) { img.hidden = true; return; }
      img.src = dept; img.alt = ""; img.hidden = false;
      img.onerror = function () { img.hidden = true; };
    });
  }

  /* ---------- 影片：接近畫面才載入、進入畫面才播放 ---------- */
  function setupVideo(video, src, opts) {
    if (!video) return;
    opts = opts || {};
    src = safeUrl(src);
    if (!src) { if (opts.hide) opts.hide.hidden = true; return; }
    var btn = video.parentElement.querySelector(".media-toggle");
    var userPaused = reduceMotion, loaded = false, visible = false;
    function load() { if (!loaded) { loaded = true; video.src = src + "#t=0.1"; } }
    function setState(p) { if (btn) { btn.dataset.state = p ? "playing" : "paused"; btn.setAttribute("aria-label", p ? "暫停影片" : "播放影片"); } }
    function play() { load(); var p = video.play(); if (p && p.catch) p.catch(function () { setState(false); }); }
    if (opts.rate) {
      var applyRate = function () { video.defaultPlaybackRate = opts.rate; video.playbackRate = opts.rate; };
      applyRate();
      video.addEventListener("loadedmetadata", applyRate);
    }
    video.addEventListener("play", function () { setState(true); });
    video.addEventListener("pause", function () { setState(false); });
    if (btn) btn.addEventListener("click", function () { if (video.paused) { userPaused = false; play(); } else { userPaused = true; video.pause(); } });
    setState(false);
    video._camp = { play: function () { if (!userPaused && visible) play(); }, load: load };
    if (opts.eager) load();
    if (!("IntersectionObserver" in window)) { load(); if (!userPaused) play(); return; }
    new IntersectionObserver(function (en) { if (en[0].isIntersecting) load(); }, { rootMargin: "600px 0px" }).observe(video);
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible && !userPaused && (!opts.manual || video.classList.contains("is-active"))) play();
      else if (!visible && !video.paused) video.pause();
    }, { threshold: 0.2 }).observe(video);
  }

  /* ---------- Hero：標題逐字組成 ---------- */
  function splitHero() {
    var h = $("[data-split]");
    if (!h) return;
    var label = h.textContent;
    var i = 0;
    h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map(function (line) {
      var tmp = doc.createElement("div"); tmp.innerHTML = line;
      return '<span class="line">' + Array.prototype.map.call(tmp.textContent, function (c) {
        return c === " " ? " " : '<span class="ch" style="--c:' + (i++) + '">' + esc(c) + "</span>";
      }).join("") + "</span>";
    }).join("");
    h.setAttribute("aria-label", label.replace(/\s+/g, ""));
    $$(".ch", h).forEach(function (s) { s.setAttribute("aria-hidden", "true"); });
  }

  /* ---------- 理念：逐字點亮 ---------- */
  function setupStatement() {
    var el = $("#statementText");
    if (!el) return;
    var text = el.textContent;
    el.setAttribute("aria-label", text);
    el.innerHTML = Array.prototype.map.call(text, function (c) { return '<span class="w" aria-hidden="true">' + esc(c) + "</span>"; }).join("");
    var ws = $$(".w", el), last = -1;
    if (reduceMotion) { ws.forEach(function (w) { w.classList.add("on"); }); return; }
    onFrame(function () {
      var r = el.getBoundingClientRect(), vh = innerHeight;
      var n = Math.round(clamp((vh * 0.8 - r.top) / (r.height + vh * 0.3), 0, 1) * ws.length);
      if (n === last) return;
      for (var i = 0; i < ws.length; i++) ws[i].classList.toggle("on", i < n);
      last = n;
    });
  }

  /* ---------- Why：水平捲動 ---------- */
  function setupWhy() {
    var sec = $("#why"), pin = $("#whyPin"), track = $("#whyTrack");
    if (!sec) return;
    function layout() {
      var on = wideMQ.matches && !reduceMotion;
      sec.classList.toggle("is-pinned", on);
      if (!on) { sec.style.height = ""; track.style.transform = ""; return; }
      var dist = Math.max(0, track.scrollWidth - innerWidth);
      sec.style.height = (pin.offsetHeight + dist) + "px";
      sec._dist = dist;
    }
    onFrame(function () {
      if (!sec.classList.contains("is-pinned")) return;
      var r = sec.getBoundingClientRect();
      var p = clamp(-r.top / Math.max(1, sec.offsetHeight - pin.offsetHeight), 0, 1);
      track.style.transform = "translate3d(" + (-p * sec._dist).toFixed(1) + "px,0,0)";
    });
    window.addEventListener("resize", layout);
    window.addEventListener("load", layout);
    layout();
  }

  /* ---------- BUILD：滾動敘事 ---------- */
  function setupScrolly() {
    var media = $("#scrollyMedia"), steps = $$(".scrolly__step"), cap = $("#scrollyCap"), rec = $("#recTime");
    if (!media) return;
    var layers = $$(".scrolly__layer", media), video = null, current = -1;
    function activate(i) {
      if (i === current) return;
      current = i;
      var s = steps[i], layer = s.dataset.layer;
      steps.forEach(function (x, k) { x.classList.toggle("is-active", k === i); });
      layers.forEach(function (l) {
        var on = l.dataset.layer === layer;
        l.classList.toggle("is-active", on);
        if (l.tagName === "VIDEO") {
          if (on) { video = l; if (l._camp) l._camp.play(); }
          else if (!l.paused) l.pause();
        }
      });
      media.classList.toggle("is-rec", !!s.dataset.rec);
      if (cap && s.dataset.cap) cap.textContent = s.dataset.cap;
    }
    layers.forEach(function (l) { if (l.tagName === "VIDEO") l.addEventListener("timeupdate", request); });
    onFrame(function () {
      var line = innerHeight * 0.55, idx = 0;
      steps.forEach(function (s, k) { if (s.getBoundingClientRect().top < line) idx = k; });
      activate(idx);
      if (rec && media.classList.contains("is-rec") && video) {
        var t = Math.floor(video.currentTime || 0);
        rec.textContent = String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0");
      }
    });
  }

  /* ---------- LEARN：互動式訓練示意 ---------- */
  function setupTrain() {
    var fig = $(".train"), body = $("#trainBody");
    if (!fig || !body) return;
    var btn = $("#trainPlay"), btnText = $(".train__play-text", btn), range = $("#trainRange");
    var tiles = $$(".train__grid i", fig), layers = $$(".train__layers span", fig);
    var curve = $("#trainCurve"), dot = $("#trainDot"), pct = $("#trainPct"), lossBar = $("#trainLossBar"), lossText = $("#trainLossText");
    var len = curve.getTotalLength();
    var start = [.3, .85, .2, .65, .4], target = [.82, .6, .9, .7, .55];
    var p = 0, playing = false, last = 0, raf = 0, autoplayed = false, DURATION = 7000;
    fig.classList.add("is-interactive");
    curve.style.strokeDasharray = len;
    var ease = function (x) { return 1 - Math.pow(1 - x, 2.2); };

    function render() {
      var rows = 4, perRow = tiles.length / rows, batch = Math.min(rows - 1, Math.floor(p * rows));
      tiles.forEach(function (t, i) {
        var row = Math.floor(i / perRow);
        t.classList.toggle("is-used", p >= 1 || row < batch);
        t.classList.toggle("is-batch", p > 0 && p < 1 && row === batch);
      });
      layers.forEach(function (l, i) {
        var w = start[i] + (target[i] - start[i]) * ease(p) + Math.sin(p * 24 + i * 1.7) * .07 * (1 - p);
        l.style.setProperty("--w", clamp(w, .08, 1).toFixed(3));
      });
      fig.style.setProperty("--off", (len * (1 - p)).toFixed(2));
      curve.style.strokeDashoffset = (len * (1 - p)).toFixed(2);
      var pt = curve.getPointAtLength(len * p);
      dot.setAttribute("cx", pt.x.toFixed(1)); dot.setAttribute("cy", pt.y.toFixed(1));
      var l = clamp((122 - pt.y) / 104, 0, 1);
      lossBar.style.setProperty("--l", l.toFixed(3));
      lossText.textContent = l > .4 ? "高" : l > .1 ? "中" : "低";
      pct.textContent = Math.round(p * 100) + "%";
      range.value = (p * 100).toFixed(1);
      range.style.setProperty("--p", (p * 100).toFixed(1) + "%");
    }
    function setPlaying(on) {
      playing = on;
      fig.classList.toggle("is-playing", on);
      btn.setAttribute("aria-pressed", on);
      btnText.textContent = on ? "暫停" : (p >= 1 ? "重新訓練" : (p > 0 ? "繼續訓練" : "開始訓練"));
      if (on) { last = performance.now(); raf = requestAnimationFrame(tick); } else cancelAnimationFrame(raf);
    }
    function tick(now) {
      p = Math.min(1, p + (now - last) / DURATION); last = now;
      render();
      if (p >= 1) { setPlaying(false); return; }
      raf = requestAnimationFrame(tick);
    }
    btn.addEventListener("click", function () {
      if (playing) { setPlaying(false); return; }
      if (p >= 1) { p = 0; render(); }
      setPlaying(true);
    });
    range.addEventListener("input", function () {
      if (playing) setPlaying(false);
      p = clamp(Number(range.value) / 100, 0, 1);
      render();
      btnText.textContent = p >= 1 ? "重新訓練" : (p > 0 ? "繼續訓練" : "開始訓練");
    });
    if (reduceMotion) { p = 1; render(); setPlaying(false); return; }
    render();
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        if (en[0].isIntersecting && !autoplayed) { autoplayed = true; setPlaying(true); }
        else if (!en[0].isIntersecting && playing) setPlaying(false);
      }, { threshold: 0.45 }).observe(fig);
    }
  }

  /* ---------- LEARN：流程圖繪製 ---------- */
  function setupFlow() {
    var flow = $("#flow");
    if (!flow) return;
    if (reduceMotion) { flow.style.setProperty("--p", 1); return; }
    onFrame(function () {
      var r = flow.getBoundingClientRect(), vh = innerHeight;
      flow.style.setProperty("--p", clamp((vh * 0.85 - r.top) / (vh * 0.6 + r.height * 0.4), 0, 1).toFixed(3));
    });
  }

  /* ---------- COMPETE：影片放大 + 深色場景 ---------- */
  function setupStage() {
    var stage = $("#stage"), media = $("#stageMedia");
    if (!stage || stage.hidden) return;
    onFrame(function () {
      var on = wideMQ.matches && !reduceMotion;
      stage.classList.toggle("is-scrub", on);
      if (!on) return;
      var r = stage.getBoundingClientRect();
      var p = clamp(-r.top / (r.height - innerHeight), 0, 1);
      var e = 1 - Math.pow(1 - clamp(p / 0.7, 0, 1), 3);
      media.style.setProperty("--ix", (20 * (1 - e)).toFixed(3) + "vw");
      media.style.setProperty("--iy", (14 * (1 - e)).toFixed(3) + "vh");
      media.style.setProperty("--cap", clamp((p - 0.55) / 0.3, 0, 1).toFixed(3));
    });
  }
  function setupTheme() {
    var dark = $$("[data-theme='dark']");
    onFrame(function () {
      var mid = innerHeight * 0.5, on = false;
      dark.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top < mid && r.bottom > mid) on = true; });
      doc.body.classList.toggle("is-dark", on);
    });
  }

  /* ---------- 課程表 ---------- */
  function renderProgram() {
    var days = C.program || [], tabs = $("#programTabs"), panels = $("#programPanels");
    tabs.innerHTML = days.map(function (d, i) {
      return '<button class="days__tab" role="tab" type="button" id="tab-' + i + '" aria-controls="panel-' + i + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' +
        '<span class="days__num">第' + "一二三四五".charAt(Number(d.day) - 1) + '天' + (d.date ? '　' + esc(d.date) : '') + '</span><span class="days__word">' + esc(d.short || d.titleZh) + "</span></button>";
    }).join("");
    panels.innerHTML = days.map(function (d, i) {
      var r = 0;
      return '<div class="day" role="tabpanel" id="panel-' + i + '" aria-labelledby="tab-' + i + '" tabindex="0"' + (i === 0 ? "" : " hidden") + ">" +
        '<h3 class="day__head">第' + "一二三四五".charAt(Number(d.day) - 1) + '天' + (d.date ? '（' + esc(d.date) + '）' : '') + '　' + esc(d.titleZh) + "</h3>" +
        '<p class="day__summary">' + esc(d.summary) + "</p>" +
        '<div class="day__goal" style="--r:' + (r++) + '"><strong>當日目標</strong><p>' + esc(d.goal) + "</p></div>" +
        '<ul class="day__out" aria-label="完成成果">' + (d.outcomes || []).map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul>" +
        '<ol class="schedule" aria-label="Day ' + esc(Number(d.day)) + ' 時程">' +
          (d.sessions || []).map(function (s) {
            var tag = s.type === "lab" ? "實作" : s.type === "lecture" ? "講授" : s.type === "event" ? "活動" : "";
            return '<li data-type="' + esc(s.type) + '" style="--r:' + (r++) + '"><time>' + esc(s.time) + '</time><span class="schedule__title">' + esc(s.title) + '</span><span class="schedule__note">' + esc(s.note || "") + '</span><span class="schedule__tag">' + tag + "</span></li>";
          }).join("") +
        "</ol></div>";
    }).join("");
    var tabEls = $$(".days__tab", tabs);
    function select(i, focus) {
      tabEls.forEach(function (t, k) {
        var on = k === i, p = $("#panel-" + k);
        t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
        if (on) { p.hidden = false; p.classList.remove("is-entering"); void p.offsetWidth; p.classList.add("is-entering"); } else p.hidden = true;
      });
      if (focus) tabEls[i].focus();
    }
    tabEls.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i); });
      t.addEventListener("keydown", function (e) {
        var n = tabEls.length, k = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") k = (i + 1) % n;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") k = (i - 1 + n) % n;
        else if (e.key === "Home") k = 0; else if (e.key === "End") k = n - 1;
        if (k !== null) { e.preventDefault(); select(k, true); }
      });
    });
  }

  /* ---------- 競賽 ---------- */
  function renderChallenge() {
    // 競賽細節目前不在網站上公開；若 index.html 沒有對應區塊即略過
    if (!$("#levels")) return;
    var ch = C.challenge || {};
    $("#levels").innerHTML = (ch.levels || []).map(function (l) {
      return '<li class="level reveal"><span class="level__no" aria-hidden="true">' + esc(l.id) + "</span>" +
        '<h3><span class="sr-only">Level ' + esc(l.id) + "：</span>" + esc(l.title) + "</h3><p>" + esc(l.desc) + "</p></li>";
    }).join("");
    var sc = ch.scoring || [];
    $("#scoring").innerHTML =
      '<div class="score__bar" role="img" aria-label="評分組成：' + esc(sc.map(function (s) { return s.item + " " + s.weight + "%"; }).join("、")) + '">' +
        sc.map(function (s, k) { return '<div class="score__seg" style="--w:' + (Number(s.weight) || 1) + ";--k:" + k + '"><b>' + esc(s.weight) + "%</b></div>"; }).join("") +
      '</div><ol class="score__legend">' +
        sc.map(function (s) { return "<li><span>" + esc(s.item) + "</span><span>" + esc(s.weight) + "%</span></li>"; }).join("") + "</ol>";
    $("#awards").innerHTML = (ch.awards || []).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("");
    $("#rules").innerHTML = (ch.rules || []).map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("");
    $("#challengeStatus").textContent = ch.status || "";
  }

  /* ---------- 排行榜 ---------- */
  function parseCSV(text) {
    var rows = [], row = [], cell = "", q = false;
    text = text.replace(/^﻿/, "");
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
      else if (c === '"') q = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
      else cell += c;
    }
    if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (x) { return x.trim() !== ""; }); });
  }
  function num(v) { var n = parseFloat(String(v == null ? "" : v).replace(/[^\d.\-]/g, "")); return isFinite(n) ? n : 0; }
  function fmt(n) { return (Math.round(n * 10) / 10).toString(); }
  function boardEmpty(msg, sub) {
    var lb = C.leaderboard || {};
    $("#boardBody").innerHTML = '<div class="board__empty"><strong>' + esc(msg || lb.emptyMessage || "競賽尚未開始") + "</strong><p>" + esc(sub || lb.emptySub || "") + "</p></div>";
  }
  function boardTable(teams) {
    teams.sort(function (a, b) { return b.total - a.total; });
    var rank = 0, prev = null;
    $("#boardBody").innerHTML = '<div class="board__table-wrap"><table><caption class="sr-only">AI Robot Challenge 競賽排行榜</caption><thead><tr>' +
      '<th scope="col">名次</th><th scope="col">隊伍</th><th scope="col">Level 01</th><th scope="col">Level 02</th><th scope="col">Level 03</th><th scope="col">成果說明</th><th scope="col">總分</th></tr></thead><tbody>' +
      teams.map(function (t, i) {
        if (prev === null || t.total !== prev) rank = i + 1;
        prev = t.total;
        return '<tr class="' + (rank <= 3 ? "is-top" : "") + '"><td>' + String(rank).padStart(2, "0") + "</td><td>" + esc(t.team) + "</td><td>" + fmt(t.l1) + "</td><td>" + fmt(t.l2) + "</td><td>" + fmt(t.l3) + "</td><td>" + fmt(t.rp) + '</td><td class="board__total">' + fmt(t.total) + "</td></tr>";
      }).join("") + "</tbody></table></div>";
  }
  function loadBoard() {
    var lb = C.leaderboard || {}, url = safeUrl(lb.csvUrl), board = $("#leaderboard");
    if (!board) return;
    boardEmpty();
    if (!url) return;
    function once() {
      fetch(url + (url.indexOf("?") > -1 ? "&" : "?") + "_t=" + Date.now(), { cache: "no-store" })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (text) {
          var rows = parseCSV(text);
          if (rows.length < 2) { board.classList.remove("is-live"); boardEmpty(); return; }
          var head = rows[0].map(function (h) { return h.trim().toLowerCase(); }), idx = function (k) { return head.indexOf(k); }, it = idx("team");
          if (it < 0) throw new Error("missing team column");
          var teams = rows.slice(1).map(function (r) {
            var t = { team: (r[it] || "").trim(), l1: num(r[idx("level1")]), l2: num(r[idx("level2")]), l3: num(r[idx("level3")]), rp: num(r[idx("report")]) };
            t.total = t.l1 + t.l2 + t.l3 + t.rp; return t;
          }).filter(function (t) { return t.team; });
          if (!teams.length) { board.classList.remove("is-live"); boardEmpty(); return; }
          board.classList.add("is-live"); boardTable(teams);
          var d = new Date(), p2 = function (n) { return String(n).padStart(2, "0"); };
          $("#boardUpdated").textContent = "更新於 " + p2(d.getHours()) + ":" + p2(d.getMinutes()) + ":" + p2(d.getSeconds());
        })
        .catch(function () { if (!board.classList.contains("is-live")) boardEmpty("成績暫時無法載入", "請稍後重新整理頁面。"); });
    }
    once();
    setInterval(function () { if (!doc.hidden) once(); }, Math.max(10, Number(lb.refreshSeconds) || 30) * 1000);
  }
  function setupProjection() {
    var btn = $("#boardFullscreen"), board = $("#leaderboard");
    if (!btn) return;
    function isOn() { return doc.fullscreenElement === board || board.classList.contains("is-projecting"); }
    function sync() { btn.textContent = isOn() ? "離開投影" : "投影模式"; doc.body.classList.toggle("menu-open", board.classList.contains("is-projecting")); }
    btn.addEventListener("click", function () {
      if (isOn()) { if (doc.fullscreenElement) doc.exitFullscreen(); else board.classList.remove("is-projecting"); }
      else if (board.requestFullscreen) board.requestFullscreen().catch(function () { board.classList.add("is-projecting"); sync(); });
      else board.classList.add("is-projecting");
      sync();
    });
    doc.addEventListener("fullscreenchange", sync);
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && board.classList.contains("is-projecting")) { board.classList.remove("is-projecting"); sync(); } });
  }

  /* ---------- FAQ ---------- */
  function renderFAQ() {
    $("#faqList").innerHTML = (C.faq || []).map(function (f) {
      var a = esc(f.a);
      if (isPending(f.a)) a = a.replace(/^待公告[。，]?/, '<span class="faq__pending">待公告</span>');
      return '<details class="faq__item reveal"><summary><span>' + esc(f.q) + '</span><span class="faq__icon" aria-hidden="true"></span></summary><div class="faq__answer"><p>' + a + "</p></div></details>";
    }).join("");
    if (reduceMotion || !Element.prototype.animate) return;
    $$(".faq__item").forEach(function (d) {
      var sum = $("summary", d), body = $(".faq__answer", d), anim = null;
      sum.addEventListener("click", function (e) {
        e.preventDefault();
        if (anim) anim.cancel();
        if (d.open) {
          anim = body.animate({ height: [body.offsetHeight + "px", "0px"], opacity: [1, 0] }, { duration: 380, easing: "cubic-bezier(.16,1,.3,1)" });
          anim.onfinish = function () { d.open = false; anim = null; };
        } else {
          d.open = true;
          anim = body.animate({ height: ["0px", body.offsetHeight + "px"], opacity: [0, 1] }, { duration: 520, easing: "cubic-bezier(.16,1,.3,1)" });
          anim.onfinish = function () { anim = null; };
        }
      });
    });
  }

  /* ---------- 報名 ---------- */
  function renderRegistration() {
    var reg = C.registration || {};
    $("#eventInfo").innerHTML = (C.event || []).map(function (e) {
      return '<div class="info__row' + (String(e.value).length > 14 ? " info__row--wide" : "") + '"><dt>' + esc(e.label) + '</dt><dd class="' + (isPending(e.value) ? "is-pending" : "") + '">' + esc(e.value) + "</dd></div>";
    }).join("");
    var url = safeUrl(reg.formUrl);
    $("#regButtonWrap").innerHTML = url
      ? '<a class="btn btn--primary btn--block" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"><span>' + esc(reg.openLabel || "立即報名") + '</span><i aria-hidden="true">→</i><span class="sr-only">（另開新視窗，前往 Google 表單）</span></a>'
      : '<button class="btn btn--block" type="button" disabled aria-disabled="true">' + esc(reg.closedLabel || "報名尚未開放") + "</button>";
    $("#regNote").textContent = reg.note || "";
    var qr = safeUrl(reg.qrImage);
    if (qr) $("#regButtonWrap").insertAdjacentHTML("afterend", '<figure class="register__qr"><img src="' + esc(qr) + '" alt="活動報名 Google 表單 QR Code" width="148" height="148" loading="lazy"><figcaption>手機掃描 QR Code 報名</figcaption></figure>');
    var dockBtn = $("#dockBtn");
    if (dockBtn && url) { dockBtn.href = url; dockBtn.target = "_blank"; dockBtn.rel = "noopener noreferrer"; dockBtn.textContent = reg.openLabel || "立即報名"; }
    var pol = C.policy, polEl = $("#policy");
    if (polEl && pol && pol.items && pol.items.length) {
      polEl.innerHTML = '<h3 class="policy__title">' + esc(pol.title || "報名及退費須知") + '</h3><ol class="policy__list">' +
        pol.items.map(function (it) {
          return "<li>" + esc(it.text) + (it.sub && it.sub.length ? '<ul class="policy__sub">' + it.sub.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" : "") + "</li>";
        }).join("") + "</ol>" + (pol.basis ? '<p class="policy__basis">' + esc(pol.basis) + "</p>" : "");
    } else if (polEl) polEl.remove();
    $("#contactList").innerHTML = (C.contact || []).map(function (c) {
      var u = safeUrl(c.href), v = u ? '<a href="' + esc(u) + '"' + extAttrs(u) + ">" + esc(c.value) + "</a>" : esc(c.value);
      return "<div><dt>" + esc(c.label) + '</dt><dd class="' + (!u && isPending(c.value) ? "is-pending" : "") + '">' + v + "</dd></div>";
    }).join("");
  }

  /* ---------- 導覽、進度、手機報名列 ---------- */
  function setupNav() {
    var nav = $("#nav"), toggle = $("#navToggle"), menu = $("#mobileMenu"), fill = $("#progressFill");
    var dock = $("#dock"), hero = $("#home"), reg = $("#registration"), lastY = scrollY;
    var marks = $$(".progress__marks li");
    onFrame(function () {
      var y = scrollY, max = root.scrollHeight - innerHeight;
      fill.style.transform = "scaleX(" + clamp(y / Math.max(1, max), 0, 1).toFixed(4) + ")";
      if (menu.hidden) {
        if (y > lastY + 4 && y > 600) nav.classList.add("is-hidden");
        else if (y < lastY - 4 || y < 600) nav.classList.remove("is-hidden");
      }
      lastY = y;
      var heroOut = hero.getBoundingClientRect().bottom < 0;
      var mid = innerHeight * 0.4, anyOn = false;
      marks.forEach(function (m) {
        var s = doc.getElementById(m.dataset.chapter);
        if (!s) return;
        var r = s.getBoundingClientRect(), on = r.top < mid && r.bottom > mid;
        m.classList.toggle("is-on", on);
        if (on) anyOn = true;
      });
      // 只在「控制／訓練／部署」三個章節內顯示，避免浮在課程表等其他區塊上
      nav.classList.toggle("show-marks", heroOut && anyOn);
      var regTop = reg.getBoundingClientRect().top;
      dock.classList.toggle("is-on", heroOut && regTop > innerHeight * 0.9 && menu.hidden);
    });
    function setMenu(open) {
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
      menu.hidden = !open;
      doc.body.classList.toggle("menu-open", open);
      nav.classList.remove("is-hidden");
      request();
      if (open) { var a = menu.querySelector("a"); a && a.focus(); }
    }
    toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); } });
    window.addEventListener("resize", function () { if (innerWidth >= 1080 && !menu.hidden) setMenu(false); });

    var links = $$(".nav__links a"), map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
          var a = map[en.target.id];
          if (a) { a.classList.add("is-active"); a.setAttribute("aria-current", "true"); }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      $$("main > section[id]").forEach(function (s) { io.observe(s); });
    }
  }

  /* ---------- 捲動進場 ---------- */
  function setupReveal() {
    var els = $$(".reveal"), groups = new Map();
    els.forEach(function (el) {
      var p = el.parentElement, n = groups.get(p) || 0;
      el.style.setProperty("--d", Math.min(n, 5) * 0.08 + "s");
      groups.set(p, n + 1);
    });
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }
  function intro() {
    $$("[data-anim]").forEach(function (el, i) { el.style.setProperty("--d", (0.35 + i * 0.09) + "s"); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("is-loaded"); }); });
  }

  /* ---------- init ---------- */
  function init() {
    var v = C.videos || {};
    renderBrand();
    splitHero();
    setupVideo($("#heroVideo"), v.hero || v.bimanual, { eager: true, hide: $(".hero__media") });
    if (v.heroCaption && $(".hero__media figcaption")) { $(".hero__media figcaption").textContent = v.heroCaption; $("#heroVideo").setAttribute("aria-label", v.heroCaption); }
    setupVideo($("#buildVideo"), v.bimanual, { manual: true });
    setupVideo($("#recordVideo"), v.recording, { manual: true, rate: 2.8 }); // 原片 42 秒，以 2.8 倍速播放（約 15 秒）
    setupVideo($("#inferenceVideo"), v.inference, { hide: $("#stage") });
    if (v.inferenceCaption) $("#stageNote").textContent = v.inferenceCaption;
    // 其他重複使用的影片（data-video 對應 config.videos 的鍵名）
    $$(".js-lazy-video").forEach(function (el) {
      var key = el.dataset.video, src = key === "hero" ? (v.hero || v.bimanual) : v[key];
      setupVideo(el, src, { hide: el.closest(".reel__item, .learn__media") });
    });
    renderProgram();
    renderChallenge();
    renderFAQ();
    renderRegistration();
    loadBoard();
    setupProjection();
    setupReveal();
    setupStatement();
    setupWhy();
    setupScrolly();
    setupFlow();
    setupTrain();
    setupStage();
    setupVLA();
    setupTheme();
    setupNav();
    intro();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    request();
    var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  }
  // Trend 插圖：機器手臂辨識、夾取、移動、放置（兩連桿逆運動學，僅在可見時播放）
  function setupVLA() {
    var svg = $(".vla"); if (!svg) return;
    var g = function (id) { return doc.getElementById(id); };
    var upper = g("vlaUpper"), fore = g("vlaFore"), hand = g("vlaHand"), jaw = g("vlaJaw");
    var obj = g("vlaObj"), shadow = g("vlaShadow"), frame = g("vlaFrame"), steps = $$(".vla__steps span");
    var SX = 140, SY = 214, A = 130, B = 118, CYCLE = 9000, R2D = 180 / Math.PI;
    var OX = 250, OY = 255, TX = 352, TY = 247; // 方塊起點、放置台上位置（中心）；兩者都在手臂前方，手臂不會越過自身
    // [時間比例, 腕部 x, 腕部 y, 夾爪張開 0–1]
    var K = [
      [0.00, 200, 120, 1], [0.12, 200, 120, 1], [0.25, OX, 170, 1], [0.32, OX, OY - 44, 1],
      [0.37, OX, OY - 44, 0], [0.46, OX, 152, 0], [0.62, TX, 152, 0], [0.70, TX, TY - 44, 0],
      [0.75, TX, TY - 44, 1], [0.83, TX, 160, 1], [0.96, 200, 120, 1], [1.00, 200, 120, 1]
    ];
    // 兩連桿逆運動學（手肘朝上）→ [上臂角, 前臂絕對角]
    function ik(wx, wy) {
      var dx = wx - SX, dy = wy - SY, d = clamp(Math.sqrt(dx * dx + dy * dy), Math.abs(A - B) + 1, A + B - 1);
      var base = Math.atan2(dy, dx), off = Math.acos(clamp((A * A + d * d - B * B) / (2 * A * d), -1, 1));
      var t1 = base - off, t2 = base + off;
      if (Math.sin(t2) < Math.sin(t1)) t1 = t2;
      return [t1, Math.atan2(wy - (SY + A * Math.sin(t1)), wx - (SX + A * Math.cos(t1)))];
    }
    function ease(t) { return -(Math.cos(Math.PI * t) - 1) / 2; }
    function tf(x, y, r) { return "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")" + (r == null ? "" : " rotate(" + (r * R2D).toFixed(2) + ")"); }
    function corners(cx, cy, h, c) {
      var x0 = cx - h, y0 = cy - h, x1 = cx + h, y1 = cy + h;
      return "M" + x0 + " " + (y0 + c) + "V" + y0 + "H" + (x0 + c) + "M" + (x1 - c) + " " + y0 + "H" + x1 + "V" + (y0 + c) +
        "M" + x1 + " " + (y1 - c) + "V" + y1 + "H" + (x1 - c) + "M" + (x0 + c) + " " + y1 + "H" + x0 + "V" + (y1 - c);
    }
    function pose(p) {
      var i = 0; while (i < K.length - 2 && p >= K[i + 1][0]) i++;
      var a = K[i], b = K[i + 1], t = ease(clamp((p - a[0]) / (b[0] - a[0]), 0, 1));
      var open = a[3] + (b[3] - a[3]) * t, q = ik(a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
      var ex = SX + A * Math.cos(q[0]), ey = SY + A * Math.sin(q[0]);
      var wx = ex + B * Math.cos(q[1]), wy = ey + B * Math.sin(q[1]);
      upper.setAttribute("transform", tf(SX, SY, q[0]));
      fore.setAttribute("transform", tf(ex, ey, q[1]));
      hand.setAttribute("transform", tf(wx, wy));
      jaw.setAttribute("transform", "rotate(" + (-16 * open).toFixed(2) + " 21 24)");
      // 方塊：夾住時跟著夾爪；放下後留在放置台，循環結束前淡出再於起點出現
      var held = p >= 0.37 && p < 0.75, cx = OX, cy = OY, op = 1;
      if (held) { cx = wx; cy = wy + 44; }
      else if (p >= 0.75) { cx = TX; cy = TY; op = p > 0.9 ? Math.max(0, 1 - (p - 0.9) / 0.05) : 1; }
      else if (p < 0.04) op = p / 0.04;
      obj.setAttribute("transform", tf(cx, cy)); obj.style.opacity = op;
      var lift = clamp((OY - cy) / 100, 0, 1);
      shadow.setAttribute("cx", cx.toFixed(1)); shadow.setAttribute("rx", (20 - 8 * lift).toFixed(1));
      shadow.style.opacity = held ? 1 - lift * .8 : (p >= 0.75 ? 0 : op);
      // 辨識：取景角標收合到方塊上，手臂接近時淡出
      var fIn = clamp((p - 0.03) / 0.08, 0, 1), fOut = clamp((p - 0.24) / 0.05, 0, 1);
      frame.style.opacity = (fIn * (1 - fOut)).toFixed(2);
      frame.setAttribute("d", corners(OX, OY, 30 - 9 * ease(fIn), 8));
      // 步驟：辨識 → 夾取 → 移動 → 放置
      var step = p < 0.25 ? 0 : p < 0.40 ? 1 : p < 0.68 ? 2 : 3;
      steps.forEach(function (el, k) { el.classList.toggle("is-on", k === step); });
    }
    if (reduceMotion) { pose(0.64); return; }
    var visible = false, start = 0, raf = 0;
    function loop(now) {
      if (!start) start = now;
      pose(((now - start) % CYCLE) / CYCLE);
      raf = visible ? requestAnimationFrame(loop) : 0;
    }
    pose(0);
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    }).observe(svg);
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
})();
