/* ==========================================================================
   《西安事變與國共再度合作》v5.0 互動歷史劇場引擎
   8 章 30 幕完整結構 × Juice 1 & 2 美學融合 × 民國 GIS × 真實歷史原照徽章
   ========================================================================== */

(() => {
  const GIS = window.ROC_GIS_DATA;
  const R_EARTH = 6378137.0;

  // Bespoke Vintage Archival Museum Seal Logo for Real Historical Photos & Primary Documents
  function histBadgeHTML(kind = "photo", posClass = "") {
    const isDoc = kind === "doc";
    const label = isDoc ? "歷史原件" : "歷史原照";
    const sub = isDoc ? "PRIMARY DOC" : "ARCHIVAL PHOTO";
    const icon = isDoc
      ? `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#f7d35c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
           <path d="M5 3h10l4 4v14H5z"/>
           <path d="M15 3v4h4"/>
           <line x1="8.5" y1="11.5" x2="15.5" y2="11.5"/>
           <line x1="8.5" y1="15.5" x2="13.5" y2="15.5"/>
           <circle cx="16.5" cy="17.5" r="2.2" fill="#f7d35c" stroke="none"/>
         </svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7d35c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
           <rect x="2.5" y="5" width="19" height="14" rx="2"/>
           <circle cx="12" cy="12" r="4"/>
           <circle cx="12" cy="12" r="1.4" fill="#f7d35c" stroke="none"/>
           <line x1="5.5" y1="7.5" x2="5.5" y2="7.55" stroke-width="2.6"/>
           <line x1="18.5" y1="7.5" x2="18.5" y2="7.55" stroke-width="2.6"/>
           <line x1="5.5" y1="16.5" x2="5.5" y2="16.55" stroke-width="2.6"/>
           <line x1="18.5" y1="16.5" x2="18.5" y2="16.55" stroke-width="2.6"/>
         </svg>`;
    return `
      <span class="hist-photo-badge ${isDoc ? "is-doc" : ""} ${posClass}">
        <span class="hb-seal" aria-hidden="true">${icon}</span>
        <span class="hb-text"><span>${label}</span><span class="hb-sub">${sub}</span></span>
      </span>
    `;
  }

  // Animated Hand-Drawn Red Ink Circle Emphasis Helper
  function hlCircle(text) {
    return `<span class="hl-circle">${text}<svg class="hl-circle-svg" viewBox="0 0 180 62" preserveAspectRatio="none" aria-hidden="true"><path class="hl-circle-path" d="M18,10 C55,2 140,2 168,17 C181,28 174,50 144,56 C100,62 32,60 12,46 C2,36 6,16 32,9"/></svg></span>`;
  }

  // Hanging Ceiling Date / Location Plaque (Drop-In Animation)
  function hangingPlaqueHTML({ date, place = "", style = "right: 52px;", alert = false, step = 0 }) {
    return `
      <div class="hanging-date-plaque" data-step="${step}" data-anim="drop-plaque" style="${style}">
        <div class="hdp-cords" aria-hidden="true"><span></span><span></span></div>
        <div class="hdp-board ${alert ? "is-alert" : ""}">
          <span class="hdp-date">${date}</span>
          ${place ? `<span class="hdp-place">${place}</span>` : ""}
        </div>
      </div>
    `;
  }

  // Chapter 3 (Slides 08–12) Burning Fuse Bomb Countdown Timeline
  function fuseTimelineHTML(activeIdx) {
    const nodes = [
      { code: "08", label: "洛陽苦諫", pct: 18 },
      { code: "09", label: "西安督師", pct: 40 },
      { code: "10", label: "華清哭諫", pct: 64 },
      { code: "11", label: "學生請願", pct: 84 },
      { code: "12", label: "決定兵諫", pct: 98 }
    ];
    const cur = nodes[Math.max(0, Math.min(nodes.length - 1, activeIdx))];
    const isCritical = activeIdx >= 3;
    return `
      <div class="fuse-timeline-bar" aria-label="兵諫倒數引信進度">
        <div class="fuse-header">
          <span>第三章・矛盾激化倒數</span>
          <span style="color:${isCritical ? "#ff6842" : "#f2cf66"};">${activeIdx === 4 ? "臨界點！一觸即發" : "引信燃燒中…"}</span>
        </div>
        <div class="fuse-track-row">
          <div class="fuse-rope-wrap">
            <div class="fuse-burned" style="width:${cur.pct}%;"></div>
            <div class="fuse-spark" style="left:${cur.pct}%;"></div>
          </div>
          <div class="fuse-bomb ${isCritical ? "is-critical" : ""}">12.12</div>
        </div>
        <div class="fuse-nodes-row">
          ${nodes.map((n, i) => `<span class="fn-item ${i < activeIdx ? "done" : ""} ${i === activeIdx ? "active" : ""}">${n.code} ${n.label}</span>`).join("")}
        </div>
      </div>
    `;
  }

  // Authentic Republic-Era Extra Broadsheet Newspaper Builder (Spin-In for Ch. 7–8)
  function republicBroadsheetHTML({
    paperName = "民國特刊",
    extraLabel = "號外",
    dateStamp = "民國廿六年九月",
    verticalTitle = "",
    redTitle = true,
    bodyHTML = "",
    photo = null,
    footerLeft = "抗戰號外史料",
    footerRight = "民國報章頭版",
    posStyle = "",
    rot = 0,
    step = 0
  }) {
    const photoBlock = photo
      ? `<div class="rb-photo-box" data-zoom-src="${photo.src}" data-zoom-cap="${photo.caption}" data-zoom-kind="${photo.kind || "photo"}" style="height:${photo.height || 245}px;">
           <img src="${photo.src}" alt="${photo.caption}" />
           ${histBadgeHTML(photo.kind || "photo")}
         </div>`
      : "";
    return `
      <article class="republic-broadsheet" data-step="${step}" data-anim="spin-paper" data-target-rot="${rot}" style="${posStyle} transform: rotate(${rot}deg);">
        <div class="rb-masthead">
          <span class="rb-title-banner"><span class="rb-extra-seal">${extraLabel}</span><span>${paperName}</span></span>
          <span class="rb-meta-strip">${dateStamp}</span>
        </div>
        <div class="rb-layout-row">
          ${verticalTitle ? `<div class="rb-vertical-head ${redTitle ? "is-red" : ""}">${verticalTitle}</div>` : ""}
          <div class="rb-columns">
            ${bodyHTML}
            ${photoBlock}
            <div class="rb-kicker-rule">
              <span>${footerLeft}</span>
              <span>${footerRight}</span>
            </div>
          </div>
        </div>
      </article>
    `;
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
      const dy = pin.dy || -16;
      const fSize = pin.fontSize || 16.5;
      const boxW = pin.label.length * (fSize + 2.5) + 22;
      const boxH = fSize + 14;
      return `
        <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
          ${pin.pulse ? `<circle cx="0" cy="0" r="15" class="gis-pulse-ring" />` : ""}
          <circle cx="0" cy="0" r="6" fill="${col}" stroke="#ffffff" stroke-width="2.2" />
          <g transform="translate(${dx}, ${dy})">
            <rect x="${-boxW / 2}" y="${-boxH + 4}" width="${boxW}" height="${boxH}" rx="4" fill="#141311" stroke="#efb92e" stroke-width="1.5" />
            <text x="0" y="${-boxH / 2 + 10}" text-anchor="middle" fill="#f5f1e6" font-family="Noto Sans TC, sans-serif" font-size="${fSize}" font-weight="800">${pin.label}</text>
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
  function buildCard({ posStyle, cut = "cut-a", backing = "backing-ochre", meta = "", paragraphs = [], quote = "", extraHTML = "", step = 0, anim = "" }) {
    return `
      <article class="collage-card ${cut} interactive" data-step="${step}" ${anim ? `data-anim="${anim}"` : ""} style="${posStyle}">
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
    // =======================================================================
    // 序幕（封面：正式封面背景 ＋ 經典張蔣斗篷並立插圖）
    // =======================================================================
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
            <img class="full-backdrop-img slow-push" src="assets/bg_00_cover.webp" style="filter:brightness(0.84) contrast(1.06);" alt="西安事變正式封面背景" />
            <div style="position:absolute; inset:0; background:linear-gradient(90deg, rgba(12,11,10,0.22) 0%, rgba(12,11,10,0.42) 48%, rgba(12,11,10,0.82) 100%); pointer-events:none;"></div>
            <div class="diorama-standee" data-anim="rush-left" style="left: 9%; bottom: 0; height: 86%; z-index: 14;">
              <img src="assets/duo_cover_cloak.webp" alt="張學良與蔣介石披斗篷並立" style="filter:drop-shadow(0 18px 28px rgba(0,0,0,0.72));" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div style="position:absolute; left:51%; top:195px; z-index:25; display:flex; flex-direction:column; align-items:flex-start; gap:20px;">
            <div class="prologue-year-band">1931 — 1937</div>
            <img class="prologue-logo" src="assets/logo_xian.webp" alt="西安事變" style="width:600px;" />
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
          labels: ["jilin", "jehol", "chahaer", "suiyuan", "hebei", "shanxi", "shandong"],
          showGW: false,
          showSMR: false,
          showJidong: false,
          arrows: [
            { pts: [[123.43, 41.8], [119.75, 40.0]], curveY: -14, color: "#d92b1e", width: 5.0 },
            { pts: [[119.75, 40.0], [117.2, 39.1]], curveY: 12, color: "#d92b1e", width: 4.6 }
          ],
          pins: [
            { lon: 123.43, lat: 41.8, label: "瀋陽（九一八）", pulse: true, dx: 46, dy: -22, fontSize: 18 },
            { lon: 119.75, lat: 40.0, label: "山海關", color: "#141311", dx: 54, dy: 38, fontSize: 18 },
            { lon: 116.4, lat: 39.9, label: "北平", color: "#1d4d8c", dx: -38, dy: -20, fontSize: 18 }
          ]
        });
        elNar.innerHTML = `
          <div style="position:absolute; left:0; right:0; bottom:0; height:150px; background:linear-gradient(to top, rgba(12,12,14,0.72) 0%, rgba(12,12,14,0) 100%); pointer-events:none; z-index:18;"></div>
          ${hangingPlaqueHTML({ date: "1931.9.18", place: "中國東北", style: "right: 48px;", alert: true, step: 0 })}
          <div class="juice-slide-header pos-br">
            <span class="jsh-num" style="color:#efb92e;">01</span>
            <h2 class="jsh-title" style="color:#f5f1e6; text-shadow:0 5px 24px rgba(0,0,0,0.85);">日本侵華</h2>
          </div>
          ${buildCard({
            posStyle: "left: 48px; top: 126px; width: 710px;",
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
        { style: "right: 5%; top: 8%; width: 43%; height: 79%; background: #f2efe3; clip-path: polygon(2% 1%, 99% 0%, 100% 98%, 0% 95%);" },
        { style: "left: 8%; bottom: 6%; width: 47%; height: 54%; background: #ebb931; clip-path: polygon(2% 4%, 100% 0%, 98% 96%, 0% 92%);" }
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
          <div class="diorama-standee" data-anim="rush-left" style="left: 4%; bottom: 0; height: 79%; z-index: 15;">
            <img src="assets/cks_forehead.webp" alt="蔣介石" />
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">02</span>
            <h2 class="jsh-title">攘外必先安內</h2>
          </div>

          <!-- 蔣介石腦袋透視放大效果：滿腦子「安內」「剿共」「滅共」 -->
          <div class="brain-xray-wrap" data-step="1" data-anim="brain-pop">
            <div class="brain-xray-connector" aria-hidden="true"></div>
            <div class="brain-xray-bubble">
              <div class="brain-xray-label">蔣介石腦內透視</div>
              <span class="brain-word w-solid" style="left:36px; top:48px; font-size:50px; --rot:-9deg;">剿共！</span>
              <span class="brain-word w-ink"   style="right:28px; top:66px; font-size:40px; --rot:8deg; animation-delay:0.25s;">安內</span>
              <span class="brain-word w-red"   style="left:72px; top:126px; font-size:58px; --rot:-4deg; animation-delay:0.45s;">滅共！</span>
              <span class="brain-word w-ink"   style="left:26px; bottom:34px; font-size:34px; --rot:6deg; animation-delay:0.15s;">先安內</span>
              <span class="brain-word w-solid" style="right:30px; bottom:32px; font-size:38px; --rot:-7deg; animation-delay:0.55s;">剿共</span>
            </div>
          </div>

          ${buildPhotoFlat({
            src: "assets/photo_decree.webp",
            caption: "蔣介石親筆「安內攘外」手稿",
            kind: "doc",
            contain: true,
            posStyle: "right: 76px; top: 102px; width: 575px; height: 640px;",
            rot: 1.2,
            medallion: { big: "國策", sub: "1931–36", cls: "ochre" },
            step: 0
          })}

          ${buildCard({
            posStyle: "left: 295px; top: 446px; width: 640px;",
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
        { style: "left: 8%; bottom: 6%; width: 44%; height: 50%; background: #ebb931; clip-path: polygon(0% 8%, 98% 0%, 100% 94%, 4% 100%);" }
      ],
      steps: 2,
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="diorama-standee" data-anim="rush-left" style="left: 3.5%; bottom: 0; height: 78%; z-index: 15;">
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
            posStyle: "right: 74px; top: 96px; width: 495px; height: 655px;",
            rot: 1.3,
            medallion: { big: "8.1", sub: "1935 宣言", cls: "ochre" },
            step: 0
          })}

          ${buildCard({
            posStyle: "left: 300px; top: 416px; width: 695px;",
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
            posStyle: "right: 52px; bottom: 52px; width: 820px;",
            cut: "cut-d",
            backing: "backing-vermilion",
            meta: "1935年12月9日｜北平",
            paragraphs: [
              "學生發起抗日救國運動，要求政府改變<span class='hl-line'>「攘外必先安內」</span>政策。"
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
      steps: 3,
      inPlaceStep: true,
      hasScale: true,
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
            <div class="diorama-standee" data-anim="rush-left" style="left: 16.5%; bottom: 7%; height: 67%; z-index: 14;">
              <img src="assets/yhc_stand.webp" alt="楊虎城" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 5%; bottom: 7%; height: 68%; z-index: 14;">
              <img src="assets/zxl_think.webp" alt="張學良沉思" />
            </div>

            <!-- 中下方四層分層天秤（支柱固定、橫樑旋轉、兩側托盤永遠水平） -->
            <div class="dilemma-scale-stage" id="dilemma-scale-stage">
              <div class="scale-layer scale-beam-layer" id="scale-beam">
                <img class="scale-part" src="assets/scale_beam.webp" alt="天秤橫樑" />
              </div>
              <div class="scale-pan-group" id="scale-pan-left">
                <img class="scale-part" src="assets/scale_pan_left.webp" alt="天秤左托盤" />
                <img class="scale-item-ne" id="scale-item-ne" src="assets/scale_ne_map.webp" alt="東北地圖：渴望抗日、收復失地" />
              </div>
              <div class="scale-pan-group" id="scale-pan-right">
                <img class="scale-part" src="assets/scale_pan_right.webp" alt="天秤右托盤" />
                <img class="scale-item-cks" id="scale-item-cks" src="assets/scale_cks_shout.webp" alt="蔣介石雙手高喊剿共" />
              </div>
              <div class="scale-layer scale-stand-layer">
                <img class="scale-part" src="assets/scale_stand.webp" alt="天秤支柱底座" />
              </div>
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">05</span>
            <h2 class="jsh-title">東北軍的困境</h2>
          </div>

          ${buildPhotoFlat({
            src: "assets/hist_zxl_yhc.webp",
            caption: "張學良與楊虎城合影",
            kind: "photo",
            posStyle: "left: 44px; top: 82px; width: 235px; height: 245px;",
            rot: -1.4,
            step: 0
          })}

          <article class="collage-card cut-a interactive" style="left: 400px; top: 76px; width: 810px;" data-step="0">
            <div class="card-stack">
              <div class="card-shadow" aria-hidden="true"></div>
              <div class="card-backing backing-slate" aria-hidden="true"></div>
              <div class="card-face" style="padding: 22px 28px;">
                <p class="card-body-p" data-step="1" style="font-size:33px;">九一八事變後，<span class='hl-red'>張學良</span>及<span class='hl-red'>東北軍</span>失去故土，渴望<span class='hl-ochre'>抗日，收復東北</span>。</p>
                <p class="card-body-p" data-step="2" style="font-size:33px;">然而，蔣介石卻命令東北軍及<span class='hl-line'>楊虎城的第十七路軍</span><span class='hl-red'>圍剿紅軍</span>。</p>
              </div>
            </div>
          </article>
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
        elVis.innerHTML = `
          ${renderGISMapSVG({
            viewBox: "310 190 580 390",
            occ: ["heilongjiang", "jilin", "liaoning", "jehol"],
            ccp: ["shaanxi"],
            focus: ["gansu"],
            showGW: true,
            arrows: [
              { pts: [[108.94, 34.26], [109.49, 36.59]], curveX: -18, curveY: 0, color: "#1d4d8c", width: 4.5 }
            ],
            pins: [
              { lon: 109.49, lat: 36.59, label: "陝北（紅軍）", pulse: true, dx: 28, dy: -20, fontSize: 17 },
              { lon: 108.94, lat: 34.26, label: "西安（東北軍・十七路軍）", color: "#1d4d8c", dx: 48, dy: 38, fontSize: 16 }
            ]
          })}
          <div class="diorama-standee" data-anim="rush-left" style="left: 3.5%; bottom: 0; height: 67%; z-index: 18;">
            <img src="assets/zxl_think.webp" alt="張學良沉思轉變立場" />
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">06</span>
            <h2 class="jsh-title" style="color:#141311;">由剿共到聯共</h2>
          </div>
          ${buildCard({
            posStyle: "left: 475px; top: 84px; width: 830px;",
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
            <img class="full-backdrop-img slow-push" src="assets/bg_09_cave.webp" alt="延安夜談場景" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" style="right: 3%; bottom: 0; height: 66%; z-index: 13;">
              <img src="assets/yanan_secret_duo.webp" alt="張學良與周恩來延安秘密會談" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">07</span>
            <h2 class="jsh-title">秘密會談</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 108px; width: 700px;",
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
    // 第三章　苦諫與哭諫 (08–12 ★ 貫穿引爆炸彈倒數時間線)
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
        const isRejected = step >= 1;
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_01_luoyang.webp" alt="洛陽賀壽宴會廳" />
            <div class="full-backdrop-vignette"></div>

            <!-- 洛陽賀壽喜慶裝飾（壽字屏風 ＋ 賀壽桌 ＋ 壽桃） -->
            <div class="diorama-standee" style="right: 17%; bottom: 26%; height: 42%; z-index: 9; opacity: 0.94;">
              <img src="assets/prop_shou_plaque.webp" alt="洛陽賀壽屏風" />
            </div>

            <!-- 張學良：獻禮 ➔ 被拒後無力垂頭，禮盒跌落腳邊 -->
            <div class="diorama-standee" data-anim="${isRejected ? "rush-left" : "rush-left"}" style="right: 34%; bottom: 4%; height: 67%; z-index: 15;">
              <img src="${isRejected ? "assets/zxl_droop.webp" : "assets/zxl_hold_gift.webp"}" alt="張學良" />
            </div>
            ${isRejected ? `
              <div class="diorama-standee" data-anim="box-drop" style="right: 26%; bottom: 3%; height: 22%; z-index: 17;">
                <img src="assets/prop_gift_box.webp" alt="跌落在地上的賀壽禮盒" />
              </div>
            ` : ""}

            <!-- 蔣介石：得意受壽 ➔ 嚴詞伸手拒絕（企喺賀壽桌後）＋衝前半步微震 -->
            <div class="diorama-standee" data-anim="${isRejected ? "lunge" : "rush-right"}" style="right: 6.5%; bottom: ${isRejected ? "18%" : "4%"}; height: ${isRejected ? "55%" : "68%"}; z-index: 12;">
              <img src="${isRejected ? "assets/cks_hand_refuse.webp" : "assets/cks_smug.webp"}" alt="蔣介石" style="${isRejected ? "transform: scaleX(-1);" : ""}" />
            </div>

            <!-- 洛陽賀壽桌與壽桃（放喺蔣介石身前自然遮掩半身） -->
            <div class="diorama-standee" style="right: 3%; bottom: 2%; height: 27%; z-index: 14;">
              <img src="assets/prop_shou_table.webp" alt="洛陽賀壽桌" />
            </div>
            <div class="diorama-standee" style="right: 16%; bottom: 24%; height: 14%; z-index: 16;">
              <img src="assets/prop_peach_a.webp" alt="壽桃" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          ${fuseTimelineHTML(0)}
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">08</span>
            <h2 class="jsh-title">洛陽賀壽</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 96px; width: 730px;",
            cut: "cut-a",
            backing: "backing-ochre",
            meta: "1936年10月｜洛陽",
            paragraphs: [
              "蔣介石五十歲壽辰，各方軍政要員前往賀壽。",
              "張學良藉機勸諫蔣介石改變剿共政策，<span class='hl-red'>遭蔣嚴詞拒絕</span>。"
            ],
            step: 0
          })}
          <div class="giant-stamp-card" data-step="1" data-anim="stamp" style="left: 52px; top: 472px;">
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
            <div class="diorama-standee" data-anim="rush-left" style="left: 5%; bottom: 4%; height: 66%; z-index: 11;">
              <img src="assets/yhc_stand.webp" alt="楊虎城" />
            </div>
            <div class="diorama-standee" data-anim="rush-left" style="left: 20%; bottom: 4%; height: 67%; z-index: 12;">
              <img src="assets/zxl_awkward.webp" alt="張學良" />
            </div>
            <!-- 換上正式軍裝怒斥督戰嘅蔣介石全身像＋衝前半步微震 -->
            <div class="diorama-standee" data-anim="lunge" style="left: 38%; bottom: 3%; height: 70%; z-index: 14;">
              <img src="assets/cks_angry_full.webp" alt="蔣介石軍裝督師" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          ${fuseTimelineHTML(1)}
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">09</span>
            <h2 class="jsh-title">親赴西安</h2>
          </div>
          ${buildPhotoFlat({
            src: "assets/hist_xian_trio.webp",
            caption: "事變前張學良、楊虎城與蔣介石合影",
            kind: "photo",
            posStyle: "right: 48px; top: 184px; width: 470px; height: 285px;",
            rot: 1.2,
            step: 0
          })}
          ${buildCard({
            posStyle: "right: 48px; top: 492px; width: 690px;",
            cut: "cut-c",
            backing: "backing-vermilion",
            meta: "1936年12月4日｜西安",
            paragraphs: [
              "蔣介石親赴西安督師，要求<span class='hl-red'>張學良</span>及<span class='hl-red'>楊虎城</span>繼續<span class='hl-ochre'>圍剿紅軍</span>。"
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
      inPlaceStep: true,
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_05_huaqing_d.webp" alt="華清池五間廳日景" />
            <div class="full-backdrop-vignette"></div>
            <!-- 二人統一用大型半身特寫大頭，Step 1 原地換張學良拭淚、唔轉版面 -->
            <div class="diorama-standee" data-anim="rush-left" style="right: 32%; bottom: 0; height: 61%; z-index: 14;">
              <img id="zxl-slide10-img" src="assets/zxl_half_plead.webp" alt="張學良再三勸諫" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 3%; bottom: 0; height: 61%; z-index: 12;">
              <img src="assets/cks_half_forehead.webp" alt="蔣介石拒絕" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          ${fuseTimelineHTML(2)}
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">10</span>
            <h2 class="jsh-title">再三勸諫</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 96px; width: 740px;",
            cut: "cut-d",
            backing: "backing-slate",
            meta: "1936年12月上旬｜臨潼華清池（蔣介石行轅）",
            paragraphs: [
              "蔣介石下榻西安臨潼<span class='hl-ochre'>華清池</span>指揮剿共。",
              "張學良懇求停止內戰、共同抗日，情緒激動，仍遭拒絕。"
            ],
            step: 0
          })}
          <div class="giant-stamp-card" data-step="1" data-anim="stamp" style="left: 52px; top: 472px;">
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
            <!-- 換上完整雙腳與鞋嘅愛國學生集體遊行插圖 -->
            <div class="diorama-standee" data-anim="rush-left" style="left: 2%; bottom: 3%; height: 65%; z-index: 12;">
              <img src="assets/crowd_students_full.webp" alt="西安請願學生" />
            </div>
            <!-- Step 1：張學良與文字卡片一同出現！ -->
            <div class="diorama-standee" data-step="1" data-anim="rush-right" style="right: 3.5%; bottom: 3%; height: 70%; z-index: 14;">
              <img src="assets/zxl_salute.webp" alt="張學良勸阻學生" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          ${fuseTimelineHTML(3)}
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">11</span>
            <h2 class="jsh-title">學生請願</h2>
          </div>
          ${buildCard({
            posStyle: "left: 48px; top: 174px; width: 770px;",
            cut: "cut-b",
            backing: "backing-ochre",
            meta: "1936年12月9日｜西安",
            paragraphs: [
              "一二九運動一周年，西安學生上街請願，要求<span class='hl-line'>停止內戰、出兵抗日</span>。",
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
            <img class="full-backdrop-img slow-push" src="assets/bg_03_study.webp" alt="張楊密議書房" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" style="right: 25%; bottom: 13%; height: 63%; z-index: 12;">
              <img src="assets/zxl_firm.webp" alt="張學良堅定決策" />
            </div>
            <div class="diorama-standee" style="right: 6%; bottom: 13%; height: 62%; z-index: 13;">
              <img src="assets/yhc_serious.webp" alt="楊虎城密議" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          ${fuseTimelineHTML(4)}
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">12</span>
            <h2 class="jsh-title">最後的抉擇</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 204px; width: 760px;",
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
      inPlaceStep: true,
      hasFlyDrop: true,
      ccp: {
        year: "1936.12.12",
        title: "張學良急電延安邀派代表",
        body: "兵諫當日，張學良立即致電中共中央通報扣蔣行動，邀請中共派代表團趕赴西安共商抗日救國大計。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap" style="overflow:hidden;">
            <!-- 第一幕：華清池夜襲（底層佈景） -->
            <img class="full-backdrop-img" src="assets/bg_06_huaqing_n.webp" alt="華清池五間廳夜景兵諫" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="rush-fast" style="right: 30%; bottom: 6%; height: 56%; z-index: 11;">
              <img src="assets/crowd_ne_run.webp" alt="東北軍突入華清池" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 7%; bottom: 5%; height: 65%; z-index: 13;">
              <img src="assets/cks_climb.webp" alt="蔣介石跳窗攀牆逃走" />
            </div>

            <!-- 第二幕：驪山佈景板「由上而下」吊景落台（Step 1 無閃切垂降！） -->
            <div class="fly-drop-scenery" id="slide13-fly-drop" style="transform: translateY(-112%);">
              <img class="full-backdrop-img settled" src="assets/bg_07_lishan.webp" alt="驪山冬夜紙板佈景" />
              <div class="full-backdrop-vignette"></div>
              <div class="diorama-standee" id="s13-ne-search" style="right: 34%; bottom: 11%; height: 52%; z-index: 10;">
                <img src="assets/crowd_ne_run.webp" alt="東北軍搜山" />
              </div>
              <div class="diorama-standee" id="s13-cks-barefoot" style="right: 11%; bottom: 11%; height: 65%; z-index: 12;">
                <img src="assets/cks_barefoot.webp" alt="蔣介石赤腳逃往驪山" />
              </div>
              <div class="diorama-standee" id="s13-rocks" style="right: 5%; bottom: 1%; height: 35%; z-index: 16;">
                <img src="assets/prop_rocks.webp" alt="驪山岩石前景" />
              </div>
            </div>
          </div>
        `;
        elNar.innerHTML = `
          ${hangingPlaqueHTML({ date: "1936.12.12", place: "華清池 → 驪山", style: "right: 48px;", alert: true, step: 0 })}
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">13</span>
            <h2 class="jsh-title">兵諫</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 96px; width: 740px;",
            cut: "cut-b",
            backing: "backing-vermilion",
            meta: "1936年12月12日｜華清池 → 驪山",
            paragraphs: [
              "<span class='hl-red'>張學良、楊虎城</span>發動兵諫，蔣介石驚醒<span class='hl-ochre'>跳窗攀牆、赤腳逃往驪山</span>，終被尋獲扣留。"
            ],
            step: 0
          })}
          <div class="giant-stamp-card" data-step="1" data-anim="stamp" style="left: 52px; top: 410px;">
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
            <span style="font-family:var(--font-ui); font-size:22px; font-weight:800; color:#141311; margin-left:14px;">1936年12月12日｜張、楊通電全國：</span>
          </div>

          <div class="eight-grid-board ${focusCore}" style="right: 395px;">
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
            posStyle: "right: 48px; top: 152px; width: 320px; height: 410px;",
            rot: 1.4,
            step: 0
          })}

          <!-- 張學良、楊虎城頭像 ＋ 民國電話／電報通電裝飾 -->
          <div class="slide14-duo-strip">
            <div class="slide14-heads">
              <div class="slide14-head-badge"><img src="assets/zxl_half_firm.webp" alt="張學良" /></div>
              <div class="slide14-head-badge"><img src="assets/yhc_half_serious.webp" alt="楊虎城" /></div>
            </div>
            <div class="slide14-props-row">
              <img src="assets/prop_phone.webp" alt="民國電話" />
              <img src="assets/prop_telegraph.webp" alt="民國通電電報" />
            </div>
          </div>

          ${step >= 1 ? `<div class="core-demand-stamp" data-step="1" data-anim="stamp">停止內戰，一致抗日。</div>` : ""}
        `;
      }
    },

    {
      num: 15,
      code: "15",
      chapter: "第四章　西安事變",
      title: "絕食之謎",
      mood: "mood-dark",
      steps: 2,
      render(elVis, elNar, step) {
        const found = step >= 1;
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_02_xian_off.webp" alt="西安扣留期間" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="rush-left" style="right: 32%; bottom: 3%; height: 66%; z-index: 12;">
              <img src="assets/adjutant_food.webp" alt="副官送飯" />
            </div>
            ${found ? `
              <div class="diorama-standee" data-anim="stamp" style="right: 22.5%; bottom: 26%; height: 15%; z-index: 15;">
                <img src="assets/prop_red_silk.webp" alt="紅絲綢包裹" />
              </div>
              <div class="diorama-standee" data-anim="stamp" style="right: 17.5%; bottom: 28%; height: 11%; z-index: 16;">
                <img src="assets/prop_dentures.webp" alt="假牙" />
              </div>
            ` : ""}
            <div class="diorama-standee" data-anim="rush-right" style="right: 5%; bottom: 3%; height: 67%; z-index: 14;">
              <img src="${found ? "assets/cks_found_teeth.webp" : "assets/cks_point_mouth.webp"}" alt="蔣介石被扣留期間" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">15</span>
            <h2 class="jsh-title">絕食之謎</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 124px; width: 730px;",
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
            <div class="diorama-standee" data-anim="lunge" style="left: 9%; bottom: 2%; height: 64%; z-index: 12;">
              <img src="assets/hyq_cmd.webp" alt="何應欽" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 24%; bottom: 2%; height: 63%; z-index: 12;">
              <img src="assets/szw_mediate.webp" alt="宋子文" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 4%; bottom: 2%; height: 65%; z-index: 14;">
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
            posStyle: "left: 48px; top: 82px; width: 650px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            meta: "1936年12月｜南京　【武力討伐】",
            paragraphs: [
              "<span class='hl-red'>何應欽</span>主張以<span class='hl-line'>軍事行動</span>討伐張、楊。"
            ],
            step: 0
          })}
          ${buildCard({
            posStyle: "right: 48px; top: 82px; width: 720px;",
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
            <img class="full-backdrop-img slow-push" src="assets/bg_09_cave.webp" alt="陝北保安窯洞" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" style="left: 5%; bottom: 3%; height: 69%; z-index: 12;">
              <img src="assets/mao_explain.webp" alt="毛澤東" />
            </div>
            <div class="diorama-standee" style="left: 25%; bottom: 3%; height: 69%; z-index: 13;">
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
            posStyle: "right: 52px; top: 136px; width: 790px;",
            cut: "cut-d",
            backing: "backing-ochre",
            meta: "1936年12月｜陝北保安",
            paragraphs: [
              `中共經過討論，並考慮共產國際的意見，最終主張${hlCircle("和平解決")}西安事變。`,
              "避免內戰擴大，促成<span class='hl-ochre'>全國共同抗日</span>。"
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
      render(elVis, elNar) {
        elVis.innerHTML = renderGISMapSVG({
          viewBox: "490 250 380 280",
          ccp: ["shaanxi"],
          focus: ["henan", "jiangsu"],
          labels: ["shaanxi", "shanxi", "henan", "hubei", "gansu"],
          pins: [
            { lon: 108.94, lat: 34.26, label: "西安談判會場", pulse: true, dy: -20, fontSize: 17 }
          ]
        });

        const reps = [
          { date: "1936年12月17日", img: "assets/zel_coat.webp", name: "周恩來", desc: "<span class='hl-red'>周恩來</span>抵達西安，代表中共參與談判。", left: 56, step: 0 },
          { date: "1936年12月20日", img: "assets/szw_cane.webp", name: "宋子文", desc: "<span class='hl-line'>宋子文</span>抵達西安，展開和平營救工作。", left: 568, step: 1 },
          { date: "1936年12月22日", img: "assets/sml_stride.webp", name: "宋美齡", desc: "<span class='hl-ochre'>宋美齡</span>抵達西安，參與斡旋及談判。", left: 1080, step: 2 }
        ];

        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">18</span>
            <h2 class="jsh-title" style="color:#141311;">各方代表抵達西安</h2>
          </div>
          ${reps.map((r, i) => `
            <div data-step="${r.step}" data-anim="rush-left" style="position:absolute; left:${r.left}px; bottom:18px; width:462px; z-index:${24+i}; display:flex; flex-direction:column; align-items:center;">
              <div style="background:var(--ivory); border:2px solid var(--ink); padding:15px 20px; box-shadow:8px 8px 0 var(--shadow-hard); margin-bottom:-14px; z-index:30; width:100%;">
                <div style="font-family:var(--font-ui); font-size:16px; font-weight:800; color:var(--vermilion); margin-bottom:4px;">${r.date}</div>
                <p style="font-size:27px; font-weight:700; line-height:1.42; color:var(--ink);">${r.desc}</p>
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
            <img class="full-backdrop-img slow-push" src="assets/bg_10_parlor.webp" alt="西安談判會客室" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" style="right: 33%; bottom: 16%; height: 59%; z-index: 11;">
              <img src="assets/zxl_firm.webp" alt="張學良" />
            </div>
            <div class="diorama-standee" style="right: 18%; bottom: 16%; height: 60%; z-index: 12;">
              <img src="assets/zel_forward.webp" alt="周恩來" />
            </div>
            <div class="diorama-standee" style="right: 4%; bottom: 16%; height: 60%; z-index: 12;">
              <img src="assets/sml_stride.webp" alt="宋美齡" />
            </div>
            <div class="diorama-standee" style="right: 3.5%; bottom: 2%; height: 30%; z-index: 15;">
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
            posStyle: "left: 52px; top: 128px; width: 700px;",
            cut: "cut-a",
            backing: "backing-ochre",
            meta: "1936年12月下旬｜西安",
            paragraphs: [
              `經過各方斡旋，蔣介石最終作出${hlCircle("口頭承諾")}，同意<span class='hl-ochre'>停止剿共</span>，推動<span class='hl-line'>聯共抗日</span>。`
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
          ${hangingPlaqueHTML({ date: "1936.12.25", place: "西安・獲釋", style: "right: 52px;", step: 0 })}
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">20</span>
            <h2 class="jsh-title">蔣介石獲釋</h2>
          </div>
          ${buildPhotoFlat({
            src: "assets/hist_xian_trio.webp",
            caption: "西安事變和平落幕",
            kind: "photo",
            posStyle: "left: 72px; top: 186px; width: 635px; height: 420px;",
            rot: -1.3,
            medallion: { big: "12.25", sub: "1936 獲釋", cls: "ochre" },
            step: 0
          })}
          ${buildCard({
            posStyle: "right: 58px; top: 204px; width: 730px;",
            cut: "cut-d",
            backing: "backing-ochre",
            meta: "1936年12月25日｜西安",
            paragraphs: [
              "蔣介石獲釋，<span class='hl-red'>張學良親自陪同</span>離開西安。"
            ],
            step: 0
          })}
          <div class="giant-stamp-card" data-step="1" data-anim="stamp" style="right: 92px; bottom: 82px;">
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
            posStyle: "right: 52px; bottom: 56px; width: 770px;",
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
            posStyle: "left: 52px; top: 184px; width: 730px;",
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
            posStyle: "right: 68px; top: 96px; width: 500px; height: 425px;",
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
        { style: "left: 4%; top: 12%; width: 45%; height: 74%; background: #f2efe3; clip-path: polygon(1% 2%, 98% 0%, 100% 97%, 0% 99%); opacity: 0.28;" }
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
            posStyle: "right: 430px; top: 124px; width: 345px; height: 465px;",
            rot: -1.5,
            step: 0
          })}

          ${buildPhotoFlat({
            src: "assets/hist_yhc_family.webp",
            caption: "楊虎城與家人合影",
            kind: "photo",
            posStyle: "right: 62px; top: 224px; width: 345px; height: 465px;",
            rot: 1.8,
            step: 0
          })}

          ${buildCard({
            posStyle: "left: 52px; top: 240px; width: 710px;",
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
          ${hangingPlaqueHTML({ date: "1937.7.7", place: "北平盧溝橋", style: "left: 52px; top: 146px;", alert: true, step: 0 })}
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">24</span>
            <h2 class="jsh-title">七七事變</h2>
          </div>

          <div class="framed-photo-flat" data-step="0" style="right: 52px; top: 84px; width: 470px; height: 300px; cursor:default; transform:rotate(1.2deg);">
            <div class="framed-photo-inner">
              ${renderGISMapSVG({
                viewBox: "620 220 310 240",
                occ: ["heilongjiang", "jilin", "liaoning", "jehol"],
                focus: ["hebei", "chahaer", "shanxi"],
                showGW: true,
                pins: [{ lon: 116.22, lat: 39.85, label: "北平・盧溝橋", pulse: true, dy: -20, fontSize: 16 }]
              })}
            </div>
            <div class="framed-photo-cap"><span>1937.7.7 全面抗戰爆發點</span></div>
          </div>

          ${buildCard({
            posStyle: "right: 52px; bottom: 52px; width: 760px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            meta: "1937年7月7日｜北平盧溝橋",
            paragraphs: [
              `日軍挑起事端，中國${hlCircle("全面抗戰")}由此展開。`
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
      inPlaceStep: true,
      hasLushan: true,
      render(elVis, elNar) {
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
            posStyle: "left: 58px; top: 174px; width: 675px; height: 545px;",
            rot: -1.1,
            medallion: { big: "7.17", sub: "1937 廬山" },
            step: 0
          })}

          ${buildCard({
            posStyle: "right: 52px; top: 92px; width: 775px;",
            cut: "cut-b",
            backing: "backing-ochre",
            meta: "1937年7月17日｜江西廬山",
            paragraphs: [
              "蔣介石表明<span class='hl-red'>守土抗戰</span>的決心。"
            ],
            step: 0
          })}

          <div class="lushan-quote-stage" style="top: 306px;">
            <div class="lushan-clause" id="lushan-c1" data-step="1" data-anim="rush-right">「地無分南北，</div>
            <div class="lushan-clause" id="lushan-c2" data-step="2" data-anim="rush-right">　年無分老幼，</div>
            <div class="lushan-clause" id="lushan-c3" data-step="3" data-anim="stamp">　無論何人，皆有<span class="hl-ochre">守土抗戰</span>之責任。」</div>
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

          ${republicBroadsheetHTML({
            paperName: "抗戰特刊",
            extraLabel: "號外",
            dateStamp: "民國廿六年八月",
            verticalTitle: "紅軍改編八路軍",
            redTitle: true,
            bodyHTML: `<p class="card-body-p" style="font-size:30px;">紅軍主力改編為<span class='hl-ochre'>國民革命軍第八路軍</span>，由<span class='hl-red'>朱德</span>擔任總指揮。</p>`,
            photo: {
              src: "assets/hist_8th_soldiers.webp",
              caption: "國民革命軍第八路軍戰士（朱德總指揮）",
              kind: "photo",
              height: 295
            },
            footerLeft: "西北戰線・華北抗日前線",
            footerRight: "民國廿六年八月廿二日",
            posStyle: "position:absolute; left:48px; top:168px; width:735px; z-index:24;",
            rot: -1.1,
            step: 0
          })}

          ${republicBroadsheetHTML({
            paperName: "抗戰特刊",
            extraLabel: "號外",
            dateStamp: "民國廿六年十月",
            verticalTitle: "南方改編新四軍",
            redTitle: false,
            bodyHTML: `<p class="card-body-p" style="font-size:30px;">南方紅軍游擊隊改編為<span class='hl-ochre'>國民革命軍新編第四軍</span>，由<span class='hl-red'>葉挺</span>擔任軍長。</p>`,
            photo: {
              src: "assets/hist_new4th_yeting.webp",
              caption: "新四軍軍長葉挺（右一）與將領合影",
              kind: "photo",
              height: 295
            },
            footerLeft: "江南抗日戰線",
            footerRight: "民國廿六年十月",
            posStyle: "position:absolute; right:48px; top:168px; width:735px; z-index:25;",
            rot: 1.0,
            step: 1
          })}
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
          ${!isClimax ? hangingPlaqueHTML({ date: "1937.9.22–23", place: "國共再度合作", style: "right: 48px;", alert: true, step: 0 }) : ""}
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num" style="${isClimax ? "color:#efb92e;" : ""}">27</span>
            <h2 class="jsh-title" style="${isClimax ? "color:#f5f1e6; text-shadow:0 4px 20px rgba(0,0,0,0.9);" : ""}">第二次國共合作</h2>
          </div>

          <div class="dual-coop-grid" style="top: 174px;">
            ${republicBroadsheetHTML({
              paperName: "中央社特電",
              extraLabel: "號外",
              dateStamp: "民國廿六年九月廿二日",
              verticalTitle: "共赴國難宣言",
              redTitle: true,
              bodyHTML: `<p class="card-body-p" style="font-size:31px;">中共<span class='hl-red'>《共赴國難宣言》</span>公開發表。</p>`,
              photo: !isClimax ? {
                src: "assets/hist_manifesto_doc.webp",
                caption: "1937年9月・《中國共產黨為公佈國共合作宣言》印刷原件",
                kind: "doc",
                height: 255
              } : null,
              footerLeft: "中央通訊社發佈",
              footerRight: "國共合作宣言",
              rot: -1.3,
              step: 0
            })}

            ${republicBroadsheetHTML({
              paperName: "廬山聲明",
              extraLabel: "號外",
              dateStamp: "民國廿六年九月廿三日",
              verticalTitle: "承認合法地位",
              redTitle: false,
              bodyHTML: `<p class="card-body-p" style="font-size:31px;">蔣介石發表談話，<span class='hl-ochre'>承認中共的合法地位</span>。</p>`,
              photo: !isClimax ? {
                src: "assets/hist_mao_manifesto.webp",
                caption: "延安起草抗日合作宣言歷史原照",
                kind: "photo",
                height: 255
              } : null,
              footerLeft: "國民政府軍事委員會",
              footerRight: "統一戰線正式建立",
              rot: 1.2,
              step: 1
            })}
          </div>

          ${isClimax ? `
            <div class="giant-stamp-card" data-step="2" data-anim="stamp" style="left: 50%; bottom: 66px; transform: translateX(-50%); align-items:center;">
              <div class="giant-word-box" style="font-size:96px; padding:18px 52px;">國共第二次合作</div>
            </div>
          ` : ""}
        `;
      }
    },

    // =======================================================================
    // 第八章　歷史意義 (28–29 ★ 民國號外報章頭版 Spin-In)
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

          ${republicBroadsheetHTML({
            paperName: "和平統一特刊",
            extraLabel: "號外",
            dateStamp: "1936 — 1937",
            verticalTitle: "結束十年對峙",
            redTitle: true,
            bodyHTML: `
              <p class="card-body-p"><span class='hl-red'>西安事變的和平解決</span>，促使國共兩黨由<span class='hl-line'>武裝對立</span>走向${hlCircle("合作")}。</p>
              <div style="margin-top:16px; display:flex; align-items:center; gap:16px; font-family:var(--font-ui); font-size:22px; font-weight:900;">
                <span style="background:#2b2826; color:#f5f1e6; padding:8px 18px;">十年內戰對立（1927–1936）</span>
                <span style="color:#dd331e; font-size:32px;">➔</span>
                <span style="background:#dd331e; color:#f5f1e6; padding:8px 18px;">走向國共合作</span>
              </div>
            `,
            footerLeft: "歷史意義・第壹頁",
            footerRight: "停止內戰・團結禦侮",
            posStyle: "position:absolute; left:52px; top:140px; width:860px; z-index:25;",
            rot: -1.1,
            step: 1
          })}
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
            posStyle: "right: 64px; top: 138px; width: 650px; height: 505px;",
            rot: 1.2,
            medallion: { big: "1937", sub: "全民族抗戰", cls: "ochre" },
            step: 0
          })}

          ${republicBroadsheetHTML({
            paperName: "全民族抗戰序幕",
            extraLabel: "號外",
            dateStamp: "民國廿六年・終章",
            verticalTitle: "一致對外抗日",
            redTitle: true,
            bodyHTML: `
              <p class="card-body-p"><span class='hl-red'>國共再度合作</span>，建立<span class='hl-ochre'>抗日民族統一戰線</span>，為中國${hlCircle("抗戰勝利")}奠定基礎。</p>
            `,
            footerLeft: "民族統一戰線",
            footerRight: "全民族抗戰開端",
            posStyle: "position:absolute; left:48px; top:216px; width:820px; z-index:25;",
            rot: -0.9,
            step: 1
          })}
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

  // 5. Theatrical Choreography Helpers
  let highlightTimers = [];
  let scaleState = { angle: 0 };
  let scaleTween = null;

  function clearHighlightTimers() {
    highlightTimers.forEach((t) => clearTimeout(t));
    highlightTimers = [];
  }

  function stageMicroShake(intensity = 6) {
    const canvas = document.getElementById("stage-canvas");
    if (!canvas) return;
    gsap.timeline()
      .to(canvas, { x: -intensity, y: intensity * 0.5, duration: 0.04 })
      .to(canvas, { x: intensity, y: -intensity * 0.5, duration: 0.04 })
      .to(canvas, { x: -intensity * 0.6, y: intensity * 0.35, duration: 0.04 })
      .to(canvas, { x: intensity * 0.4, y: -intensity * 0.25, duration: 0.04 })
      .to(canvas, { x: 0, y: 0, duration: 0.05 });
  }

  function triggerHighlights() {
    clearHighlightTimers();
    const targets = stageEl.querySelectorAll(".hl-ochre, .hl-line, .hl-circle");
    let visOrder = 0;
    targets.forEach((el) => {
      const hiddenAncestor = el.closest("[data-step]");
      if (hiddenAncestor && hiddenAncestor.style.display === "none") return;
      if (el.classList.contains("hl-swept") || el.classList.contains("hl-circled")) return;
      const delay = 420 + visOrder * 170;
      visOrder += 1;
      const tid = setTimeout(() => {
        if (el.classList.contains("hl-circle")) {
          el.classList.add("hl-circled");
        } else {
          el.classList.add("hl-swept");
        }
      }, delay);
      highlightTimers.push(tid);
    });
  }

  function setScaleAngle(deg) {
    const beam = document.getElementById("scale-beam");
    const panL = document.getElementById("scale-pan-left");
    const panR = document.getElementById("scale-pan-right");
    if (!beam || !panL || !panR) return;
    const rad = (deg * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    // Exact geometry of 600x404 container (from 1000x673 scale slice: pivot=(504,126), hookL=(191,155), hookR=(818,155))
    const dxL = -187.8;
    const dyL = 17.4;
    const dxR = 188.4;
    const dyR = 17.4;
    const txL = dxL * (cos - 1) - dyL * sin;
    const tyL = dxL * sin + dyL * (cos - 1);
    const txR = dxR * (cos - 1) - dyR * sin;
    const tyR = dxR * sin + dyR * (cos - 1);

    beam.style.transform = `rotate(${deg.toFixed(2)}deg)`;
    panL.style.transform = `translate(${txL.toFixed(2)}px, ${tyL.toFixed(2)}px)`;
    panR.style.transform = `translate(${txR.toFixed(2)}px, ${tyR.toFixed(2)}px)`;
  }

  function updateSlide05Scale(step, isNewSlide) {
    if (scaleTween) { scaleTween.kill(); scaleTween = null; }
    const stageScale = document.getElementById("dilemma-scale-stage");
    const itemNE = document.getElementById("scale-item-ne");
    const itemCKS = document.getElementById("scale-item-cks");
    if (!stageScale || !itemNE || !itemCKS) return;

    if (isNewSlide && step === 0) {
      scaleState.angle = 0;
      setScaleAngle(0);
      gsap.set(itemNE, { opacity: 0, y: -22 });
      gsap.set(itemCKS, { opacity: 0, scale: 0.55 });
      gsap.fromTo(
        stageScale,
        { opacity: 0, y: 85 },
        { opacity: 1, y: 0, duration: 0.78, ease: "power3.out" }
      );
      return;
    }

    if (step === 0) {
      gsap.to(itemNE, { opacity: 0, duration: 0.25 });
      gsap.to(itemCKS, { opacity: 0, duration: 0.25 });
      scaleTween = gsap.to(scaleState, {
        angle: 0,
        duration: 0.6,
        ease: "power2.out",
        onUpdate: () => setScaleAngle(scaleState.angle)
      });
    } else if (step === 1) {
      gsap.to(itemCKS, { opacity: 0, scale: 0.55, duration: 0.22 });
      gsap.fromTo(
        itemNE,
        { opacity: 0, y: -26 },
        { opacity: 1, y: 0, duration: 0.58, ease: "power2.out" }
      );
      scaleTween = gsap.to(scaleState, {
        angle: -10.5,
        duration: 0.85,
        ease: "power2.out",
        onUpdate: () => setScaleAngle(scaleState.angle)
      });
    } else if (step >= 2) {
      gsap.set(itemNE, { opacity: 1, y: 0 });
      gsap.fromTo(
        itemCKS,
        { opacity: 0, scale: 0.52, y: -16 },
        { opacity: 1, scale: 1, y: 0, duration: 0.48, ease: "back.out(1.8)" }
      );
      scaleTween = gsap.timeline({ onUpdate: () => setScaleAngle(scaleState.angle) })
        .to(scaleState, { angle: 12.2, duration: 0.58, ease: "power2.out" })
        .to(scaleState, { angle: 6.2, duration: 0.42, ease: "sine.inOut" })
        .to(scaleState, { angle: 9.8, duration: 0.36, ease: "sine.inOut" })
        .to(scaleState, { angle: 8.2, duration: 0.32, ease: "sine.out" });
    }
  }

  function runElementAnim(el, animType) {
    if (animType === "stamp") {
      gsap.fromTo(
        el,
        { opacity: 0, scale: 2.25, rotate: -10 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.34,
          ease: "power4.in",
          onComplete: () => stageMicroShake(6)
        }
      );
    } else if (animType === "spin-paper") {
      const targetRot = Number(el.dataset.targetRot || 0);
      gsap.fromTo(
        el,
        { opacity: 0, scale: 0.14, rotate: -380, y: 80 },
        { opacity: 1, scale: 1, rotate: targetRot, y: 0, duration: 0.88, ease: "back.out(1.22)" }
      );
    } else if (animType === "drop-plaque") {
      gsap.fromTo(
        el,
        { opacity: 0, y: -155, rotate: -4 },
        { opacity: 1, y: 0, rotate: 0, duration: 0.78, ease: "bounce.out" }
      );
    } else if (animType === "lunge") {
      gsap.fromTo(
        el,
        { opacity: 0, x: 54, scale: 0.96 },
        {
          opacity: 1,
          x: 0,
          scale: 1.03,
          duration: 0.34,
          ease: "power3.out",
          onComplete: () => {
            stageMicroShake(5);
            gsap.to(el, { scale: 1, duration: 0.22 });
          }
        }
      );
    } else if (animType === "rush-fast") {
      gsap.fromTo(
        el,
        { opacity: 0, x: -165 },
        { opacity: 1, x: 0, duration: 0.42, ease: "power4.out" }
      );
    } else if (animType === "rush-left") {
      gsap.fromTo(
        el,
        { opacity: 0, x: -75 },
        { opacity: 1, x: 0, duration: 0.54, ease: "power3.out" }
      );
    } else if (animType === "rush-right") {
      gsap.fromTo(
        el,
        { opacity: 0, x: 75 },
        { opacity: 1, x: 0, duration: 0.54, ease: "power3.out" }
      );
    } else if (animType === "brain-pop") {
      gsap.fromTo(
        el,
        { opacity: 0, scale: 0.22, transformOrigin: "left center" },
        { opacity: 1, scale: 1, duration: 0.62, ease: "back.out(1.65)" }
      );
    } else if (animType === "box-drop") {
      gsap.fromTo(
        el,
        { opacity: 0, y: -150, rotate: -18 },
        { opacity: 1, y: 0, rotate: 6, duration: 0.58, ease: "bounce.out" }
      );
    } else {
      gsap.fromTo(
        el,
        { opacity: 0, y: 22, rotate: -0.8 },
        { opacity: 1, y: 0, rotate: 0, duration: 0.52, ease: "power3.out" }
      );
    }
  }

  // 6. Render Slide & Intra-Slide Beat Choreography
  function renderCurrent(animateScene = true) {
    if (tlTimer) { clearInterval(tlTimer); tlTimer = null; }
    const slide = SLIDES[curIdx];
    const keepDomInPlace = Boolean(slide.inPlaceStep && !animateScene);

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

    if (!keepDomInPlace) {
      // Cut-paper geometric wings (Juice 2)
      sceneryLayer.innerHTML = (slide.wings || [])
        .map((w) => `<div class="paper-wing" style="${w.style}"></div>`)
        .join("");

      // Render slide visual & narrative HTML
      slide.render(visualStage, narrativeStage, curStep);

      // Bind prologue start button if Slide 0
      const startBtn = document.getElementById("btn-prologue-start");
      if (startBtn) startBtn.addEventListener("click", () => goToSlide(1, 0));
    }

    // Special In-Place Beat Transitions (Zero-Flash Choreography)
    if (slide.hasScale) {
      updateSlide05Scale(curStep, animateScene);
    }

    if (slide.num === 10) {
      const zxl10 = document.getElementById("zxl-slide10-img");
      if (zxl10) {
        const targetSrc = curStep >= 1 ? "assets/zxl_half_tears.webp" : "assets/zxl_half_plead.webp";
        if (!zxl10.src.endsWith(targetSrc)) {
          zxl10.src = targetSrc;
          gsap.fromTo(zxl10, { scale: 0.96 }, { scale: 1, duration: 0.32, ease: "power2.out" });
        }
      }
    }

    if (slide.hasFlyDrop) {
      const flyEl = document.getElementById("slide13-fly-drop");
      if (flyEl) {
        if (curStep >= 1) {
          gsap.to(flyEl, {
            yPercent: 0,
            y: 0,
            duration: 0.85,
            ease: "bounce.out",
            onComplete: () => stageMicroShake(6)
          });
        } else {
          gsap.set(flyEl, { yPercent: -112 });
        }
      }
    }

    if (slide.hasLushan) {
      for (let c = 1; c <= 3; c++) {
        const cl = document.getElementById(`lushan-c${c}`);
        if (cl) cl.classList.toggle("visible", curStep >= c);
      }
    }

    // Reveal step-gated elements ([data-step]) with varied choreography
    const allStepEls = stageEl.querySelectorAll("[data-step]");
    allStepEls.forEach((el) => {
      const req = Number(el.dataset.step || 0);
      const visible = curStep >= req;
      el.style.display = visible ? "" : "none";
      if (visible && (animateScene || req === curStep)) {
        runElementAnim(el, el.dataset.anim || "");
      }
    });

    // Cinema backdrop slow settle (Juice 1)
    if (!keepDomInPlace) {
      const bdImg = visualStage.querySelector(".full-backdrop-img");
      if (bdImg && !bdImg.classList.contains("slow-push")) {
        if (animateScene) {
          requestAnimationFrame(() => bdImg.classList.add("settled"));
        } else {
          bdImg.classList.add("settled");
        }
      }

      // Standee entrance on new slide (or step-rebuilt slides like Slide 08!)
      const standees = visualStage.querySelectorAll(".diorama-standee:not([data-step])");
      standees.forEach((st, idx) => {
        const aType = st.dataset.anim || "";
        if (aType && (animateScene || aType === "lunge" || aType === "box-drop" || aType === "stamp")) {
          runElementAnim(st, aType);
        } else if (animateScene) {
          gsap.fromTo(
            st,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.56, delay: 0.05 * idx, ease: "power2.out" }
          );
        }
      });

      if (animateScene) {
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
    }

    // Trigger delayed classroom highlight sweeps & hand-drawn red circles!
    triggerHighlights();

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
    "assets/bg_00_cover.webp", "assets/duo_cover_cloak.webp",
    "assets/hist_918_mukden.webp", "assets/photo_decree.webp", "assets/photo_students.webp",
    "assets/bg_02_xian_off.webp", "assets/zxl_think.webp", "assets/yhc_serious.webp", "assets/hist_zxl_yhc.webp",
    "assets/scale_stand.webp", "assets/scale_beam.webp", "assets/scale_pan_left.webp", "assets/scale_pan_right.webp",
    "assets/scale_ne_map.webp", "assets/scale_cks_shout.webp", "assets/yanan_secret_duo.webp",
    "assets/hist_zxl_portrait.webp", "assets/bg_09_cave.webp",
    "assets/bg_01_luoyang.webp", "assets/prop_shou_plaque.webp", "assets/prop_shou_table.webp", "assets/prop_peach_a.webp", "assets/prop_gift_box.webp",
    "assets/zxl_hold_gift.webp", "assets/zxl_droop.webp", "assets/cks_smug.webp", "assets/cks_hand_refuse.webp",
    "assets/yhc_stand.webp", "assets/zxl_awkward.webp", "assets/cks_angry_full.webp", "assets/hist_xian_trio.webp",
    "assets/bg_05_huaqing_d.webp", "assets/zxl_half_plead.webp", "assets/zxl_half_tears.webp", "assets/cks_half_forehead.webp",
    "assets/bg_04_street.webp", "assets/crowd_students_full.webp", "assets/zxl_salute.webp",
    "assets/bg_03_study.webp", "assets/zxl_firm.webp",
    "assets/bg_06_huaqing_n.webp", "assets/crowd_ne_run.webp", "assets/cks_climb.webp", "assets/cks_barefoot.webp",
    "assets/bg_07_lishan.webp", "assets/prop_rocks.webp", "assets/hist_xibei_daily.webp",
    "assets/zxl_half_firm.webp", "assets/yhc_half_serious.webp", "assets/prop_phone.webp", "assets/prop_telegraph.webp",
    "assets/adjutant_food.webp", "assets/cks_point_mouth.webp", "assets/prop_red_silk.webp", "assets/prop_dentures.webp", "assets/cks_found_teeth.webp",
    "assets/bg_08_nanjing.webp", "assets/hyq_cmd.webp", "assets/szw_mediate.webp", "assets/sml_phone.webp",
    "assets/mao_explain.webp", "assets/zel_coat.webp", "assets/szw_cane.webp", "assets/sml_stride.webp",
    "assets/bg_10_parlor.webp", "assets/zel_forward.webp", "assets/prop_long_tbl.webp",
    "assets/hist_return_nanjing.webp", "assets/bg_12_court.webp", "assets/hist_pardon_doc.webp", "assets/hist_zxl_house_arrest.webp",
    "assets/hist_yhc_portrait.webp", "assets/hist_yhc_family.webp", "assets/hist_77_lugouqiao.webp", "assets/hist_lushan_speech.webp",
    "assets/hist_8th_soldiers.webp", "assets/hist_manifesto_doc.webp", "assets/hist_mao_manifesto.webp",
    "assets/hist_united_flags.webp", "assets/hist_new4th_yeting.webp", "assets/hist_peace_wall.webp", "assets/hist_wuhan_rally.webp",
    "assets/hist_81_manifesto.webp"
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
