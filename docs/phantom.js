/* Phantom Portfolio: scenes, menu and cuts. Plain script, no build step, no dependencies. */
(function () {
  "use strict";
  var UK = {
    "nav.about": "Про мене", "nav.services": "Що я роблю", "nav.stack": "Стек", "nav.work": "Роботи", "nav.contact": "Контакти",
    "hero.kicker": "// Full stack розробник", "hero.status": "SkyTek · Львів, Україна",
    "hero.work": "Дивитись роботи", "hero.contact": "Написати",
    "stat.years": "Роки досвіду", "stat.companies": "Компанії", "stat.projects": "Проєкти", "stat.english": "Англійська",
    "about.1": "Python-розробник із Закарпаття, зараз мешкаю у Львові. Чотири роки бекенду — сервіси на Django та FastAPI, REST API, конвеєри обробки даних і парсери, плюс React на фронті, коли проєкт цього потребує.",
    "about.2": "Останнім часом чимала частина цього Python іде в <strong>Odoo</strong>: кастомні ERP-модулі, на яких працюють реальні магазини, кухні й виробничий цех. Та сама мова, ті самі звички роботи з ORM — просто значно жорсткіший фреймворк навколо них.",
    "about.3": "Люблю задачі, де в одному місці сходяться чужі API, заплутані бізнес-процеси та зрозумілий інтерфейс.",
    "svc.1.t": "Бекенд та API",
    "svc.1.b": "Сервіси на Django та FastAPI, проєктування REST API, вебхуки й сторонні інтеграції, автентифікація, кабінети користувачів та адмінки. Цим я займаюся найдовше і беруся за це найперше.",
    "svc.2.t": "Дані та автоматизація",
    "svc.2.b": "Парсери, що переживають зміни розмітки, конвеєри над великими наборами даних, кешування в Redis, оптимізація запитів, планові задачі. Майже в кожному комерційному проєкті десь усередині ховалася задача з даними.",
    "svc.3.t": "ERP на Python — Odoo 17",
    "svc.3.b": "Кастомні модулі для роздрібу та POS і виробничий стек з нуля на нативних MRP/Stock/Sale з FEFO-простежуваністю партій та розрахунком собівартості рецептур. Правило без винятків: ніколи не правити вендорський код.",
    "svc.4.t": "Фронтенд, коли потрібно",
    "svc.4.b": "React для платформ і лендингів, ванільний JS там, де фреймворк зайвий, PyQt6 — коли продукту місце на десктопі.",
    "work.title": "Останні роботи",
    "work.1.t": "ERP для харчового заводу",
    "work.1": "Odoo 17 для виробника напівфабрикатів: прийом сировини з вагами, рекурсивні рецептури, партії з термінами придатності та FEFO, кіоск-екрани для цеху й відвантаження, тара й собівартість одиниці, рахунки у KROS, B2B-портал для клієнтів.",
    "work.2.t": "SkyTek Задачі",
    "work.2": "Таск-менеджер команди всередині Odoo: дошки, що тягаються як у Trello навіть на телефоні, «Мій день», підзадачі й шаблони, дедлайни з ескалацією, звіти по завантаженості та задачі, що створюються самі з податкових строків. Кожен екран перевіряють UI-тести у справжньому браузері.",
    "work.3.t": "SkyTek Склад",
    "work.3": "Odoo для магазинів і закладів: складські документи з партіями й серійними номерами, заборона продажу в мінус, видаткові накладні й інвентаризації, ПРРО та акциз, POS, що працює з телефона. Я провідний контриб’ютор цього стеку модулів.",
    "work.4": "Сайт для монтажника сонячних станцій та акумуляторів — анімації прокрутки, дві теми, калькулятор окупності, CI/CD.",
    "work.note": "Перші три живуть у приватних репозиторіях компанії, тому посилання на код є лише в Chedryk.",
    "cta.title": "Пишіть <em>мені</em>", "cta.email": "Пошта", "cta.location": "Локація", "cta.languages": "Мови",
    "cta.location.v": "Львів, Україна · віддалено або гібрид", "cta.languages.v": "Українська (рідна) · Англійська (B2)",
    "cta.button": "Надіслати листа", "menu.open": "Меню", "menu.close": "Закрити",
    "nav.home": "Початок",
    "case.food.lead": "Odoo 17 для виробника напівфабрикатів.",
    "case.food.1": "Прийом сировини з вагами",
    "case.food.2": "Рекурсивні рецептури",
    "case.food.3": "Партії з термінами придатності та FEFO",
    "case.food.4": "Кіоск-екрани для цеху й відвантаження",
    "case.food.5": "Тара й собівартість одиниці",
    "case.food.6": "Рахунки у KROS",
    "case.food.7": "B2B-портал для клієнтів",
    "case.tasks.lead": "Таск-менеджер команди всередині Odoo.",
    "case.tasks.1": "Дошки, що тягаються як у Trello навіть на телефоні",
    "case.tasks.2": "«Мій день»",
    "case.tasks.3": "Підзадачі й шаблони",
    "case.tasks.4": "Дедлайни з ескалацією",
    "case.tasks.5": "Звіти по завантаженості",
    "case.tasks.6": "Задачі, що створюються самі з податкових строків",
    "case.tasks.note": "Кожен екран перевіряють UI-тести у справжньому браузері.",
    "case.warehouse.lead": "Odoo для магазинів і закладів.",
    "case.warehouse.1": "Складські документи з партіями й серійними номерами",
    "case.warehouse.2": "Заборона продажу в мінус",
    "case.warehouse.3": "Видаткові накладні й інвентаризації",
    "case.warehouse.4": "ПРРО та акциз",
    "case.warehouse.5": "POS, що працює з телефона",
    "case.warehouse.note": "Я провідний контриб’ютор цього стеку модулів.",
    "work.4.t": "Chedryk_Landing",
    "case.chedryk.lead": "Сайт для монтажника сонячних станцій та акумуляторів.",
    "case.chedryk.1": "Анімації прокрутки",
    "case.chedryk.2": "Дві теми",
    "case.chedryk.3": "Калькулятор окупності",
    "case.chedryk.4": "Заявки йдуть у Telegram через API на PHP",
    "case.chedryk.5": "CI/CD на GitHub Actions",
    "case.code": "Код на GitHub",
    "case.all": "Усі роботи",
    "cv.get": "Резюме PDF"
  };

  var root = document.documentElement;
  var still = matchMedia("(prefers-reduced-motion: reduce)");
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  var ORDER = ["home", "about", "services", "stack", "work", "contact"];
  var CASES = ["work-food", "work-tasks", "work-warehouse", "work-chedryk"];
  var ALL = ORDER.slice(0, 5).concat(CASES, "contact");     // the order the side arrows walk through
  function part(id) { return CASES.indexOf(id) < 0 ? id : "work"; }
  var scenes = {};
  ALL.forEach(function (id) { scenes[id] = document.getElementById(id); });

  /* ------------------------------------------------------------------ *
   *  Lettering: every letter gets its own lean, size and paper scrap
   * ------------------------------------------------------------------ */
  var LEAN = [-7, 5, -3, 8, -5, 3], SIZE = [1, 1.16, 0.9, 1.1, 0.96, 1.06];
  function letters(el, text, seed) {
    el.textContent = "";
    text.split("").forEach(function (ch, k) {
      var b = document.createElement("b"), i = k + seed;
      b.setAttribute("aria-hidden", "true");
      if (ch === " ") b.className = "sp";
      else {
        b.textContent = ch;
        b.className = "c" + (i * 5 + (k >> 1)) % 4;
        b.style.setProperty("--lean", LEAN[(i * 5) % 6] + "deg");
        b.style.setProperty("--s", SIZE[i % 6]);
        b.style.setProperty("--k-", k);
      }
      el.appendChild(b);
    });
  }
  /* long names break into two lines so that each one can be set huge */
  function linesOf(text, limit) {
    var w = text.trim().split(/\s+/);
    if (w.length < 2 || text.length <= limit) return [text.trim()];
    var best = 1, gap = 1e9;
    for (var i = 1; i < w.length; i++) {
      var d = Math.abs(w.slice(0, i).join(" ").length - w.slice(i).join(" ").length);
      if (d < gap) { gap = d; best = i; }
    }
    return [w.slice(0, best).join(" "), w.slice(best).join(" ")];
  }
  /* set el as large as fits in width w, capped by max */
  function fit(el, w, max) {
    el.style.fontSize = "100px";
    var size = Math.min(max, 100 * w / Math.max(1, el.offsetWidth));
    el.style.fontSize = size.toFixed(1) + "px";
    return size;
  }

  /* ------------------------------------------------------------------ *
   *  Language and theme
   * ------------------------------------------------------------------ */
  var EN = {}, nodes = $$("[data-i18n]");
  nodes.forEach(function (n) { if (!(n.dataset.i18n in EN)) EN[n.dataset.i18n] = n.innerHTML; });
  function word(key) { return (root.lang === "uk" && UK[key]) || EN[key] || ""; }
  var langBtn = $("#pt-lang"), themeBtn = $("#pt-theme");

  function setLang(l) {
    root.lang = l;
    nodes.forEach(function (n) { var t = word(n.dataset.i18n); if (t) n.innerHTML = t; });
    $$("[data-cv]").forEach(function (a) { a.setAttribute("href", "cv/Bohdan-Paraska-CV-" + l + ".pdf"); });
    $$("[data-alt-uk]").forEach(function (n) { n.dataset.altEn = n.dataset.altEn || n.alt; n.alt = l === "uk" ? n.dataset.altUk : n.dataset.altEn; });
    langBtn.textContent = l === "uk" ? "EN" : "UA";
    save("pt-lang", l);
    dressMenu(); layoutMenu(); layout();
  }
  function setTheme(t) {
    root.dataset.theme = t; themeBtn.textContent = t === "dark" ? "Light" : "Dark"; save("pt-theme", t);
  }

  /* ------------------------------------------------------------------ *
   *  The cut engine: flat polygons on one canvas, drawn only while a cut runs
   * ------------------------------------------------------------------ */
  var K = "#0d0d0d", R = "#e60012", D = "#9e000c", P = "#f5f1ea", Y = "#ffe600", TAU = Math.PI * 2;
  var cv = $("#pt-cut"), cx = cv.getContext("2d"), W = 0, H = 0, G = 0, raf = 0, dots = null;

  function stageCanvas() {
    W = window.innerWidth; H = window.innerHeight; G = Math.sqrt(W * W + H * H);
    var q = Math.min(window.devicePixelRatio || 1, 2);
    q = Math.min(q, Math.sqrt(2400000 / (W * H)));           // keep the fill cost flat on big screens
    if (cv.width !== Math.round(W * q) || cv.height !== Math.round(H * q)) {
      cv.width = Math.round(W * q); cv.height = Math.round(H * q); dots = null;
    }
    cx.setTransform(q, 0, 0, q, 0, 0);
    if (!dots) {
      var t = document.createElement("canvas"), c = t.getContext("2d"); t.width = t.height = 14;
      c.fillStyle = D; c.beginPath(); c.arc(7, 7, 3.2, 0, TAU); c.fill();
      dots = cx.createPattern(t, "repeat");
    }
  }
  function seg(t, a, b) { return t <= a ? 0 : t >= b ? 1 : (t - a) / (b - a); }
  function out3(t) { return 1 - Math.pow(1 - t, 3); }
  function out5(t) { return 1 - Math.pow(1 - t, 5); }
  function in3(t) { return t * t * t; }
  function back(t) { var c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
  function poly(p, color) {
    cx.beginPath(); cx.moveTo(p[0], p[1]);
    for (var i = 2; i < p.length; i += 2) cx.lineTo(p[i], p[i + 1]);
    cx.closePath(); cx.fillStyle = color; cx.fill();
  }
  function rect(x, y, w, h, color) { cx.fillStyle = color; cx.fillRect(x, y, w, h); }
  function tilt(deg, fn) { cx.save(); cx.translate(W / 2, H / 2); cx.rotate(deg * Math.PI / 180); fn(); cx.restore(); }
  function punch(fn) { cx.save(); cx.globalCompositeOperation = "destination-out"; fn(); cx.restore(); }
  /* a spiky ring of points: n spikes, inner radius share, small irregularity so it looks cut by hand */
  function spikes(x, y, r, n, inner, rot, rough, color) {
    var p = [];
    for (var i = 0; i < n * 2; i++) {
      var a = rot + i * Math.PI / n, j = 1 + rough * Math.sin(i * 12.9898 + n);
      var q = r * (i % 2 ? inner : 1) * j;
      p.push(x + Math.cos(a) * q, y + Math.sin(a) * q);
    }
    poly(p, color);
  }
  /* a torn horizontal edge at height y; fills towards dir (1 down, -1 up) */
  function torn(y, dir, amp, seed, color) {
    var n = Math.max(7, Math.round(W / 70)), p = [-20, y + dir * H * 2];
    for (var i = 0; i <= n; i++) {
      var h = Math.sin((i + seed) * 78.233) * 0.5 + (i % 2 ? 0.8 : -0.8);
      p.push(-20 + (W + 40) * (i + 0.35 * Math.sin(i * 5.1 + seed)) / n, y + h * amp);
    }
    p[2] = -20; p[p.length - 2] = W + 20; p.push(W + 20, y + dir * H * 2);
    poly(p, color);
  }

  /* Each cut: come(t, o) closes the screen, go(t, o) opens it. come(1) and go(0) are the same picture.
     o is the point that was touched. */
  var CUTS = {
    /* home: nested stars grow out of the finger, then a star-shaped hole opens */
    home: {
      come: function (t, o) {
        [[Y, 0], [K, 0.12], [R, 0.26], [K, 0.42]].forEach(function (l, i) {
          var e = out3(seg(t, l[1], l[1] + 0.58));
          if (e > 0) spikes(o.x, o.y, e * G * 2.7, 5, 0.42, -1.57 + i * 0.3 + (1 - e) * 1.6, 0, l[0]);
        });
        if (t > 0.55) this.rings(back(seg(t, 0.55, 1)));
      },
      rings: function (e) {
        [[R, 0.66], [K, 0.56], [Y, 0.46], [K, 0.4]].forEach(function (l) {
          spikes(W / 2, H * 0.47, e * l[1] * Math.max(W, H), 5, 0.42, -1.75, 0, l[0]);
        });
      },
      go: function (t) {
        var e = in3(seg(t, 0, 1)) * 0.75 + t * 0.25, x = W / 2, y = H * 0.45;
        rect(0, 0, W, H, K); this.rings(1 + e * 2);
        spikes(x, y, e * G * 3.4, 5, 0.42, -1.57 + e, 0, Y);
        spikes(x, y, e * G * 3.1, 5, 0.42, -1.57 + e, 0, R);
        punch(function () { spikes(x, y, e * G * 2.7, 5, 0.42, -1.57 + e, 0, "#000"); });
      }
    },
    /* about: two blades cross the screen, the picture falls apart along the slash */
    about: {
      come: function (t) {
        tilt(-24, function () {
          var L = G * 1.3, a = out5(seg(t, 0, 0.62)), b = out5(seg(t, 0.2, 0.86)), s = out3(seg(t, 0, 0.4)), f = seg(t, 0.4, 0.75);
          rect(-L + L * 2 * a - L * 2, -L, L * 2, L, K);
          rect(L - L * 2 * b, 0, L * 2, L, R);
          if (b > 0) { cx.fillStyle = dots; cx.fillRect(L - L * 2 * b, 0, L * 2, L); }
          if (f < 1) poly([-L, -3, -L + 2 * L * s, -26 * (1 - f), -L + 2 * L * s + 60, 0, -L + 2 * L * s, 26 * (1 - f), -L, 3], P);
        });
      },
      go: function (t) {
        tilt(-24, function () {
          var L = G * 1.3, e = in3(t), d = e * G * 0.75, s = e * L * 0.5;
          rect(-L - s, -L - d, L * 2, L, K); rect(-L - s, -d - 1, L * 2, 14 * Math.min(1, t * 5), P);
          rect(-L + s, d, L * 2, L, R); cx.fillStyle = dots; cx.fillRect(-L + s, d, L * 2, L);
          rect(-L + s, d - 13 * Math.min(1, t * 5), L * 2, 14 * Math.min(1, t * 5), P);
        });
      }
    },
    /* services: slanted blades drop from above and shoot up from below in turn */
    services: {
      n: function () { return W < 760 ? 5 : 8; },
      bar: function (i, n, y, color, tip) {
        var w = (W + H * 0.36) / n, x = -H * 0.18 + i * w, s = H * 0.18, top = y, bot = y + H;
        function at(yy) { return x + s * (0.5 - (yy / H)) ; }
        poly([at(top), top, at(top) + w + 1.5, top + (tip < 0 ? -40 : 40), at(bot) + w + 1.5, bot + (tip < 0 ? -40 : 40), at(bot), bot], color);
      },
      come: function (t) {
        var n = this.n();
        for (var i = 0; i < n; i++) {
          var e = back(seg(t, i * 0.4 / n, i * 0.4 / n + 0.58)), dir = i % 2 ? 1 : -1;
          if (seg(t, i * 0.4 / n, 1) === 0) continue;
          var y = dir * (1 - e) * H * 1.25, c = [K, R, K, D][i % 4];
          this.bar(i, n, y - H * 0.5 , c, -1); this.bar(i, n, y + H * 0.45, c, 1);
          if (e < 0.98) this.bar(i, n, y + (dir < 0 ? H * 1.02 : -H * 1.06) + dir * -10, i % 3 ? P : Y, dir);
          this.bar(i, n, y, c, 1);
        }
      },
      go: function (t) {
        var n = this.n();
        for (var i = 0; i < n; i++) {
          var e = in3(seg(t, i * 0.34 / n, i * 0.34 / n + 0.66)), dir = i % 2 ? -1 : 1;
          if (e >= 1) continue;
          var y = dir * e * H * 1.7, c = [K, R, K, D][i % 4];
          this.bar(i, n, y - H * 0.5, c, -1); this.bar(i, n, y + H * 0.45, c, 1); this.bar(i, n, y, c, 1);
        }
      }
    },
    /* stack: slabs slam in from both sides and pile up from the floor, then get yanked out from the top */
    stack: {
      row: function (i, n, x) {
        var L = G * 1.4, h = (G * 1.16) / n, y = G * 0.58 - (i + 1) * h, c = [R, K, P, K, R, K, D, K][i % 8];
        cx.save(); cx.translate(x, 0);
        poly([-L / 2 - 40, y - 1, L / 2 + 10, y - 1, L / 2 + 40, y + h + 1, -L / 2 - 10, y + h + 1], c);
        if (c === R) { cx.fillStyle = dots; cx.fillRect(-L / 2, y, L * 0.6, h); }
        cx.restore();
      },
      come: function (t) {
        var self = this, n = 8;
        tilt(-7, function () {
          for (var i = 0; i < n; i++) {
            var a = i * 0.055, s = seg(t, a, a + 0.58); if (!s) continue;
            self.row(i, n, (i % 2 ? 1 : -1) * (1 - back(s)) * G * 1.45);
          }
        });
      },
      go: function (t) {
        var self = this, n = 8;
        tilt(-7, function () {
          for (var i = 0; i < n; i++) {
            var a = (n - 1 - i) * 0.05, e = in3(seg(t, a, a + 0.65)); if (e >= 1) continue;
            self.row(i, n, (i % 2 ? -1 : 1) * e * G * 1.6);
          }
        });
      }
    },
    /* work: a jagged burst goes off under the finger, rays behind it; it opens again from the middle */
    work: {
      rays: function (x, y, rot) {
        for (var i = 0; i < 11; i++) {
          var a = rot + i * TAU / 11;
          poly([x, y, x + Math.cos(a) * G * 1.5, y + Math.sin(a) * G * 1.5, x + Math.cos(a + 0.27) * G * 1.5, y + Math.sin(a + 0.27) * G * 1.5], D);
        }
      },
      come: function (t, o) {
        var a = out3(seg(t, 0, 0.6)), b = out3(seg(t, 0.1, 0.72)), c = back(seg(t, 0.34, 1));
        spikes(o.x, o.y, a * G * 2.1, 13, 0.62, 0.2 + a * 0.5, 0.16, P);
        if (b > 0) {
          cx.save(); spikes(o.x, o.y, b * G * 2, 13, 0.62, b * 0.5, 0.16, R); cx.clip();
          this.rays(W / 2, H / 2, 0.1); cx.restore();
        }
        if (c > 0) spikes(W / 2, H / 2, c * Math.min(G * 0.62, W * 0.9), 15, 0.7, 0.1, 0.14, K);
      },
      go: function (t) {
        var e = in3(t) * 0.8 + t * 0.2, x = W / 2, y = H / 2, r = Math.min(G * 0.62, W * 0.9);
        rect(0, 0, W, H, R); this.rays(x, y, 0.1 + e * 0.5);
        spikes(x, y, r + e * G * 1.7, 15, 0.7, 0.1 + e * 0.4, 0.14, K);
        spikes(x, y, e * (r + G * 1.75), 15, 0.7, 0.1 + e * 0.4, 0.14, P);
        punch(function () { spikes(x, y, e * (r + G * 1.6), 15, 0.7, 0.1 + e * 0.4, 0.14, "#000"); });
      }
    },
    /* one job: tiles flip over in a wave from the finger, and fall away in a wave from the middle */
    job: {
      tiles: function (o, f) {
        var s = W < 760 ? W / 4 : W / 8, nx = Math.ceil(W / s) + 1, ny = Math.ceil(H / s) + 1;
        for (var y = 0; y < ny; y++) for (var x = 0; x < nx; x++) {
          var px = (x + 0.5) * s - s * 0.25, py = (y + 0.5) * s - s * 0.25;
          var d = Math.sqrt((px - o.x) * (px - o.x) + (py - o.y) * (py - o.y)) / G, e = f(Math.min(1, d));
          if (e <= 0) continue;
          var r = (1 - e) * 1.5, h = s * 0.5 * Math.min(1, e) * (Math.abs(Math.cos(r)) + Math.abs(Math.sin(r)) * 0.4) + 0.8 * e, c = Math.cos(r) * h, q = Math.sin(r) * h;
          poly([px - c + q, py - q - c, px + c + q, py + q - c, px + c - q, py + q + c, px - c - q, py - q + c], (x + y) % 2 ? K : (x * 3 + y) % 5 ? R : D);
        }
      },
      come: function (t, o) { this.tiles(o, function (d) { return out3(seg(t, d * 0.55, d * 0.55 + 0.45)); }); },
      go: function (t) { this.tiles({ x: W / 2, y: H / 2 }, function (d) { return 1 - in3(seg(t, d * 0.6, d * 0.6 + 0.4)); }); }
    },
    /* contact: a sheet is thrown up from the floor and ripped in half */
    contact: {
      come: function (t) {
        var y = function (e) { return H * 1.12 - e * H * 1.3; };
        torn(y(out3(seg(t, 0, 0.62))), 1, 26, 3, K);
        torn(y(out3(seg(t, 0.1, 0.74))), 1, 30, 8, P);
        var e = out3(seg(t, 0.16, 0.9)); if (!e) return;
        torn(y(e) + 16, 1, 28, 5, R); torn(y(e) + H * 0.7, 1, 24, 2, dots);
      },
      go: function (t) {
        var e = in3(t), d = e * H * 0.72, m = H * 0.52, j = Math.min(1, t * 6) * 16;
        cx.save(); cx.translate(W / 2, m); cx.rotate(-e * 0.16); cx.translate(-W / 2, -m);
        torn(m - d + j, -1, 24, 2, P); torn(m - d + 1, -1, 24, 2, R); cx.restore();
        cx.save(); cx.translate(W / 2, m); cx.rotate(e * 0.12); cx.translate(-W / 2, -m);
        torn(m + d - j, 1, 24, 2, P); torn(m + d - 1, 1, 24, 2, R); torn(m + d, 1, 24, 2, dots); cx.restore();
      }
    }
  };
  /* paper slivers that streak through the held pose, so it never freezes */
  function slivers(t) {
    tilt(-24, function () {
      for (var i = 0; i < 9; i++) {
        var s = seg(t, (i * 7 % 9) * 0.05, (i * 7 % 9) * 0.05 + 0.6); if (!s || s === 1) continue;
        var dir = i % 2 ? 1 : -1, y = (i / 8 - 0.5) * G * 0.95, x = dir * (s * 2 - 1) * G * 1.1, l = dir * G * 0.42, h = 3 + (i * 5 % 4) * 3;
        poly([x - l, y, x, y - h, x + dir * h * 3, y, x, y + h], [P, K, Y, P][i % 4]);
      }
    });
  }
  /* the menu: a fan swings round from the corner of its button, and swings on to close */
  function fan(a0, a1, color, o) {
    var S = G * 2.2;
    poly([o.x, o.y, o.x + Math.cos(a0) * S, o.y + Math.sin(a0) * S, o.x + Math.cos((a0 + a1) / 2) * S * 1.5, o.y + Math.sin((a0 + a1) / 2) * S * 1.5, o.x + Math.cos(a1) * S, o.y + Math.sin(a1) * S], color);
  }
  function corner() { return W < 760 ? { x: W + 30, y: H + 30, a: Math.PI * 1.55, s: -1 } : { x: W + 30, y: -30, a: Math.PI * 0.45, s: 1 }; }
  var FAN = {
    come: function (t) {
      var c = corner();
      [[K, 0, 0.6], [P, 0.12, 0.74], [K, 0.17, 0.8], [R, 0.27, 1]].forEach(function (l) {
        var e = out3(seg(t, l[1], l[2])); if (e > 0) fan(c.a, c.a + c.s * e * Math.PI * 0.62, l[0], c);
      });
    },
    go: function (t) {
      var c = corner(), end = c.a + c.s * Math.PI * 0.62;
      [[K, 0.24, 1], [P, 0.12, 0.88], [R, 0, 0.8]].forEach(function (l) {
        var e = in3(seg(t, l[1], l[2])) * 0.6 + seg(t, l[1], l[2]) * 0.4;
        if (e < 1) fan(c.a + c.s * e * Math.PI * 0.62, end, l[0], c);
      });
    }
  };

  /* run fn(t) from 0 to 1 over ms; a new run replaces the old one */
  function run(ms, fn, end) {
    cancelAnimationFrame(raf);
    var t0 = 0;
    (function frame(now) {
      if (now === undefined) now = performance.now();
      if (!t0) t0 = now - 12;                               // the first frame already shows movement
      var t = Math.min(1, (now - t0) / ms);
      cx.clearRect(0, 0, W, H); fn(t);
      if (t < 1) raf = requestAnimationFrame(frame); else { raf = 0; if (end) end(); }
    })();
  }

  /* ------------------------------------------------------------------ *
   *  Sound: made on the spot from noise and simple waves, no audio files. Off until asked for.
   * ------------------------------------------------------------------ */
  var ac = null, bus = null, hiss = null, soundOn = load("pt-sound") === "on", soundBtn = $("#pt-sound");
  function bench(ctx) {                                     // a limiter keeps stacked hits from clipping
    var g = ctx.createGain(), l = ctx.createDynamicsCompressor(); g.gain.value = 0.5;
    l.threshold.value = -14; l.ratio.value = 12; l.attack.value = 0.002; g.connect(l); l.connect(ctx.destination);
    var n = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = n.getChannelData(0), s = 7;
    for (var i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741823 - 1; }
    hiss = n; bus = g;
  }
  function tone(at, type, f0, f1, len, vol) {
    var o = ac.createOscillator(), g = ac.createGain(); o.type = type;
    o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + len);
    g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.0008, at + len);
    o.connect(g); g.connect(bus); o.start(at); o.stop(at + len + 0.02);
  }
  function rush(at, f0, f1, len, vol, q) {                  // filtered noise: air moving, paper tearing
    var s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = hiss; b.type = "bandpass"; b.Q.value = q || 0.9;
    b.frequency.setValueAtTime(f0, at); b.frequency.exponentialRampToValueAtTime(f1, at + len);
    g.gain.setValueAtTime(0.0008, at); g.gain.exponentialRampToValueAtTime(vol, at + len * 0.55); g.gain.exponentialRampToValueAtTime(0.0008, at + len);
    s.connect(b); b.connect(g); g.connect(bus); s.start(at, 0, len + 0.05);
  }
  function slam(at, f) { tone(at, "sine", f, 38, 0.24, 1); tone(at, "square", f * 2.02, f * 0.7, 0.05, 0.16); rush(at - 0.01, 1800, 500, 0.09, 0.5); }
  var NOISES = {
    tick: function (t) { tone(t, "square", 1250, 720, 0.04, 0.42); rush(t, 5200, 3000, 0.03, 0.6); },
    open: function (t) { rush(t, 260, 3600, 0.26, 0.7); slam(t + 0.27, 130); },
    close: function (t) { rush(t, 3400, 240, 0.26, 1.3); },
    pick: function (t) { tone(t, "sawtooth", 392, 388, 0.09, 0.4); tone(t + 0.045, "sawtooth", 587, 580, 0.12, 0.4); },
    cut: function (t, n) {
      rush(t, 320 + n * 60, 4200 - n * 160, 0.3, 0.8, 0.7); slam(t + 0.29, 150 - n * 7);
      rush(t + 0.56, 3000, 300, 0.3, 0.45);
    }
  };
  function sfx(kind, n) {
    if (!soundOn) return;
    try {
      if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); bench(ac); }
      if (ac.state === "suspended") ac.resume();
      NOISES[kind](ac.currentTime + 0.012, n || 0);
    } catch (e) {}
  }
  function setSound(on) { soundOn = on; soundBtn.setAttribute("aria-pressed", on ? "true" : "false"); save("pt-sound", on ? "on" : "off"); }
  soundBtn.addEventListener("click", function () { setSound(!soundOn); sfx("pick"); });
  setSound(soundOn);

  /* ------------------------------------------------------------------ *
   *  The name that lands on top of a cut
   * ------------------------------------------------------------------ */
  var nameEl = $("#pt-cutname");
  function showName(id) {
    var key = id === "home" ? null : part(id) === id ? "nav." + id : $("h2", scenes[id]).dataset.i18n, text = key ? word(key) : "Bohdan";
    nameEl.textContent = ""; nameEl.className = "pt-cutname is-on"; nameEl.dataset.cut = id;
    if (key) nameEl.insertAdjacentHTML("beforeend", '<svg class="pt-art" viewBox="0 0 400 400"><use href="#art-' + id.replace("work-", "") + '"/></svg>');
    var box = document.createElement("div"); box.className = "pt-cutname__box"; nameEl.appendChild(box);
    linesOf(text, W < 760 ? 7 : 11).forEach(function (l, i) {
      var s = document.createElement("span"); box.appendChild(s); letters(s, l, i * 3 + ALL.indexOf(id));
      fit(s, W * (W < 760 ? 0.95 : 0.76), Math.min(H * 0.34, 300));
    });
  }
  function dropName() { nameEl.classList.add("is-off"); }
  function wipeName() { nameEl.className = "pt-cutname"; nameEl.textContent = ""; }

  /* ------------------------------------------------------------------ *
   *  Scenes
   * ------------------------------------------------------------------ */
  var here = null, menuOpen = false, timer = 0, busy = null, scrolls = {}, io = null;

  function enter(id, instant) {
    var s = scenes[id];
    if (io) io.disconnect();
    s.classList.remove("is-in"); s.classList.toggle("is-still", !!instant);
    var parts = $$("[data-in]", s);
    parts.forEach(function (p) { p.classList.remove("is-in"); });
    void s.offsetWidth;
    s.classList.add("is-in");
    if (instant || !("IntersectionObserver" in window)) { parts.forEach(function (p) { p.classList.add("is-in"); }); return; }
    /* what is on screen is dealt out one by one; the rest lands when it is scrolled to */
    io = new IntersectionObserver(function (es) {
      var n = 0;
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.setProperty("--i", n++); e.target.classList.add("is-in"); io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -4% 0px" });
    parts.forEach(function (p) { io.observe(p); });
  }
  function put(id, y) {
    ALL.forEach(function (k) { scenes[k].hidden = k !== id; });
    here = id; root.dataset.scene = id;
    layout();
    window.scrollTo(0, y || 0);
    $$(".pt-nav__item").forEach(function (a) { a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + part(id)); });
  }
  function focusScene() { var h = $("h1, h2", scenes[here]); if (h) h.focus({ preventScroll: true }); }

  function finish() {                                      // jump to the end of whatever is running
    if (!busy) return;
    var end = busy; busy = null; clearTimeout(timer); cancelAnimationFrame(raf); raf = 0;
    end();
  }
  function clean() { stageCanvas(); cx.clearRect(0, 0, W, H); cv.classList.remove("is-on", "is-under"); wipeName(); }

  function go(id, o, y) {
    finish();
    scrolls[here] = window.scrollY;
    if (still.matches || !here) { hideMenu(); put(id, y); enter(id, true); if (o !== null) focusScene(); return; }
    var cut = CUTS[id] || CUTS.job, swapped = false;
    stageCanvas(); cv.classList.remove("is-under"); cv.classList.add("is-on");
    o = o || { x: W / 2, y: H / 2 };
    function swap() {
      if (swapped) return; swapped = true;
      hideMenu(); put(id, y); scenes[id].classList.remove("is-in"); $$("[data-in]", scenes[id]).forEach(function (p) { p.classList.remove("is-in"); });
    }
    busy = function () { swap(); clean(); enter(id, true); focusScene(); };
    showName(id); sfx("cut", ALL.indexOf(id));
    run(330, function (t) { cut.come(t, o); }, function () {
      swap();
      run(230, function (t) { cut.go(0, o); slivers(t); }, function () {   // the held pose
        dropName();
        timer = setTimeout(function () { enter(id); }, 110);
        run(340, function (t) { cut.go(t, o); }, function () { busy = null; clean(); focusScene(); });
      });
    });
  }

  /* ------------------------------------------------------------------ *
   *  Menu
   * ------------------------------------------------------------------ */
  var menu = $("#pt-menu"), stage = $("#pt-stage"), openBtn = $("#pt-menu-open"), closeBtn = $("#pt-menu-close");
  var list = $(".pt-menu__list"), items = $$(".pt-menu__item"), arts = $$(".pt-menu__arts .pt-art"), ghost = $(".pt-menu__ghost"), sel = -1;

  function dressMenu() {
    items.forEach(function (a, n) {
      var t = word(a.dataset.i18n); a.setAttribute("aria-label", t); letters(a, t, n * 2 + 1);
    });
  }
  function select(n) {
    n = (n + items.length) % items.length;
    if (n === sel) return;
    var from = sel; sel = n; if (from >= 0) sfx("tick");
    items.forEach(function (a, i) { a.parentNode.classList.toggle("is-sel", i === n); });
    arts.forEach(function (s, i) { s.classList.toggle("is-on", i === n); s.classList.toggle("is-gone", i === from); });
    menu.dataset.sel = n;
    ghost.textContent = "0" + (n + 1);
    ghost.classList.remove("is-tick"); void ghost.offsetWidth; ghost.classList.add("is-tick");
  }
  /* poster setting: each name as large as its row and its own share of the width allow */
  var SHARE = [0.76, 0.86, 0.66, 0.76, 0.82], SHAREW = [0.44, 0.5, 0.4, 0.42, 0.5];
  function layoutMenu() {
    var w = window.innerWidth, row = list.clientHeight / items.length;
    if (!row) return;
    items.forEach(function (a, i) { fit(a, w * (w < 760 ? SHARE : SHAREW)[i], row * (w < 760 ? 0.92 : 0.84)); });
  }
  function hideMenu() {
    menuOpen = false; menu.classList.remove("is-open", "is-set", "is-leaving"); stage.inert = false; root.classList.remove("pt-lock");
    openBtn.setAttribute("aria-expanded", "false");
    sel = -1; items.forEach(function (a) { a.parentNode.classList.remove("is-sel"); });
    arts.forEach(function (s) { s.classList.remove("is-on", "is-gone"); });
  }
  function openMenu() {
    if (menuOpen) return;
    finish(); menuOpen = true; sel = -1;
    menu.classList.remove("is-leaving"); menu.classList.add("is-open"); stage.inert = true; root.classList.add("pt-lock");
    openBtn.setAttribute("aria-expanded", "true");
    select(Math.max(0, ORDER.indexOf(part(here)) - 1));
    items[sel].focus({ preventScroll: true });
    sfx("open");
    if (still.matches) { menu.classList.add("is-set"); return; }
    stageCanvas(); cv.classList.add("is-on", "is-under");
    busy = function () { menu.classList.add("is-set"); clean(); };
    run(330, FAN.come, function () { busy = null; menu.classList.add("is-set"); clean(); });
  }
  function closeMenu() {
    if (!menuOpen) return;
    finish(); menuOpen = false; sfx("close");
    if (still.matches) { hideMenu(); openBtn.focus({ preventScroll: true }); return; }
    stageCanvas(); cv.classList.add("is-on", "is-under");
    menu.classList.remove("is-set"); menu.classList.add("is-leaving"); stage.inert = false;
    busy = function () { hideMenu(); clean(); openBtn.focus({ preventScroll: true }); };
    run(300, FAN.go, function () { busy = null; hideMenu(); clean(); openBtn.focus({ preventScroll: true }); });
  }

  /* ------------------------------------------------------------------ *
   *  Routing: the address is the truth, so links, reload and Back all work.
   *  The menu is an address too (#menu): Back closes it.
   * ------------------------------------------------------------------ */
  var touchAt = null, byLink = false, menuPushed = false;
  function wanted() {
    var h = location.hash.slice(1);
    if (h === "menu") return "menu";
    return scenes[h] ? h : "home";
  }
  function sync() {
    var w = wanted(), linked = byLink; byLink = false;
    if (w === "menu") { if (!here) { put("home"); enter("home", true); } openMenu(); return; }
    menuPushed = false;
    if (w === here) { if (menuOpen) closeMenu(); return; }
    go(w, linked ? touchAt : null, linked ? 0 : scrolls[w]);
  }
  window.addEventListener("hashchange", sync);
  function visit(id) {
    if (id === here && !menuOpen) { window.scrollTo({ top: 0, behavior: still.matches ? "auto" : "smooth" }); return; }
    if (menuOpen && id === here) { leaveMenu(); return; }
    byLink = true;
    if (menuOpen) location.replace("#" + id); else location.hash = id;   // the menu leaves no step behind
  }
  function leaveMenu() {
    closeMenu();
    if (location.hash !== "#menu") return;
    if (!menuPushed) { location.replace("#" + here); return; }
    history.back();
    setTimeout(function () { if (!menuOpen && location.hash === "#menu") location.replace("#" + here); }, 400);   // where Back is not ours to use
  }
  openBtn.addEventListener("click", function () { menuPushed = true; openMenu(); location.hash = "menu"; });
  closeBtn.addEventListener("click", leaveMenu);

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    var r = a.getBoundingClientRect();
    touchAt = e.detail ? { x: e.clientX, y: e.clientY } : { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    visit(a.getAttribute("href").slice(1));
  });
  /* a tap while a cut is running skips to the end of it */
  document.addEventListener("pointerdown", function () { if (busy && !menuOpen) finish(); }, true);

  /* menu by mouse, by keys, and by sliding a finger down the list */
  var sliding = false, swallow = false;
  function under(y) {                                      // rows stand still while the names jump about
    var r = list.getBoundingClientRect();
    return Math.max(0, Math.min(items.length - 1, Math.floor((y - r.top) / r.height * items.length)));
  }
  items.forEach(function (a, i) {
    a.addEventListener("focus", function () { if (menuOpen && !sliding) select(i); });
  });
  list.addEventListener("pointerdown", function (e) {
    swallow = false; if (e.pointerType === "mouse") return;
    sliding = true; select(under(e.clientY));
  });
  list.addEventListener("pointermove", function (e) { if (menuOpen && (sliding || e.pointerType === "mouse")) select(under(e.clientY)); });
  list.addEventListener("click", function (e) {            // a click anywhere on a row takes that row; Enter on a link too
    e.preventDefault(); e.stopPropagation();
    if (swallow) { swallow = false; return; }
    if (e.detail) select(under(e.clientY));
    var r = items[sel].getBoundingClientRect();
    touchAt = e.detail ? { x: e.clientX, y: e.clientY } : { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    visit(items[sel].getAttribute("href").slice(1));
  });
  list.addEventListener("pointerup", function (e) {
    if (!sliding) return; sliding = false;
    swallow = true; setTimeout(function () { swallow = false; }, 400);     // the click that follows is ours already
    touchAt = { x: e.clientX, y: e.clientY }; visit(items[sel].getAttribute("href").slice(1));
  });
  list.addEventListener("pointercancel", function () { sliding = false; });

  document.addEventListener("focusin", function (e) {
    var p = e.target.closest && e.target.closest("[data-in]"); if (p) p.classList.add("is-in");
  });
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (menuOpen) {
      var n = { ArrowDown: sel + 1, ArrowUp: sel - 1, Home: 0, End: items.length - 1 }[e.key];
      if (e.key === "Escape") { e.preventDefault(); leaveMenu(); }
      else if (n !== undefined) { e.preventDefault(); select(n); items[sel].focus({ preventScroll: true }); }
      else if (e.key >= "1" && e.key <= "5") { select(+e.key - 1); items[sel].click(); }
      else if (e.key === "Tab") {                          // keep focus inside the dialog
        var f = $$("a, button", menu), at = f.indexOf(document.activeElement), to = at + (e.shiftKey ? -1 : 1);
        e.preventDefault(); f[(to + f.length) % f.length].focus({ preventScroll: true });
      }
      return;
    }
    if (e.key === "Escape" || e.key === "m" || e.key === "M" || e.key === "ь" || e.key === "Ь") { e.preventDefault(); openBtn.click(); }
    else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      var i = ALL.indexOf(here) + (e.key === "ArrowRight" ? 1 : -1);
      if (ALL[i]) { touchAt = null; visit(ALL[i]); }
    }
  });

  /* ------------------------------------------------------------------ *
   *  Layout: titles fill their column
   * ------------------------------------------------------------------ */
  function layout() {
    var s = scenes[here]; if (!s) return;
    var h = $("[data-lines]", s), w = window.innerWidth;
    if (h) {
      var text = word(h.dataset.i18n), narrow = w < 760, room = h.parentNode.clientWidth;
      h.textContent = ""; h.setAttribute("aria-label", text);
      linesOf(text, narrow ? 8 : 16).forEach(function (l) {
        var b = document.createElement("span"); b.textContent = l; b.setAttribute("aria-hidden", "true"); h.appendChild(b);
        fit(b, room * (narrow ? 0.93 : 0.8), narrow ? 92 : 132);
      });
    }
  }
  var lastW = window.innerWidth;
  window.addEventListener("resize", function () {
    layoutMenu();
    if (window.innerWidth !== lastW) { lastW = window.innerWidth; layout(); }   // ignore the phone's address bar
    if (cv.classList.contains("is-on")) stageCanvas();
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(); layoutMenu(); });

  /* hero parallax for a mouse: slab, star and stats sit at different depths */
  var hero = $(".pt-hero"), fine = matchMedia("(pointer: fine)"), aim = null;
  hero.addEventListener("pointermove", function (e) {
    if (still.matches || !fine.matches || window.innerWidth <= 760) return;
    var first = !aim; aim = [e.clientX / window.innerWidth * 2 - 1, e.clientY / window.innerHeight * 2 - 1];
    if (first) requestAnimationFrame(function () { hero.style.setProperty("--px", aim[0].toFixed(3)); hero.style.setProperty("--py", aim[1].toFixed(3)); aim = null; });
  });

  /* ------------------------------------------------------------------ *
   *  Start
   * ------------------------------------------------------------------ */
  try { history.scrollRestoration = "manual"; } catch (e) {}
  langBtn.addEventListener("click", function () { setLang(root.lang === "uk" ? "en" : "uk"); });
  themeBtn.addEventListener("click", function () { setTheme(root.dataset.theme === "light" ? "dark" : "light"); });
  setTheme(load("pt-theme") || root.dataset.theme || "dark");
  setLang(load("pt-lang") === "uk" ? "uk" : "en");
  var first = wanted();
  put(first === "menu" ? "home" : first); enter(here, still.matches);
  if (first === "menu") openMenu();
})();
