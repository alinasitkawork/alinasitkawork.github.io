(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LS_KEY = "portfolio-lang-2";
  const LANGS = ["en", "uk", "es"];
  const DICT = { en: I18N_EN, es: I18N_ES };

  let lang = "en";
  const state = { cat: "all", type: "all" };

  const pick = (v) => (v && typeof v === "object" ? (v[lang] ?? v.en ?? v.uk ?? "") : (v ?? ""));
  const ui = (k) => (UI[lang] && UI[lang][k]) ?? UI.en[k] ?? "";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n, l = 2) => String(n).padStart(l, "0");

  /* ---------- роботи: готуємо список ---------- */
  const perCat = {};
  const works = (SITE.works || []).map((w) => {
    const type = w.type || (w.vimeo || w.file ? "video" : "photo");
    perCat[w.cat] = (perCat[w.cat] || 0) + 1;
    return { ...w, type, nInCat: perCat[w.cat] };
  });
  const bothTypes = new Set(works.map((w) => w.type)).size > 1;

  /* у розділі «усі» роботи йдуть упереміш: по одній з кожного жанру по колу,
     тож поруч не стоять чотири відео одного жанру. mixRank — місце роботи в цьому порядку */
  const mixRank = [];
  {
    const queues = Object.keys(SITE.cats).map((k) => works.map((w, i) => (w.cat === k ? i : -1)).filter((i) => i >= 0));
    works.forEach((w, i) => { if (!(w.cat in SITE.cats)) queues.push([i]); });
    let rank = 0;
    while (queues.some((q) => q.length)) queues.forEach((q) => { if (q.length) mixRank[q.shift()] = rank++; });
  }
  /* скільки робіт видно одразу: 6 на телефоні, 8 на комп'ютері; решта — за кнопкою */
  const phoneMQ = matchMedia("(max-width: 620px)");
  let worksOpen = false;
  const worksLimit = () => (phoneMQ.matches ? 6 : 8);
  const ordOf = (el) => (state.cat === "all" ? mixRank[el.dataset.i] : Number(el.dataset.i));
  const meta = [];   // що відомо про відео: undefined — ще чекаємо, null — відео недоступне

  function titleOf(w) {
    const own = pick(w.title);
    if (own) return own;
    const cat = SITE.cats[w.cat] || {};
    return `${pick(cat.one) || pick(cat)} ${pad(w.nInCat)}`;
  }

  /* ---------- мови ---------- */
  const ukText = new Map();
  $$("[data-i18n]").forEach((el) => ukText.set(el, el.innerHTML));

  function applyLang(next) {
    lang = LANGS.includes(next) ? next : "en";
    document.documentElement.lang = lang;
    ukText.forEach((html, el) => {
      const k = el.dataset.i18n;
      el.innerHTML = lang === "uk" ? html : ((DICT[lang] || {})[k] ?? I18N_EN[k] ?? html);
    });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    fillSite();
    addHandles();
    renderFolders();
    renderFilters();
    renderWorks();
    renderPhotos(true);
    renderReviews();
    $("#lbClose").textContent = ui("close");
    try { localStorage.setItem(LS_KEY, lang); } catch (e) { /* приватний режим */ }
  }

  /* ---------- дані з content.js ---------- */
  function fillSite() {
    const name = pick(SITE.name), city = pick(SITE.city);
    $$('[data-site="name"]').forEach((el) => { el.textContent = name; });
    $$('[data-site="city"]').forEach((el) => { el.textContent = city; });
    document.title = /ваше|your|^tu /i.test(name) ? ui("title") : `${name} · ${ui("title")}`;

    const c = SITE.contacts || {};
    /* whatsapp: є номер — кнопка стає головною, немає — кнопки не видно */
    const waRaw = (c.whatsapp || "").trim(), waNum = waRaw.replace(/\D/g, "");
    $("#lWhatsapp").hidden = !waNum;
    $("#lWhatsapp").parentNode.classList.toggle("links--4", !!waNum);
    $("#lWhatsapp").classList.toggle("link--main", !!waNum);
    $("#lTelegram").classList.toggle("link--main", !waNum);
    if (waNum) setLink("#lWhatsapp", { url: `https://wa.me/${waNum}`, label: waRaw }, "");
    setLink("#lTelegram", social(c.telegram, "t.me"), ui("handle"));
    setLink("#lInstagram", social(c.instagram, "instagram.com"), ui("handle"));
    const mail = (c.email || "").trim();
    setLink("#lEmail", mail ? { url: `mailto:${mail}`, label: mail } : null, ui("mail"));
  }

  function social(value, host) {
    const raw = (value || "").trim();
    if (!raw) return null;
    const nick = raw.replace(/^https?:\/\/(www\.)?[^/]+\//i, "").replace(/^@/, "").replace(/[/?#].*$/, "");
    return nick ? { url: `https://${host}/${nick}`, label: `@${nick}` } : null;
  }

  function setLink(sel, data, fallback) {
    const a = $(sel);
    if (!a) return;
    const v = $(".link__v", a);
    if (data) {
      a.href = data.url;
      v.textContent = data.label;
      if (!data.url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
    } else {
      a.href = "#contact";
      v.textContent = fallback;
    }
  }

  function setPhoto(sel, src, focus) {
    const box = $(sel);
    if (!box || !src) return false;
    const style = focus ? ` style="object-position:${esc(focus)}"` : "";
    box.innerHTML = `<img src="${esc(src)}" alt="${esc(pick(SITE.name))}"${style}>`;
    return true;
  }

  /* ---------- рамка виділення ---------- */
  function addHandles() {
    $$(".sel").forEach((el) => {
      if ($(".h", el)) return;
      el.insertAdjacentHTML("beforeend", ["nw", "n", "ne", "e", "se", "s", "sw", "w"].map((p) => `<i class="h h-${p}" aria-hidden="true"></i>`).join(""));
    });
  }

  /* ---------- теки в шапці ---------- */
  let folderMode = "video";   // що показують теки: жанри відео чи групи фото
  function renderFolders() {
    const tones = ["", "folder--light", "folder--grey", "folder--grey", "", "folder--light"];
    const isPhoto = folderMode === "photo";
    const list = (isPhoto
      ? Object.entries(typeof PHOTO_GROUPS !== "undefined" ? PHOTO_GROUPS : {})
      : Object.entries(SITE.cats));
    const sw = `<li class="folders__sw"><div class="lang" role="group" aria-label="${esc(ui("video"))} / ${esc(ui("photo"))}">` +
      ["video", "photo"].map((m) =>
        `<button type="button" data-fmode="${m}" aria-pressed="${folderMode === m}">${esc(ui(m))}</button>`).join("") +
      `</div></li>`;
    // кадр, що визирає з теки: обкладинка першого відео жанру або перше фото групи
    const peek = (k) => {
      let src = "";
      if (isPhoto) { const p = k === "all" ? photoAll[10] : photoAll.find((ph) => ph.g === k); src = p ? `photos/t/${p.f}.jpg` : ""; }
      else {
        const withPic = works.filter((it) => it.poster || it.cover);
        const w = k === "all" ? withPic[1] : withPic.find((it) => it.cat === k);
        src = w ? (w.poster || w.cover) : "";
      }
      return src ? ` style="background-image:url('${esc(src)}')"` : "";
    };
    $("#folders").innerHTML = sw + list.map(([k, c], i) =>
      `<li><a class="folder ${tones[i % tones.length]}" href="${isPhoto ? "#photos" : "#works"}" ${isPhoto ? "data-pfilter" : "data-filter"}="${esc(k)}">
        <span class="folder__ico" aria-hidden="true"><i class="folder__back"></i><i class="folder__sheet folder__sheet--2"></i><i class="folder__sheet"${peek(k)}></i><i class="folder__front"></i></span><span>${esc(pick(c))}</span>
      </a></li>`).join("");

    $("#stats").innerHTML = (SITE.stats || []).map((st) =>
      `<li><b>${esc(st.n)}</b><span>${esc(pick(st))}</span></li>`).join("");
  }

  /* ---------- Vimeo ---------- */
  const requests = new Map();

  function vimeoRef(v) {
    if (!v) return null;
    const s = String(v);
    const m = s.match(/(\d{6,})(?:\/([0-9a-f]{6,}))?/i);
    if (!m) return null;
    const h = (s.match(/[?&]h=([0-9a-f]+)/i) || [])[1] || m[2] || "";
    return { id: m[1], h };
  }

  function loadMeta(ref) {
    const key = ref.id + ref.h;
    if (!requests.has(key)) {
      const page = `https://vimeo.com/${ref.id}${ref.h ? "/" + ref.h : ""}`;
      requests.set(key, fetch(`https://vimeo.com/api/oembed.json?width=1280&url=${encodeURIComponent(page)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => (j ? { thumb: j.thumbnail_url || "", vertical: Number(j.height) > Number(j.width) } : null))
        .catch(() => null));
    }
    return requests.get(key);
  }

  /* ---------- відео файлом на самому сайті ---------- */
  function loadFileMeta(src) {
    if (!requests.has(src)) {
      requests.set(src, new Promise((resolve) => {
        const probe = document.createElement("video");
        const done = (value) => { probe.removeAttribute("src"); probe.load(); resolve(value); };
        probe.preload = "metadata";
        probe.muted = true;
        probe.onloadedmetadata = () => done({ thumb: "", vertical: probe.videoHeight > probe.videoWidth });
        probe.onerror = () => done(null);
        probe.src = src;
      }));
    }
    return requests.get(src);
  }

  /* ---------- перехід із теки: діафрагма закривається на весь екран, сторінка
     перемотується до розділу, діафрагма відкривається ---------- */
  let folderBusy = false;
  function openFolder(link, e, target, apply) {
    if (reduce) return apply();                 // без анімації: звичайний перехід за посиланням
    e.preventDefault();
    if (folderBusy) return;
    folderBusy = true;

    const W = innerWidth, H = innerHeight, N = 9;
    const R = Math.hypot(W, H) / 2 + 24;        // зовнішнє коло ховається за краями екрана
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "iris");
    svg.setAttribute("viewBox", `${-W / 2} ${-H / 2} ${W} ${H}`);
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `<defs><linearGradient id="irisG" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2a2c30"/><stop offset=".55" stop-color="#141517"/><stop offset="1" stop-color="#0b0c0d"/>
      </linearGradient></defs><g></g>`;
    const group = svg.lastElementChild;
    const blades = [];
    for (let k = 0; k < N; k++) {
      const g = document.createElementNS(NS, "g");
      g.setAttribute("transform", `rotate(${(360 / N) * k})`);
      g.innerHTML = '<path class="iris__blade"/><path class="iris__edge"/>';
      group.appendChild(g);
      blades.push(g);
    }
    document.body.appendChild(svg);

    const at = (r, ang) => [r * Math.cos(ang), r * Math.sin(ang)];
    const n2 = (v) => v.toFixed(1);
    function draw(r0, twist) {
      const a0 = -Math.PI / 2, step = (2 * Math.PI) / N;
      const v0 = at(r0, a0), v1 = at(r0, a0 + step), vm = at(r0, a0 - step);
      const reach = (p0, p1) => {               // продовжити ребро p0→p1 до зовнішнього кола
        let dx = p1[0] - p0[0], dy = p1[1] - p0[1]; const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
        const bb = p1[0] * dx + p1[1] * dy;
        const t = -bb + Math.sqrt(Math.max(0, bb * bb - (p1[0] * p1[0] + p1[1] * p1[1] - R * R)));
        return [p1[0] + dx * t, p1[1] + dy * t];
      };
      const e0 = reach(v0, v1), em = reach(vm, v0);
      const edge = `M${n2(v0[0])} ${n2(v0[1])}L${n2(e0[0])} ${n2(e0[1])}`;
      const blade = `${edge}A${n2(R)} ${n2(R)} 0 0 0 ${n2(em[0])} ${n2(em[1])}Z`;
      blades.forEach((g) => { g.children[0].setAttribute("d", blade); g.children[1].setAttribute("d", edge); });
      group.setAttribute("transform", `rotate(${n2(twist)})`);
    }

    const CLOSE = 620, HOLD = 140, OPEN = 680, TWIST = 55;
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const paint = (k) => draw(Math.max(0.6, (R - 0.5) * k), (1 - k) * TWIST);   // k: 1 = відкрита, 0 = закрита
    let t0 = performance.now(), phase = "close";
    paint(1);
    function frame(now) {
      const dt = now - t0;
      if (phase === "close") {
        const k = Math.min(1, dt / CLOSE);
        paint(1 - ease(k));
        if (k === 1) {
          phase = "hold"; t0 = now;
          apply();
          const root = document.documentElement, prev = root.style.scrollBehavior;
          root.style.scrollBehavior = "auto";
          window.scrollTo(0, $(target).getBoundingClientRect().top + window.scrollY - $(".top").offsetHeight);
          root.style.scrollBehavior = prev;
        }
      } else if (phase === "hold") {
        if (dt >= HOLD) { phase = "open"; t0 = now; }
      } else {
        const k = Math.min(1, dt / OPEN);
        paint(ease(k));
        if (k === 1) { svg.remove(); folderBusy = false; return; }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- сітка робіт ---------- */
  function renderFilters() {
    const cats = [["all", ui("all")], ...Object.entries(SITE.cats).map(([k, v]) => [k, pick(v)])];
    $("#catChips").innerHTML = cats.map(([k, label]) =>
      `<button type="button" class="chip" data-cat="${esc(k)}" aria-pressed="${state.cat === k}">${esc(label)}</button>`).join("");
    const types = [["all", ui("typeAll")], ["video", ui("video")], ["photo", ui("photo")]];
    const typeBox = $("#typeChips");
    typeBox.hidden = !bothTypes;
    typeBox.innerHTML = types.map(([k, label]) =>
      `<button type="button" class="chip" data-type="${k}" aria-pressed="${state.type === k}">${esc(label)}</button>`).join("");
  }

  function isVertical(w, i) {
    if (typeof w.vertical === "boolean") return w.vertical;
    return Boolean(meta[i] && meta[i].vertical);
  }

  function tileHTML(w, i) {
    const isVideo = w.type === "video";
    const ref = isVideo ? vimeoRef(w.vimeo) : null;
    const file = isVideo ? (w.file || "") : "";
    const img = isVideo ? (w.poster || w.cover || (!file && meta[i] && meta[i].thumb) || "") : (w.src || "");
    let label = "";
    if (!img) {
      if (!isVideo) label = ui("phPhoto");
      else if (file) label = meta[i] === null ? ui("phMissing") : "";
      else if (!ref) label = ui("phVideo");
      else if (meta[i] === null) label = ui("phLocked");
    }
    /* без окремої обкладинки показуємо кадр із самого файлу */
    const media = img
      ? `<img src="${esc(img)}" alt="" loading="lazy">`
      : file && meta[i]
        ? `<video class="work__still" src="${esc(file)}#t=0.5" preload="metadata" muted playsinline tabindex="-1" aria-hidden="true"></video>`
        : `<span class="ph t${(i % 4) + 1}">${label ? `<span>${label}</span>` : ""}</span>`;
    const shape = isVideo ? (isVertical(w, i) ? "work--v" : "work--h") : "work--photo";
    return `<div class="work ${shape}" data-i="${i}" data-cat="${esc(w.cat)}" data-type="${w.type}">
      <button type="button" class="work__hit" aria-label="${esc(titleOf(w))}">
        ${media}
        <span class="work__vf"></span>
        ${bothTypes ? `<span class="work__badge">${ui(isVideo ? "video" : "photo")}</span>` : ""}
        ${isVideo ? '<span class="work__play" aria-hidden="true"></span>' : ""}
        <span class="work__cap">
          <span class="work__n">${pad(i + 1, 3)}</span>
          <span class="work__t">${esc(titleOf(w))}</span>
          <span class="work__c">${esc(pick(SITE.cats[w.cat]))}</span>
        </span>
      </button>
    </div>`;
  }

  function renderWorks() {
    const grid = $("#grid");
    playing = null;
    grid.innerHTML = works.map(tileHTML).join("");
    works.forEach((w, i) => {
      if (w.type !== "video" || meta[i] !== undefined) return;
      const ref = w.file ? null : vimeoRef(w.vimeo);
      if (!w.file && !ref) return;
      (w.file ? loadFileMeta(w.file) : loadMeta(ref)).then((m) => {
        meta[i] = m;
        const tile = $(`.work[data-i="${i}"]`, grid);
        if (tile && tile !== playing) { tile.outerHTML = tileHTML(w, i); applyFilter(); }
      });
    });
    applyFilter();
  }

  function applyFilter() {
    let shown = 0, extra = 0;
    const cut = state.cat === "all" && state.type === "all" && !worksOpen ? worksLimit() : Infinity;
    $$(".work", $("#grid")).forEach((el) => {
      const ok = (state.cat === "all" || el.dataset.cat === state.cat) && (state.type === "all" || el.dataset.type === state.type);
      const over = ok && mixRank[el.dataset.i] >= cut;
      el.hidden = !ok || over;
      if (ok) shown++;
      if (over) extra++;
    });
    $("#count").textContent = pad(shown);
    const more = $("#worksMore");
    more.hidden = !extra;
    more.textContent = `${ui("photoMore")} · ${extra}`;
    layoutRows();
    $$("#catChips .chip").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === state.cat)));
    $$("#typeChips .chip").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.type === state.type)));
  }

  /* ряд складається з плиток одного формату: 4 вертикальні або 2 горизонтальні.
     неповні ряди йдуть у кінець, щоб у сітці не було дірок посередині */
  function layoutRows() {
    const grid = $("#grid");
    const visible = $$(".work:not([hidden])", grid).sort((a, b) => ordOf(a) - ordOf(b));
    const tall = visible.filter((el) => !el.classList.contains("work--h"));
    const wide = visible.filter((el) => el.classList.contains("work--h"));
    const rows = [];
    const chunk = (list, size) => {
      for (let k = 0; k < list.length; k += size) {
        const items = list.slice(k, k + size);
        rows.push({ items, full: items.length === size, first: ordOf(items[0]) });
      }
    };
    chunk(tall, 4);
    chunk(wide, 2);
    /* лишилась одна вертикальна й одна горизонтальна: ставимо їх в один ряд,
       горизонтальна розтягується на три чверті ширини й майже збігається по висоті */
    visible.forEach((el) => el.classList.remove("is-wide9", "is-center"));
    const loneTall = rows.find((r) => !r.full && r.items.length === 1 && !r.items[0].classList.contains("work--h"));
    const loneWide = rows.find((r) => !r.full && r.items.length === 1 && r.items[0].classList.contains("work--h"));
    if (loneTall && loneWide) {
      loneWide.items[0].classList.add("is-wide9");
      loneTall.items = [...loneTall.items, ...loneWide.items].sort((a, b) => ordOf(a) - ordOf(b));
      loneTall.first = ordOf(loneTall.items[0]);
      rows.splice(rows.indexOf(loneWide), 1);
    }
    rows.forEach((r) => {
      const only = r.items.length === 1 ? r.items[0] : null;
      if (only && only.classList.contains("work--h")) only.classList.add("is-center");
    });
    /* повні ряди — першими; самотня горизонтальна по центру — завжди останньою */
    const rank = (r) => (r.full ? 0 : r.items.length === 1 && r.items[0].classList.contains("is-center") ? 2 : 1);
    rows.sort((a, b) => rank(a) - rank(b) || a.first - b.first);
    const order = [];
    rows.forEach((row) => row.items.forEach((el, k) => {
      el.classList.toggle("is-row-start", k === 0);
      order.push(el);
      $(".work__n", el).textContent = pad(order.length, 3);
    }));
    /* плитки переставляємо лише коли порядок справді змінився:
       переміщення перезавантажує вже підготовлений плеєр */
    const current = $$(".work:not([hidden])", grid);
    if (order.some((el, k) => el !== current[k])) {
      $$(".work", grid).forEach(cool);
      order.forEach((el) => grid.appendChild(el));
    }
    syncWarm();
  }

  /* ---------- відео грає просто в плитці ---------- */
  /* плеєр Vimeo готується заздалегідь під обкладинкою, поки плитка на екрані:
     вантажиться сам плеєр і одразу виставляється якість (сам він стартує з 360p).
     після кліку лишається тільки натиснути «грати», а обкладинка зникає,
     коли відео вже йде, тому не видно ні завантаження, ні низької якості */
  const VIMEO = "https://player.vimeo.com";
  const lines = (id) => ({ "4k": 2160, "2k": 1440 }[String(id).toLowerCase()] || parseInt(id, 10) || 0);
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const eager = !saveData && matchMedia("(hover: hover)").matches;   // на комп'ютері підвантажуємо початок файлу наперед
  let playing = null;

  const frameOf = (tile) => $(".work__player iframe", tile);
  const videoOf = (tile) => $(".work__player video", tile);
  const tell = (tile, method, value) => {
    const frame = frameOf(tile);
    if (frame && frame.contentWindow) frame.contentWindow.postMessage(JSON.stringify(value === undefined ? { method } : { method, value }), VIMEO);
  };

  function warm(tile) {
    if (frameOf(tile) || videoOf(tile)) return true;
    const w = works[Number(tile.dataset.i)];
    if (!w || w.type !== "video") return false;
    if (w.file) {
      /* файл лежить на самому сайті: звичайний плеєр браузера, без vimeo */
      tile.insertAdjacentHTML("afterbegin", `<div class="work__player">
        <video src="${esc(w.file)}" preload="${eager ? "auto" : "metadata"}" playsinline tabindex="-1" controlslist="nodownload noplaybackrate" disablepictureinpicture></video>
        <button type="button" class="work__stop" aria-label="${esc(ui("stop"))}">✕</button>
      </div>`);
      const video = videoOf(tile);
      video.addEventListener("playing", () => { if (tile.classList.contains("is-loading")) reveal(tile); });
      video.addEventListener("error", () => { if (tile.classList.contains("is-loading")) reveal(tile); });
      video.addEventListener("ended", () => { if (playing === tile) stopPlaying(); });
      return true;
    }
    const ref = vimeoRef(w.vimeo);
    if (!ref) return false;
    const q = `${ref.h ? `h=${ref.h}&` : ""}autoplay=0&preload=metadata&playsinline=1&title=0&byline=0&portrait=0&dnt=1`;
    tile.insertAdjacentHTML("afterbegin", `<div class="work__player">
      <iframe src="${VIMEO}/video/${ref.id}?${q}" title="${esc(titleOf(w))}" tabindex="-1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
      <button type="button" class="work__stop" aria-label="${esc(ui("stop"))}">✕</button>
    </div>`);
    tile._ready = false;
    return true;
  }

  function cool(tile) {
    const player = $(".work__player", tile);
    if (player) tile.removeChild(player);
    clearTimeout(tile._timer);
    tile._ready = tile._wantPlay = false;
    tile.classList.remove("is-loading", "is-playing");
    if (playing === tile) playing = null;
  }

  /* обкладинка зникає, плеєр стає видимим */
  function reveal(tile) {
    clearTimeout(tile._timer);
    tile._wantPlay = false;
    tile.classList.remove("is-loading");
    tile.classList.add("is-playing");
    const video = videoOf(tile);
    if (video) video.controls = true;
    const player = frameOf(tile) || video;
    if (player) player.removeAttribute("tabindex");
  }

  function start(tile) {
    tell(tile, "play");
    clearTimeout(tile._timer);
    /* якщо браузер не дозволив стартувати самому, показуємо плеєр із його власною кнопкою */
    tile._timer = setTimeout(() => reveal(tile), 2500);
  }

  function becomeReady(tile) {
    tile._ready = true;
    if (tile._wantPlay) start(tile);
  }

  function stopPlaying() {
    if (!playing) return;
    const tile = playing;
    playing = null;
    clearTimeout(tile._timer);
    tile._wantPlay = false;
    tile.classList.remove("is-loading", "is-playing");
    const frame = frameOf(tile), video = videoOf(tile);
    if (frame || video) (frame || video).setAttribute("tabindex", "-1");
    if (video) {
      video.pause();
      video.controls = false;
      try { video.currentTime = 0; } catch (err) { /* ще не завантажилось */ }
    } else if (tile._ready) { tell(tile, "pause"); tell(tile, "setCurrentTime", 0); }
    else cool(tile);
    syncWarm();
  }

  function playInline(tile) {
    if (playing && playing !== tile) stopPlaying();
    if (!warm(tile)) return;
    playing = tile;
    tile._wantPlay = true;
    tile.classList.add("is-loading");
    const video = videoOf(tile);
    clearTimeout(tile._timer);
    if (video) {
      const started = video.play();
      /* якщо браузер не дав стартувати або файл довго вантажиться, показуємо плеєр із кнопками */
      if (started && started.catch) started.catch(() => reveal(tile));
      tile._timer = setTimeout(() => reveal(tile), 4000);
    } else if (tile._ready) start(tile);
    else tile._timer = setTimeout(() => reveal(tile), 6000);
    if (matchMedia("(max-width: 620px)").matches) tile.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
  }

  addEventListener("message", (e) => {
    if (e.origin !== VIMEO) return;
    const frame = $$(".work__player iframe").find((f) => f.contentWindow === e.source);
    if (!frame) return;
    const tile = frame.closest(".work");
    let d = e.data;
    try { if (typeof d === "string") d = JSON.parse(d); } catch (err) { return; }
    if (!d) return;
    if (d.event === "ready") {
      ["playing", "ended", "error"].forEach((name) => tell(tile, "addEventListener", name));
      if (lines(SITE.videoQuality)) tell(tile, "getQualities");
      else becomeReady(tile);   // "auto" або порожньо: якість обирає сам плеєр
    }
    if (d.method === "getQualities") {
      const want = lines(SITE.videoQuality);
      const best = (Array.isArray(d.value) ? d.value : []).map((x) => x.id)
        .filter((id) => lines(id) && lines(id) <= want).sort((x, y) => lines(y) - lines(x))[0];
      if (best) tell(tile, "setQuality", best);
      becomeReady(tile);
    }
    if (d.event === "playing" && tile._wantPlay) {
      /* коротка пауза, щоб плеєр встиг намалювати перший кадр, і обкладинка плавно зникає */
      tile._wantPlay = false;
      clearTimeout(tile._timer);
      tile._timer = setTimeout(() => reveal(tile), 150);
    }
    if (d.event === "ended" && playing === tile) stopPlaying();
    if (d.event === "error") {
      const method = d.data && d.data.method;
      if (method === "getQualities" && !tile._ready) becomeReady(tile);
      if (method === "play" && tile._wantPlay) reveal(tile);
    }
  });

  /* готуємо плеєри лише для плиток на екрані й прибираємо ті, що далеко */
  let warmTimer = 0;
  function syncWarm() {
    clearTimeout(warmTimer);
    warmTimer = setTimeout(() => {
      if (document.fullscreenElement) return;
      $$(".work", $("#grid")).forEach((tile) => {
        const i = Number(tile.dataset.i);
        const r = tile.getBoundingClientRect();
        const near = !tile.hidden && r.width > 0 && r.bottom > -150 && r.top < innerHeight + 150;
        if (tile === playing) { if (!near) stopPlaying(); return; }
        if (near && !saveData && works[i].type === "video" && meta[i]) warm(tile);
        else if (!near) cool(tile);
      });
    }, 180);
  }
  addEventListener("scroll", syncWarm, { passive: true });
  addEventListener("resize", syncWarm);

  /* ---------- перегляд фото ---------- */
  const lb = $("#lb"), stage = $("#lbStage");

  function openWork(tile) {
    const i = Number(tile.dataset.i), w = works[i];
    if (!w) return;
    if (w.type === "video" && (w.file || vimeoRef(w.vimeo))) return playInline(tile);
    stage.className = "lb__stage";
    if (w.type === "photo" && w.src) {
      stage.innerHTML = `<img src="${esc(w.src)}" alt="${esc(titleOf(w))}">`;
    } else {
      stage.innerHTML = `<div class="lb__empty"><b>${ui("emptyTitle")}</b><span>${ui("emptyText")}</span></div>`;
    }
    $("#lbCap").textContent = `${titleOf(w)} · ${pick(SITE.cats[w.cat])}`;
    lb.showModal();
  }

  lb.addEventListener("close", () => { stage.innerHTML = ""; lb.classList.remove("lb--photos"); photoAt = -1; });

  /* ---------- розділ «фото» ---------- */
  const photoFirst = typeof PHOTOS_FIRST !== "undefined" ? PHOTOS_FIRST : [];
  const photoRank = (f) => { const k = photoFirst.indexOf(f); return k < 0 ? photoFirst.length : k; };
  const photoAll = (typeof PHOTOS !== "undefined" ? PHOTOS : []).map(([f, w, h, g], k) => ({ f, w, h, g, k }));
  const photoGroups = typeof PHOTO_GROUPS !== "undefined" ? PHOTO_GROUPS : {};
  const PHOTO_FIRST = 12, PHOTO_STEP = 24;
  let photos = [], photoGroup = "all", photoShown = 0, photoCols = 0, photoAt = -1;

  /* «усі» — спершу вибрані фото з різних зйомок, у групі — фото групи в порядку списку */
  function pickPhotos() {
    photos = photoGroup === "all"
      ? [...photoAll].sort((a, b) => photoRank(a.f) - photoRank(b.f) || a.k - b.k)
      : photoAll.filter((p) => p.g === photoGroup);
    photoShown = Math.min(PHOTO_FIRST, photos.length);
  }
  pickPhotos();

  const photoColCount = () => (matchMedia("(max-width: 620px)").matches ? 2 : matchMedia("(max-width: 960px)").matches ? 3 : 4);

  /* кожне нове фото йде в найкоротшу колонку, тому «показати ще» нічого не перетасовує */
  function renderPhotos(rebuild) {
    const box = $("#photoGrid");
    if (!box) return;
    $("#photos").hidden = !photoAll.length;
    const keys = Object.keys(photoGroups).filter((k) => photoAll.some((p) => p.g === k));
    const chips = $("#photoChips");
    chips.hidden = keys.length < 2;
    chips.innerHTML = [["all", ui("all")], ...keys.map((k) => [k, pick(photoGroups[k])])].map(([k, label]) =>
      `<button type="button" class="chip" data-pg="${esc(k)}" aria-pressed="${photoGroup === k}">${esc(label)}</button>`).join("");
    const n = photoColCount();
    if (rebuild || n !== photoCols) {
      photoCols = n;
      box.innerHTML = '<div class="pcol"></div>'.repeat(n);
      box._heights = new Array(n).fill(0);
      box._count = 0;
    }
    const cols = $$(".pcol", box);
    for (let k = box._count; k < photoShown; k++) {
      const p = photos[k];
      const c = box._heights.indexOf(Math.min(...box._heights));
      /* усі вертикальні плитки 2:3, усі горизонтальні 3:2 — кадр з іншими пропорціями
         трохи підрізається по краях, а повністю відкривається при натисканні */
      const tall = p.h >= p.w;
      box._heights[c] += tall ? 1.5 : 2 / 3;
      cols[c].insertAdjacentHTML("beforeend", `<button type="button" class="pic" data-p="${k}" style="aspect-ratio:${tall ? "2/3" : "3/2"}" aria-label="${esc(ui("photoOpen"))} ${k + 1}">
        <img src="photos/t/${esc(p.f)}.jpg" alt="" loading="lazy" decoding="async">
      </button>`);
    }
    box._count = photoShown;
    $("#photoCount").textContent = pad(photos.length);
    const more = $("#photoMore");
    more.hidden = photoShown >= photos.length;
    more.textContent = `${ui("photoMore")} · ${photos.length - photoShown}`;
  }

  function openPhoto(k) {
    if (!photos.length) return;
    photoAt = (k + photos.length) % photos.length;
    const p = photos[photoAt];
    stage.className = "lb__stage is-photo";
    stage.innerHTML = `<img src="photos/${esc(p.f)}.jpg" alt="" width="${p.w}" height="${p.h}">`;
    $("#lbCap").textContent = `${pad(photoAt + 1, 3)} / ${pad(photos.length, 3)}`;
    lb.classList.add("lb--photos");
    if (!lb.open) lb.showModal();
    /* сусідні фото підвантажуємо наперед, щоб гортання було миттєвим */
    [1, -1].forEach((d) => { new Image().src = `photos/${photos[(photoAt + d + photos.length) % photos.length].f}.jpg`; });
  }

  lb.addEventListener("keydown", (e) => {
    if (photoAt < 0) return;
    if (e.key === "ArrowRight") openPhoto(photoAt + 1);
    if (e.key === "ArrowLeft") openPhoto(photoAt - 1);
  });

  /* на телефоні фото гортаються пальцем */
  let swipeX = null;
  stage.addEventListener("touchstart", (e) => { swipeX = photoAt >= 0 ? e.touches[0].clientX : null; }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (swipeX === null) return;
    const dx = e.changedTouches[0].clientX - swipeX;
    swipeX = null;
    if (Math.abs(dx) > 50) openPhoto(photoAt + (dx < 0 ? 1 : -1));
  });
  addEventListener("resize", () => { if (photoColCount() !== photoCols) renderPhotos(); });
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });

  /* ---------- події ---------- */
  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest("[data-lang]");
    if (langBtn) return applyLang(langBtn.dataset.lang);

    const catBtn = e.target.closest("#catChips .chip");
    if (catBtn) { stopPlaying(); state.cat = catBtn.dataset.cat; return applyFilter(); }

    const typeBtn = e.target.closest("#typeChips .chip");
    if (typeBtn) { stopPlaying(); state.type = typeBtn.dataset.type; return applyFilter(); }

    const modeBtn = e.target.closest("[data-fmode]");
    if (modeBtn) { folderMode = modeBtn.dataset.fmode; return renderFolders(); }

    if (e.target.closest("#worksMore")) { worksOpen = true; return applyFilter(); }

    const pFolder = e.target.closest("[data-pfilter]");
    if (pFolder) {
      const go = () => { photoGroup = pFolder.dataset.pfilter; pickPhotos(); renderPhotos(true); };
      return openFolder(pFolder, e, "#photos", go);
    }

    const folder = e.target.closest("[data-filter]");
    if (folder) {
      const go = () => { stopPlaying(); state.cat = folder.dataset.filter; state.type = "all"; applyFilter(); };
      return openFolder(folder, e, "#works", go);
    }

    if (e.target.closest("#lbPrev")) return openPhoto(photoAt - 1);
    if (e.target.closest("#lbNext")) return openPhoto(photoAt + 1);

    const groupBtn = e.target.closest("#photoChips .chip");
    if (groupBtn) { photoGroup = groupBtn.dataset.pg; pickPhotos(); return renderPhotos(true); }

    const pic = e.target.closest(".pic");
    if (pic) return openPhoto(Number(pic.dataset.p));

    if (e.target.closest("#photoMore")) {
      photoShown = Math.min(photos.length, photoShown + PHOTO_STEP);
      return renderPhotos();
    }

    if (e.target.closest(".work__stop")) return stopPlaying();

    const hit = e.target.closest(".work__hit");
    if (hit) return openWork(hit.closest(".work"));
  });

  /* ---------- слово PORTFOLIO на всю ширину ---------- */
  const word = $(".hero__word"), wordIn = $(".hero__word-in");
  function fitWord() {
    if (!word || !wordIn) return;
    word.style.fontSize = "100px";
    const natural = wordIn.getBoundingClientRect().width;
    const room = word.clientWidth;
    if (natural > 0 && room > 0) word.style.fontSize = `${(room / natural) * 100 * 0.992}px`;
  }

  /* ---------- діафрагма в слові PORTFOLIO: повністю відкривається і закривається ---------- */
  function runAperture() {
    const group = $(".ap__blades");
    if (!group) return;
    const blades = [...group.children], N = blades.length, C = 100, R = 61;
    const OPEN = 57.5, SHUT = 0.6;                       // радіус отвору: відкрита / закрита
    const at = (r, a) => [C + r * Math.cos(a), C + r * Math.sin(a)];
    const n2 = (v) => v.toFixed(2);
    function draw(r0, twist) {
      const a0 = -Math.PI / 2, step = (2 * Math.PI) / N;
      const v0 = at(r0, a0), v1 = at(r0, a0 + step), vm = at(r0, a0 - step);
      const reach = (a, b) => {                          // продовжити ребро a→b до зовнішнього кола
        let dx = b[0] - a[0], dy = b[1] - a[1]; const len = Math.hypot(dx, dy); dx /= len; dy /= len;
        const px = b[0] - C, py = b[1] - C, bb = px * dx + py * dy;
        const t = -bb + Math.sqrt(Math.max(0, bb * bb - (px * px + py * py - R * R)));
        return [b[0] + dx * t, b[1] + dy * t];
      };
      const e0 = reach(v0, v1), em = reach(vm, v0);
      const edge = `M${n2(v0[0])} ${n2(v0[1])}L${n2(e0[0])} ${n2(e0[1])}`;
      const blade = `${edge}A${R} ${R} 0 0 0 ${n2(em[0])} ${n2(em[1])}Z`;
      blades.forEach((g) => {
        g.children[0].setAttribute("d", blade);
        g.children[1].setAttribute("d", edge);
        g.children[2].setAttribute("d", edge);
      });
      group.setAttribute("transform", `rotate(${n2(twist)} ${C} ${C})`);
    }
    // спокійний стан — відкрита; наводиш на «О» (або торкаєшся) — закривається, забираєш курсор — відкривається
    const ap = $(".ap"), MOVE = 900;
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    let pos = 1, goal = 1, raf = 0, last = 0;            // pos: 1 = відкрита, 0 = закрита (лінійний хід, плавність — в ease)
    const paint = () => { const k = ease(pos); draw(SHUT + (OPEN - SHUT) * k, (1 - k) * 40); };
    function tick(now) {
      const dt = Math.min(50, now - last); last = now;
      pos = goal > pos ? Math.min(goal, pos + dt / MOVE) : Math.max(goal, pos - dt / MOVE);
      paint();
      raf = pos === goal ? 0 : requestAnimationFrame(tick);
    }
    function go(to) {
      goal = to;
      if (reduce) { pos = to; return paint(); }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }
    paint();
    let held = false;                                    // курсор зараз на «О»
    ap.addEventListener("pointerenter", () => { held = true; go(0); });
    ap.addEventListener("pointerleave", () => { held = false; go(1); });
    ap.addEventListener("pointercancel", () => { held = false; go(1); });

    // час від часу діафрагма сама «клацає»: закривається і одразу відкривається
    if (!reduce) {
      let seen = true;
      new IntersectionObserver(([en]) => { seen = en.isIntersecting; }).observe(ap);
      setInterval(() => {
        if (held || !seen || document.hidden || pos !== 1) return;
        go(0);
        setTimeout(() => { if (!held) go(1); }, MOVE + 250);
      }, 7000);
    }
  }

  /* ---------- таймлайн: помаранчева та клітинка, над якою зараз повзунок ---------- */
  function runTimeline() {
    const head = $(".tl__playhead"), clips = $$(".tl__clips .clip"), box = $(".tl");
    if (!head || !clips.length) return;
    const mark = (n) => clips.forEach((c, i) => c.classList.toggle("clip--hot", i === n));
    let visible = false, raf = 0;
    function tick() {
      raf = 0;
      if (getComputedStyle(head).display === "none") mark(2);        // вузький екран: повзунка немає, виділена «зйомка»
      else {
        const x = head.getBoundingClientRect().left;
        let n = clips.findIndex((c) => { const r = c.getBoundingClientRect(); return x >= r.left && x <= r.right; });
        if (n < 0) {                                                  // повзунок у щілині між клітинками: беремо найближчу
          let best = Infinity;
          clips.forEach((c, i) => {
            const r = c.getBoundingClientRect();
            const d = Math.min(Math.abs(x - r.left), Math.abs(x - r.right));
            if (d < best) { best = d; n = i; }
          });
        }
        mark(n);
      }
      if (visible && !document.hidden && !reduce) raf = requestAnimationFrame(tick);
    }
    const wake = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick); };
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; wake(); }).observe(box);
    document.addEventListener("visibilitychange", wake);
    addEventListener("resize", wake);
    tick();
  }

  /* ---------- таймкод ---------- */
  function runTimecode() {
    const tc = $("#tc");
    if (!tc || reduce) return;
    const t0 = performance.now();
    let last = -1;
    (function tick() {
      const f = Math.floor((performance.now() - t0) / 40); // 25 кадрів на секунду
      if (f !== last) {
        last = f;
        tc.textContent = `${pad(Math.floor(f / 90000) % 100)}:${pad(Math.floor(f / 1500) % 60)}:${pad(Math.floor(f / 25) % 60)}:${pad(f % 25)}`;
      }
      requestAnimationFrame(tick);
    })();
  }

  /* ---------- звукова доріжка та рваний край паперу ---------- */
  function seeded(seed) {
    let s = seed;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }

  function drawWave() {
    const box = $("#wave");
    if (!box) return;
    const rnd = seeded(7);
    let html = "", level = .5;
    for (let i = 0; i < 150; i++) {
      level = Math.min(1, Math.max(.12, level + (rnd() - .5) * .55));
      const quiet = (i > 34 && i < 40) || (i > 96 && i < 101) ? .25 : 1;
      html += `<i style="height:${Math.round(level * quiet * 100)}%"></i>`;
    }
    box.innerHTML = html;
  }

  function tearPaper() {
    const el = $(".about");
    if (!el) return;
    const rnd = seeded(41), n = 90, top = [], bottom = [];
    for (let i = 0; i <= n; i++) {
      const x = ((i / n) * 100).toFixed(2);
      top.push(`${x}% ${(rnd() * 15).toFixed(1)}px`);
      bottom.unshift(`${x}% calc(100% - ${(rnd() * 15).toFixed(1)}px)`);
    }
    el.style.clipPath = `polygon(${top.join(",")},${bottom.join(",")})`;
  }

  /* ---------- відгуки: скріншот, а в англійській версії ще й переклад під ним ---------- */
  function renderReviews() {
    const revs = SITE.reviews || [];
    $("#reviews").hidden = !revs.length;
    $("#revCount").textContent = revs.length || "";
    $("#revGrid").innerHTML = revs.map((r) => {
      const trText = lang === "uk" ? "" : (r[lang] || r.en || "");
      const tr = trText ? `<figcaption class="rev__tr">${esc(trText)}</figcaption>` : "";
      return `<figure class="rev"><img src="${esc(r.img)}" width="${r.w}" height="${r.h}" alt="${esc(r.text || "")}" loading="lazy" decoding="async">${tr}</figure>`;
    }).join("");
  }

  /* ---------- запуск ---------- */
  function init() {
    const year = String(new Date().getFullYear());
    $("#year").textContent = year;
    $("#year2").textContent = year;

    if (Array.isArray(SITE.tools) && SITE.tools.length) {
      $("#tools").innerHTML = SITE.tools.map((t) => `<li>${esc(t)}</li>`).join("");
    }
    setPhoto("#heroShot", SITE.heroPhoto, SITE.heroPhotoFocus);
    renderReviews();

    setPhoto("#aboutShot", SITE.portrait, SITE.portraitFocus);
    $("#win2").hidden = !setPhoto("#aboutShot2", SITE.portrait2, SITE.portrait2Focus);
    if (SITE.heroVideo && !reduce) {
      $("#heroMedia").innerHTML = `<video src="${esc(SITE.heroVideo)}" autoplay muted loop playsinline></video>`;
    }

    let saved = null;
    try { saved = localStorage.getItem(LS_KEY); } catch (e) { /* приватний режим */ }
    applyLang(saved || "en");
    phoneMQ.addEventListener("change", applyFilter);

    drawWave();
    tearPaper();
    runTimecode();
    runAperture();
    runTimeline();

    fitWord();
    // шрифт довантажується пізніше і має іншу ширину, тому підганяємо щоразу, коли слово змінює розмір
    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(fitWord);
      ro.observe(word);
      ro.observe(wordIn);
    } else {
      addEventListener("resize", fitWord);
      addEventListener("load", fitWord);
    }
    if (document.fonts && document.fonts.load) document.fonts.load('700 100px "Inter"').then(fitWord).catch(() => {});
  }

  init();
})();
