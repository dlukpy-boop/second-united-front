/* ==========================================================================
   《西安事變與國共再度合作》v5.0 互動歷史劇場引擎
   8 章 30 幕完整結構 × Juice 1 & 2 美學融合 × 民國 GIS × 真實歷史原照徽章
   ========================================================================== */

(() => {
  const GIS = window.ROC_GIS_DATA;
  const R_EARTH = 6378137.0;

  // Vintage Camera-Aperture SVG Logo for Real Historical Photos (讓學生一眼識別歷史真跡！)
  function histBadgeHTML(kind = "photo", posClass = "") {
    const isDoc = kind === "doc";
    const label = isDoc ? "歷史原件" : "歷史原照";
    const icon = isDoc
      ? `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#efb92e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
           <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
           <polyline points="14 2 14 8 20 8"></polyline>
           <line x1="8" y1="13" x2="16" y2="13"></line>
           <line x1="8" y1="17" x2="14" y2="17"></line>
         </svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#efb92e" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
           <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
           <circle cx="12" cy="13" r="4.2"></circle>
           <circle cx="12" cy="13" r="1.4" fill="#efb92e" stroke="none"></circle>
         </svg>`;
    return `<span class="hist-photo-badge ${posClass}">${icon}<span>${label}</span></span>`;
  }

  // Project Lon/Lat onto ROC_GIS_DATA SVG viewBox [0, 0, 1200, 780.6]
  function projectLonLat(lon, lat) {
    const meta = GIS.meta;
    const rad = Math.PI / 180;
    const x = R_EARTH * lon * rad;
    const y = R_EARTH * Math.log(Math.tan(Math.PI / 4 + Math.max(-85, Math.min(85, lat)) * rad / 2));
    return [(x - meta.xMin) * meta.scale, (meta.yMax - y) * meta.scale];
  }

  function renderGISMapSVG(cfg) {
    // cfg: { viewBox: "x y w h", occ: [], focus: [], ccp: [], kmt: [], arrows: [], pins: [], showGW: bool, showSMR: bool }
    const vb = cfg.viewBox || "450 80 650 580";
    const occSet = new Set(cfg.occ || []);
    const focusSet = new Set(cfg.focus || []);
    const ccpSet = new Set(cfg.ccp || []);
    const kmtSet = new Set(cfg.kmt || []);
    const labelProvs = new Set(cfg.labels || [
      "heilongjiang", "jilin", "liaoning", "jehol", "chahaer", "suiyuan",
      "hebei", "shanxi", "shaanxi", "gansu", "henan", "shandong", "jiangsu", "anhui", "hubei", "jiangxi"
    ]);

    const provPaths = GIS.provinces.map((p) => {
      let cls = "gis-prov";
      if (occSet.has(p.id)) cls += " occ";
      else if (focusSet.has(p.id)) cls += " focus";
      else if (ccpSet.has(p.id)) cls += " ccp";
      else if (kmtSet.has(p.id)) cls += " kmt";
      return `<path d="${p.d}" class="${cls}" />`;
    }).join("");

    const rivers = (GIS.rivers || []).map((r) =>
      `<path d="${r.d}" fill="none" stroke="#5c8ca8" stroke-width="1.2" opacity="0.6" />`
    ).join("");

    const gw = cfg.showGW
      ? (GIS.greatWall || []).map((d) => `<path d="${d}" fill="none" stroke="#5a3820" stroke-width="2.4" stroke-dasharray="6 3" />`).join("")
      : "";

    const smr = cfg.showSMR
      ? (GIS.smr || []).map((d) => `<path d="${d}" fill="none" stroke="#181614" stroke-width="2.8" /><path d="${d}" fill="none" stroke="#efb92e" stroke-width="1.5" stroke-dasharray="5 5" />`).join("")
      : "";

    const jidong = cfg.showJidong && GIS.jidong
      ? `<path d="${GIS.jidong}" fill="rgba(239,185,46,0.65)" stroke="#141311" stroke-width="1.5" stroke-dasharray="3 2" />`
      : "";

    const provLabels = GIS.provinces
      .filter((p) => labelProvs.has(p.id))
      .map((p) => `<text x="${p.cx}" y="${p.cy}" text-anchor="middle" class="gis-prov-lbl">${p.name_28_45}</text>`)
      .join("");

    const arrows = (cfg.arrows || []).map((a, idx) => {
      const pts = a.pts.map(([lo, la]) => projectLonLat(lo, la));
      let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
      if (pts.length === 2) {
        const mx = (pts[0][0] + pts[1][0]) / 2 + (a.curveX || 0);
        const my = (pts[0][1] + pts[1][1]) / 2 + (a.curveY || -18);
        d += ` Q${mx.toFixed(1)},${my.toFixed(1)} ${pts[1][0].toFixed(1)},${pts[1][1].toFixed(1)}`;
      } else {
        for (let i = 1; i < pts.length; i++) d += ` L${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)}`;
      }
      const color = a.color || "#d92b1e";
      return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${a.width || 3.8}" stroke-linecap="round" marker-end="url(#arr-${color === '#1d4d8c' ? 'blue' : 'red'})" class="gis-anim-arrow" data-idx="${idx}" />`;
    }).join("");

    const pins = (cfg.pins || []).map((pin) => {
      const [x, y] = projectLonLat(pin.lon, pin.lat);
      const col = pin.color || "#e0341e";
      const dx = pin.dx || 0;
      const dy = pin.dy || -14;
      return `
        <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
          ${pin.pulse ? `<circle cx="0" cy="0" r="14" class="gis-pulse-ring" />` : ""}
          <circle cx="0" cy="0" r="5.5" fill="${col}" stroke="#ffffff" stroke-width="2" />
          <g transform="translate(${dx}, ${dy})">
            <rect x="${-pin.label.length * 8.5 - 8}" y="-18" width="${pin.label.length * 17 + 16}" height="24" rx="4" fill="#141311" stroke="#efb92e" stroke-width="1.2" />
            <text x="0" y="-1.5" text-anchor="middle" fill="#f5f1e6" font-family="Noto Sans TC, sans-serif" font-size="13" font-weight="800">${pin.label}</text>
          </g>
        </g>
      `;
    }).join("");

    return `
      <div class="gis-stage-box">
        <svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="gisOcean" cx="55%" cy="48%" r="70%">
              <stop offset="0%" stop-color="#d5e3ea" />
              <stop offset="100%" stop-color="#adc4d2" />
            </radialGradient>
            <marker id="arr-red" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#d92b1e" />
            </marker>
            <marker id="arr-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4d8c" />
            </marker>
          </defs>
          <rect x="-500" y="-500" width="2400" height="2000" fill="url(#gisOcean)" />
          <path d="${GIS.landPath}" fill="#e2dac8" stroke="#8a7f6f" stroke-width="0.9" />
          ${provPaths}
          ${rivers}
          ${jidong}
          ${gw}
          ${smr}
          ${provLabels}
          ${arrows}
          ${pins}
        </svg>
      </div>
    `;
  }

  // Helper to build a 3-layer Juice-2 irregular hand-cut paper collage card
  function buildCard({ posStyle, cut = "cut-a", backing = "backing-ochre", meta = "", paragraphs = [], quote = "", extraHTML = "", step = 0 }) {
    return `
      <article class="collage-card ${cut} interactive" data-step="${step}" style="${posStyle}">
        <div class="card-stack">
          <div class="card-shadow" aria-hidden="true"></div>
          <div class="card-backing ${backing}" aria-hidden="true"></div>
          <div class="card-face">
            ${meta ? `<div class="card-meta-line">${meta}</div>` : ""}
            ${paragraphs.map((p) => `<p class="card-body-p">${p}</p>`).join("")}
            ${quote ? `<div class="historical-quote-banner">${quote}</div>` : ""}
            ${extraHTML}
          </div>
        </div>
      </article>
    `;
  }

  // Helper to build a Juice-2 Framed Real Historical Photo / Document Flat
  function buildPhotoFlat({ src, alt, caption, kind = "photo", posStyle, rot = 0, contain = false, badgePos = "", medallion = null, step = 0 }) {
    const medHTML = medallion
      ? `<div class="stage-medallion ${medallion.cls || ""}">
           <span class="sm-big">${medallion.big}</span>
           <span class="sm-sub">${medallion.sub}</span>
         </div>`
      : "";
    return `
      <figure class="framed-photo-flat" data-step="${step}" data-zoom-src="${src}" data-zoom-cap="${caption}" data-zoom-kind="${kind}" style="${posStyle} transform: rotate(${rot}deg);">
        <div class="framed-photo-inner">
          <img src="${src}" alt="${alt || caption}" class="${contain ? "contain-doc" : ""}" />
          ${histBadgeHTML(kind, badgePos)}
        </div>
        ${caption ? `<figcaption class="framed-photo-cap"><span>${caption}</span><span style="opacity:0.55;font-size:13px;">點擊放大 ⊕</span></figcaption>` : ""}
        ${medHTML}
      </figure>
    `;
  }

  // =========================================================================
  // 8 CHAPTERS & TIMELINE MILESTONES (918 ➔ 西安事變 ➔ 七七事變 ➔ 國共合作)
  // =========================================================================
  const CHAPTERS = [
    { num: 1, title: "第一章　國難當前",       short: "一・國難當前",     startSlide: 1 },
    { num: 2, title: "第二章　有家歸不得",     short: "二・有家歸不得",   startSlide: 5 },
    { num: 3, title: "第三章　苦諫與哭諫",     short: "三・苦諫與哭諫",   startSlide: 8 },
    { num: 4, title: "第四章　西安事變",       short: "四・西安事變",     startSlide: 13 },
    { num: 5, title: "第五章　戰與和",         short: "五・戰與和",       startSlide: 16 },
    { num: 6, title: "第六章　和平解決",       short: "六・和平解決",     startSlide: 19 },
    { num: 7, title: "第七章　從內戰走向抗戰", short: "七・走向抗戰",     startSlide: 24 },
    { num: 8, title: "第八章　歷史意義",       short: "八・歷史意義",     startSlide: 28 }
  ];

  const MILESTONES = [
    { label: "1931 九一八",     slide: 1,  endSlide: 2 },
    { label: "1935 救亡呼籲",   slide: 3,  endSlide: 4 },
    { label: "1936.4 延安密談", slide: 5,  endSlide: 7 },
    { label: "10–12月 苦諫哭諫", slide: 8,  endSlide: 12 },
    { label: "12.12 西安事變",  slide: 13, endSlide: 18 },
    { label: "12.25 和平解決",  slide: 19, endSlide: 23 },
    { label: "1937.7 七七事變", slide: 24, endSlide: 25, pivotal77: true },
    { label: "1937.9 國共合作", slide: 26, endSlide: 29 }
  ];

  // =========================================================================
  // MASTER 00 + 30 SLIDES SCRIPT (100% Verbatim Teacher Copy, Zero Clutter!)
  // =========================================================================
  const SLIDES = [
    // SLIDE 00: Opening Curtain (Centered Composition + Painted Backdrop + Crisp Standees)
    {
      num: 0,
      code: "序幕",
      chapter: "序幕",
      title: "西安事變與國共再度合作",
      mood: "mood-dark",
      steps: 1,
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_05_huaqing_d.webp" style="filter:brightness(0.42) contrast(1.08);" alt="華清池歷史背景" />
            <div class="full-backdrop-vignette"></div>
            <div style="position:absolute; inset:0; background:linear-gradient(108deg, rgba(22,68,124,0.62) 0%, rgba(22,68,124,0.45) 48%, rgba(190,32,24,0.62) 48.2%, rgba(160,22,16,0.72) 100%); pointer-events:none;"></div>
            <div class="diorama-standee" data-anim="rush-left" style="left: 16%; bottom: 2%; height: 76%; z-index: 12;">
              <img src="assets/zxl_firm.webp" alt="張學良" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="left: 33%; bottom: 2%; height: 76%; z-index: 13;">
              <img src="assets/cks_smug.webp" alt="蔣介石" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div style="position:absolute; left:52%; top:210px; z-index:25; display:flex; flex-direction:column; align-items:flex-start; gap:20px;">
            <div class="prologue-year-band">1931 — 1937</div>
            <img class="prologue-logo" src="assets/logo_xian.webp" alt="西安事變" style="width:560px;" />
            <div class="prologue-sub-banner">與國共再度合作</div>
            <button type="button" class="prologue-start-btn interactive" id="btn-prologue-start">
              <span class="prologue-play-circle" aria-hidden="true">▶</span>
              <span>開始放映</span>
            </button>
          </div>
        `;
      }
    },

    // =======================================================================
    // 第一章　國難當前 (01–04)
    // =======================================================================
    {
      num: 1,
      code: "01",
      chapter: "第一章　國難當前",
      title: "日本侵華",
      mood: "mood-dark",
      steps: 2,
      jp: {
        year: "1931 — 1935",
        title: "由侵佔東北到進逼華北",
        body: "1931年關東軍發動九一八事變侵佔東北三省，1932年扶植偽滿洲國，1933年後更侵佔熱河並把勢力伸入山海關以內的華北地區。"
      },
      ccp: {
        year: "1931 — 1934",
        title: "紅軍反圍剿與抗日號召",
        body: "九一八事變後中共發表抗日宣言並支援東北抗日武裝，同時在江西中央蘇區應對國民政府多次軍事圍剿。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = renderGISMapSVG({
          viewBox: "540 70 550 430",
          occ: ["heilongjiang", "jilin", "liaoning", "jehol"],
          focus: ["hebei", "chahaer"],
          labels: ["heilongjiang", "jilin", "jehol", "chahaer", "suiyuan", "hebei", "shanxi", "shandong"],
          showGW: true,
          showSMR: true,
          showJidong: true,
          arrows: [
            { pts: [[123.43, 41.8], [119.75, 40.0]], curveY: -14, color: "#d92b1e", width: 4.5 },
            { pts: [[119.75, 40.0], [117.2, 39.1]], curveY: 10, color: "#d92b1e", width: 4.0 }
          ],
          pins: [
            { lon: 123.43, lat: 41.8, label: "瀋陽（九一八）", pulse: true, dx: 42, dy: -18 },
            { lon: 119.75, lat: 40.0, label: "山海關", color: "#141311", dx: 48, dy: 28 },
            { lon: 116.4, lat: 39.9, label: "北平", color: "#1d4d8c", dx: -32, dy: -16 }
          ]
        });
        elNar.innerHTML = `
          <div style="position:absolute; left:0; right:0; bottom:0; height:170px; background:linear-gradient(to top, rgba(12,12,14,0.88) 0%, rgba(12,12,14,0) 100%); pointer-events:none; z-index:18;"></div>
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">01</span>
            <h2 class="jsh-title" style="color:#f5f1e6; text-shadow:0 4px 20px rgba(0,0,0,0.95);">日本侵華</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 140px; width: 640px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            meta: "1931年9月18日後｜中國東北",
            paragraphs: [
              "<span class='hl-red'>九一八事變</span>後，日本侵佔東北，並逐步向<span class='hl-ochre'>山海關以內</span>推進。"
            ],
            step: 1
          })}
        `;
      }
    },

    {
      num: 2,
      code: "02",
      chapter: "第一章　國難當前",
      title: "攘外必先安內",
      mood: "mood-kmt",
      wings: [
        { style: "right: 6%; top: 8%; width: 42%; height: 78%; background: #f2efe3; clip-path: polygon(2% 1%, 99% 0%, 100% 98%, 0% 95%);" },
        { style: "left: 34%; bottom: 6%; width: 14%; height: 48%; background: #ebb931; clip-path: polygon(12% 0%, 100% 6%, 86% 100%, 0% 94%);" }
      ],
      steps: 2,
      jp: {
        year: "1932 — 1935",
        title: "步步進逼：《淞滬》與《塘沽協定》",
        body: "日本利用中國內部對立，先後迫簽《淞滬停戰協定》及《塘沽協定》，更於1935年策動「華北五省自治」。"
      },
      ccp: {
        year: "1934 — 1935",
        title: "紅軍二萬五千里長征",
        body: "面對國民政府第五次大規模圍剿，中央紅軍於1934年10月被迫突圍長征，轉向西北。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="diorama-standee" data-anim="rush-left" style="left: 5%; bottom: 0; height: 58%; z-index: 14;">
            <img src="assets/cks_forehead.webp" alt="蔣介石" />
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">02</span>
            <h2 class="jsh-title">攘外必先安內</h2>
          </div>
          ${buildPhotoFlat({
            src: "assets/photo_decree.webp",
            caption: "蔣介石親筆「安內攘外」手稿",
            kind: "doc",
            contain: true,
            posStyle: "right: 84px; top: 108px; width: 570px; height: 630px;",
            rot: 1.2,
            medallion: { big: "國策", sub: "1931–36", cls: "ochre" },
            step: 0
          })}
          ${buildCard({
            posStyle: "left: 310px; top: 200px; width: 570px;",
            cut: "cut-b",
            backing: "backing-ochre",
            paragraphs: [
              "蔣介石堅持<span class='hl-ochre'>「先安內，後攘外」</span>，集中兵力圍剿紅軍，對日本的侵略不斷退讓。"
            ],
            step: 1
          })}
        `;
      }
    },

    {
      num: 3,
      code: "03",
      chapter: "第一章　國難當前",
      title: "八一宣言",
      mood: "mood-ivory",
      wings: [
        { style: "right: 0; top: 0; width: 46%; height: 100%; background: #dd331e; clip-path: polygon(16% 0%, 100% 0%, 100% 100%, 4% 100%);" },
        { style: "right: 34%; bottom: 10%; width: 12%; height: 34%; background: #ebb931; clip-path: polygon(0% 8%, 96% 0%, 100% 94%, 6% 100%);" }
      ],
      steps: 2,
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="diorama-standee" data-anim="rush-left" style="left: 4%; bottom: 0; height: 50%; z-index: 12;">
            <img src="assets/mao_explain.webp" alt="毛澤東" />
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">03</span>
            <h2 class="jsh-title">八一宣言</h2>
          </div>

          ${buildPhotoFlat({
            src: "assets/hist_81_manifesto.webp",
            caption: "1935年・中共《抗日救國宣言》（《八一宣言》）原件",
            kind: "doc",
            contain: true,
            posStyle: "right: 78px; top: 102px; width: 490px; height: 650px;",
            rot: 1.3,
            medallion: { big: "8.1", sub: "1935 宣言", cls: "ochre" },
            step: 0
          })}

          ${buildCard({
            posStyle: "left: 260px; top: 190px; width: 700px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            meta: "1935年8月1日",
            paragraphs: [
              "中共發表《為抗日救國告全體同胞書》，又稱<span class='hl-red'>《八一宣言》</span>。",
              "主張建立<span class='hl-ochre'>「抗日民族統一戰線」</span>，呼籲國共合作，共赴國難。"
            ],
            step: 1
          })}
        `;
      }
    },

    {
      num: 4,
      code: "04",
      chapter: "第一章　國難當前",
      title: "一二九運動",
      mood: "mood-dark",
      steps: 2,
      jp: {
        year: "1935.11 — 12",
        title: "策動「華北五省自治」",
        body: "日軍扶植「冀東防共自治政府」，企圖使河北、察哈爾、綏遠、山西、山東脫離中央，直接激起北平學生怒吼。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap" data-zoom-src="assets/photo_students.webp" data-zoom-cap="1935年12月9日・北平學生抗日救國遊行" data-zoom-kind="photo" style="cursor:zoom-in;">
            <img class="full-backdrop-img bw-archival" src="assets/photo_students.webp" alt="一二九運動北平學生遊行歷史原照" />
            <div class="full-backdrop-vignette"></div>
            ${histBadgeHTML("photo", "pos-tl")}
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">04</span>
            <h2 class="jsh-title">一二九運動</h2>
          </div>
          ${buildCard({
            posStyle: "right: 58px; top: 118px; width: 720px;",
            cut: "cut-d",
            backing: "backing-vermilion",
            meta: "1935年12月9日｜北平",
            paragraphs: [
              "學生發起抗日救國運動，要求政府改變「攘外必先安內」政策。"
            ],
            quote: "「停止內戰，一致抗日！」",
            step: 1
          })}
        `;
      }
    },

    // =======================================================================
    // 第二章　有家歸不得 (05–07)
    // =======================================================================
    {
      num: 5,
      code: "05",
      chapter: "第二章　有家歸不得",
      title: "東北軍的困境",
      mood: "mood-dark",
      steps: 2,
      jp: {
        year: "1931 — 1936",
        title: "東北淪陷・千萬父老流亡關內",
        body: "日軍全面佔領黑龍江、吉林、遼寧三省，東北軍將士流亡西北，思鄉與雪恥情緒極為強烈。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_02_xian_off.webp" alt="西安軍政辦公室紙板場景" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee breathing" style="right: 26%; bottom: 4%; height: 68%; z-index: 12;">
              <img src="assets/zxl_think.webp" alt="張學良沉思" />
            </div>
            <div class="diorama-standee" data-anim="rush-left" style="right: 24%; bottom: 2%; height: 69%; z-index: 12;">
              <img src="assets/zxl_think.webp" alt="張學良" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 5%; bottom: 2%; height: 67%; z-index: 13;">
              <img src="assets/yhc_stand.webp" alt="楊虎城" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">05</span>
            <h2 class="jsh-title">東北軍的困境</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 96px; width: 760px;",
            cut: "cut-a",
            backing: "backing-slate",
            paragraphs: [
              "九一八事變後，<span class='hl-red'>張學良</span>及<span class='hl-red'>東北軍</span>失去故土，渴望抗日，收復東北。",
              "然而，蔣介石卻命令東北軍及<span class='hl-line'>楊虎城的第十七路軍</span>圍剿紅軍。"
            ],
            step: 1
          })}
          ${buildPhotoFlat({
            src: "assets/hist_zxl_yhc.webp",
            caption: "張學良與楊虎城合影",
            kind: "photo",
            posStyle: "left: 52px; top: 432px; width: 260px; height: 270px;",
            rot: -1.6,
            step: 0
          })}
        `;
      }
    },

    {
      num: 6,
      code: "06",
      chapter: "第二章　有家歸不得",
      title: "由剿共到聯共",
      mood: "mood-slate",
      steps: 2,
      ccp: {
        year: "1935.10 — 1936",
        title: "紅軍落腳陝北・對東北軍展開統戰",
        body: "中央紅軍抵達陝北後，在直羅鎮、山城堡等戰役重創進剿部隊，同時釋放被俘東北軍官兵，積極宣傳「中國人不打中國人」。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = renderGISMapSVG({
          viewBox: "360 190 540 380",
          occ: ["heilongjiang", "jilin", "liaoning", "jehol"],
          ccp: ["shaanxi"],
          focus: ["gansu"],
          showGW: true,
          arrows: [
            { pts: [[108.94, 34.26], [109.49, 36.59]], curveX: -18, curveY: 0, color: "#1d4d8c", width: 4 }
          ],
          pins: [
            { lon: 109.49, lat: 36.59, label: "陝北（紅軍）", pulse: true, dx: 24, dy: -18 },
            { lon: 108.94, lat: 34.26, label: "西安（東北軍・十七路軍）", color: "#1d4d8c", dx: 48, dy: 34 }
          ]
        });
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">06</span>
            <h2 class="jsh-title" style="color:#141311;">由剿共到聯共</h2>
          </div>
          ${buildPhotoFlat({
            src: "assets/hist_zxl_portrait.webp",
            caption: "張學良戎裝留影",
            kind: "photo",
            posStyle: "right: 54px; top: 96px; width: 295px; height: 400px;",
            rot: 1.5,
            step: 0
          })}
          ${buildCard({
            posStyle: "left: 52px; top: 104px; width: 690px;",
            cut: "cut-c",
            backing: "backing-ochre",
            meta: "1935至1936年｜陝北",
            paragraphs: [
              "東北軍在剿共戰事中接連受挫，將士的不滿日益加深。",
              "張學良逐漸<span class='hl-ochre'>轉變立場</span>，秘密接觸中共。"
            ],
            step: 1
          })}
        `;
      }
    },

    {
      num: 7,
      code: "07",
      chapter: "第二章　有家歸不得",
      title: "秘密會談",
      mood: "mood-dark",
      steps: 2,
      ccp: {
        year: "1936.04.09",
        title: "延安天主堂徹夜密談",
        body: "周恩來代表中共赴延安與親自駕機前往的張學良徹夜長談，雙方達成停止內戰、互派常駐代表及共同抗日的初步共識。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_09_cave.webp" alt="延安夜談場景" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="rush-left" style="right: 32%; bottom: 4%; height: 67%; z-index: 12;">
              <img src="assets/zxl_listen.webp" alt="張學良" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 8%; bottom: 4%; height: 68%; z-index: 13;">
              <img src="assets/zel_forward.webp" alt="周恩來" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">07</span>
            <h2 class="jsh-title">秘密會談</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 138px; width: 700px;",
            cut: "cut-b",
            backing: "backing-vermilion",
            meta: "1936年4月9日｜延安",
            paragraphs: [
              "<span class='hl-red'>張學良</span>與<span class='hl-red'>周恩來</span>秘密會談，商討<span class='hl-ochre'>停止內戰、合作抗日</span>。",
              "雙方達成互派代表、停止衝突的共識。"
            ],
            step: 1
          })}
        `;
      }
    },

    // =======================================================================
    // 第三章　苦諫與哭諫 (08–12)
    // =======================================================================
    {
      num: 8,
      code: "08",
      chapter: "第三章　苦諫與哭諫",
      title: "洛陽賀壽",
      mood: "mood-dark",
      steps: 2,
      ccp: {
        year: "1936.10",
        title: "紅軍三大主力會師甘肅會寧",
        body: "1936年10月紅軍長征宣告結束，主力集結陝甘邊區；蔣介石急欲調集大軍作最後圍剿。"
      },
      render(elVis, elNar, step) {
        const isAngry = step >= 1;
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_01_luoyang.webp" alt="洛陽賀壽宴會廳" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="rush-left" style="right: 29%; bottom: 4%; height: 67%; z-index: 12;">
              <img src="${isAngry ? "assets/zxl_bow.webp" : "assets/zxl_gift.webp"}" alt="張學良" />
            </div>
            <div class="diorama-standee" data-anim="${isAngry ? "stamp" : "rush-right"}" style="right: 7%; bottom: 4%; height: 68%; z-index: 13;">
              <img src="${isAngry ? "assets/cks_angry_full2.webp" : "assets/cks_smug.webp"}" alt="蔣介石" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">08</span>
            <h2 class="jsh-title">洛陽賀壽</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 96px; width: 700px;",
            cut: "cut-a",
            backing: "backing-ochre",
            meta: "1936年10月｜洛陽",
            paragraphs: [
              "蔣介石五十歲壽辰，各方軍政要員前往賀壽。",
              "張學良藉機勸諫蔣介石改變剿共政策，<span class='hl-red'>遭蔣嚴詞拒絕</span>。"
            ],
            step: 0
          })}
          <div class="giant-stamp-card" data-step="1" data-anim="stamp" style="left: 52px; top: 446px;">
            <div class="giant-word-box ochre">苦諫</div>
            <div class="giant-sub-strip">以理相勸，遭蔣拒絕。</div>
          </div>
        `;
      }
    },

    {
      num: 9,
      code: "09",
      chapter: "第三章　苦諫與哭諫",
      title: "親赴西安",
      mood: "mood-dark",
      steps: 2,
      jp: {
        year: "1936.11",
        title: "日偽軍進犯綏遠",
        body: "1936年11月日軍指使偽蒙軍進攻綏遠，傅作義部奮起抗擊；張學良上書請纓北上增援，再遭蔣介石拒絕。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_02_xian_off.webp" alt="西安督師場景" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="rush-left" style="left: 7%; bottom: 4%; height: 65%; z-index: 11;">
              <img src="assets/yhc_stand.webp" alt="楊虎城" />
            </div>
            <div class="diorama-standee" data-anim="rush-left" style="left: 22%; bottom: 4%; height: 67%; z-index: 12;">
              <img src="assets/zxl_awkward.webp" alt="張學良" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="left: 41%; bottom: 4%; height: 68%; z-index: 13;">
              <img src="assets/cks_point_mouth.webp" alt="蔣介石督師" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">09</span>
            <h2 class="jsh-title">親赴西安</h2>
          </div>
          ${buildPhotoFlat({
            src: "assets/hist_xian_trio.webp",
            caption: "事變前張學良、楊虎城與蔣介石合影",
            kind: "photo",
            posStyle: "right: 54px; top: 90px; width: 520px; height: 328px;",
            rot: 1.3,
            step: 0
          })}
          ${buildCard({
            posStyle: "right: 54px; top: 446px; width: 650px;",
            cut: "cut-c",
            backing: "backing-vermilion",
            meta: "1936年12月4日｜西安",
            paragraphs: [
              "蔣介石親赴西安督師，要求<span class='hl-red'>張學良</span>及<span class='hl-red'>楊虎城</span>繼續圍剿紅軍。"
            ],
            step: 1
          })}
        `;
      }
    },

    {
      num: 10,
      code: "10",
      chapter: "第三章　苦諫與哭諫",
      title: "再三勸諫",
      mood: "mood-dark",
      steps: 2,
      render(elVis, elNar, step) {
        const isTears = step >= 1;
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_05_huaqing_d.webp" alt="華清池五間廳日景" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="rush-left" style="right: 28%; bottom: 4%; height: 68%; z-index: 13;">
              <img src="${isTears ? "assets/zxl_tears.webp" : "assets/zxl_plead.webp"}" alt="張學良哭諫" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 7%; bottom: 4%; height: 68%; z-index: 12;">
              <img src="${isTears ? "assets/cks_angry_full.webp" : "assets/cks_forehead.webp"}" alt="蔣介石" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">10</span>
            <h2 class="jsh-title">再三勸諫</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 96px; width: 710px;",
            cut: "cut-d",
            backing: "backing-slate",
            meta: "1936年12月上旬｜臨潼華清池（蔣介石行轅）",
            paragraphs: [
              "蔣介石下榻西安臨潼<span class='hl-ochre'>華清池</span>指揮剿共。",
              "張學良懇求停止內戰、共同抗日，情緒激動，仍遭拒絕。"
            ],
            step: 0
          })}
          <div class="giant-stamp-card" data-step="1" data-anim="stamp" style="left: 52px; top: 440px;">
            <div class="giant-word-box">哭諫</div>
            <div class="giant-sub-strip">以情相求，仍遭拒絕。</div>
          </div>
        `;
      }
    },

    {
      num: 11,
      code: "11",
      chapter: "第三章　苦諫與哭諫",
      title: "學生請願",
      mood: "mood-dark",
      steps: 2,
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_04_street.webp" alt="西安街道學生請願" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="rush-left" style="left: 3%; bottom: 0; height: 70%; z-index: 11;">
              <img src="assets/crowd_students.webp" alt="西安請願學生" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 7%; bottom: 2%; height: 69%; z-index: 13;">
              <img src="assets/zxl_salute.webp" alt="張學良勸阻學生" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">11</span>
            <h2 class="jsh-title">學生請願</h2>
          </div>
          ${buildCard({
            posStyle: "left: 460px; top: 92px; width: 740px;",
            cut: "cut-b",
            backing: "backing-ochre",
            meta: "1936年12月9日｜西安",
            paragraphs: [
              "一二九運動一周年，西安學生上街請願，要求停止內戰、出兵抗日。",
              "張學良親自出面勸阻學生，並表示將以<span class='hl-ochre'>實際行動</span>回應他們的訴求。"
            ],
            step: 1
          })}
        `;
      }
    },

    {
      num: 12,
      code: "12",
      chapter: "第三章　苦諫與哭諫",
      title: "最後的抉擇",
      mood: "mood-dark",
      steps: 4,
      ccp: {
        year: "1936.12.11",
        title: "中共事前並未參與策劃兵諫",
        body: "史料確認：發動兵諫扣蔣是由張學良與楊虎城二人秘密決策，中共中央事先並不知情。"
      },
      render(elVis, elNar, step) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_03_study.webp" alt="張楊密議書房" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="rush-left" style="right: 26%; bottom: 12%; height: 63%; z-index: 12;">
              <img src="assets/zxl_firm.webp" alt="張學良堅定決策" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 7%; bottom: 12%; height: 62%; z-index: 13;">
              <img src="assets/yhc_serious.webp" alt="楊虎城密議" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">12</span>
            <h2 class="jsh-title">最後的抉擇</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 182px; width: 730px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            meta: "1936年12月11日｜西安",
            paragraphs: [
              "多次勸諫無效，張學良與楊虎城決定採取<span class='hl-red'>非常手段</span>。"
            ],
            step: 0
          })}
          <div class="triptych-escalation">
            <div class="esc-step ${step >= 1 ? "shown" : ""} ${step >= 3 ? "past" : ""}">苦諫</div>
            <div class="esc-arrow ${step >= 2 ? "shown" : ""}">→</div>
            <div class="esc-step ${step >= 2 ? "shown" : ""} ${step >= 3 ? "past" : ""}">哭諫</div>
            <div class="esc-arrow ${step >= 3 ? "shown" : ""}">→</div>
            <div class="esc-step final ${step >= 3 ? "shown" : ""}">兵諫</div>
          </div>
        `;
      }
    },

    // =======================================================================
    // 第四章　西安事變 (13–15)
    // =======================================================================
    {
      num: 13,
      code: "13",
      chapter: "第四章　西安事變",
      title: "兵諫",
      mood: "mood-dark",
      steps: 2,
      ccp: {
        year: "1936.12.12",
        title: "張學良急電延安邀派代表",
        body: "兵諫當日，張學良立即致電中共中央通報扣蔣行動，邀請中共派代表團趕赴西安共商抗日救國大計。"
      },
      render(elVis, elNar, step) {
        const onLishan = step >= 1;
        elVis.innerHTML = onLishan
          ? `
            <div class="full-backdrop-wrap">
              <img class="full-backdrop-img" src="assets/bg_07_lishan.webp" alt="驪山冬夜" />
              <div class="full-backdrop-vignette"></div>
              <div class="diorama-standee" data-anim="rush-left" style="right: 34%; bottom: 11%; height: 52%; z-index: 10;">
                <img src="assets/crowd_ne_run.webp" alt="東北軍搜山" />
              </div>
              <div class="diorama-standee" data-anim="rush-right" style="right: 12%; bottom: 11%; height: 64%; z-index: 12;">
                <img src="assets/cks_barefoot.webp" alt="蔣介石赤腳逃往驪山" />
              </div>
              <div class="diorama-standee" style="right: 6%; bottom: 1%; height: 34%; z-index: 16;">
                <img src="assets/prop_rocks.webp" alt="驪山岩石前景" />
              </div>
            </div>
          `
          : `
            <div class="full-backdrop-wrap">
              <img class="full-backdrop-img" src="assets/bg_06_huaqing_n.webp" alt="華清池五間廳夜景兵諫" />
              <div class="full-backdrop-vignette"></div>
              <div class="diorama-standee" data-anim="rush-left" style="right: 30%; bottom: 7%; height: 55%; z-index: 11;">
                <img src="assets/crowd_ne_run.webp" alt="東北軍突入華清池" />
              </div>
              <div class="diorama-standee" data-anim="rush-right" style="right: 8%; bottom: 6%; height: 64%; z-index: 13;">
                <img src="assets/cks_climb.webp" alt="蔣介石跳窗攀牆逃走" />
              </div>
            </div>
          `;

        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">13</span>
            <h2 class="jsh-title">兵諫</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 96px; width: 700px;",
            cut: "cut-b",
            backing: "backing-vermilion",
            meta: "1936年12月12日｜華清池 → 驪山",
            paragraphs: [
              "<span class='hl-red'>張學良、楊虎城</span>發動兵諫，蔣介石驚醒<span class='hl-ochre'>跳窗攀牆、赤腳逃往驪山</span>，終被尋獲扣留。"
            ],
            step: 0
          })}
          <div class="giant-stamp-card" data-step="1" data-anim="stamp" style="left: 52px; top: 382px;">
            <div class="giant-word-box">西安事變</div>
          </div>
        `;
      }
    },

    {
      num: 14,
      code: "14",
      chapter: "第四章　西安事變",
      title: "八項主張",
      mood: "mood-ochre",
      wings: [
        { style: "right: 4%; top: 6%; width: 22%; height: 82%; background: #dd331e; clip-path: polygon(14% 0%, 100% 3%, 88% 100%, 0% 96%); opacity: 0.9;" }
      ],
      steps: 2,
      render(elVis, elNar, step) {
        elVis.innerHTML = "";
        const focusCore = step >= 1 ? "focus-core" : "";
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">14</span>
            <h2 class="jsh-title">八項主張</h2>
            <span style="font-family:var(--font-ui); font-size:21px; font-weight:800; color:#141311; margin-left:14px;">1936年12月12日｜西安　張、楊通電全國，提出八項主張：</span>
          </div>

          <div class="eight-grid-board ${focusCore}" style="right: 390px;">
            <div class="eight-item is-core"><span class="ei-num">一、</span><span>改組南京政府，容納各黨各派，共同負責救國。</span></div>
            <div class="eight-item is-core"><span class="ei-num">二、</span><span>停止一切內戰。</span></div>
            <div class="eight-item"><span class="ei-num">三、</span><span>立即釋放上海被捕的愛國領袖。</span></div>
            <div class="eight-item"><span class="ei-num">四、</span><span>釋放全國一切政治犯。</span></div>
            <div class="eight-item"><span class="ei-num">五、</span><span>開放民眾愛國運動。</span></div>
            <div class="eight-item"><span class="ei-num">六、</span><span>保障人民集會、結社等政治自由。</span></div>
            <div class="eight-item"><span class="ei-num">七、</span><span>確實遵行孫中山遺囑。</span></div>
            <div class="eight-item is-core"><span class="ei-num">八、</span><span>立即召開救國會議。</span></div>
          </div>

          ${buildPhotoFlat({
            src: "assets/hist_xibei_daily.webp",
            caption: "《西北文化日報》八項主張頭版",
            kind: "doc",
            contain: true,
            posStyle: "right: 48px; top: 158px; width: 315px; height: 470px;",
            rot: 1.4,
            step: 0
          })}

          ${step >= 1 ? `<div class="core-demand-stamp" data-step="1" data-anim="stamp">停止內戰，一致抗日。</div>` : ""}
        `;
      }
    },

    {
      num: 15,
      code: "15",
      chapter: "第四章　西安事變",
      title: "失落的假牙",
      mood: "mood-dark",
      steps: 2,
      render(elVis, elNar, step) {
        const found = step >= 1;
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_02_xian_off.webp" alt="西安扣留期間" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="rush-left" style="right: 31%; bottom: 4%; height: 64%; z-index: 12;">
              <img src="assets/adjutant_food.webp" alt="副官" />
            </div>
            ${found ? `
              <div class="diorama-standee" data-anim="stamp" style="right: 22%; bottom: 26%; height: 15%; z-index: 15;">
                <img src="assets/prop_red_silk.webp" alt="紅絲綢包裹" />
              </div>
              <div class="diorama-standee" data-anim="stamp" style="right: 17%; bottom: 28%; height: 11%; z-index: 16;">
                <img src="assets/prop_dentures.webp" alt="假牙" />
              </div>
            ` : ""}
            <div class="diorama-standee" data-anim="rush-right" style="right: 6%; bottom: 4%; height: 65%; z-index: 14;">
              <img src="${found ? "assets/cks_found_teeth.webp" : "assets/cks_point_mouth.webp"}" alt="蔣介石與假牙逸聞" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">15</span>
            <h2 class="jsh-title">失落的假牙</h2>
          </div>
          <div style="position:absolute; left:52px; top:92px; z-index:28;">
            <span class="anecdote-seal">歷史逸聞・戲劇化演繹</span>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 166px; width: 690px;",
            cut: "cut-c",
            backing: "backing-salmon",
            paragraphs: found
              ? [
                  "原來當晚逃走時<span class='hl-red'>遺失了假牙</span>，無法進食。",
                  "張學良派人<span class='hl-ochre'>尋回假牙</span>，並交還蔣介石。"
                ]
              : [
                  "蔣介石被扣留期間，突然<span class='hl-red'>拒絕進食</span>，眾人不明所以……"
                ],
            step: 0
          })}
        `;
      }
    },

    // =======================================================================
    // 第五章　戰與和 (16–18)
    // =======================================================================
    {
      num: 16,
      code: "16",
      chapter: "第五章　戰與和",
      title: "南京政府的分歧",
      mood: "mood-dark",
      steps: 2,
      jp: {
        year: "1936.12",
        title: "東京密切觀望・企圖坐收漁利",
        body: "日本軍方輿論巴不得南京與西安爆發大規模內戰，以便乘中國內亂擴大侵略。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_08_nanjing.webp" alt="南京國民政府辦公室" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="rush-left" style="left: 8%; bottom: 4%; height: 64%; z-index: 12;">
              <img src="assets/hyq_cmd.webp" alt="何應欽" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 26%; bottom: 4%; height: 63%; z-index: 12;">
              <img src="assets/szw_mediate.webp" alt="宋子文" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 5%; bottom: 4%; height: 65%; z-index: 14;">
              <img src="assets/sml_phone.webp" alt="宋美齡" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">16</span>
            <h2 class="jsh-title">南京政府的分歧</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 86px; width: 620px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            meta: "1936年12月｜南京　【武力討伐】",
            paragraphs: [
              "<span class='hl-red'>何應欽</span>主張以軍事行動討伐張、楊。"
            ],
            step: 0
          })}
          ${buildCard({
            posStyle: "right: 52px; top: 86px; width: 670px;",
            cut: "cut-b",
            backing: "backing-slate",
            meta: "1936年12月｜南京　【和平營救】",
            paragraphs: [
              "<span class='hl-ochre'>宋美齡、宋子文</span>主張透過談判營救蔣介石，避免內戰擴大。"
            ],
            step: 1
          })}
        `;
      }
    },

    {
      num: 17,
      code: "17",
      chapter: "第五章　戰與和",
      title: "中共的抉擇",
      mood: "mood-dark",
      steps: 2,
      ccp: {
        year: "1936.12 中旬",
        title: "確立「和平解決、逼蔣抗日」方針",
        body: "中共中央衡量全民族抗日大局與共產國際意見，認定若殺蔣必引發全面內戰而有利日本，遂派周恩來赴西安調停。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_09_cave.webp" alt="陝北保安窯洞" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="rush-left" style="left: 7%; bottom: 4%; height: 67%; z-index: 12;">
              <img src="assets/mao_explain.webp" alt="毛澤東" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="left: 26%; bottom: 4%; height: 67%; z-index: 13;">
              <img src="assets/zel_coat.webp" alt="周恩來" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">17</span>
            <h2 class="jsh-title">中共的抉擇</h2>
          </div>
          ${buildCard({
            posStyle: "right: 56px; top: 146px; width: 740px;",
            cut: "cut-d",
            backing: "backing-ochre",
            meta: "1936年12月｜陝北保安",
            paragraphs: [
              "中共經過討論，並考慮共產國際的意見，最終主張<span class='hl-ochre'>和平解決</span>西安事變。",
              "避免內戰擴大，促成<span class='hl-line'>全國共同抗日</span>。"
            ],
            step: 1
          })}
        `;
      }
    },

    {
      num: 18,
      code: "18",
      chapter: "第五章　戰與和",
      title: "各方代表抵達西安",
      mood: "mood-slate",
      steps: 3,
      render(elVis, elNar, step) {
        elVis.innerHTML = renderGISMapSVG({
          viewBox: "490 250 380 280",
          ccp: ["shaanxi"],
          focus: ["henan", "jiangsu"],
          labels: ["shaanxi", "shanxi", "henan", "hubei", "gansu"],
          pins: [
            { lon: 108.94, lat: 34.26, label: "西安談判會場", pulse: true, dy: -16 }
          ]
        });

        const reps = [
          { date: "1936年12月17日", img: "assets/zel_coat.webp", name: "周恩來", desc: "<span class='hl-red'>周恩來</span>抵達西安，代表中共參與談判。", left: 70, step: 0 },
          { date: "1936年12月20日", img: "assets/szw_cane.webp", name: "宋子文", desc: "<span class='hl-line'>宋子文</span>抵達西安，展開和平營救工作。", left: 575, step: 1 },
          { date: "1936年12月22日", img: "assets/sml_stride.webp", name: "宋美齡", desc: "<span class='hl-ochre'>宋美齡</span>抵達西安，參與斡旋及談判。", left: 1080, step: 2 }
        ];

        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">18</span>
            <h2 class="jsh-title" style="color:#141311;">各方代表抵達西安</h2>
          </div>
          ${reps.map((r, i) => `
            <div data-step="${r.step}" data-anim="rush-left" style="position:absolute; left:${r.left}px; bottom:24px; width:450px; z-index:${24+i}; display:flex; flex-direction:column; align-items:center;">
              <div style="background:var(--ivory); border:2px solid var(--ink); padding:14px 18px; box-shadow:8px 8px 0 var(--shadow-hard); margin-bottom:-18px; z-index:30; width:100%;">
                <div style="font-family:var(--font-ui); font-size:15px; font-weight:800; color:var(--vermilion); margin-bottom:4px;">${r.date}</div>
                <p style="font-size:24px; font-weight:700; line-height:1.4; color:var(--ink);">${r.desc}</p>
              </div>
              <img src="${r.img}" alt="${r.name}" style="height:415px; width:auto; object-fit:contain; filter:drop-shadow(0 14px 18px rgba(0,0,0,0.48));" />
            </div>
          `).join("")}
        `;
      }
    },

    // =======================================================================
    // 第六章　和平解決 (19–23)
    // =======================================================================
    {
      num: 19,
      code: "19",
      chapter: "第六章　和平解決",
      title: "西安談判",
      mood: "mood-dark",
      steps: 2,
      ccp: {
        year: "1936.12.24",
        title: "周恩來與蔣介石會晤",
        body: "12月24日晚周恩來面見蔣介石，蔣以人格擔保作出口頭承諾：停止剿共、聯紅抗日，不簽書面字據。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_10_parlor.webp" alt="西安談判會客室" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 34%; bottom: 15%; height: 57%; z-index: 11;">
              <img src="assets/zxl_firm.webp" alt="張學良" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 19%; bottom: 15%; height: 58%; z-index: 12;">
              <img src="assets/zel_forward.webp" alt="周恩來" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 5%; bottom: 15%; height: 58%; z-index: 12;">
              <img src="assets/sml_stride.webp" alt="宋美齡" />
            </div>
            <div class="diorama-standee" style="right: 4%; bottom: 3%; height: 29%; z-index: 15;">
              <img src="assets/prop_long_tbl.webp" alt="談判長桌" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">19</span>
            <h2 class="jsh-title">西安談判</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 136px; width: 650px;",
            cut: "cut-a",
            backing: "backing-ochre",
            meta: "1936年12月下旬｜西安",
            paragraphs: [
              "經過各方斡旋，蔣介石最終作出<span class='hl-ochre'>口頭承諾</span>，同意<span class='hl-red'>停止剿共</span>，推動<span class='hl-line'>聯共抗日</span>。"
            ],
            step: 1
          })}
        `;
      }
    },

    {
      num: 20,
      code: "20",
      chapter: "第六章　和平解決",
      title: "蔣介石獲釋",
      mood: "mood-vermilion",
      wings: [
        { style: "left: 5%; top: 9%; width: 46%; height: 78%; background: #f2efe3; clip-path: polygon(1% 3%, 99% 0%, 96% 98%, 3% 95%);" },
        { style: "right: 8%; bottom: 8%; width: 15%; height: 42%; background: #ebb931; clip-path: polygon(10% 0%, 100% 5%, 88% 100%, 0% 94%);" }
      ],
      steps: 2,
      render(elVis, elNar) {
        elVis.innerHTML = "";
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">20</span>
            <h2 class="jsh-title">蔣介石獲釋</h2>
          </div>
          ${buildPhotoFlat({
            src: "assets/hist_xian_trio.webp",
            caption: "西安事變和平落幕",
            kind: "photo",
            posStyle: "left: 78px; top: 180px; width: 620px; height: 410px;",
            rot: -1.4,
            medallion: { big: "12.25", sub: "1936 獲釋", cls: "ochre" },
            step: 0
          })}
          ${buildCard({
            posStyle: "right: 68px; top: 150px; width: 690px;",
            cut: "cut-d",
            backing: "backing-ochre",
            meta: "1936年12月25日｜西安",
            paragraphs: [
              "蔣介石獲釋，<span class='hl-red'>張學良親自陪同</span>離開西安。"
            ],
            step: 0
          })}
          <div class="giant-stamp-card" data-step="1" data-anim="stamp" style="right: 96px; bottom: 86px;">
            <div class="giant-word-box ochre">和平解決</div>
          </div>
        `;
      }
    },

    // ---- SLIDE 21 ONWARD: 100% REAL HISTORICAL PHOTOS & GRAPHICS ----
    {
      num: 21,
      code: "21",
      chapter: "第六章　和平解決",
      title: "返回南京",
      mood: "mood-dark",
      steps: 2,
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap" data-zoom-src="assets/hist_return_nanjing.webp" data-zoom-cap="1936年12月26日・蔣介石返抵南京機場歷史原照" data-zoom-kind="photo" style="cursor:zoom-in;">
            <img class="full-backdrop-img bw-archival" src="assets/hist_return_nanjing.webp" alt="蔣介石返抵南京歷史原照" />
            <div class="full-backdrop-vignette"></div>
            ${histBadgeHTML("photo", "pos-tl")}
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">21</span>
            <h2 class="jsh-title">返回南京</h2>
          </div>
          ${buildCard({
            posStyle: "right: 58px; top: 138px; width: 700px;",
            cut: "cut-b",
            backing: "backing-ochre",
            meta: "1936年12月26日｜南京",
            paragraphs: [
              "蔣介石與張學良抵達南京。",
              "西安事變告一段落，<span class='hl-red'>張學良的命運卻從此改變</span>。"
            ],
            step: 1
          })}
        `;
      }
    },

    {
      num: 22,
      code: "22",
      chapter: "第六章　和平解決",
      title: "命運逆轉",
      mood: "mood-dark",
      steps: 2,
      hasTimelapse: true,
      render(elVis, elNar, step) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_12_court.webp" alt="南京軍事審判背景" />
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">22</span>
            <h2 class="jsh-title">命運逆轉</h2>
          </div>

          ${buildCard({
            posStyle: "left: 52px; top: 184px; width: 690px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            meta: "1936年12月31日｜南京",
            paragraphs: [
              "張學良被軍事法庭判處<span class='hl-ochre'>十年有期徒刑</span>。",
              "其後雖獲特赦，卻遭<span class='hl-red'>長期軟禁</span>。"
            ],
            step: 0
          })}

          ${buildPhotoFlat({
            src: step >= 1 ? "assets/hist_zxl_house_arrest.webp" : "assets/hist_pardon_doc.webp",
            caption: step >= 1 ? "軟禁歲月中的張學良與趙一荻" : "特赦並交軍事委員會嚴加管束史料",
            kind: step >= 1 ? "photo" : "doc",
            posStyle: "right: 76px; top: 96px; width: 490px; height: 420px;",
            rot: 1.4,
            step: 0
          })}

          <div class="timelapse-hero" data-step="1" data-anim="stamp">
            <div class="tl-years-row">1936年 → <span id="tl-counter-val">1990</span>年</div>
            <div class="tl-caption">張學良逐步恢復人身自由。</div>
          </div>
        `;
      }
    },

    {
      num: 23,
      code: "23",
      chapter: "第六章　和平解決",
      title: "楊虎城的結局",
      mood: "mood-slate",
      wings: [
        { style: "left: 4%; top: 12%; width: 44%; height: 74%; background: #f2efe3; clip-path: polygon(1% 2%, 98% 0%, 100% 97%, 0% 99%); opacity: 0.25;" }
      ],
      steps: 2,
      render(elVis, elNar) {
        elVis.innerHTML = "";
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">23</span>
            <h2 class="jsh-title" style="color:#141311;">楊虎城的結局</h2>
          </div>

          ${buildPhotoFlat({
            src: "assets/hist_yhc_portrait.webp",
            caption: "楊虎城將軍遺像",
            kind: "photo",
            posStyle: "right: 430px; top: 132px; width: 340px; height: 455px;",
            rot: -1.5,
            step: 0
          })}

          ${buildPhotoFlat({
            src: "assets/hist_yhc_family.webp",
            caption: "楊虎城與家人合影",
            kind: "photo",
            posStyle: "right: 68px; top: 235px; width: 335px; height: 455px;",
            rot: 1.8,
            step: 0
          })}

          ${buildCard({
            posStyle: "left: 52px; top: 245px; width: 690px;",
            cut: "cut-c",
            backing: "backing-vermilion",
            paragraphs: [
              "1937年，楊虎城出國，其後回國並遭扣押。",
              "<span class='hl-red'>1949年9月6日</span>，楊虎城於重慶遇害。"
            ],
            step: 1
          })}
        `;
      }
    },

    // =======================================================================
    // 第七章　從內戰走向抗戰 (24–27 ★ 學習核心重點精雕！)
    // =======================================================================
    {
      num: 24,
      code: "24",
      chapter: "第七章　從內戰走向抗戰",
      title: "七七事變",
      mood: "mood-dark",
      steps: 2,
      jp: {
        year: "1937.07.07",
        title: "藉口士兵失蹤・炮轟宛平城",
        body: "駐豐台日軍於盧溝橋附近夜間演習，藉口一名士兵失蹤要求入宛平城搜查遭拒，隨即開炮猛轟，中國第29軍奮起還擊。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap" data-zoom-src="assets/hist_77_lugouqiao.webp" data-zoom-cap="1937年7月7日・北平盧溝橋中國守軍奮起抗擊日軍" data-zoom-kind="photo" style="cursor:zoom-in;">
            <img class="full-backdrop-img bw-archival" src="assets/hist_77_lugouqiao.webp" alt="盧溝橋事變中國守軍抗戰歷史原照" />
            <div class="full-backdrop-vignette"></div>
            ${histBadgeHTML("photo", "pos-tl")}
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">24</span>
            <h2 class="jsh-title">七七事變</h2>
          </div>

          <div class="framed-photo-flat" data-step="0" style="right: 56px; top: 88px; width: 450px; height: 295px; cursor:default; transform:rotate(1.2deg);">
            <div class="framed-photo-inner">
              ${renderGISMapSVG({
                viewBox: "620 220 310 240",
                occ: ["heilongjiang", "jilin", "liaoning", "jehol"],
                focus: ["hebei", "chahaer", "shanxi"],
                showGW: true,
                pins: [{ lon: 116.22, lat: 39.85, label: "北平・盧溝橋", pulse: true, dy: -16 }]
              })}
            </div>
            <div class="framed-photo-cap"><span>1937.7.7 全面抗戰爆發點</span></div>
          </div>

          ${buildCard({
            posStyle: "right: 56px; top: 416px; width: 700px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            meta: "1937年7月7日｜北平盧溝橋",
            paragraphs: [
              "日軍挑起事端，中國<span class='hl-ochre'>全面抗戰</span>由此展開。"
            ],
            step: 1
          })}
        `;
      }
    },

    {
      num: 25,
      code: "25",
      chapter: "第七章　從內戰走向抗戰",
      title: "廬山談話",
      mood: "mood-vermilion",
      wings: [
        { style: "left: 4%; top: 9%; width: 43%; height: 80%; background: #f2efe3; clip-path: polygon(1% 2%, 98% 0%, 100% 97%, 0% 99%);" }
      ],
      steps: 4,
      render(elVis, elNar, step) {
        elVis.innerHTML = "";
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">25</span>
            <h2 class="jsh-title">廬山談話</h2>
          </div>

          ${buildPhotoFlat({
            src: "assets/hist_lushan_speech.webp",
            caption: "1937年7月17日・蔣介石於江西廬山發表抗戰演說",
            kind: "photo",
            posStyle: "left: 62px; top: 168px; width: 670px; height: 545px;",
            rot: -1.1,
            medallion: { big: "7.17", sub: "1937 廬山" },
            step: 0
          })}

          ${buildCard({
            posStyle: "right: 58px; top: 92px; width: 760px;",
            cut: "cut-b",
            backing: "backing-ochre",
            meta: "1937年7月17日｜江西廬山",
            paragraphs: [
              "蔣介石表明<span class='hl-red'>守土抗戰</span>的決心。"
            ],
            step: 0
          })}

          <div class="lushan-quote-stage" style="top: 298px;">
            <div class="lushan-clause ${step >= 1 ? "visible" : ""}">「地無分南北，</div>
            <div class="lushan-clause ${step >= 2 ? "visible" : ""}">　年無分老幼，</div>
            <div class="lushan-clause ${step >= 3 ? "visible" : ""}">　無論何人，皆有<span class="hl-ochre">守土抗戰</span>之責任。」</div>
          </div>
        `;
      }
    },

    {
      num: 26,
      code: "26",
      chapter: "第七章　從內戰走向抗戰",
      title: "八路軍與新四軍",
      mood: "mood-ivory",
      wings: [
        { style: "right: 0; top: 0; width: 50%; height: 100%; background: #344654; clip-path: polygon(6% 0%, 100% 0%, 100% 100%, 0% 100%);" }
      ],
      steps: 2,
      render(elVis, elNar) {
        elVis.innerHTML = "";
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">26</span>
            <h2 class="jsh-title">紅軍改編：八路軍與新四軍</h2>
          </div>

          <div style="position:absolute; left:52px; top:160px; width:720px; z-index:24; display:flex; flex-direction:column; gap:18px;" data-step="0" data-anim="rush-left">
            <div class="french-newspaper-sheet" style="padding:18px 22px;">
              <div class="np-masthead">
                <span class="np-paper-name">L'ARMÉE DE LA HUITIÈME ROUTE</span>
                <span class="np-date-stamp">1937年8月</span>
              </div>
              <p class="card-body-p" style="font-size:28px;">紅軍主力改編為<span class='hl-ochre'>國民革命軍第八路軍</span>，由<span class='hl-red'>朱德</span>擔任總指揮。</p>
            </div>
            ${buildPhotoFlat({
              src: "assets/hist_8th_soldiers.webp",
              caption: "國民革命軍第八路軍戰士（朱德總指揮）",
              kind: "photo",
              posStyle: "position:relative; width:100%; height:310px;",
              rot: -0.8,
              step: 0
            })}
          </div>

          <div style="position:absolute; right:52px; top:160px; width:720px; z-index:24; display:flex; flex-direction:column; gap:18px;" data-step="1" data-anim="rush-right">
            <div class="french-newspaper-sheet" style="padding:18px 22px;">
              <div class="np-masthead">
                <span class="np-paper-name">LA NOUVELLE QUATRIÈME ARMÉE</span>
                <span class="np-date-stamp">1937年10月</span>
              </div>
              <p class="card-body-p" style="font-size:28px;">南方紅軍游擊隊改編為<span class='hl-ochre'>國民革命軍新編第四軍</span>，由<span class='hl-red'>葉挺</span>擔任軍長。</p>
            </div>
            ${buildPhotoFlat({
              src: "assets/hist_new4th_yeting.webp",
              caption: "新四軍軍長葉挺（右一）與將領合影",
              kind: "photo",
              posStyle: "position:relative; width:100%; height:310px;",
              rot: 0.9,
              step: 1
            })}
          </div>
        `;
      }
    },

    {
      num: 27,
      code: "27",
      chapter: "第七章　從內戰走向抗戰",
      title: "第二次國共合作",
      mood: "mood-ochre",
      steps: 3,
      render(elVis, elNar, step) {
        const isClimax = step >= 2;
        elVis.innerHTML = isClimax
          ? `
            <div class="full-backdrop-wrap" data-zoom-src="assets/hist_united_flags.webp" data-zoom-cap="延安大禮堂並排懸掛中共黨旗與青天白日滿地紅國旗" data-zoom-kind="photo" style="cursor:zoom-in;">
              <img class="full-backdrop-img bw-archival" src="assets/hist_united_flags.webp" style="filter:grayscale(100%) contrast(1.14) brightness(0.66);" alt="國共兩旗並懸歷史原照" />
              <div class="full-backdrop-vignette"></div>
              ${histBadgeHTML("photo", "pos-tl")}
            </div>
          `
          : "";

        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num" style="${isClimax ? "color:#efb92e;" : ""}">27</span>
            <h2 class="jsh-title" style="${isClimax ? "color:#f5f1e6; text-shadow:0 4px 20px rgba(0,0,0,0.9);" : ""}">第二次國共合作</h2>
          </div>

          <div class="dual-coop-grid" style="${isClimax ? "top: 158px;" : "top: 162px;"}">
            <article class="french-newspaper-sheet" data-step="0" data-anim="spin-paper" style="transform:rotate(-1.2deg);">
              <div class="np-masthead">
                <span class="np-paper-name">號外 · 中央社電</span>
                <span class="np-date-stamp">1937年9月22日</span>
              </div>
              <p class="card-body-p" style="font-size:30px;">中共<span class='hl-red'>《共赴國難宣言》</span>公開發表。</p>
              ${!isClimax ? `
                <div data-zoom-src="assets/hist_manifesto_doc.webp" data-zoom-cap="1937年9月・《中國共產黨為公佈國共合作宣言》印刷原件" data-zoom-kind="doc" style="margin-top:16px; height:270px; border:1.5px solid #141311; overflow:hidden; position:relative; cursor:zoom-in;">
                  <img src="assets/hist_manifesto_doc.webp" alt="共赴國難宣言原件" style="width:100%; height:100%; object-fit:cover;" />
                  ${histBadgeHTML("doc")}
                </div>
              ` : ""}
            </article>

            <article class="french-newspaper-sheet" data-step="1" data-anim="spin-paper" style="transform:rotate(1.1deg);">
              <div class="np-masthead">
                <span class="np-paper-name">號外 · 廬山聲明</span>
                <span class="np-date-stamp">1937年9月23日</span>
              </div>
              <p class="card-body-p" style="font-size:30px;">蔣介石發表談話，<span class='hl-ochre'>承認中共的合法地位</span>。</p>
              ${!isClimax ? `
                <div data-zoom-src="assets/hist_mao_manifesto.webp" data-zoom-cap="延安起草抗日合作宣言歷史原照" data-zoom-kind="photo" style="margin-top:16px; height:270px; border:1.5px solid #141311; overflow:hidden; position:relative; cursor:zoom-in;">
                  <img src="assets/hist_mao_manifesto.webp" alt="延安起草宣言歷史原照" style="width:100%; height:100%; object-fit:cover;" />
                  ${histBadgeHTML("photo")}
                </div>
              ` : ""}
            </article>
          </div>

          ${isClimax ? `
            <div class="giant-stamp-card" data-step="2" data-anim="stamp" style="left: 50%; bottom: 68px; transform: translateX(-50%); align-items:center;">
              <div class="giant-word-box" style="font-size:96px; padding:18px 52px;">國共第二次合作</div>
            </div>
          ` : ""}
        `;
      }
    },

    // =======================================================================
    // 第八章　歷史意義 (28–29)
    // =======================================================================
    {
      num: 28,
      code: "28",
      chapter: "第八章　歷史意義",
      title: "結束對峙",
      mood: "mood-dark",
      steps: 2,
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap" data-zoom-src="assets/hist_peace_wall.webp" data-zoom-cap="「停止內戰・團結禦侮・和平統一」歷史原照" data-zoom-kind="photo" style="cursor:zoom-in;">
            <img class="full-backdrop-img bw-archival" src="assets/hist_peace_wall.webp" alt="停止內戰團結禦侮城門標語歷史原照" />
            <div class="full-backdrop-vignette"></div>
            ${histBadgeHTML("photo", "pos-tl")}
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">28</span>
            <h2 class="jsh-title">結束對峙</h2>
          </div>

          <article class="french-newspaper-sheet" data-step="1" data-anim="spin-paper" style="position:absolute; left:52px; top:128px; width:790px; z-index:25;">
            <div class="np-masthead">
              <span class="np-paper-name">歷史意義 · 第壹章</span>
              <span class="np-date-stamp">1936 — 1937</span>
            </div>
            <p class="card-body-p"><span class='hl-red'>西安事變的和平解決</span>，促使國共兩黨由<span class='hl-line'>武裝對立</span>走向<span class='hl-ochre'>合作</span>。</p>
            <div style="margin-top:20px; display:flex; align-items:center; gap:18px; font-family:var(--font-ui); font-size:22px; font-weight:900;">
              <span style="background:#2b2826; color:#f5f1e6; padding:8px 18px;">十年內戰對立（1927–1936）</span>
              <span style="color:#dd331e; font-size:32px;">➔</span>
              <span style="background:#dd331e; color:#f5f1e6; padding:8px 18px;">走向國共合作</span>
            </div>
          </article>
        `;
      }
    },

    {
      num: 29,
      code: "29",
      chapter: "第八章　歷史意義",
      title: "一致抗日",
      mood: "mood-vermilion",
      wings: [
        { style: "right: 5%; top: 9%; width: 46%; height: 78%; background: #f2efe3; clip-path: polygon(2% 1%, 99% 0%, 100% 97%, 0% 99%);" },
        { style: "left: 42%; bottom: 8%; width: 15%; height: 42%; background: #ebb931; clip-path: polygon(10% 0%, 100% 5%, 88% 100%, 0% 94%);" }
      ],
      steps: 2,
      render(elVis, elNar) {
        elVis.innerHTML = "";
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">29</span>
            <h2 class="jsh-title">一致抗日</h2>
          </div>

          ${buildPhotoFlat({
            src: "assets/hist_wuhan_rally.webp",
            caption: "全民族團結一致抗日歷史原照",
            kind: "photo",
            posStyle: "right: 76px; top: 142px; width: 650px; height: 495px;",
            rot: 1.2,
            medallion: { big: "1937", sub: "全民族抗戰", cls: "ochre" },
            step: 0
          })}

          <article class="french-newspaper-sheet" data-step="1" data-anim="spin-paper" style="position:absolute; left:52px; top:226px; width:780px; z-index:25;">
            <div class="np-masthead">
              <span class="np-paper-name">全民族抗戰序幕</span>
              <span class="np-date-stamp">1937 · 終章</span>
            </div>
            <p class="card-body-p"><span class='hl-red'>國共再度合作</span>，建立<span class='hl-ochre'>抗日民族統一戰線</span>，為中國<span class='hl-line'>抗戰勝利奠定基礎</span>。</p>
          </article>
        `;
      }
    }
  ];

  // =========================================================================
  // DOM REFERENCES & CONTROLLER STATE
  // =========================================================================
  const stageEl = document.getElementById("stage");
  const topbarChapter = document.getElementById("topbar-chapter");
  const topbarSlide = document.getElementById("topbar-slide");
  const btnCtxJp = document.getElementById("btn-ctx-jp");
  const btnCtxCcp = document.getElementById("btn-ctx-ccp");
  const ctxDrawer = document.getElementById("context-drawer");
  const ctxBacking = document.getElementById("ctx-card-backing");
  const ctxTag = document.getElementById("ctx-tag");
  const ctxYear = document.getElementById("ctx-year");
  const ctxTitle = document.getElementById("ctx-title");
  const ctxBody = document.getElementById("ctx-body");
  const ctxClose = document.getElementById("ctx-close");

  const sceneryLayer = document.getElementById("scenery-layer");
  const visualStage = document.getElementById("visual-stage");
  const narrativeStage = document.getElementById("narrative-stage");

  const jumpPopover = document.getElementById("jump-popover");
  const jumpGrid = document.getElementById("jump-chapters-grid");
  const btnJumpToggle = document.getElementById("btn-jump-toggle");
  const sitNum = document.getElementById("sit-num");

  const timelineTrackWrap = document.getElementById("timeline-track-wrap");
  const timelineRailFill = document.getElementById("timeline-rail-fill");
  const timelineNodesEl = document.getElementById("timeline-nodes");

  const stepDotsEl = document.getElementById("step-dots");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const nextLabel = document.getElementById("next-label");

  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");
  const lightboxBadge = document.getElementById("lightbox-badge");
  const lightboxClose = document.getElementById("lightbox-close");

  let curIdx = 0;
  let curStep = 0;
  let openCtxKind = null;
  let tlTimer = null;
  let hoverCloseTimer = null;

  // 1. Responsive 16:9 Stage Fit
  function fitStage() {
    const vv = window.visualViewport;
    const vw = Math.max(280, vv ? vv.width : window.innerWidth);
    const vh = Math.max(180, vv ? vv.height : window.innerHeight);
    const s = Math.min(vw / 1600, vh / 900);
    stageEl.style.transform = `translate(-50%, -50%) scale(${s})`;
  }
  window.addEventListener("resize", fitStage);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", fitStage);
  fitStage();

  // 2. Build Bottom Timeline Milestones & Hover/Click 01–30 Micro-Jump Popover
  MILESTONES.forEach((ms) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tl-ms-btn" + (ms.pivotal77 ? " pivotal-77" : "");
    btn.innerHTML = `<span class="ms-dot"></span><span class="ms-yr">${ms.label}</span>`;
    btn.addEventListener("click", () => {
      closeJumpPopover();
      goToSlide(ms.slide, 0);
    });
    timelineNodesEl.appendChild(btn);
  });

  CHAPTERS.forEach((ch) => {
    const col = document.createElement("div");
    col.className = "jump-chap-col";
    col.innerHTML = `<div class="jump-chap-label">${ch.short}</div>`;
    SLIDES.filter((s) => s.chapter === ch.title).forEach((s) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "jump-slide-btn";
      b.dataset.slideIdx = String(s.num);
      b.textContent = `${s.code}｜${s.title}`;
      b.addEventListener("click", () => {
        closeJumpPopover();
        goToSlide(s.num, 0);
      });
      col.appendChild(b);
    });
    jumpGrid.appendChild(col);
  });

  function openJumpPopover() {
    if (hoverCloseTimer) { clearTimeout(hoverCloseTimer); hoverCloseTimer = null; }
    jumpPopover.classList.add("open");
    btnJumpToggle.classList.add("active");
  }

  function scheduleCloseJumpPopover() {
    if (hoverCloseTimer) clearTimeout(hoverCloseTimer);
    hoverCloseTimer = setTimeout(() => {
      closeJumpPopover();
    }, 220);
  }

  function closeJumpPopover() {
    if (hoverCloseTimer) { clearTimeout(hoverCloseTimer); hoverCloseTimer = null; }
    jumpPopover.classList.remove("open");
    btnJumpToggle.classList.remove("active");
  }

  // Hover on timeline track, slide counter button, OR popover keeps micro-jump grid smoothly open; moving away hides it!
  timelineTrackWrap.addEventListener("mouseenter", openJumpPopover);
  timelineTrackWrap.addEventListener("mouseleave", scheduleCloseJumpPopover);
  btnJumpToggle.addEventListener("mouseenter", openJumpPopover);
  btnJumpToggle.addEventListener("mouseleave", scheduleCloseJumpPopover);
  jumpPopover.addEventListener("mouseenter", () => {
    if (hoverCloseTimer) { clearTimeout(hoverCloseTimer); hoverCloseTimer = null; }
  });
  jumpPopover.addEventListener("mouseleave", scheduleCloseJumpPopover);

  btnJumpToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    jumpPopover.classList.contains("open") ? closeJumpPopover() : openJumpPopover();
  });

  // 3. Context Emblem Drawer (日本侵華 / 中共動向)
  function closeContextDrawer() {
    openCtxKind = null;
    ctxDrawer.classList.remove("open");
    btnCtxJp.setAttribute("aria-expanded", "false");
    btnCtxCcp.setAttribute("aria-expanded", "false");
  }

  function toggleContextDrawer(kind) {
    const slide = SLIDES[curIdx];
    const data = kind === "jp" ? slide.jp : slide.ccp;
    if (!data) return;
    if (openCtxKind === kind) {
      closeContextDrawer();
      return;
    }
    openCtxKind = kind;
    ctxTag.textContent = kind === "jp" ? "日本侵華動向" : "中共同期動向";
    ctxBacking.className = "ctx-card-backing " + (kind === "jp" ? "is-jp" : "is-ccp");
    ctxYear.textContent = data.year || "";
    ctxTitle.textContent = data.title || "";
    ctxBody.textContent = data.body || "";
    btnCtxJp.setAttribute("aria-expanded", String(kind === "jp"));
    btnCtxCcp.setAttribute("aria-expanded", String(kind === "ccp"));
    ctxDrawer.classList.add("open");
  }

  btnCtxJp.addEventListener("click", (e) => { e.stopPropagation(); toggleContextDrawer("jp"); });
  btnCtxCcp.addEventListener("click", (e) => { e.stopPropagation(); toggleContextDrawer("ccp"); });
  ctxClose.addEventListener("click", closeContextDrawer);

  // 4. High-Res Historical Photo Lightbox
  function openLightbox(src, cap, kind) {
    lightboxImg.src = src;
    lightboxImg.alt = cap || "";
    lightboxCap.textContent = cap || "";
    lightboxBadge.innerHTML = histBadgeHTML(kind || "photo");
    const badgeEl = lightboxBadge.querySelector(".hist-photo-badge");
    if (badgeEl) badgeEl.style.position = "static";
    lightbox.classList.add("open");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
  }
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

  // Delegate zoom clicks on any [data-zoom-src]
  stageEl.addEventListener("click", (e) => {
    const zEl = e.target.closest("[data-zoom-src]");
    if (zEl) {
      e.stopPropagation();
      openLightbox(zEl.dataset.zoomSrc, zEl.dataset.zoomCap, zEl.dataset.zoomKind);
      return;
    }
    if (!ctxDrawer.contains(e.target) && e.target !== btnCtxJp && e.target !== btnCtxCcp) {
      closeContextDrawer();
    }
    if (!jumpPopover.contains(e.target) && !timelineTrackWrap.contains(e.target) && !btnJumpToggle.contains(e.target)) {
      closeJumpPopover();
    }
  });

  // 5. Render Slide & Intra-Slide Beat Choreography
  function renderCurrent(animateScene = true) {
    if (tlTimer) { clearInterval(tlTimer); tlTimer = null; }
    const slide = SLIDES[curIdx];

    // Stage mood class (Slide 27 step 2 switches smoothly to mood-dark over full-bleed archival flags photo!)
    const activeMood = (slide.num === 27 && curStep >= 2) ? "mood-dark" : (slide.mood || "mood-dark");
    stageEl.className = `stage-16x9 ${activeMood}`;

    // Topbar text
    topbarChapter.textContent = slide.chapter;
    topbarSlide.textContent = slide.num === 0 ? slide.title : `${slide.code}｜${slide.title}`;

    // Context Emblem visibility
    closeContextDrawer();
    btnCtxJp.hidden = !slide.jp;
    btnCtxCcp.hidden = !slide.ccp;

    // Cut-paper geometric wings (Juice 2)
    sceneryLayer.innerHTML = (slide.wings || [])
      .map((w) => `<div class="paper-wing" style="${w.style}"></div>`)
      .join("");

    // Render slide visual & narrative HTML
    slide.render(visualStage, narrativeStage, curStep);

    // Bind prologue start button if Slide 0
    const startBtn = document.getElementById("btn-prologue-start");
    if (startBtn) startBtn.addEventListener("click", () => goToSlide(1, 0));

    // Reveal step-gated elements ([data-step]) with varied choreography
    const allStepEls = stageEl.querySelectorAll("[data-step]");
    allStepEls.forEach((el) => {
      const req = Number(el.dataset.step || 0);
      const visible = curStep >= req;
      el.style.display = visible ? "" : "none";
      if (visible && (animateScene || req === curStep)) {
        const animType = el.dataset.anim || "";
        if (animType === "stamp") {
          gsap.fromTo(
            el,
            { opacity: 0, scale: 1.38, rotate: -4 },
            { opacity: 1, scale: 1, rotate: 0, duration: 0.45, ease: "back.out(1.7)" }
          );
        } else if (animType === "spin-paper") {
          gsap.fromTo(
            el,
            { opacity: 0, scale: 0.35, rotate: -14, y: 40 },
            { opacity: 1, scale: 1, rotate: 0, y: 0, duration: 0.72, ease: "power3.out" }
          );
        } else if (animType === "rush-left") {
          gsap.fromTo(
            el,
            { opacity: 0, x: -75 },
            { opacity: 1, x: 0, duration: 0.55, ease: "power3.out" }
          );
        } else if (animType === "rush-right") {
          gsap.fromTo(
            el,
            { opacity: 0, x: 75 },
            { opacity: 1, x: 0, duration: 0.55, ease: "power3.out" }
          );
        } else {
          gsap.fromTo(
            el,
            { opacity: 0, y: 22, rotate: -0.8 },
            { opacity: 1, y: 0, rotate: 0, duration: 0.52, ease: "power3.out" }
          );
        }
      }
    });

    // Cinema backdrop slow settle (Juice 1)
    const bdImg = visualStage.querySelector(".full-backdrop-img");
    if (bdImg) {
      if (animateScene) {
        requestAnimationFrame(() => bdImg.classList.add("settled"));
      } else {
        bdImg.classList.add("settled");
      }
    }

    // Standee entrance on new slide
    if (animateScene) {
      const standees = visualStage.querySelectorAll(".diorama-standee");
      standees.forEach((st, idx) => {
        gsap.fromTo(
          st,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.58, delay: 0.06 * idx, ease: "power2.out" }
        );
      });
      const wings = sceneryLayer.querySelectorAll(".paper-wing");
      wings.forEach((w, idx) => {
        gsap.fromTo(
          w,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.65, delay: 0.05 * idx, ease: "power2.out" }
        );
      });
      const jsh = narrativeStage.querySelector(".juice-slide-header");
      if (jsh) {
        gsap.fromTo(jsh, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" });
      }
    }

    // Slide 20 Paper Plane gentle flight animation
    const plane = document.getElementById("v5-plane");
    if (plane && animateScene) {
      const proxy = { t: 0 };
      gsap.to(proxy, {
        t: 0.72,
        duration: 1.5,
        ease: "power2.out",
        onUpdate() {
          const t = proxy.t;
          const x = (1 - t) * (1 - t) * 190 + 2 * (1 - t) * t * 680 + t * t * 1290;
          const y = (1 - t) * (1 - t) * 540 + 2 * (1 - t) * t * 230 + t * t * 420;
          const dx = 2 * (1 - t) * (680 - 190) + 2 * t * (1290 - 680);
          const dy = 2 * (1 - t) * (230 - 540) + 2 * t * (420 - 230);
          const deg = Math.atan2(dy, dx) * (180 / Math.PI);
          plane.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
        }
      });
    }

    // Slide 22 Time-lapse counter (1936 -> 1990)
    if (slide.hasTimelapse && curStep >= 1) {
      const counterEl = document.getElementById("tl-counter-val");
      if (counterEl) {
        let yr = 1936;
        counterEl.textContent = "1936";
        tlTimer = setInterval(() => {
          yr += 2;
          if (yr >= 1990) {
            yr = 1990;
            clearInterval(tlTimer);
            tlTimer = null;
          }
          counterEl.textContent = String(yr);
        }, 42);
      }
    }

    // Update Bottom Timeline & Quick Jump State
    sitNum.textContent = slide.num === 0 ? "序幕" : `${slide.code} / 29`;
    const pct = slide.num === 0 ? 0 : ((slide.num - 1) / 28) * 100;
    timelineRailFill.style.width = `${pct}%`;

    const msBtns = timelineNodesEl.querySelectorAll(".tl-ms-btn");
    msBtns.forEach((b, i) => {
      const ms = MILESTONES[i];
      const isCurrent = slide.num >= ms.slide && slide.num <= ms.endSlide;
      const isPassed = slide.num > ms.endSlide;
      b.classList.toggle("current", isCurrent);
      b.classList.toggle("passed", isPassed);
    });

    jumpGrid.querySelectorAll(".jump-slide-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.slideIdx) === curIdx);
    });

    // Step dots for current slide
    stepDotsEl.innerHTML = "";
    if (slide.steps > 1) {
      for (let s = 0; s < slide.steps; s++) {
        const d = document.createElement("button");
        d.type = "button";
        d.className = "step-dot" + (s <= curStep ? " filled" : "");
        d.setAttribute("aria-label", `第 ${s + 1} 拍`);
        d.addEventListener("click", () => {
          curStep = s;
          renderCurrent(false);
        });
        stepDotsEl.appendChild(d);
      }
    }

    btnPrev.disabled = curIdx === 0 && curStep === 0;
    btnNext.disabled = curIdx === SLIDES.length - 1 && curStep >= slide.steps - 1;

    if (curIdx === 0) {
      nextLabel.textContent = "開始放映";
    } else if (curStep < slide.steps - 1) {
      nextLabel.textContent = "下一步";
    } else if (curIdx < SLIDES.length - 1) {
      nextLabel.textContent = "下一頁";
    } else {
      nextLabel.textContent = "全劇完";
    }
  }

  function goToSlide(idx, step = 0) {
    curIdx = Math.max(0, Math.min(SLIDES.length - 1, idx));
    const maxStep = SLIDES[curIdx].steps - 1;
    curStep = Math.max(0, Math.min(maxStep, step));
    renderCurrent(true);
  }

  function stepNext() {
    const slide = SLIDES[curIdx];
    if (curStep < slide.steps - 1) {
      curStep += 1;
      renderCurrent(false);
    } else if (curIdx < SLIDES.length - 1) {
      goToSlide(curIdx + 1, 0);
    }
  }

  function stepPrev() {
    if (curStep > 0) {
      curStep -= 1;
      renderCurrent(false);
    } else if (curIdx > 0) {
      const prevSlide = SLIDES[curIdx - 1];
      goToSlide(curIdx - 1, prevSlide.steps - 1);
    }
  }

  btnNext.addEventListener("click", stepNext);
  btnPrev.addEventListener("click", stepPrev);

  window.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      return;
    }
    if (e.key === "Escape") {
      closeContextDrawer();
      closeJumpPopover();
      return;
    }
    if (e.code === "Space" || e.key === "ArrowRight") {
      e.preventDefault();
      stepNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepPrev();
    } else if (e.key.toLowerCase() === "m") {
      jumpPopover.classList.contains("open") ? closeJumpPopover() : openJumpPopover();
    } else if (e.key >= "1" && e.key <= "8") {
      const ch = CHAPTERS[Number(e.key) - 1];
      if (ch) goToSlide(ch.startSlide, 0);
    } else if (e.key === "0") {
      goToSlide(0, 0);
    }
  });

  // Touch swipe support
  let touchX = null;
  stageEl.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  stageEl.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) { dx < 0 ? stepNext() : stepPrev(); }
    touchX = null;
  }, { passive: true });

  // Warm up browser image cache smoothly in the background so classroom slide transitions have 0ms flicker
  const PRELOAD_ASSETS = [
    "assets/hist_918_mukden.webp", "assets/photo_decree.webp", "assets/photo_students.webp",
    "assets/bg_02_xian_off.webp", "assets/zxl_think.webp", "assets/yhc_serious.webp", "assets/hist_zxl_yhc.webp",
    "assets/hist_zxl_portrait.webp", "assets/bg_09_cave.webp", "assets/zxl_listen.webp", "assets/zel_smile.webp",
    "assets/bg_01_luoyang.webp", "assets/zxl_gift.webp", "assets/cks_smug.webp", "assets/zxl_bow.webp", "assets/cks_angry_full2.webp",
    "assets/yhc_stand.webp", "assets/zxl_awkward.webp", "assets/cks_angry_full.webp", "assets/hist_xian_trio.webp",
    "assets/bg_05_huaqing_d.webp", "assets/zxl_plead.webp", "assets/cks_forehead.webp", "assets/zxl_tears.webp",
    "assets/bg_04_street.webp", "assets/crowd_students.webp", "assets/zxl_salute.webp",
    "assets/bg_03_study.webp", "assets/zxl_firm.webp", "assets/yhc_whisper.webp",
    "assets/bg_06_huaqing_n.webp", "assets/crowd_ne_run.webp", "assets/cks_panic.webp",
    "assets/bg_07_lishan.webp", "assets/cks_fur.webp", "assets/prop_rocks.webp", "assets/hist_xibei_daily.webp",
    "assets/adjutant_food.webp", "assets/cks_point_mouth.webp", "assets/prop_red_silk.webp", "assets/prop_dentures.webp", "assets/cks_found_teeth.webp",
    "assets/bg_08_nanjing.webp", "assets/hyq_cmd.webp", "assets/szw_mediate.webp", "assets/sml_phone.webp",
    "assets/mao_explain.webp", "assets/zel_backhand.webp", "assets/zel_coat.webp", "assets/szw_cane.webp", "assets/sml_stride.webp", "assets/hist_sml_xian.webp",
    "assets/bg_10_parlor.webp", "assets/zel_forward.webp", "assets/prop_long_tbl.webp",
    "assets/hist_return_nanjing.webp", "assets/bg_12_court.webp", "assets/hist_pardon_doc.webp", "assets/hist_zxl_house_arrest.webp",
    "assets/hist_yhc_portrait.webp", "assets/hist_yhc_family.webp", "assets/hist_77_lugouqiao.webp", "assets/hist_lushan_speech.webp",
    "assets/hist_8th_soldiers.webp", "assets/hist_8th_zhude.webp", "assets/hist_manifesto_doc.webp", "assets/hist_mao_manifesto.webp",
    "assets/hist_united_flags.webp", "assets/hist_new4th_yeting.webp", "assets/hist_peace_wall.webp", "assets/hist_wuhan_rally.webp",
    "assets/cks_climb.webp", "assets/cks_barefoot.webp", "assets/hist_81_manifesto.webp"
  ];
  setTimeout(() => {
    PRELOAD_ASSETS.forEach((u, i) => {
      setTimeout(() => { const im = new Image(); im.src = u; }, i * 35);
    });
  }, 400);

  // Expose helper for programmatic inspection/testing
  window.goToSlide = goToSlide;

  goToSlide(0, 0);
})();
