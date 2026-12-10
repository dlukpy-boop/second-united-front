/* ==========================================================================
   《西安事變與國共再度合作》v5.0 互動歷史劇場引擎
   8 章 30 幕完整結構 × Juice 1 & 2 美學融合 × 民國 GIS × 真實歷史原照徽章
   ========================================================================== */

(() => {
  const GIS = window.ROC_GIS_DATA;
  const R_EARTH = 6378137.0;
  const scene10CryingPose = new Image();
  scene10CryingPose.src = "assets/zxl_tears_revised10.png";
  const fuseBurstFrames = new Image();
  fuseBurstFrames.src = "assets/fuse_burst_frames.webp";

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
    const dates=["31.10","4.12","12月","9.12","11.12"];
    const progress=[15,32,49,66,81][activeIdx];
    return `<div class="paper-fuse collage-fuse" style="--flame-x:${progress}%;">
      <img class="collage-fuse-base" src="assets/fuse_collage_irregular.webp" alt="">
      <img class="collage-fuse-char" src="assets/fuse_collage_irregular.webp" alt="">
      <div class="collage-fire-position"><img src="assets/fuse_collage_fire.webp" alt="燃燒火頭"></div>
      <canvas id="fuse-animation" class="collage-fuse-explosion" width="580" height="326" hidden role="img" aria-label="爆炸"></canvas>
      <div class="paper-fuse-dates">${dates.map((date,i)=>`<span class="${i===activeIdx?"active":""}">${date}</span>`).join("")}</div>
    </div>`;
  }
  function syncFuseFilm(slide, step) {
    const canvas = document.getElementById("fuse-animation");
    if (!canvas) return;
    const wrapper = canvas.parentElement;
    const explode = slide.num === 12 && step >= 2;
    if (!explode) {
      canvas._burstToken = (canvas._burstToken || 0) + 1;
      cancelAnimationFrame(canvas._burstRaf);
      canvas.dataset.explosionState = "";
      canvas.hidden = true;
      wrapper.classList.remove("has-exploded");
      return;
    }
    if (canvas.dataset.explosionState) return;
    canvas.dataset.explosionState = "loading";
    const token = canvas._burstToken = (canvas._burstToken || 0) + 1;
    const begin = () => {
      if (!canvas.isConnected || canvas._burstToken !== token) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) { canvas.dataset.explosionState = ""; return; }
      let start;
      const paint = (now) => {
        if (!canvas.isConnected || canvas._burstToken !== token) return;
        if (start === undefined) start = now;
        const frame = Math.floor((now - start) / 83);
        if (frame >= 26) {
          canvas.hidden = true;
          canvas.dataset.explosionState = "finished";
          return;
        }
        ctx.clearRect(0, 0, 580, 326);
        ctx.drawImage(fuseBurstFrames, (frame % 6) * 580, Math.floor(frame / 6) * 326,
          580, 326, 0, 0, 580, 326);
        // Draw the first visible burst before removing the bomb, backing and
        // dates in this same paint. The old fuse-only frames are omitted.
        canvas.hidden = false;
        wrapper.classList.add("has-exploded");
        canvas.dataset.explosionState = "playing";
        canvas._burstRaf = requestAnimationFrame(paint);
      };
      canvas._burstRaf = requestAnimationFrame(paint);
    };
    if (fuseBurstFrames.complete && fuseBurstFrames.naturalWidth) begin();
    else fuseBurstFrames.addEventListener("load", begin, { once: true });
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

  // Exact GIS-aligned Ming Great Wall polyline (Shaanxi -> Shanxi -> Hebei/Yanshan -> Shanhaiguan on Bohai Sea)
  const DEFAULT_GREAT_WALL_D =
    "M581.1,402.7 L588.5,403.1 L599.1,401.1 L600.8,393.2 L605.7,396.3 L606.6,392.3 L609.9,382.2 L610.2,378.0 " +
    "L622.1,369.6 L623.7,363.6 L629.5,366.5 L634.4,366.4 L639.9,362.6 L645.9,364.6 L654.1,348.3 L659.7,350.3 " +
    "L666.7,345.5 L670.3,345.0 L673.9,347.2 L680.3,345.1 L684.4,342.2 L684.4,338.8 L687.4,344.3 L692.5,349.4 " +
    "L692.3,355.1 L697.6,355.6 L698.2,361.6 L703.8,362.4 L707.1,360.9 L708.3,353.0 L729.9,341.3 L730.7,339.1 " +
    "L738.1,340.3 L733.7,344.1 L735.8,348.8 L742.5,349.6 L753.9,344.8 L759.9,349.8 L766.3,350.6 L773.2,350.5 " +
    "L774.9,347.6 L779.5,347.2 L782.7,352.1";

  function measureTextPx(str, cjkPx) {
    let total = 0;
    for (const ch of String(str || "")) {
      total += ch.charCodeAt(0) > 255 ? cjkPx : cjkPx * 0.58;
    }
    return total;
  }

  let gisSeq = 0;

  function renderGISMapSVG(cfg) {
    // cfg: { viewBox, occ, occStep1, occSunCenter, occSunRadius, focus, ccp, kmt, arrows, pins, warFlags, showGW, gwLabel, showSMR, containerWidth, containerHeight }
    gisSeq += 1;
    const vb = cfg.viewBox || "450 80 650 580";
    const vbParts = vb.trim().split(/\s+/).map(Number);
    const vbW = vbParts[2] || 650;
    const vbH = vbParts[3] || 580;
    const cW = cfg.containerWidth || 1600;
    const cH = cfg.containerHeight || 900;
    // Exact SVG units per rendered pixel (accounts for preserveAspectRatio="xMidYMid slice")
    const u = 1 / Math.max(cW / vbW, cH / vbH);

    const occSet = new Set(cfg.occ || []);
    const occStep1Set = new Set(cfg.occStep1 || []);
    const focusSet = new Set(cfg.focus || []);
    const ccpSet = new Set(cfg.ccp || []);
    const kmtSet = new Set(cfg.kmt || []);
    const labelProvs = new Set(cfg.labels || [
      "heilongjiang", "jilin", "liaoning", "jehol", "chahaer", "suiyuan",
      "hebei", "shanxi", "shaanxi", "gansu", "henan", "shandong", "jiangsu", "anhui", "hubei", "jiangxi"
    ]);

    const provPaths = GIS.provinces.map((p) => {
      let cls = "gis-prov";
      if (!occSet.has(p.id)) {
        if (focusSet.has(p.id)) cls += " focus";
        else if (ccpSet.has(p.id)) cls += " ccp";
        else if (kmtSet.has(p.id)) cls += " kmt";
      }
      return `<path d="${p.d}" data-prov-id="${p.id}" class="${cls}" />`;
    }).join("");

    // Rising Sun War Flag (旭日軍旗間線) Clipped Directly Inside Occupied Territories
    const rayAngles = Array.from({ length: 16 }, (_, i) => i * 22.5);
    const [sunX, sunY] = cfg.occSunCenter || [846, 258];
    const sunR = cfg.occSunRadius || 27;
    const occProvsBase = GIS.provinces.filter((p) => occSet.has(p.id));
    const occProvsStep1 = GIS.provinces.filter((p) => occStep1Set.has(p.id));
    const clipBaseId = `occ-flag-base-${gisSeq}`;
    const clipStep1Id = `occ-flag-step1-${gisSeq}`;

    const warFlagRaysArtwork = `
      <rect x="-400" y="-400" width="2200" height="1800" fill="#f7eed8" />
      <g transform="translate(${sunX}, ${sunY})">
        ${rayAngles.map((ang) => `<polygon points="0,0 -88.6,-900 88.6,-900" transform="rotate(${ang})" fill="#c42217" opacity="0.82" />`).join("")}
        <circle cx="0" cy="0" r="${sunR}" fill="#bd1d13" />
      </g>
    `;

    const occBaseSVG = occProvsBase.length
      ? `
        <g class="gis-occ-flag-zone">
          <g clip-path="url(#${clipBaseId})">${warFlagRaysArtwork}</g>
          ${occProvsBase.map((p) => `<path d="${p.d}" fill="none" stroke="#6e120c" stroke-width="${(2.3 * u).toFixed(2)}" stroke-linejoin="round" />`).join("")}
        </g>
      `
      : "";

    const occStep1SVG = occProvsStep1.length
      ? `
        <g class="gis-occ-flag-zone-step1" data-step="1">
          <g clip-path="url(#${clipStep1Id})">${warFlagRaysArtwork}</g>
          ${occProvsStep1.map((p) => `<path d="${p.d}" fill="none" stroke="#6e120c" stroke-width="${(2.3 * u).toFixed(2)}" stroke-linejoin="round" />`).join("")}
        </g>
      `
      : "";

    const rivers = (GIS.rivers || []).map((r) =>
      `<path d="${r.d}" fill="none" stroke="#5c8ca8" stroke-width="${(2.6 * u).toFixed(2)}" opacity="0.58" />`
    ).join("");

    const gwSources = (GIS.greatWall && GIS.greatWall.length) ? GIS.greatWall : [DEFAULT_GREAT_WALL_D];
    const gw = cfg.showGW
      ? gwSources.map((d) => `
          <g class="gis-great-wall">
            <path d="${d}" fill="none" stroke="rgba(249,243,228,0.9)" stroke-width="${(8.6 * u).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" />
            <path d="${d}" fill="none" stroke="#4a3019" stroke-width="${(4.4 * u).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" />
            <path d="${d}" fill="none" stroke="#3b2411" stroke-width="${(7.8 * u).toFixed(2)}" stroke-dasharray="${(4.2 * u).toFixed(2)} ${(7.2 * u).toFixed(2)}" />
            <path d="${d}" fill="none" stroke="#deb162" stroke-width="${(1.8 * u).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" />
          </g>
        `).join("") + (cfg.gwLabel ? `
          <g transform="translate(${cfg.gwLabel.x}, ${cfg.gwLabel.y}) rotate(${cfg.gwLabel.rot || 0})">
            <rect x="${(-52 * u).toFixed(2)}" y="${(-13 * u).toFixed(2)}" width="${(104 * u).toFixed(2)}" height="${(24 * u).toFixed(2)}" rx="${(2 * u).toFixed(2)}" fill="rgba(246,236,214,0.92)" stroke="#4a3019" stroke-width="${(1.5 * u).toFixed(2)}" />
            <text x="0" y="${(5 * u).toFixed(2)}" text-anchor="middle" fill="#4a3019" font-family="'Noto Serif TC', serif" font-size="${(16 * u).toFixed(2)}" font-weight="900" letter-spacing="${(1.5 * u).toFixed(2)}">萬里長城</text>
          </g>
        ` : "")
      : "";

    const smr = cfg.showSMR
      ? (GIS.smr || []).map((d) => `<path d="${d}" fill="none" stroke="#181614" stroke-width="2.8" /><path d="${d}" fill="none" stroke="#efb92e" stroke-width="1.5" stroke-dasharray="5 5" />`).join("")
      : "";

    const jidong = cfg.showJidong && GIS.jidong
      ? `<path d="${GIS.jidong}" fill="rgba(239,185,46,0.65)" stroke="#141311" stroke-width="1.5" stroke-dasharray="3 2" />`
      : "";

    const provLabels = GIS.provinces
      .filter((p) => labelProvs.has(p.id))
      .map((p) => `<text x="${p.cx}" y="${p.cy}" text-anchor="middle" class="gis-prov-lbl" style="font-size:${(21 * u).toFixed(2)}px; stroke-width:${(4.8 * u).toFixed(2)}px;">${p.name_28_45}</text>`)
      .join("");

    const warFlags = (cfg.warFlags || []).map((wf, idx) => {
      const [fx, fy] = (wf.x !== undefined && wf.y !== undefined) ? [wf.x, wf.y] : projectLonLat(wf.lon, wf.lat);
      const sc = u * (wf.scale || 1);
      const clipId = `wf-clip-${gisSeq}-${idx}`;
      const stepAttr = wf.step !== undefined ? `data-step="${wf.step}"` : "";
      const clothPath = "M 1.5,-80 C 24,-87 48,-72 72,-79 L 70,-33 C 47,-26 24,-41 1.5,-34 Z";
      const raysSVG = rayAngles.map((ang) =>
        `<polygon points="0,0 -4.8,-58 4.8,-58" transform="rotate(${ang})" fill="#b91d14" />`
      ).join("");
      return `
        <g transform="translate(${fx.toFixed(1)}, ${fy.toFixed(1)})">
          <g transform="scale(${sc.toFixed(4)})">
            <g class="gis-war-flag" ${stepAttr}>
              <defs>
                <clipPath id="${clipId}"><path d="${clothPath}" /></clipPath>
              </defs>
              <ellipse cx="4" cy="2" rx="22" ry="6.5" fill="rgba(22, 15, 11, 0.36)" />
              <g transform="rotate(-9)">
                <path d="${clothPath}" transform="translate(4, 5)" fill="rgba(20, 14, 10, 0.42)" />
                <path d="${clothPath}" fill="#fcf7eb" stroke="#fcf7eb" stroke-width="6.5" stroke-linejoin="round" />
                <g clip-path="url(#${clipId})">
                  <rect x="-10" y="-95" width="96" height="75" fill="#f6ecd5" />
                  <g transform="translate(29, -56.5)">
                    ${raysSVG}
                    <circle cx="0" cy="0" r="11.2" fill="#b91d14" />
                  </g>
                </g>
                <path d="${clothPath}" fill="none" stroke="#241a13" stroke-width="1.9" stroke-linejoin="round" />
                <rect x="-2.4" y="-83" width="4.8" height="86" rx="2" fill="#633c1d" stroke="#1e150f" stroke-width="1.6" />
                <circle cx="0" cy="-86.5" r="5.2" fill="#eab949" stroke="#1e150f" stroke-width="1.6" />
              </g>
            </g>
          </g>
        </g>
      `;
    }).join("");

    const arrows = (cfg.arrows || []).map((a, idx) => {
      const pts = a.pts.map((pt) => Array.isArray(pt) ? projectLonLat(pt[0], pt[1]) : [pt.x, pt.y]);
      let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
      if (pts.length === 2) {
        const mx = (pts[0][0] + pts[1][0]) / 2 + (a.curveX || 0);
        const my = (pts[0][1] + pts[1][1]) / 2 + (a.curveY || -18);
        d += ` Q${mx.toFixed(1)},${my.toFixed(1)} ${pts[1][0].toFixed(1)},${pts[1][1].toFixed(1)}`;
      } else {
        for (let i = 1; i < pts.length; i++) d += ` L${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)}`;
      }
      const color = a.color || "#b3180e";
      const sw = (a.pxWidth ? a.pxWidth * u : (a.width || 4.2)).toFixed(2);
      const inkW = (Number(sw) + 8.4 * u).toFixed(2);
      const haloW = (Number(sw) + 5.6 * u).toFixed(2);
      const stepAttr = a.step !== undefined ? `data-step="${a.step}"` : "";
      let badgeSVG = "";
      if (a.badge) {
        const [bx, by] = (a.badge.x !== undefined) ? [a.badge.x, a.badge.y] : projectLonLat(a.badge.lon, a.badge.lat);
        const bText = a.badge.text;
        const bw = (measureTextPx(bText, 19) + 22) * u;
        const bh = 30 * u;
        badgeSVG = `
          <g transform="translate(${bx.toFixed(1)}, ${by.toFixed(1)})">
            <rect x="${(-bw / 2 + 3 * u).toFixed(2)}" y="${(-bh / 2 + 3 * u).toFixed(2)}" width="${bw.toFixed(2)}" height="${bh.toFixed(2)}" fill="rgba(18,13,10,0.45)" />
            <rect x="${(-bw / 2).toFixed(2)}" y="${(-bh / 2).toFixed(2)}" width="${bw.toFixed(2)}" height="${bh.toFixed(2)}" fill="#a81b12" stroke="#f7ebd2" stroke-width="${(1.8 * u).toFixed(2)}" />
            <text x="0" y="${(6.5 * u).toFixed(2)}" text-anchor="middle" fill="#fff8eb" font-family="'Noto Serif TC', serif" font-size="${(18.5 * u).toFixed(2)}" font-weight="900">${bText}</text>
          </g>
        `;
      }
      return `
        <g class="gis-arrow-group" ${stepAttr}>
          <path d="${d}" fill="none" stroke="rgba(32,22,16,0.55)" stroke-width="${inkW}" stroke-linecap="round" />
          <path d="${d}" fill="none" stroke="rgba(252,247,235,0.96)" stroke-width="${haloW}" stroke-linecap="round" />
          <path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" marker-end="url(#arr-${color === '#1d4d8c' ? 'blue' : 'red'})" class="gis-anim-arrow" data-idx="${idx}" />
          ${badgeSVG}
        </g>
      `;
    }).join("");

    // Clean 1930s Republic Parchment & Ink Cartographic Callout Plaques
    const pins = (cfg.pins || []).map((pin) => {
      const [x, y] = (pin.x !== undefined && pin.y !== undefined) ? [pin.x, pin.y] : projectLonLat(pin.lon, pin.lat);
      const kind = pin.kind || (pin.color === "#1d4d8c" ? "city" : "incident");
      const dx = pin.dx || 0;
      const dy = pin.dy || -18;
      const stepAttr = pin.step !== undefined ? `data-step="${pin.step}"` : "";

      const theme = kind === "pass"
        ? { accent: "#6b3414", face: "#f6e7c4", border: "#332010", text: "#21160d", tagText: "#ffe9a6" }
        : kind === "city"
          ? { accent: "#1d4470", face: "#fbf4e3", border: "#201a15", text: "#1a1612", tagText: "#f8f3e6" }
          : { accent: "#b31d14", face: "#fbf4e3", border: "#241914", text: "#1f1612", tagText: "#fff7ea" };

      const fPx = pin.screenFont || 23;
      const tagPx = 18;
      const padX = 16;
      const labelW = measureTextPx(pin.label, fPx) + padX * 2;
      const tagW = pin.tag ? (measureTextPx(pin.tag, tagPx) + 20) : 8;
      const totalW = (tagW + labelW) * u;
      const boxH = (fPx + 17) * u;
      const leftX = -totalW / 2;
      const topY = -boxH / 2;

      const dist = Math.hypot(dx, dy);
      const leaderSVG = dist > 14 * u
        ? `<line x1="0" y1="0" x2="${dx.toFixed(1)}" y2="${dy.toFixed(1)}" stroke="rgba(250,244,230,0.9)" stroke-width="${(4.6 * u).toFixed(2)}" stroke-linecap="round" />
           <line x1="0" y1="0" x2="${dx.toFixed(1)}" y2="${dy.toFixed(1)}" stroke="${theme.border}" stroke-width="${(2.0 * u).toFixed(2)}" stroke-linecap="round" />`
        : "";

      let markerSVG = "";
      if (kind === "pass") {
        // Simple, crisp cartographic pass node on the Great Wall
        const s = (8.8 * u).toFixed(2);
        const sIn = (3.8 * u).toFixed(2);
        markerSVG = `
          <rect x="${-s}" y="${-s}" width="${(17.6 * u).toFixed(2)}" height="${(17.6 * u).toFixed(2)}" fill="#f6e7c4" stroke="#332010" stroke-width="${(2.6 * u).toFixed(2)}" />
          <rect x="${-sIn}" y="${-sIn}" width="${(7.6 * u).toFixed(2)}" height="${(7.6 * u).toFixed(2)}" fill="#7a3214" />
        `;
      } else if (kind === "city") {
        markerSVG = `
          <circle cx="0" cy="0" r="${(9.2 * u).toFixed(2)}" fill="#fbf5e6" stroke="#1d4470" stroke-width="${(2.6 * u).toFixed(2)}" />
          <circle cx="0" cy="0" r="${(3.8 * u).toFixed(2)}" fill="#1d4470" />
        `;
      } else {
        markerSVG = `
          ${pin.pulse ? `<circle cx="0" cy="0" r="${(18 * u).toFixed(2)}" class="gis-pulse-ring" />` : ""}
          <circle cx="0" cy="0" r="${(9.8 * u).toFixed(2)}" fill="#fbf5e6" stroke="#b31d14" stroke-width="${(2.8 * u).toFixed(2)}" />
          <circle cx="0" cy="0" r="${(4.5 * u).toFixed(2)}" fill="#b31d14" />
        `;
      }

      const tagBlockWidth = tagW * u;
      const labelCenterX = leftX + tagBlockWidth + (labelW * u) / 2;

      return `
        <g class="gis-pin-callout" ${stepAttr} transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
          ${leaderSVG}
          ${markerSVG}
          <g transform="translate(${dx}, ${dy})">
            <rect x="${(leftX + 4.5 * u).toFixed(2)}" y="${(topY + 4.5 * u).toFixed(2)}" width="${totalW.toFixed(2)}" height="${boxH.toFixed(2)}" fill="rgba(18, 13, 9, 0.48)" />
            <rect x="${leftX.toFixed(2)}" y="${topY.toFixed(2)}" width="${totalW.toFixed(2)}" height="${boxH.toFixed(2)}" fill="${theme.face}" stroke="${theme.border}" stroke-width="${(2.3 * u).toFixed(2)}" />
            <rect x="${leftX.toFixed(2)}" y="${topY.toFixed(2)}" width="${tagBlockWidth.toFixed(2)}" height="${boxH.toFixed(2)}" fill="${theme.accent}" />
            ${pin.tag ? `
              <line x1="${(leftX + tagBlockWidth).toFixed(2)}" y1="${topY.toFixed(2)}" x2="${(leftX + tagBlockWidth).toFixed(2)}" y2="${(topY + boxH).toFixed(2)}" stroke="${theme.border}" stroke-width="${(1.8 * u).toFixed(2)}" />
              <text x="${(leftX + tagBlockWidth / 2).toFixed(2)}" y="${(tagPx * 0.36 * u).toFixed(2)}" text-anchor="middle" fill="${theme.tagText}" font-family="'Noto Serif TC', serif" font-size="${(tagPx * u).toFixed(2)}" font-weight="900">${pin.tag}</text>
            ` : ""}
            ${pin.emblem ? `<svg x="${leftX - 42 * u}" y="${-19 * u}" width="${38 * u}" height="${38 * u}" viewBox="0 0 40 40">
              ${pin.emblem === "ccp" ? document.querySelector("#btn-ctx-ccp svg").innerHTML : '<circle cx="20" cy="20" r="19" fill="#174a91" stroke="#f5efdf" stroke-width="2"/>' + Array.from({length:12}, (_,i) => '<polygon points="20,4 17,15 23,15" fill="white" transform="rotate('+i*30+' 20 20)"/>').join("") + '<circle cx="20" cy="20" r="8" fill="white" stroke="#174a91" stroke-width="1.2"/>'}
            </svg>` : ""}
            <text x="${labelCenterX.toFixed(2)}" y="${(fPx * 0.36 * u).toFixed(2)}" text-anchor="middle" fill="${theme.text}" font-family="'Noto Serif TC', serif" font-size="${(fPx * u).toFixed(2)}" font-weight="900">${pin.label}</text>
          </g>
        </g>
      `;
    }).join("");

    return `
      <div class="gis-stage-box">
        <svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="gisOcean" cx="58%" cy="50%" r="72%">
              <stop offset="0%" stop-color="#d2e0e8" />
              <stop offset="100%" stop-color="#a6becd" />
            </radialGradient>
            ${occProvsBase.length ? `<clipPath id="${clipBaseId}">${occProvsBase.map((p) => `<path d="${p.d}" />`).join("")}</clipPath>` : ""}
            ${occProvsStep1.length ? `<clipPath id="${clipStep1Id}">${occProvsStep1.map((p) => `<path d="${p.d}" />`).join("")}</clipPath>` : ""}
            <marker id="arr-red" viewBox="0 0 10 10" refX="7.2" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#b3180e" />
            </marker>
            <marker id="arr-blue" viewBox="0 0 10 10" refX="7.2" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4d8c" />
            </marker>
          </defs>
          <rect x="-500" y="-500" width="2400" height="2000" fill="url(#gisOcean)" />
          <path d="${GIS.landPath}" fill="#e2d9c5" stroke="#857968" stroke-width="${(2.2 * u).toFixed(2)}" />
          ${provPaths}
          ${occBaseSVG}
          ${occStep1SVG}
          ${rivers}
          ${jidong}
          ${gw}
          ${smr}
          ${provLabels}
          ${arrows}
          ${warFlags}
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
  function buildPhotoFlat({ src, alt, caption, kind = "photo", posStyle, rot = 0, contain = false, imgClass = "", hideZoomHint = false, capClass = "", badgePos = "", medallion = null, step = 0 }) {
    const medHTML = medallion
      ? `<div class="stage-medallion ${medallion.cls || ""}">
           <span class="sm-big">${medallion.big}</span>
           <span class="sm-sub">${medallion.sub}</span>
         </div>`
      : "";
    const cls = [contain ? "contain-doc" : "", imgClass].filter(Boolean).join(" ");
    return `
      <figure class="framed-photo-flat" data-step="${step}" data-zoom-src="${src}" data-zoom-cap="${caption}" data-zoom-kind="${kind}" style="${posStyle} transform: rotate(${rot}deg);">
        <div class="framed-photo-inner">
          <img src="${src}" alt="${alt || caption}" class="${cls}" />
          ${histBadgeHTML(kind, badgePos)}
        </div>
        ${caption ? `<figcaption class="framed-photo-cap ${capClass}"><span>${caption}</span>${hideZoomHint ? "" : '<span style="opacity:0.55;font-size:13px;white-space:nowrap;">點擊放大 ⊕</span>'}</figcaption>` : ""}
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
      inPlaceStep: true,
      jp: {
        year: "1931 — 1935",
        title: "由侵佔東北到進逼華北",
        body: "1931年關東軍發動九一八事變侵佔東北三省，1932年扶植偽滿洲國，1933年後更侵佔熱河並把勢力伸入山海關以內的華北地區。",
        photo: "assets/hist_918_mukden.webp",
        photoCap: "1931年9月・日軍侵入瀋陽城歷史原照"
      },
      ccp: {
        year: "1931 — 1934",
        title: "紅軍反圍剿與抗日號召",
        body: "九一八事變後中共發表抗日宣言並支援東北抗日武裝，同時在江西中央蘇區應對國民政府多次軍事圍剿。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = renderGISMapSVG({
          viewBox: "495 132 560 315",
          occ: ["heilongjiang", "jilin", "liaoning"],
          occStep1: ["jehol"],
          occSunCenter: [846, 258],
          occSunRadius: 27,
          focus: ["jehol", "hebei", "chahaer"],
          labels: ["liaoning", "jehol", "suiyuan", "hebei", "shanxi", "shandong"],
          showGW: true,
          gwLabel: { x: 622, y: 368, rot: -16 },
          showSMR: false,
          showJidong: false,
          arrows: [
            { pts: [[123.43, 41.8], { x: 791.0, y: 344.5 }], curveY: -8, color: "#b3180e", pxWidth: 9.5, step: 1 },
            {
              pts: [{ x: 773.5, y: 353.8 }, [117.35, 38.82]],
              curveY: 8,
              color: "#b3180e",
              pxWidth: 9.5,
              step: 1,
              badge: { x: 753, y: 391, text: "1933年後・推進關內" }
            }
          ],
          pins: [
            { lon: 123.43, lat: 41.8, kind: "incident", label: "瀋陽（九一八）", pulse: true, dx: 58, dy: -12, screenFont: 24 },
            { x: 781.8, y: 350.8, kind: "pass", label: "山海關", dx: 48, dy: 28, screenFont: 24 },
            { lon: 116.4, lat: 39.9, kind: "city", label: "北平", dx: -42, dy: -17, screenFont: 24 }
          ]
        });
        elNar.innerHTML = `
          <div style="position:absolute; left:0; right:0; bottom:0; height:145px; background:linear-gradient(to top, rgba(12,12,14,0.68) 0%, rgba(12,12,14,0) 100%); pointer-events:none; z-index:18;"></div>

          <!-- 右上進取版大型舞台吊牌（第 0 拍亮 1931 九一八，第 1 拍展開 1933 推進關內副牌） -->
          <div class="hanging-date-plaque is-hero" data-step="0" data-anim="drop-plaque" style="right:44px;width:520px; --symmetric-cords:1;">
            <div class="hdp-cords" aria-hidden="true"><span></span><span></span></div>
            <div class="hdp-board is-alert">
              <div class="hdp-hero-kicker">
                <span>侵華起點・九一八事變</span>
                <span class="hdp-hero-kicker-tag">民國二十年</span>
              </div>
              <div class="hdp-hero-main">
                <span class="hdp-hero-year">1931</span>
                <div class="hdp-hero-md">
                  <span class="hdp-hero-day">9月18日</span>
                  <span class="hdp-hero-loc">中國東北・瀋陽</span>
                </div>
              </div>
            </div>
            <div class="hdp-hero-subbar" style="position:absolute;left:0;right:0;top:100%;box-sizing:border-box;" data-step="1" data-anim="rush-right">
              <span class="sub-yr">1933年後</span>
              <span>越過長城 ➔ 向山海關以內推進</span>
            </div>
          </div>

          <div class="juice-slide-header pos-br">
            <span class="jsh-num" style="color:#efb92e;">01</span>
            <h2 class="jsh-title" style="color:#f5f1e6; text-shadow:0 5px 24px rgba(0,0,0,0.85);">日本侵華</h2>
          </div>

          <!-- 左上主文卡：第 0 拍先出「國共分裂→內戰→乘機侵華」引子，第 1 拍接九一八與入關進程 -->
          ${buildCard({
            posStyle: "left: 44px; top: 82px; width: 675px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            extraHTML: `
              <div class="date-chip-row" style="margin-bottom:14px;">
                <span class="date-chip">1927 國共分裂・內戰</span>
                <span class="date-chip is-red">1931 日本乘機侵華</span>
              </div>
              <p class="card-body-p">國共分裂後，中國陷入內戰，日本<span class='hl-red nw'>乘機侵華。</span></p>
              <p class="card-body-p" data-step="1"><span class='hl-red nw'>九一八事變</span>後，日本侵佔東北，並於<span class='nw'>1933年後</span>逐步向<span class='hl-ochre nw'>山海關以內</span><span class='nw'>推進。</span></p>
            `,
            step: 0
          })}

          <!-- 左下復古軍事地圖圖例 -->
          <div class="gis-map-legend">
            <span class="gml-title">地圖圖例</span>
            <span class="gml-item">
              <svg width="28" height="22" viewBox="0 0 28 22" aria-hidden="true">
                <rect x="2" y="2" width="24" height="16" fill="#f6ecd5" stroke="#231a14" stroke-width="1.6"/>
                <g transform="translate(11,10)" fill="#b91d14">
                  <polygon points="0,0 -1.6,-9 1.6,-9"/><polygon points="0,0 -1.6,-9 1.6,-9" transform="rotate(45)"/>
                  <polygon points="0,0 -1.6,-9 1.6,-9" transform="rotate(90)"/><polygon points="0,0 -1.6,-9 1.6,-9" transform="rotate(135)"/>
                  <polygon points="0,0 -1.6,-9 1.6,-9" transform="rotate(180)"/><polygon points="0,0 -1.6,-9 1.6,-9" transform="rotate(225)"/>
                  <polygon points="0,0 -1.6,-9 1.6,-9" transform="rotate(270)"/><polygon points="0,0 -1.6,-9 1.6,-9" transform="rotate(315)"/>
                  <circle cx="0" cy="0" r="3.6"/>
                </g>
              </svg>
              <span>日軍佔領區</span>
            </span>
            <span class="gml-item">
              <svg width="30" height="18" viewBox="0 0 30 18" aria-hidden="true">
                <line x1="2" y1="11" x2="28" y2="11" stroke="#4a3019" stroke-width="4"/>
                <line x1="2" y1="9" x2="28" y2="9" stroke="#3b2411" stroke-width="7" stroke-dasharray="4 5"/>
                <line x1="2" y1="11" x2="28" y2="11" stroke="#deb162" stroke-width="1.6"/>
              </svg>
              <span>萬里長城・山海關</span>
            </span>
            <span class="gml-item">
              <svg width="28" height="16" viewBox="0 0 28 16" aria-hidden="true">
                <line x1="2" y1="8" x2="21" y2="8" stroke="#c41e14" stroke-width="4" stroke-linecap="round"/>
                <polygon points="19,3 27,8 19,13" fill="#c41e14"/>
              </svg>
              <span>日軍推進方向</span>
            </span>
          </div>
        `;
      }
    },

    {
      num: 2,
      code: "02",
      chapter: "第一章　國難當前",
      title: "先安內後攘外",
      mood: "mood-kmt",
      wings: [
        { style: "right: 5%; top: 8%; width: 43%; height: 79%; background: #f2efe3; clip-path: polygon(2% 1%, 99% 0%, 100% 98%, 0% 95%);" },
        { style: "left: 8%; bottom: 6%; width: 47%; height: 54%; background: #ebb931; clip-path: polygon(2% 4%, 100% 0%, 98% 96%, 0% 92%);" }
      ],
      steps: 2,
      inPlaceStep: true,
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
          <div class="diorama-standee brain-base-pose" id="s02-base-pose" data-anim="paper-slide-left" style="left: 4%; bottom: 0; height: 79%; z-index: 15; transform-origin: 54% 21%;">
            <img src="assets/cks_forehead.webp" alt="蔣介石" />
            <div class="char-tag-pill" style="left:24%;top:36%;bottom:auto;transform:none;font-size:25px;">蔣介石</div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">02</span>
            <h2 class="jsh-title">先安內後攘外</h2>
          </div>

          <button id="s02-head-hover" class="s02-head-hover" aria-label="放大蔣介石大腦圖"></button>
          <svg class="s02-head-pointer" id="s02-head-pointer" viewBox="0 0 400 220" style="width:400px; height:220px;" fill="none" aria-hidden="true">
            <circle cx="24" cy="44" r="14" fill="rgba(239, 185, 46, 0.28)" stroke="#efb92e" stroke-width="2.5" />
            <circle cx="24" cy="44" r="6" fill="#efb92e" stroke="#141311" stroke-width="2" />
            <path id="s02-pointer-path" d="M 32 44 L 180 100 L 326 180" stroke="#141311" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
            <path id="s02-pointer-path-inner" d="M 32 44 L 180 100 L 326 180" stroke="#f7cf47" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>

          <!-- 新版大腦圖：局部推近蔣介石頭部後對準同一位置揭示 -->
          <div class="brain-cutaway" id="s02-brain-cutaway" style="left:470px; top:270px; width:360px;" tabindex="0" aria-label="放大蔣介石大腦圖">
            <img src="assets/cks_brain_cutaway.png" alt="蔣介石扶額，腦內以安內、剿共等字牌呈現先安內後攘外的政策" />
          </div>

          ${buildPhotoFlat({
            src: "assets/photo_decree.webp",
            caption: "蔣介石親筆「安內攘外」手稿",
            kind: "doc",
            contain: true,
            posStyle: "right: 54px; top: 96px; width: 525px; height: 635px;",
            rot: 1.2,
            medallion: { big: "國策", sub: "1931–36", cls: "ochre is-spin-hero" },
            step: 0
          })}

          <article class="collage-card cut-b interactive" id="s02-card" data-step="0" style="left: 54px; bottom: 38px; width: 720px; z-index: 25;">
            <div class="card-stack">
              <div class="card-shadow" aria-hidden="true"></div>
              <div class="card-backing backing-ochre" aria-hidden="true"></div>
              <div class="card-face">
                <p class="card-body-p"><span class='nw'>蔣介石</span>堅持<span class='hl-ochre nw'>「攘外必先安內」</span>，集中兵力圍剿紅軍，對日軍的<span class='nw'>進逼</span><span class='nw'>一再退讓。</span></p>
                <p class="card-body-p">日軍其後逐步向<span class='hl-red nw'>關內</span>（<span class='nw'>山海關以內</span>）<span class='nw'>推進。</span></p>
              </div>
            </div>
          </article>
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
      inPlaceStep: true,
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="diorama-standee" data-anim="paper-slide-left" style="left: 3.5%; bottom: 0; height: 78%; z-index: 15;">
            <img src="assets/mao_explain.webp" alt="毛澤東" />
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">03</span>
            <h2 class="jsh-title">八一宣言</h2>
          </div>

          <img src="assets/long_march_logo.png" alt="長征途中" data-anim="march-logo-enter" style="position:absolute;left:440px;top:205px;width:445px;height:135px;object-fit:contain;filter:drop-shadow(5px 7px 3px rgba(43,31,20,0.28));z-index:20;" data-step="0" />
          ${buildPhotoFlat({
            src: "assets/manifesto_user.webp",
            caption: "1935年・中共《抗日救國宣言》（《八一宣言》）原件",
            kind: "doc",
            contain: false,
            posStyle: "right: 68px; top: 94px; width: 495px; height: 655px;",
            rot: 1.3,
            medallion: { big: "8.1", sub: "1935 署期", cls: "ochre" },
            step: 0
          })}

          ${buildCard({
            posStyle: "left: 295px; top: 382px; width: 715px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            extraHTML: `
              <div class="date-chip-row">
                <span class="date-chip is-red">1935年8月1日署期</span>
                <span class="date-chip">同年10月1日在巴黎刊出</span>
              </div>
              <p class="card-body-p" style="font-size:33px;">中共在<span class='nw'>《為抗日救國告全體同胞書》</span>（<span class='hl-red nw'>《八一宣言》</span>）中，呼籲停止內戰，建立<span class='hl-ochre nw'>抗日民族統一戰線</span>，聯合抗日。</p>
            `,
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
      steps: 3,
      inPlaceStep: true,
      jp: {
        year: "1935.11 — 12",
        title: "策動「華北五省自治」",
        body: "日軍扶植「冀東防共自治政府」，企圖使河北、察哈爾、綏遠、山西、山東脫離中央，直接激起北平學生怒吼。",
        photo: "assets/jidong_government_user.webp",
        photoCap: "冀東防共自治政府門前歷史照片"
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
          ${hangingPlaqueHTML({ date: "1935 年 12 月 9 日", place: "北平", style: "right: 52px; --symmetric-cords: 1;", step: 0 })}
          <figure data-step="2" data-anim="paper-slide-left" style="position:absolute;left:38px;top:150px;width:500px;margin:0;z-index:24;background:#f5efdf;border:3px solid #28231d;padding:10px;box-shadow:8px 10px 0 rgba(0,0,0,.5);pointer-events:auto;">
            <img src="assets/north_china_1935_user.webp" alt="1935年東北及華北形勢示意圖" style="display:block;width:100%;height:410px;object-fit:contain;">
            <figcaption style="font:700 22px/1.4 var(--font-serif);color:#25211c;margin-top:8px;">日軍已佔領東北及熱河，進一步威脅華北。<br>紅色斜線顯示日本企圖推動<br><span style="white-space:nowrap;">「華北五省自治」的範圍。</span></figcaption>
          </figure>
          ${buildCard({
            posStyle: "right: 48px; bottom: 44px; width: 850px;",
            cut: "cut-d",
            backing: "backing-vermilion",
            paragraphs: [
              "日本企圖推動<span class='hl-red nw'>華北自治</span>。北平學生上街示威，反對華北自治，要求國民政府<span class='hl-ochre nw'>停止內戰、一致抗日</span>。",
              "一二九運動推動了各地的抗日救亡運動。"
            ],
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
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img" src="assets/bg_02_xian_off.webp" alt="西安軍政辦公室紙板場景" />
            <div class="full-backdrop-vignette"></div>

            <!-- 左側楊虎城（避開左上合照與上方文卡，面孔完整無遮擋） -->


            <!-- 右側張學良（收近天秤右側，與天秤構成同一視覺組） -->


            <!-- 中下方四層分層天秤（支柱底座徹底清邊、橫樑旋轉、兩側托盤永遠水平） -->

          </div>
        `;
        elNar.innerHTML = `
            <div class="diorama-standee" data-step="0" data-anim="paper-slide-right" style="right: 10%; bottom: 4%; height: 70%; z-index: 26;">
              <img src="assets/zxl_think.webp" alt="張學良沉思" />
              <div class="char-tag-pill" style="left:auto;right:-26px;top:27%;bottom:auto;transform:translateX(65%);font-size:23px;padding:7px 16px;">張學良・東北軍</div>
            </div>
            <div class="diorama-standee" data-step="0" data-anim="paper-rise" style="left: 35%; bottom: 4%; height: 72%; z-index: 26;">
              <img src="assets/yhc_stand.webp" alt="楊虎城" />
              <div class="char-tag-pill" style="left:0;top:37%;bottom:auto;transform:translateX(-65%);font-size:23px;padding:7px 16px;">楊虎城・西北軍</div>
            </div>
            <div class="dilemma-scale-stage" id="dilemma-scale-stage" style="left:66%;z-index:30;bottom: 14px; width: 580px; height: 390px;">
              <div class="scale-layer scale-beam-layer" id="scale-beam">
                <img class="scale-part" src="assets/scale_beam.webp" alt="天秤橫樑" />
              </div>
              <div class="scale-pan-group" id="scale-pan-left">
                <img class="scale-part" src="assets/scale_pan_left.webp" alt="天秤左托盤" />
                <img class="scale-item-ne" id="scale-item-ne" role="button" tabindex="0" aria-label="增加抗日一側重量" style="pointer-events:auto;cursor:pointer;" src="assets/scale_ne_map.webp" alt="東北地圖：渴望抗日、收復失地" />
              </div>
              <div class="scale-pan-group" id="scale-pan-right">
                <img class="scale-part" src="assets/scale_pan_right.webp" alt="天秤右托盤" />
                <img class="scale-item-cks" id="scale-item-cks" role="button" tabindex="0" aria-label="增加剿共一側重量" style="pointer-events:auto;cursor:pointer;" src="assets/scale_cks_shout.webp" alt="蔣介石雙手高喊剿共" />
              </div>
              <div class="scale-layer scale-stand-layer">
                <img class="scale-part" src="assets/scale_stand.webp" alt="天秤支柱底座" />
              </div>
            </div>

          <div class="juice-slide-header pos-bl" style="left: 32px; bottom: 18px;">
            <span class="jsh-num">05</span>
            <h2 class="jsh-title">東北軍的困境</h2>
          </div>

          <!-- 左上直幅歷史原照：全張按比例放入，保留兩人完整面孔，單行圖說 -->
          ${buildPhotoFlat({
            src: "assets/hist_zxl_yhc.webp",
            caption: "張學良與楊虎城合影",
            kind: "photo",
            imgClass: "fit-full",
            hideZoomHint: true,
            capClass: "single-line",
            posStyle: "left: 38px; top: 80px; width: 226px; height: 325px;",
            rot: -1.2,
            step: 0
          })}

          <!-- 東北軍抗日三因短標（第 1 拍跟左盤東北地圖同步現身） -->
          <div class="ne-factors-strip" style="width:315px;bottom:145px;pointer-events:auto;z-index:35;" data-step="1" data-anim="rush-left">
            <div class="ne-factor-chip" style="font-size:23px;padding:10px 14px;border-left:9px solid #c52b20;box-shadow:5px 5px 0 #b68c32;transform:rotate(-1deg);pointer-events:auto;cursor:pointer;" id="s05-father-trigger" role="button" tabindex="0" aria-expanded="false">張學良有殺父之仇 ＋</div>
            <div class="ne-factor-chip" style="font-size:23px;padding:10px 14px;border-left:9px solid #c52b20;box-shadow:5px 5px 0 #b68c32;transform:rotate(-1deg);">東北軍減俸兩成</div>
            <div class="ne-factor-chip" style="font-size:23px;padding:10px 14px;border-left:9px solid #c52b20;box-shadow:5px 5px 0 #b68c32;transform:rotate(-1deg);">西安抗日宣傳活躍</div>
          </div>

          <aside id="s05-father-detail" hidden style="position:absolute;left:38px;top:145px;width:525px;z-index:45;pointer-events:auto;background:#f5efdf;border:3px solid #302319;padding:20px;box-shadow:8px 9px 0 rgba(0,0,0,.5);color:#211b15;font-family:var(--font-serif);">
            <button id="s05-father-close" aria-label="關閉皇姑屯補充" style="float:right;font-size:22px;cursor:pointer;">×</button>
            <img src="assets/zhang_zuolin_verified_042348.webp" alt="張作霖歷史照片" style="width:100%;height:225px;object-fit:contain;">
            <h3 style="font-size:36px;margin:8px 0;">張作霖與皇姑屯事件</h3>
            <p style="font-size:31px;line-height:1.4;margin:0;">張作霖是張學良的父親。1928年，日軍在皇姑屯炸毀其乘坐的火車，張作霖遇害，令張學良對日軍懷有殺父之仇。</p>
          </aside>
          <!-- 上方文卡：收窄居中並避開楊虎城、張學良頭部 -->
          <article class="collage-card cut-a interactive" style="left: 420px; top: 72px; width: 1080px; z-index:20;" data-step="0" data-anim="paper-slide-left">
            <div class="card-stack">
              <div class="card-shadow" aria-hidden="true"></div>
              <div class="card-backing backing-slate" aria-hidden="true"></div>
              <div class="card-face" style="padding: 18px 26px;">
                <p class="card-body-p" data-step="0" style="font-size:31px;">東北失陷後，<span class='hl-red nw'>張學良</span>和<span class='hl-red nw'>東北軍</span>將士希望<span class='hl-ochre nw'>抗日，收復故土</span>。</p>
                <p class="card-body-p" data-step="0" style="font-size:31px;"><span class='nw'>1936年初</span>，蔣介石卻命令<span class='nw'>張學良</span>、<span class='hl-line nw'>楊虎城</span><span class='hl-red nw'>圍剿紅軍</span>。</p>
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
      inPlaceStep: true,
      ccp: {
        year: "1935.10 — 1936",
        title: "紅軍落腳陝北・對東北軍展開統戰",
        body: "1935年10月中央紅軍抵達陝北吳起鎮，隨後在直羅鎮、山城堡等戰役重創進剿部隊，並釋放被俘東北軍官兵，積極宣傳「中國人不打中國人」。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="s06-map-motion" style="position:absolute;inset:0;">${renderGISMapSVG({
            viewBox: "310 176 580 390",
            occ: ["heilongjiang", "jilin", "liaoning", "jehol"],
            ccp: ["shaanxi"],
            focus: ["gansu"],
            showGW: true,
            arrows: [
              { pts: [[108.94, 34.26], [109.49, 36.59]], curveX: -10, curveY: -3, color: "#1d4d8c", pxWidth: 5 }
            ],
            pins: [
              { lon: 109.49, lat: 36.59, label: "陝北（紅軍）", emblem: "ccp", pulse: true, dx: 28, dy: -20, fontSize: 17 },
              { lon: 108.94, lat: 34.26, label: "西安（東北軍・十七路軍）", emblem: "kmt", color: "#1d4d8c", dx: 48, dy: 24, fontSize: 16 }
            ]
          })}</div>
          <div class="diorama-standee" data-anim="rise-shake" style="left: 3.5%; bottom: 0; height: 83%; z-index: 18;">
            <img src="assets/zxl_crossed_arms_user.png" alt="張學良沉思轉變立場" />
            <div class="char-tag-pill" data-step="1" style="left:65%;top:65%;bottom:auto;transform:none;font-size:25px;">張學良</div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">06</span>
            <h2 class="jsh-title" style="color:#141311;">由剿共到聯共</h2>
          </div>
          ${hangingPlaqueHTML({date:"1935 至 1936 年",place:"陝北",style:"right:52px; --symmetric-cords:1;",step:0})}
          <style>
            .s06-map-motion .gis-anim-arrow { stroke-dasharray:10 6; animation:s06-route 1.3s linear infinite; }
            @keyframes s06-route { to { stroke-dashoffset:-32; } }
          </style>
          <!-- 文卡下移拉開與左上主標題距離，日期完全唔會撞入標題尾字 -->
          ${buildCard({
            posStyle: "left: 310px; top: 165px; width: 650px;",
            cut: "cut-c",
            backing: "backing-ochre",

            paragraphs: [
              "東北軍圍剿紅軍屢次受挫。",
              "<span class='nw'>張學良</span>逐漸<span class='hl-ochre nw'>改變立場</span>，開始秘密接觸中共。"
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
      inPlaceStep: true,
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img slow-push" src="assets/bg_09_cave.webp" alt="延安夜談場景" />
            <div class="full-backdrop-vignette"></div>

          </div>
        `;
        elNar.innerHTML = `
            <div class="diorama-standee" style="right: 3%; bottom: 0; height: 66%; z-index: 30;">
              <img src="assets/yanan_secret_duo.webp" alt="張學良與周恩來延安秘密會談" />
              <div class="char-tag-pill" style="left:8%;top:32%;bottom:auto;transform:none;font-size:25px;">張學良</div>
              <div class="char-tag-pill" style="left:82%;top:32%;bottom:auto;transform:none;font-size:25px;">周恩來</div>
            </div>
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">07</span>
            <h2 class="jsh-title">秘密會談</h2>
          </div>
          ${hangingPlaqueHTML({date:"1936 年 4 月",place:"延安",style:"right:52px; --symmetric-cords:1;",step:0})}
          ${buildCard({
            posStyle: "left: 48px; top: 102px; width: 750px;",
            cut: "cut-b",
            backing: "backing-vermilion",
            paragraphs: [
              "<span class='nw'>1936年4月</span>，<span class='hl-red nw'>張學良</span>與<span class='hl-red nw'>周恩來</span>在延安秘密會談，商討<span class='hl-ochre nw'>停止內戰、共同抗日</span>。",
              "周恩來代表中共與張學良徹夜長談，雙方達成<span class='hl-ochre'>停止衝突、互派常駐代表及共同抗日</span>的初步共識。"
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
      inPlaceStep: true,
      ccp: {
        year: "1935 — 1936",
        title: "紅軍抵達陝北與會寧會師",
        body: "1935年10月，中央紅軍抵達陝北吳起鎮。1936年10月，紅軍三大主力在甘肅會寧會師，長征結束。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img slow-push" src="assets/bg_01_luoyang.webp" alt="洛陽賀壽宴會廳" />
            <div class="full-backdrop-vignette"></div>

            <div class="diorama-standee luoyang-plaque">
              <img src="assets/shou_plaque_transparent.png" alt="洛陽賀壽壽牌" />
              <img src="assets/birthday_peach_a.png" alt="壽桃裝飾" style="position:absolute;right:-30%;bottom:-8%;height:34%;width:auto;" />
            </div>
            <div class="diorama-standee" id="s08-zxl-wrap" data-anim="rush-left" style="right: 30%; bottom: 4%; height: 68%; z-index: 15;">
              <img id="s08-zxl-img" src="assets/zxl_hold_gift.webp" alt="張學良" />
              <div class="char-tag-pill" style="left:0;top:25%;bottom:auto;transform:translateX(-70%);font-size:25px;">張學良</div>
            </div>
            <div class="diorama-standee luoyang-gifts" id="s08-gifts" style="visibility:hidden;">
              <img src="assets/birthday_gift_user.png" alt="賀壽禮盒" />
            </div>
            <div class="diorama-standee" id="s08-cks-wrap" data-anim="rush-right" style="right: 3%; bottom: 4%; height: 72%; z-index: 12;">
              <img id="s08-cks-img" src="assets/cks_smug.webp" alt="蔣介石" />
              <div class="char-tag-pill" style="left:0;top:27%;bottom:auto;transform:translateX(-35%);font-size:25px;">蔣介石</div>
            </div>
          </div>
        `;
        elNar.innerHTML = `
          ${fuseTimelineHTML(0)}
          ${hangingPlaqueHTML({date:"1936 年 10 月",place:"洛陽",style:"left:52px; --symmetric-cords:1;",step:0})}
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">08</span>
            <h2 class="jsh-title">洛陽賀壽</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 215px; width: 770px;",
            cut: "cut-a",
            backing: "backing-ochre",
            paragraphs: [
              "<span class='nw'>蔣介石</span>五十歲壽辰，各方軍政要員前往賀壽，<span class='nw'>張學良</span>藉機勸諫改變剿共政策。"
            ],
            step: 0
          })}
          <div class="giant-stamp-card" data-step="1" data-anim="stamp" style="left: 52px; top: 472px;">
            <div class="giant-word-box ochre">苦諫</div>
            <div class="giant-sub-strip">張學良以理相勸，遭蔣嚴詞拒絕。</div>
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
      inPlaceStep: true,
      jp: {
        year: "1936.11",
        title: "日偽軍進犯綏遠",
        body: "1936年11月日軍指使偽蒙軍進攻綏遠，傅作義部奮起抗擊；張學良上書請纓北上增援，再遭蔣介石拒絕。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img slow-push" src="assets/bg_02_xian_off.webp" alt="西安督師場景" />
            <div class="full-backdrop-vignette"></div>

          </div>
        `;
        elNar.innerHTML = `
            <div class="diorama-standee scene09-character" data-step="0" data-anim="paper-rise" style="left: 47%; bottom: 3%; height: 38.4%; z-index: 32;">
              <img src="assets/yhc_half_thinking9.png" alt="楊虎城" />
              <div class="char-tag-pill" style="left:12%;top:70%;bottom:auto;transform:none;font-size:25px;">楊虎城</div>
            </div>
            <div class="diorama-standee scene09-character" data-step="0" data-anim="rush-left" style="left: 25%; bottom: 3%; height: 38.4%; z-index: 31;">
              <img src="assets/zxl_half_awkward9.png" alt="張學良" />
              <div class="char-tag-pill" style="left:12%;top:70%;bottom:auto;transform:none;font-size:25px;">張學良</div>
            </div>
            <div class="diorama-standee scene09-character" data-step="0" data-anim="paper-slide-right" style="left: 66%; bottom: 3%; height: 58%; z-index: 33;">
              <img src="assets/cks_angry9.png" alt="蔣介石軍裝督師" />
              <div class="char-tag-pill" style="left:12%;top:70%;bottom:auto;transform:none;font-size:25px;">蔣介石</div>
            </div>
          ${fuseTimelineHTML(1)}
          ${hangingPlaqueHTML({date:"1936 年 12 月 4 日",place:"西安",style:"left:52px; --symmetric-cords:1;",step:0})}
          <div class="juice-slide-header pos-bl" style="left:52px;bottom:24px;">
            <span class="jsh-num">09</span>
            <h2 class="jsh-title">親赴西安</h2>
          </div>
          ${buildPhotoFlat({
            src: "assets/hist_xian_trio.webp",
            caption: "西安事變前，張學良、楊虎城與蔣介石合影（左至右）",
            kind: "photo",
            imgClass: "face-top",
            posStyle: "left: 52px; top: 345px; width: 350px; height: 220px;",
            rot: 1.0,
            step: 0
          })}
          ${buildCard({
            posStyle: "left: 495px; top: 205px; width: 730px;",
            cut: "cut-c",
            backing: "backing-vermilion",
            paragraphs: [
              "<span class='nw'>蔣介石</span>親赴西安督師，要求<span class='hl-red nw'>張學良</span>及<span class='hl-red nw'>楊虎城</span>繼續<span class='hl-ochre nw'>圍剿紅軍。</span>"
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
            <!-- 第 0 拍：華清池簡介（暫用溫泉背景 ＋ 左側地點簡介） -->
            <!-- 第 1–2 拍：華清池五間廳（連續慢推鏡唔重置，第 2 拍原地張學良變喊） -->
            <div class="s10-layer" id="s10-hall-layer">
              <img class="full-backdrop-img slow-push" src="assets/bg_05_huaqing_d.webp" alt="華清池五間廳日景" />
              <div class="full-backdrop-vignette"></div>


            </div>
          </div>
        `;
        elNar.innerHTML = `
              <div class="diorama-standee" style="right: 3%; bottom: 0; height: 61%; z-index: 12;">
                <img id="cks-slide10-img" style="filter:drop-shadow(3px 0 0 #fff8e9) drop-shadow(-3px 0 0 #fff8e9) drop-shadow(0 3px 0 #fff8e9) drop-shadow(0 -3px 0 #fff8e9) drop-shadow(4px 7px 4px rgba(0,0,0,.35));" src="assets/cks_half_forehead.webp" alt="蔣介石拒絕" />
              </div>
              <div class="diorama-standee" style="right: 32%; bottom: 0; height: 61%; z-index: 35;">
                <img id="zxl-slide10-img" style="filter:drop-shadow(1.5px 0 0 #fff8e9) drop-shadow(-1.5px 0 0 #fff8e9) drop-shadow(0 1.5px 0 #fff8e9) drop-shadow(0 -1.5px 0 #fff8e9) drop-shadow(4px 7px 4px rgba(0,0,0,.35));" src="assets/zxl_half_plead.webp" alt="張學良再三勸諫" />
              </div>
          ${fuseTimelineHTML(2)}
          ${hangingPlaqueHTML({date:"1936 年 12 月上旬",place:"臨潼・華清池",style:"left:52px; --symmetric-cords:1;",step:0})}
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">10</span>
            <h2 class="jsh-title">再三勸諫</h2>
          </div>


          <button id="huaqing-info-open" aria-expanded="false" aria-controls="huaqing-info" style="position:absolute;left:785px;top:108px;z-index:35;pointer-events:auto;background:#f4e8ce;border:2px solid #302319;padding:10px 18px;font:800 25px var(--font-serif);cursor:pointer;">華清池・今昔 ＋</button>
          <section id="huaqing-info" hidden role="dialog" aria-modal="true" aria-label="華清池介紹與今昔對照" style="position:absolute;inset:0;z-index:70;pointer-events:auto;transform:scale(.88);transform-origin:center;border:3px solid #3c3023;box-sizing:border-box;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;background:#f2e7cf;">
            <img src="assets/huaqing_intro_updated.png" alt="華清池景觀" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;">
            <button id="huaqing-info-close" style="position:absolute;right:35px;top:30px;z-index:3;font:800 24px var(--font-serif);padding:8px 16px;cursor:pointer;">關閉 ×</button>
            <div style="position:absolute;left:40px;top:45px;width:630px;box-sizing:border-box;padding:20px 24px;background:rgba(248,240,220,.94);border:2px solid #403224;box-shadow:6px 7px rgba(30,22,13,.25);color:#211b16;font:600 27px/1.5 var(--font-serif);">
              <h3 style="font-size:40px;margin:0 0 10px;">華清池</h3>
              <p style="margin:0 0 12px;">位於西安臨潼驪山北麓，以溫泉聞名。唐玄宗擴建此處為皇家行宮，稱為「華清宮」。</p>
              <p style="margin:0 0 12px;">唐玄宗與楊貴妃曾在此生活、沐浴。白居易《長恨歌》以「春寒賜浴華清池」描寫這段故事。</p>
              <p style="margin:0;">1936年，蔣介石下榻園內「五間廳」，作為行轅；這裏亦成為西安事變的重要現場。</p>
            </div>
            <div style="position:absolute;left:40px;top:440px;width:630px;display:grid;grid-template-columns:1fr 1fr;gap:16px;">
              ${[
                ["huaqing_historical.jpg","昔・五間廳"],
                ["huaqing_present.jpg","今・五間廳"]
              ].map(([file,title])=>`<figure style="margin:0;background:#f6edda;padding:9px;border:2px solid #382d21;box-shadow:5px 6px rgba(30,22,13,.25);" data-zoom-src="assets/${file}" data-zoom-cap="${title}" data-zoom-kind="photo">
                <img src="assets/${file}" alt="${title}" style="display:block;width:100%;height:220px;object-fit:contain;background:#e8dcc5;cursor:zoom-in;">
                <figcaption style="color:#211b16;font:800 25px/1.4 var(--font-serif);margin-top:6px;">${title}</figcaption>
              </figure>`).join("")}
            </div>
          </section>
          <!-- 第 1–2 拍主文卡 -->
          ${buildCard({
            posStyle: "left: 52px; top: 190px; width: 750px;",
            cut: "cut-d",
            backing: "backing-slate",
            paragraphs: [
              "<span class='nw'>蔣介石</span>下榻西安臨潼<span class='hl-ochre nw'>華清池</span>指揮剿共。",
              "<span class='nw'>張學良</span>懇求停止內戰、共同抗日，<span class='nw'>情緒激動</span>。"
            ],
            step: 0
          })}

          <div class="giant-stamp-card" data-step="1" data-anim="stamp" style="left: 52px; top: 450px;">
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
      inPlaceStep: true,
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img slow-push" src="assets/bg_04_street.webp" alt="西安街道學生請願" />
            <div class="full-backdrop-vignette"></div>
            <!-- 完整雙腳與鞋嘅請願學生放左下，保留學生面孔與主橫額清晰可見 -->
            <div class="diorama-standee" data-anim="rush-left" style="left: 1.5%; bottom: 2%; height: 63%; z-index: 12;">
              <img src="assets/crowd_students_full.webp" alt="西安請願學生" />
            </div>
            <!-- 第 1 拍：張學良與右上文卡同步出場，避開學生臉孔與主橫額 -->

          </div>
        `;
        elNar.innerHTML = `
            <div class="diorama-standee" data-step="1" data-anim="rush-right" style="right: 3%; bottom: 2%; height: 73.7%; z-index: 35;">
              <img src="assets/zxl_salute.webp" alt="張學良勸阻學生" />
            </div>
          ${fuseTimelineHTML(3)}
          ${hangingPlaqueHTML({date:"1936 年 12 月 9 日",place:"西安",style:"left:50%;top:0;transform:translateX(-50%); --symmetric-cords:1;",step:0})}
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">11</span>
            <h2 class="jsh-title">學生請願</h2>
          </div>
          ${buildCard({
            posStyle: "right: 298px; top: 300px; width: 622px;",
            cut: "cut-b",
            backing: "backing-ochre",
            paragraphs: [
              "一二九運動一周年，西安學生<span class='nw'>上街請願</span>，要求<span class='hl-line nw'>停止內戰、出兵抗日</span>。",
              "<span class='nw'>張學良</span>出面勸阻學生，並表示將以<span class='hl-ochre nw'>實際行動</span>回應訴求。"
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
      inPlaceStep: true,
      ccp: {
        year: "1936.12.11",
        title: "中共事前並未參與策劃兵諫",
        body: "史料確認：發動兵諫扣蔣是由張學良與楊虎城二人秘密決策，中共中央事先並不知情。"
      },
      render(elVis, elNar) {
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
          ${hangingPlaqueHTML({date:"1936 年 12 月 11 日",place:"西安",style:"left:50%;top:0;transform:translateX(-50%); --symmetric-cords:1;",step:0})}
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">12</span>
            <h2 class="jsh-title">最後的抉擇</h2>
          </div>
          ${buildCard({
            posStyle: "left: 52px; top: 300px; width: 760px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            paragraphs: [
              "多次勸諫無效，<span class='nw'>張學良</span>與<span class='nw'>楊虎城</span>決定採取<span class='hl-red nw'>軍事行動。</span>"
            ],
            step: 0
          })}
          <div class="triptych-escalation">
            <div class="esc-step" id="esc-1">苦諫</div>
            <div class="esc-arrow" id="esc-a1">→</div>
            <div class="esc-step" id="esc-2">哭諫</div>
            <div class="esc-arrow" id="esc-a2">→</div>
            <div class="esc-step final" id="esc-3">兵諫</div>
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
      steps: 3,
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


            <!-- 第二幕：驪山佈景板「由上而下」吊景落台（Step 1 無閃切垂降！） -->
            <div class="fly-drop-scenery" id="slide13-fly-drop" style="transform: translateY(-112%);">
              <img class="full-backdrop-img settled" src="assets/bg_07_lishan.webp" alt="驪山冬夜紙板佈景" />
              <div class="full-backdrop-vignette"></div>

            </div>
          </div>
        `;
        elNar.innerHTML = `
            <div id="s13-intro-ne" class="diorama-standee" data-step="0" data-anim="rush-fast" style="right: 30%; bottom: 6%; height: 56%; z-index: 35;">
              <img src="assets/crowd_ne_run.webp" alt="東北軍突入華清池" />
            </div>
            <div id="s13-intro-cks" class="diorama-standee" data-step="0" data-anim="rush-right" style="right: 7%; bottom: 5%; height: 65%; z-index: 36;">
              <img src="assets/cks_climb.webp" alt="蔣介石跳窗攀牆逃走" />
            </div>
          <div id="s13-actors" style="position:absolute;inset:0;z-index:35;visibility:hidden;pointer-events:none;">
              <div class="diorama-standee" id="s13-ne-search" style="right: 3%; bottom: 11%; height: 52%; z-index: 35;">
                <img style="transform:scaleX(-1);" src="assets/crowd_ne_run.webp" alt="東北軍搜山" />
              </div>
              <div class="diorama-standee" id="s13-cks-barefoot" style="left: 50%; bottom: 11%; height: 65%; z-index: 36;">
                <img style="transform:translateX(-50%);" src="assets/cks_barefoot.webp" alt="蔣介石赤腳逃往驪山" />
              </div>
              <div class="diorama-standee" id="s13-rocks" style="left: 50%; bottom: 1%; height: 35%; z-index: 37;">
                <img style="transform:translateX(-50%);" src="assets/prop_rocks.webp" alt="驪山岩石前景" />
              </div>
          </div>
          <!-- 實物雙繩木吊牌：同晚保留 1936.12.12，由「凌晨・華清池」原地換成「凌晨・驪山」 -->
          <div class="hanging-date-plaque" data-step="0" data-anim="drop-plaque" style="right: 48px;">
            <div class="hdp-cords" aria-hidden="true"><span></span><span></span></div>
            <div class="hdp-board is-alert">
              <span class="hdp-date">1936.12.12</span>
              <span class="hdp-place" id="s13-plaque-place">凌晨・華清池</span>
            </div>
          </div>

          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">13</span>
            <h2 class="jsh-title">兵諫</h2>
          </div>

          ${buildCard({
            posStyle: "left: 48px; top: 92px; width: 760px;",
            cut: "cut-b",
            backing: "backing-vermilion",
            meta: "1936年12月12日｜華清池 → 驪山",
            paragraphs: [
              "<span id='s13-card-copy'><span class='hl-red nw'>張學良、楊虎城</span>發動兵諫，蔣介石驚醒<span class='nw'>攀牆</span>、<span class='nw'>赤腳逃往驪山</span>。</span>",
              "<span id='s13-card-demand'><span class='hl-red nw'>張學良、楊虎城</span>要求<span class='hl-ochre nw'>停止內戰、一致抗日</span>。</span>"
            ],
            step: 0
          })}

          <div class="giant-stamp-card" data-step="1" data-anim="stamp" style="left: 52px; top: 470px;">
            <div class="giant-word-box">西安事變</div>
          </div>

          <!-- 第 2 拍：事發地點實景對照（相片 12 華清池五間廳 ＋ 相片 14 驪山事後留影） -->
          <div class="s13-location-panel" data-step="2" data-anim="rush-right">
            <div class="s13-loc-head">
              <span>事發地點實景對照</span>
              <span style="font-size:13px; opacity:0.8;">點擊原照放大檢視 ⊕</span>
            </div>
            <div class="s13-loc-grid">
              <div class="s13-loc-card" data-zoom-src="assets/hist_huaqing_hall.webp" data-zoom-cap="事發地點｜華清池五間廳（蔣介石行轅）" data-zoom-kind="photo">
                <img src="assets/hist_huaqing_hall.webp" alt="華清池五間廳" />
                <div class="s13-loc-cap"><span>華清池五間廳</span><span>歷史原照</span></div>
              </div>
              <div class="s13-loc-card" data-zoom-src="assets/hist_lishan_after.webp" data-zoom-cap="驪山虎斑石一帶（事後留影）" data-zoom-kind="photo">
                <img src="assets/hist_lishan_after.webp" alt="驪山事後留影" />
                <div class="s13-loc-cap"><span>驪山藏身處</span><span>事後留影</span></div>
              </div>
            </div>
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
      inPlaceStep: true,
      render(elVis, elNar) {
        elVis.innerHTML = "";
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">14</span>
            <h2 class="jsh-title">八項主張</h2>
            <span style="font-family:var(--font-ui); font-size:22px; font-weight:800; color:#141311; margin-left:14px;">事變當日，張、楊通電全國，提出八項主張：</span>
          </div>

          <div class="eight-grid-board" id="s14-eight-board" style="right: 395px;">
            <div class="eight-item is-core"><span class="ei-num">一、</span><span>改組南京政府，容納各黨各派，共同<span class='nw'>負責救國。</span></span></div>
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
            caption: "《西北文化日報》原件",
            capClass: "single-line",
            kind: "doc",
            contain: true,
            posStyle: "right: 48px; top: 152px; width: 320px; height: 410px;",
            rot: 1.4,
            step: 0
          })}

          <div class="s14-dispatch-scene">
            <div class="s14-person s14-zhang" data-step="0" data-anim="paper-slide-right">
              <img src="assets/s14_zxl_read_letter.webp" alt="張學良閱讀通電文件" />
            </div>
            <div class="s14-person s14-yang" data-step="0" data-anim="paper-rise">
              <img src="assets/s14_yhc_direct.webp" alt="楊虎城發出指示" />
            </div>
            <div class="s14-dispatch-papers" role="img" aria-label="通電文件">
              <span class="s14-paper-sheet"><i></i><i></i><i></i><i></i><i></i></span>
            </div>
            <img class="s14-telephone" src="assets/prop_phone.webp" alt="民國電話" />
            <img class="s14-telegraph" src="assets/prop_telegraph.webp" alt="民國電報機" />
          </div>

          <div class="core-demand-stamp s14-demand-banner" data-step="1" data-anim="stamp">停止內戰，一致抗日。</div>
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
      inPlaceStep: true,
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img slow-push" src="assets/bg_02_xian_off.webp" alt="西安扣留期間" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="rush-left" style="right: 32%; bottom: 3%; height: 66%; z-index: 12;">
              <img src="assets/adjutant_food.webp" alt="副官送飯" />
            </div>
            <div class="diorama-standee" data-step="1" data-anim="stamp" style="right: 22.5%; bottom: 26%; height: 15%; z-index: 15;">
              <img src="assets/prop_red_silk.webp" alt="紅絲綢包裹" />
            </div>
            <div class="diorama-standee" data-step="1" data-anim="stamp" style="right: 17.5%; bottom: 28%; height: 11%; z-index: 16;">
              <img src="assets/prop_dentures.webp" alt="假牙" />
            </div>
            <div class="diorama-standee" data-anim="rush-right" style="right: 5%; bottom: 3%; height: 67%; z-index: 14;">
              <img id="s15-cks-img" src="assets/cks_point_mouth.webp" alt="蔣介石被扣留期間" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">15</span>
            <h2 class="jsh-title">絕食之謎</h2>
          </div>
          <article class="collage-card cut-c interactive" style="left: 52px; top: 124px; width: 745px;" data-step="0">
            <div class="card-stack">
              <div class="card-shadow" aria-hidden="true"></div>
              <div class="card-backing backing-salmon" aria-hidden="true"></div>
              <div class="card-face">
                <p class="card-body-p" id="s15-mystery-p"><span class='nw'>蔣介石</span>被扣留期間，突然<span class='hl-red nw'>拒絕進食</span>，眾人不明所以……</p>
                <div data-step="1">
                  <p class="card-body-p">原來當晚逃走時<span class='hl-red nw'>遺失了假牙</span>，無法進食。</p>
                  <p class="card-body-p"><span class='nw'>張學良</span>派人<span class='hl-ochre nw'>尋回假牙</span>，並交還<span class='nw'>蔣介石。</span></p>
                </div>
              </div>
            </div>
          </article>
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
      inPlaceStep: true,
      jp: {
        year: "1936.12",
        title: "東京密切觀望・企圖坐收漁利",
        body: "日本軍方輿論巴不得南京與西安爆發大規模內戰，以便乘中國內亂擴大侵略。"
      },
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img slow-push" src="assets/bg_08_nanjing.webp" alt="南京國民政府辦公室" />
            <div class="full-backdrop-vignette"></div>
            <div class="diorama-standee" data-anim="lunge" style="left: 9%; bottom: 2%; height: 64%; z-index: 12;">
              <img src="assets/hyq_cmd.webp" alt="何應欽" />
              <div class="char-tag-pill scene-character-tag" style="left:76%;top:35%;">何應欽</div>
            </div>
            <div class="diorama-standee" data-step="1" data-anim="rush-right" style="right: 24%; bottom: 2%; height: 63%; z-index: 12;">
              <img src="assets/szw_mediate.webp" alt="宋子文" />
              <div class="char-tag-pill scene-character-tag" style="left:23%;top:64%;">宋子文</div>
            </div>
            <div class="diorama-standee" data-step="1" data-anim="rush-right" style="right: 4%; bottom: 2%; height: 65%; z-index: 14;">
              <img src="assets/sml_phone.webp" alt="宋美齡" />
              <div class="char-tag-pill scene-character-tag" style="left:55%;top:43%;">宋美齡</div>
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">16</span>
            <h2 class="jsh-title">南京政府的分歧</h2>
          </div>
          ${buildCard({
            posStyle: "left: 48px; top: 70px; width: 655px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            meta: "1936年12月｜南京　【武力討伐】",
            paragraphs: [
              "<span class='hl-red nw'>何應欽</span>主張以<span class='hl-line nw'>軍事行動</span><span class='nw'>討伐張、楊。</span>"
            ],
            step: 0
          })}
          ${buildCard({
            posStyle: "right: 48px; top: 70px; width: 735px;",
            cut: "cut-b",
            backing: "backing-slate",
            meta: "1936年12月｜南京　【和平營救】",
            paragraphs: [
              "<span class='hl-ochre nw'>宋美齡、宋子文</span>主張透過談判營救<span class='nw'>蔣介石</span>，避免內戰擴大。"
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
      inPlaceStep: true,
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
            <div class="diorama-standee" style="left: 4%; bottom: 3%; height: 78%; z-index: 12;">
              <img src="assets/mao_explain.webp" alt="毛澤東" />
              <div class="char-tag-pill scene-character-tag" style="left:68%;top:33%;">毛澤東</div>
            </div>
            <div class="diorama-standee" style="left: 24%; bottom: 3%; height: 78%; z-index: 13;">
              <img src="assets/zel_coat.webp" alt="周恩來" />
              <div class="char-tag-pill scene-character-tag" style="left:74%;top:48%;">周恩來</div>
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
              "避免內戰擴大，促成<span class='hl-ochre nw'>全國共同抗日。</span>"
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
      mood: "mood-ivory",
      steps: 3,
      inPlaceStep: true,
      render: window.XianArrivals.render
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
      steps: 3,
      inPlaceStep: true,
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
            <!-- 談判桌前焦點：蔣介石與周恩來會晤，宋美齡及張學良陪同斡旋 -->
            <div class="diorama-standee" style="right: 35.5%; bottom: 16%; height: 57%; z-index: 11;">
              <img src="assets/zxl_think.webp" alt="張學良" />
            </div>
            <div class="diorama-standee" style="right: 25.5%; bottom: 16%; height: 59%; z-index: 12;">
              <img src="assets/zel_forward.webp" alt="周恩來" />
            </div>
            <div class="diorama-standee" style="right: 13.5%; bottom: 16%; height: 62%; z-index: 14;">
              <img src="assets/cks_forehead.webp" alt="蔣介石作出口頭承諾" />
            </div>
            <div class="diorama-standee" style="right: 2.5%; bottom: 16%; height: 57%; z-index: 12;">
              <img src="assets/sml_stride.webp" alt="宋美齡" />
            </div>
            <div class="diorama-standee" style="right: 3%; bottom: 2%; height: 29%; z-index: 16;">
              <img src="assets/prop_long_tbl.webp" alt="談判長桌" />
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">19</span>
            <h2 class="jsh-title">西安談判</h2>
          </div>
          <article class="collage-card cut-a interactive" style="left: 44px; top: 112px; width: 675px;" data-step="1">
            <div class="card-stack">
              <div class="card-shadow" aria-hidden="true"></div>
              <div class="card-backing backing-ochre" aria-hidden="true"></div>
              <div class="card-face">
                <div class="card-meta-line">1936年12月24日｜西安</div>
                <p class="card-body-p"><span class='nw'>12月24日</span>，<span class='hl-red nw'>周恩來</span>在西安會見<span class='nw'>蔣介石。</span></p>
                <p class="card-body-p" data-step="2">經各方斡旋，蔣介石作出<span class='nw'>${hlCircle("口頭承諾")}，</span>同意<span class='hl-ochre nw'>停止剿共</span>、推動<span class='hl-line nw'>聯共抗日。</span></p>
              </div>
            </div>
          </article>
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
        { style: "left: 5%; top: 10%; width: 52%; height: 74%; background: #f2efe3; clip-path: polygon(1% 3%, 99% 0%, 96% 98%, 3% 95%); opacity: 0.16;" },
        { style: "right: 7%; bottom: 8%; width: 18%; height: 46%; background: #ebb931; clip-path: polygon(10% 0%, 100% 5%, 88% 100%, 0% 94%);" }
      ],
      steps: 2,
      inPlaceStep: true,
      render(elVis, elNar) {
        elVis.innerHTML = "";
        elNar.innerHTML = `
          ${hangingPlaqueHTML({ date: "1936.12.25", place: "西安・獲釋", style: "right: 52px;", step: 0 })}
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">20</span>
            <h2 class="jsh-title">蔣介石獲釋</h2>
          </div>
          <!-- 撤走事變前三人合影，改以日期吊牌、獲釋主文與「和平解決」巨印作結 -->
          ${buildCard({
            posStyle: "left: 110px; top: 230px; width: 880px;",
            cut: "cut-d",
            backing: "backing-ochre",
            meta: "1936年12月25日｜西安",
            paragraphs: [
              "<span class='nw'>12月25日</span>，<span class='nw'>蔣介石</span>獲釋，<span class='hl-red nw'>張學良親自陪同</span><span class='nw'>離開西安。</span>"
            ],
            step: 0
          })}
          <div class="giant-stamp-card" data-step="1" data-anim="stamp" style="right: 110px; bottom: 88px;">
            <div class="giant-word-box ochre" style="font-size:102px; padding:18px 54px;">和平解決</div>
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
      steps: 3,
      inPlaceStep: true,
      render(elVis, elNar) {
        elVis.innerHTML = `
          <!-- 第 0 拍：地圖過場（12.25 離開西安 ➔ 12.26 抵達南京） -->
          <div class="s10-layer" id="s21-map-layer">
            ${renderGISMapSVG({
              viewBox: "420 220 560 360",
              ccp: ["shaanxi"],
              kmt: ["jiangsu"],
              labels: ["shaanxi", "henan", "anhui", "jiangsu", "hubei"],
              arrows: [
                { pts: [[108.94, 34.26], [118.78, 32.06]], curveY: -45, color: "#1d4d8c", width: 5.2 }
              ],
              pins: [
                { lon: 108.94, lat: 34.26, kind: "incident", tag: "12.25", label: "離開西安", dx: -12, dy: -24 },
                { lon: 118.78, lat: 32.06, kind: "city", tag: "12.26", label: "抵達南京", pulse: true, dx: 58, dy: 14 }
              ]
            })}
          </div>

          <!-- 第 1–2 拍：相片 22（900×568 接機照，置中按原比例呈現，兩側深色舞台承托） -->
          <div class="s10-layer is-hidden" id="s21-photo-layer">
            <div class="s21-photo-stage">
              <div class="s21-photo-frame" data-zoom-src="assets/hist_return_nanjing.webp" data-zoom-cap="西安事變後，蔣介石與宋美齡返抵南京（林森等人迎接）" data-zoom-kind="photo">
                <img src="assets/hist_return_nanjing.webp" alt="西安事變後，蔣介石與宋美齡返抵南京" />
                ${histBadgeHTML("photo")}
              </div>
            </div>
          </div>
        `;
        elNar.innerHTML = `
          <!-- 同一塊日期吊牌由 12.25 換成 12.26 -->
          <div class="hanging-date-plaque" data-step="0" data-anim="drop-plaque" style="right: 48px;">
            <div class="hdp-cords" aria-hidden="true"><span></span><span></span></div>
            <div class="hdp-board">
              <span class="hdp-date" id="s21-plaque-date">1936.12.25</span>
              <span class="hdp-place" id="s21-plaque-place">西安 ➔ 南京</span>
            </div>
          </div>

          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">21</span>
            <h2 class="jsh-title">返回南京</h2>
          </div>

          <!-- 第 2 拍：主文卡 ＋ 可放大高解析相片 24（隨行軍政人員合影） -->
          ${buildPhotoFlat({
            src: "assets/hist_nanjing_group.webp",
            caption: "返抵南京後軍政人員正式合影",
            kind: "photo",
            imgClass: "face-top",
            posStyle: "left: 24px; top: 88px; width: 308px; height: 196px;",
            rot: -1.2,
            step: 2
          })}

          ${buildCard({
            posStyle: "right: 48px; bottom: 48px; width: 785px;",
            cut: "cut-b",
            backing: "backing-ochre",
            meta: "1936年12月26日｜南京　西安事變後，蔣介石與宋美齡返抵南京",
            paragraphs: [
              "<span class='nw'>蔣介石</span>與<span class='nw'>張學良</span>抵達南京。",
              "西安事變告一段落，<span class='hl-red nw'>張學良</span>的命運卻<span class='nw'>從此改變。</span>"
            ],
            step: 2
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
      inPlaceStep: true,
      hasTimelapse: true,
      render(elVis, elNar) {
        elVis.innerHTML = `
          <div class="full-backdrop-wrap">
            <img class="full-backdrop-img slow-push" src="assets/bg_12_court.webp" alt="南京軍事審判背景" />
          </div>
        `;
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">22</span>
            <h2 class="jsh-title">命運逆轉</h2>
          </div>

          ${buildCard({
            posStyle: "left: 52px; top: 184px; width: 745px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            meta: "1936年12月31日｜南京",
            paragraphs: [
              "<span class='nw'>張學良</span>被軍事法庭判處<span class='hl-ochre nw'>十年有期徒刑。</span>",
              "其後雖獲特赦，卻遭<span class='hl-red nw'>長期軟禁。</span>"
            ],
            step: 0
          })}

          <!-- 第 0 拍先見《特赦張學良》報紙原件與兩大重點標註，第 1 拍換張、趙生活照 -->
          <figure class="framed-photo-flat" id="s22-photo-flat" data-step="0" data-zoom-src="assets/hist_pardon_doc.webp" data-zoom-cap="特赦並交軍事委員會嚴加管束史料" data-zoom-kind="doc" style="right: 68px; top: 96px; width: 500px; height: 425px; transform: rotate(1.4deg);">
            <div class="framed-photo-inner">
              <img id="s22-photo-img" src="assets/hist_pardon_doc.webp" alt="特赦並交軍事委員會嚴加管束史料" class="face-top" />
              ${histBadgeHTML("doc")}
            </div>
            <figcaption class="framed-photo-cap"><span id="s22-photo-cap">特赦並交軍事委員會嚴加管束史料</span><span style="opacity:0.55;font-size:13px;white-space:nowrap;">點擊放大 ⊕</span></figcaption>
          </figure>

          <div class="pardon-callouts" id="s22-callouts">
            <div class="pardon-chip">重點一：明令「特赦」</div>
            <div class="pardon-chip">重點二：交軍委會「嚴加管束」</div>
          </div>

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
      inPlaceStep: true,
      render(elVis, elNar) {
        elVis.innerHTML = "";
        elNar.innerHTML = `
          <div class="juice-slide-header pos-tl">
            <span class="jsh-num">23</span>
            <h2 class="jsh-title" style="color:#141311;">楊虎城的結局</h2>
          </div>

          ${buildPhotoFlat({
            src: "assets/hist_yhc_portrait.webp",
            caption: "楊虎城將軍肖像",
            kind: "photo",
            imgClass: "face-top",
            posStyle: "right: 430px; top: 124px; width: 345px; height: 465px;",
            rot: -1.5,
            step: 0
          })}

          ${buildPhotoFlat({
            src: "assets/hist_yhc_family.webp",
            caption: "後記：楊虎城與家人合影",
            kind: "photo",
            imgClass: "fit-full",
            posStyle: "right: 58px; top: 224px; width: 350px; height: 465px;",
            rot: 1.8,
            step: 0
          })}

          ${buildCard({
            posStyle: "left: 52px; top: 240px; width: 730px;",
            cut: "cut-c",
            backing: "backing-vermilion",
            paragraphs: [
              "<span class='nw'>1937年</span>，<span class='nw'>楊虎城</span>出國，其後回國<span class='nw'>並遭扣押。</span>",
              "<span class='hl-red nw'>1949年9月6日</span>，<span class='nw'>楊虎城</span>於重慶<span class='nw'>遇害。</span>"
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
      inPlaceStep: true,
      jp: {
        year: "1937.07.07",
        title: "宛平拒搜・第29軍吉星文團還擊",
        body: "駐豐台日軍於盧溝橋附近夜間演習，藉口一名士兵失蹤要求入宛平城搜查遭拒，隨即開炮猛轟；中國第29軍吉星文團奮起還擊，全面抗戰爆發。",
        photo: "assets/hist_77_lugouqiao.webp",
        photoCap: "1937年7月・第29軍中國守軍於盧溝橋奮起還擊日軍"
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
          ${hangingPlaqueHTML({ date: "1937.7.7", place: "北平・盧溝橋", style: "left: 332px;", alert: true, step: 0 })}
          <div class="juice-slide-header pos-bl">
            <span class="jsh-num">24</span>
            <h2 class="jsh-title">七七事變</h2>
          </div>

          <div class="framed-photo-flat" data-step="0" style="right: 52px; top: 84px; width: 475px; height: 300px; cursor:default; transform:rotate(1.2deg);">
            <div class="framed-photo-inner">
              ${renderGISMapSVG({
                viewBox: "620 220 310 240",
                containerWidth: 460,
                containerHeight: 255,
                occ: ["heilongjiang", "jilin", "liaoning", "jehol"],
                focus: ["hebei", "chahaer", "shanxi"],
                showGW: true,
                pins: [{ lon: 116.22, lat: 39.85, kind: "incident", label: "宛平城・盧溝橋", pulse: true, dy: -36, screenFont: 17 }]
              })}
            </div>
            <div class="framed-photo-cap"><span>1937.7.7 全面抗戰爆發點</span></div>
          </div>

          ${buildCard({
            posStyle: "right: 52px; bottom: 52px; width: 785px;",
            cut: "cut-a",
            backing: "backing-vermilion",
            meta: "1937年7月7日｜北平宛平・盧溝橋",
            paragraphs: [
              `日軍挑起事端進攻宛平，中國守軍還擊，${hlCircle("全面抗戰")}由此展開。`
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
              "<span class='nw'>蔣介石</span>表明<span class='hl-red nw'>守土抗戰</span>的決心。"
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
      inPlaceStep: true,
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
            dateStamp: "1937年8月（民國廿六年）",
            verticalTitle: "紅軍改編八路軍",
            redTitle: true,
            bodyHTML: `<p class="card-body-p" style="font-size:29px;"><span class='nw'>1937年8月</span>，紅軍主力改編為<span class='hl-ochre nw'>國民革命軍第八路軍</span>，由<span class='hl-red nw'>朱德</span>任總指揮。</p>`,
            photo: {
              src: "assets/hist_8th_soldiers.webp",
              caption: "國民革命軍第八路軍戰士（朱德任總指揮）",
              kind: "photo",
              height: 275
            },
            footerLeft: "先改編主力・次月正式宣告合作",
            footerRight: "民國廿六年八月廿二日",
            posStyle: "position:absolute; left:44px; top:180px; width:742px; z-index:24;",
            rot: -0.9,
            step: 0
          })}

          ${republicBroadsheetHTML({
            paperName: "抗戰特刊",
            extraLabel: "號外",
            dateStamp: "同年10月（合作宣言後）",
            verticalTitle: "南方改編新四軍",
            redTitle: false,
            bodyHTML: `<p class="card-body-p" style="font-size:29px;"><span class='nw'>同年10月</span>，長征後留在南方的紅軍游擊隊<span class='nw'>改編為</span><span class='hl-ochre nw'>國民革命軍新編第四軍</span>，由<span class='hl-red nw'>葉挺</span>任軍長。</p>`,
            photo: {
              src: "assets/hist_new4th_yeting.webp",
              caption: "新四軍軍長葉挺（右一）與將領合影",
              kind: "photo",
              height: 275
            },
            footerLeft: "8月八路軍 → 9月合作宣言 → 10月新四軍",
            footerRight: "民國廿六年十月",
            posStyle: "position:absolute; right:44px; top:180px; width:742px; z-index:25;",
            rot: 0.9,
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
              ${histBadgeHTML("photo", "pos-bl")}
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
              bodyHTML: `<p class="card-body-p" style="font-size:28px;">中央通訊社公布中共<span class='hl-red nw'>《共赴國難宣言》</span>。<span class='nw'>中共表示</span><span class='hl-ochre nw'>服從國民政府領導</span>，改編後的部隊受<span class='nw'>國民政府</span>軍事委員會統轄。</p>`,
              photo: !isClimax ? {
                src: "assets/hist_manifesto_doc.webp",
                caption: "1937年9月・《中國共產黨為公佈國共合作宣言》印刷原件",
                kind: "doc",
                height: 225
              } : null,
              footerLeft: "中央通訊社發佈",
              footerRight: "服從國民政府領導",
              rot: -1.1,
              step: 0
            })}

            ${republicBroadsheetHTML({
              paperName: "廬山聲明",
              extraLabel: "號外",
              dateStamp: "民國廿六年九月廿三日",
              verticalTitle: "承認合法地位",
              redTitle: false,
              bodyHTML: `<p class="card-body-p" style="font-size:28px;"><span class='nw'>蔣介石</span>發表談話，承認中共的合法地位，<span class='hl-ochre nw'>國共第二次合作</span>正式形成。</p>`,
              photo: !isClimax ? {
                src: "assets/hist_mao_manifesto.webp",
                caption: "延安起草抗日合作宣言歷史原照",
                kind: "photo",
                height: 225
              } : null,
              footerLeft: "國民政府軍事委員會",
              footerRight: "統一戰線正式建立",
              rot: 1.1,
              step: 1
            })}
          </div>

          ${isClimax ? `
            <div class="giant-stamp-card" data-step="2" data-anim="stamp" style="left: 50%; bottom: 58px; transform: translateX(-50%); align-items:center;">
              <div class="giant-word-box" style="font-size:94px; padding:16px 50px;">國共第二次合作</div>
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
      inPlaceStep: true,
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
            dateStamp: "1924 — 1937",
            verticalTitle: "結束十年對峙",
            redTitle: true,
            bodyHTML: `
              <p class="card-body-p" style="font-size:34px;"><span class='hl-red nw'>西安事變和平解決</span>，促使國共由<span class='hl-line nw'>武裝對立</span><span class='nw'>走向${hlCircle("合作")}。</span></p>
              <div class="coop-timeline-strip">
                <span class="cts-node is-coop">1924–1927 第一次合作</span>
                <span class="cts-arrow">➔</span>
                <span class="cts-node">1927 國共分裂</span>
                <span class="cts-arrow">➔</span>
                <span class="cts-node is-xian">1936 西安事變和平解決</span>
                <span class="cts-arrow">➔</span>
                <span class="cts-node is-final">1937 第二次合作</span>
              </div>
            `,
            footerLeft: "國共分合時序・第壹頁",
            footerRight: "停止內戰・團結禦侮",
            posStyle: "position:absolute; left:48px; top:140px; width:960px; z-index:25;",
            rot: -1.0,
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
      steps: 3,
      inPlaceStep: true,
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
            posStyle: "right: 60px; top: 138px; width: 640px; height: 505px;",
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
              <p class="card-body-p" style="font-size:32px;"><span class='hl-red nw'>國共合作</span>壯大了中國的抗日力量，日本企圖阻止中國抗日力量進一步壯大。</p>
              <p class="card-body-p" data-step="2" style="font-size:32px;">兩黨一致抗日，<span class='hl-ochre nw'>振奮全國士氣、動員全民抗敵</span>，為${hlCircle("抗戰勝利")}奠定基礎。</p>
            `,
            footerLeft: "抗日民族統一戰線",
            footerRight: "全民族抗戰開端",
            posStyle: "position:absolute; left:48px; top:200px; width:835px; z-index:25;",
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
  const ctxPhotoWrap = document.getElementById("ctx-photo-wrap");
  const ctxPhotoImg = document.getElementById("ctx-photo-img");
  const ctxPhotoCap = document.getElementById("ctx-photo-cap");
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

  // 3. Context Emblem Drawer (日本侵華 / 中共動向 / Slide 18 人物介紹)
  function setDrawerPhoto(photo, fallbackCap = "") {
    if (!ctxPhotoWrap || !ctxPhotoImg || !ctxPhotoCap) return;
    const norm = typeof photo === "string" ? { src: photo, caption: fallbackCap, kind: "photo" } : photo;
    if (norm && norm.src) {
      ctxPhotoImg.src = norm.src;
      ctxPhotoImg.alt = norm.caption || "";
      ctxPhotoCap.textContent = norm.caption || "";
      ctxPhotoWrap.dataset.zoomSrc = norm.src;
      ctxPhotoWrap.dataset.zoomCap = norm.caption || "";
      ctxPhotoWrap.dataset.zoomKind = norm.kind || "photo";
      ctxPhotoWrap.style.cursor = "zoom-in";
      ctxPhotoWrap.hidden = false;
    } else {
      ctxPhotoWrap.hidden = true;
      delete ctxPhotoWrap.dataset.zoomSrc;
      delete ctxPhotoWrap.dataset.zoomCap;
      delete ctxPhotoWrap.dataset.zoomKind;
    }
  }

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
    setDrawerPhoto(data.photo || null, data.photoCap || "");
    btnCtxJp.setAttribute("aria-expanded", String(kind === "jp"));
    btnCtxCcp.setAttribute("aria-expanded", String(kind === "ccp"));
    ctxDrawer.classList.add("open");
  }

  function showArrivalPerson(person) {
    const isOpen = openCtxKind === person.id;
    closeContextDrawer();
    if (isOpen) return;
    openCtxKind = person.id;
    ctxTag.textContent = "抵達西安";
    ctxYear.textContent = person.date;
    ctxTitle.textContent = person.name;
    ctxBody.textContent = person.role;
    ctxBacking.className = "ctx-card-backing " + (person.id === "zel" ? "is-ccp" : "is-jp");
    if (person.id === "sml") {
      setDrawerPhoto({
        src: "assets/hist_sml_xian.webp",
        caption: "1936年12月22日・宋美齡抵西安歷史原照（點擊放大）",
        kind: "photo"
      });
    } else {
      setDrawerPhoto(null);
    }
    ctxDrawer.classList.add("open");
  }

  btnCtxJp.addEventListener("click", (e) => { e.stopPropagation(); toggleContextDrawer("jp"); });
  btnCtxCcp.addEventListener("click", (e) => { e.stopPropagation(); toggleContextDrawer("ccp"); });
  ctxClose.addEventListener("click", closeContextDrawer);

  // 4. High-Res Historical Photo Lightbox
  function openLightbox(src, cap, kind) {
    const manifesto = src.endsWith("manifesto_user.webp");
    lightbox.classList.toggle("manifesto-lightbox", manifesto);
    let excerpt = lightbox.querySelector(".manifesto-excerpt");
    if (!excerpt) {
      excerpt = document.createElement("section");
      excerpt.className = "manifesto-excerpt";
      lightbox.querySelector(".lightbox-frame").appendChild(excerpt);
    }
    excerpt.hidden = !manifesto;
    excerpt.innerHTML = manifesto ? '<div class="excerpt-label">原文節錄</div><p class="excerpt-quote">「首先大家都應當<span>停止內戰</span>」</p><p class="excerpt-note">中共呼籲停止內戰，集中力量抗日；這不等於國共當時已達成協議。</p>' : "";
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
    if (!ctxDrawer.contains(e.target) && e.target !== btnCtxJp && e.target !== btnCtxCcp && !e.target.closest(".arrivals-figure, .arrivals-tag")) {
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
    // Exact geometry of 580x390 container (from 1000x673 scale slice: pivot=(504,126), hookL=(191,155), hookR=(818,155))
    const dxL = -181.54;
    const dyL = 16.82;
    const dxR = 182.12;
    const dyR = 16.82;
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
    if (typeof SVGElement !== "undefined" && el instanceof SVGElement) {
      gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.46, ease: "power2.out" });
      return;
    }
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
      gsap.timeline()
        .fromTo(
          el,
          { opacity: 1, yPercent: -106, y: 0, rotate: -2.2 },
          { opacity: 1, yPercent: 0, y: 0, rotate: 0.9, duration: 0.65, ease: "power3.out" }
        )
        .to(el, { rotate: -0.45, duration: 0.22, ease: "sine.inOut" })
        .to(el, { rotate: 0, duration: 0.2, ease: "sine.out" });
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
    } else if (animType === "march-logo-enter") {
      gsap.fromTo(
        el,
        { opacity: 1, x: 1200, y: 0, rotate: 3 },
        { opacity: 1, x: 0, y: 0, rotate: 0, duration: 0.8, ease: "power2.out", overwrite: "auto" }
      );
    } else if (animType === "rise-shake") {
      gsap.timeline()
        .fromTo(el, { opacity: 1, y: 780, x: 0, rotation: 0 },
          { y: 0, duration: 1.05, ease: "power2.out" }, 0)
        .to(el, { x: -4, rotation: -0.7, duration: 0.1 }, 0)
        .to(el, { x: 4, rotation: 0.7, duration: 0.1, repeat: 5, yoyo: true, ease: "sine.inOut" }, 0.1)
        .to(el, { x: 0, rotation: 0, duration: 0.25, ease: "power2.out" }, 0.7);
    } else if (animType === "paper-slide-right") {
      gsap.fromTo(el, { opacity: 1, x: 620 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power2.out", overwrite: "auto" });
    } else if (animType === "paper-rise") {
      gsap.fromTo(el, { opacity: 1, y: 780 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", overwrite: "auto" });
    } else if (animType === "paper-slide-left") {
      gsap.fromTo(
        el,
        { opacity: 1, x: -620 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power2.out", overwrite: "auto" }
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
    if (slide.num !== 18) window.XianArrivals.leave();
    if (window._s13Tl && (slide.num !== 13 || curStep === 0 || !keepDomInPlace)) {
      window._s13Tl.kill(); window._s13Tl = null;
    }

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

    if (window._s02Tl) { window._s02Tl.kill(); window._s02Tl = null; }
    if (slide.num === 2) {
      const basePose = document.getElementById("s02-base-pose");
      const pointer = document.getElementById("s02-head-pointer");
      const brain = document.getElementById("s02-brain-cutaway");
      const card = document.getElementById("s02-card");
      if (basePose && pointer && brain && card) {
        gsap.set(card, { opacity: 1, x: 0 });
        gsap.killTweensOf(basePose);
        gsap.set(basePose, { opacity: 1, visibility: "visible", scale: 1, x: 0, y: 0 });
        gsap.set(pointer, { autoAlpha: curStep > 0 ? 1 : 0 });
        gsap.set(brain, { autoAlpha: curStep > 0 ? 1 : 0, scale: 1 });
        if (curStep > 0) {
          window._s02Tl = gsap.timeline()
            .fromTo(pointer, { clipPath: "inset(0 100% 0 0)" },
              { clipPath: "inset(0 0% 0 0)", duration: 0.4, ease: "power2.out" })
            .fromTo(brain, { autoAlpha: 0, y: 12 },
              { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" });
        }
        const head = document.getElementById("s02-head-hover");
        const zoomBrain = (scale) => gsap.to(brain, { scale, duration: 0.4, overwrite: "auto", ease: "power2.out" });
        [head, brain].forEach((target) => {
          if (!target) return;
          target.onpointerenter = () => { if (curStep > 0) zoomBrain(1.16); };
          target.onpointerleave = () => zoomBrain(1);
          target.onfocus = () => { if (curStep > 0) zoomBrain(1.16); };
          target.onblur = () => zoomBrain(1);
        });
      }
    }
    if (slide.num === 18) {
      window.XianArrivals.sync(visualStage, curStep, animateScene, {
        next: stepNext,
        restart: () => goToSlide(curIdx, 0),
        showPerson: showArrivalPerson
      });
    }

    syncFuseFilm(slide, curStep);

    // Special In-Place Beat Transitions (Zero-Flash Choreography — keeps slow-push continuous!)
    if (slide.hasScale) {
      updateSlide05Scale(curStep, animateScene);
      const fatherTrigger = document.getElementById("s05-father-trigger");
      const fatherDetail = document.getElementById("s05-father-detail");
      const toggleFather = (open) => {
        fatherDetail.hidden = !open;
        fatherTrigger.setAttribute("aria-expanded", String(open));
      };
      fatherTrigger.onclick = () => toggleFather(fatherDetail.hidden);
      fatherTrigger.onkeydown = (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleFather(fatherDetail.hidden);
        }
      };
      document.getElementById("s05-father-close").onclick = () => toggleFather(false);
      const addWeight = (direction) => {
        if (scaleTween) { scaleTween.kill(); scaleTween = null; }
        scaleTween = gsap.to(scaleState, {
          angle: Math.max(-14, Math.min(14, scaleState.angle + direction * 4)),
          duration: 0.55,
          ease: "power2.out",
          onUpdate: () => setScaleAngle(scaleState.angle)
        });
      };
      [["scale-item-ne", -1], ["scale-item-cks", 1]].forEach(([id, direction]) => {
        const item = document.getElementById(id);
        if (!item) return;
        item.onclick = (event) => { event.stopPropagation(); addWeight(direction); };
        item.onkeydown = (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            event.stopPropagation();
            addWeight(direction);
          }
        };
      });
    }

    if (slide.num === 8) {
      const zxl8 = document.getElementById("s08-zxl-img");
      const cks8 = document.getElementById("s08-cks-img");
      const cks8Wrap = document.getElementById("s08-cks-wrap");
      const zxl8Wrap = document.getElementById("s08-zxl-wrap");
      const gifts8 = document.getElementById("s08-gifts");
      const isRejected = curStep >= 1;
      if (zxl8Wrap && !isRejected) {
        // Align visible head-to-foot heights, accounting for transparent bottom pixels.
        zxl8Wrap.style.height = (72 * 950 / 946) + "%";
        zxl8Wrap.style.bottom = "4%";
      }
      if (gifts8) {
        gifts8.style.height = "auto";
        gifts8.style.width = (visualStage.clientHeight * 0.72 * 180 / 946 * 1536 / 1425) + "px";
        const giftImg = gifts8.querySelector("img");
        giftImg.style.width = "100%";
        giftImg.style.height = "auto";
      }
      if (zxl8) {
        const zSrc = isRejected ? "assets/zxl_droop.webp" : "assets/zxl_hold_gift.webp";
        if (!zxl8.src.endsWith(zSrc)) {
          zxl8.src = zSrc;
          gsap.fromTo(zxl8, { opacity: 0.7, y: 10 }, { opacity: 1, y: 0, duration: 0.36, ease: "power2.out" });
        }
      }
      if (cks8 && cks8Wrap) {
        const cSrc = isRejected ? "assets/cks_hand_refuse.webp" : "assets/cks_smug.webp";
        const changed = !cks8.src.endsWith(cSrc);
        if (changed) cks8.src = cSrc;
        cks8.style.transform = isRejected ? "scaleX(-1)" : "";
        cks8Wrap.style.bottom = isRejected ? "3%" : "4%";
        cks8Wrap.style.height = isRejected ? "70%" : "72%";
        if (isRejected && changed && !animateScene) {
          runElementAnim(cks8Wrap, "lunge");
        }
      }
      if (gifts8 && isRejected && !animateScene && gifts8.dataset.dropped !== "1") {
        gifts8.dataset.dropped = "1";
        gsap.set(gifts8, { visibility: "visible" });
        runElementAnim(gifts8, "box-drop");
      } else if (gifts8 && !isRejected) {
        gifts8.dataset.dropped = "0";
        gsap.set(gifts8, { y: 0, rotate: 0, opacity: 0, visibility: "hidden" });
      }
    }

    if (slide.num === 10) {
      const infoOpen = document.getElementById("huaqing-info-open");
      const infoClose = document.getElementById("huaqing-info-close");
      const infoPanel = document.getElementById("huaqing-info");
      if (infoOpen && infoPanel && infoClose) {
        const setInfo = (open) => {
          infoPanel.hidden = !open;
          infoOpen.setAttribute("aria-expanded", String(open));
          (open ? infoClose : infoOpen).focus();
        };
        infoOpen.onclick = (event) => { event.stopPropagation(); setInfo(true); };
        infoClose.onclick = (event) => { event.stopPropagation(); setInfo(false); };
        infoPanel.onkeydown = (event) => {
          if (event.key === "Escape") { event.stopPropagation(); setInfo(false); }
        };
      }

      const onsenLayer = document.getElementById("s10-onsen-layer");
      const hallLayer = document.getElementById("s10-hall-layer");
      const introCard = document.getElementById("s10-intro-card");
      const zxl10 = document.getElementById("zxl-slide10-img");
      const cks10 = document.getElementById("cks-slide10-img");
      if (cks10) {
        const cksSrc = curStep >= 1 ? "assets/cks_01_03_1_revised.png" : "assets/cks_half_forehead.webp";
        if (!cks10.src.endsWith(cksSrc)) cks10.src = cksSrc;
        cks10.parentElement.style.zIndex = curStep >= 1 ? "36" : "34";
      }
      if (onsenLayer && hallLayer) {
        onsenLayer.classList.add("is-hidden");
        hallLayer.classList.remove("is-hidden");
      }
      if (introCard) {
        introCard.style.display = curStep === 0 ? "" : "none";
      }
      if (zxl10) {
        const crying = curStep >= 1;
        const targetSrc = crying ? "assets/zxl_tears_revised10.png" : "assets/zxl_half_plead.webp";
        zxl10.dataset.pose = targetSrc;
        const applyPose = () => {
          if (!zxl10.isConnected || zxl10.dataset.pose !== targetSrc) return;
          gsap.killTweensOf(zxl10);
          gsap.set(zxl10, { clearProps: "transform" });
          zxl10.parentElement.style.height = crying ? "66.24%" : "61%";
          // The crying PNG's opaque lower edge is y=1164 of 1199.
          // Move its transparent bottom margin below the stage.
          zxl10.parentElement.style.bottom = crying ? "-1.94%" : "0";
          zxl10.style.filter = crying
            ? "drop-shadow(3px 0 0 #fff8e9) drop-shadow(-3px 0 0 #fff8e9) drop-shadow(0 3px 0 #fff8e9) drop-shadow(0 -3px 0 #fff8e9) drop-shadow(4px 7px 4px rgba(0,0,0,.35))"
            : "drop-shadow(1.5px 0 0 #fff8e9) drop-shadow(-1.5px 0 0 #fff8e9) drop-shadow(0 1.5px 0 #fff8e9) drop-shadow(0 -1.5px 0 #fff8e9) drop-shadow(4px 7px 4px rgba(0,0,0,.35))";
        };
        // Swap the loaded pose and its geometry in the same frame.
        // Keep Step 0 at its original size while Step 1 loads.
        zxl10.onload = applyPose;
        if (!zxl10.src.endsWith(targetSrc)) zxl10.src = targetSrc;
        if (zxl10.complete && zxl10.naturalWidth) applyPose();
      }
    }

    if (slide.num === 12) {
      const e1 = document.getElementById("esc-1");
      const a1 = document.getElementById("esc-a1");
      const e2 = document.getElementById("esc-2");
      const a2 = document.getElementById("esc-a2");
      const e3 = document.getElementById("esc-3");
      if (e1) { e1.classList.toggle("shown", curStep >= 0); e1.classList.toggle("past", curStep >= 1); }
      if (a1) { a1.classList.toggle("shown", curStep >= 1); }
      if (e2) { e2.classList.toggle("shown", curStep >= 1); e2.classList.toggle("past", curStep >= 2); }
      if (a2) { a2.classList.toggle("shown", curStep >= 2); }
      if (e3) { e3.classList.toggle("shown", curStep >= 2); }
    }

    if (slide.hasFlyDrop) {
      const cardCopy = document.getElementById("s13-card-copy");
      const cardDemand = document.getElementById("s13-card-demand");
      if (cardCopy) {
        cardCopy.innerHTML = curStep >= 1
          ? "蔣介石在<span class='nw'>驪山</span>被尋獲並<span class='hl-red nw'>扣留</span>。"
          : "<span class='hl-red nw'>張學良、楊虎城</span>發動兵諫，蔣介石驚醒<span class='nw'>攀牆</span>、<span class='nw'>赤腳逃往驪山</span>。";
        const card = cardCopy.closest(".collage-card");
        const meta = card && card.querySelector(".card-meta-line");
        if (meta) meta.textContent = curStep >= 1 ? "1936年12月12日｜驪山" : "1936年12月12日｜華清池";
      }
      if (cardDemand) cardDemand.parentElement.style.display = curStep >= 1 ? "" : "none";
      const flyEl = document.getElementById("slide13-fly-drop");
      const actors = document.getElementById("s13-actors");
      const intro = [document.getElementById("s13-intro-ne"), document.getElementById("s13-intro-cks")].filter(Boolean);
      const placeEl = document.getElementById("s13-plaque-place");
      if (placeEl) placeEl.textContent = curStep >= 1 ? "凌晨・驪山" : "凌晨・華清池";
      if (flyEl && actors) {
        if (curStep >= 1) {
          if (flyEl.dataset.dropped !== "1") {
            flyEl.dataset.dropped = "1";
            gsap.killTweensOf(intro);
            gsap.set(actors, { visibility: "hidden" });
            window._s13Tl = gsap.timeline()
              .set(intro, { visibility: "hidden" })
              .fromTo(flyEl, { yPercent: -112, y: 0 }, {
                yPercent: 0, y: 0, duration: 0.85, ease: "bounce.out",
                onComplete: () => stageMicroShake(6)
              })
              .set(actors, { visibility: "visible" }, "+=0.1");
            const entrances = [
              ["s13-ne-search", 1500, 40, 5],
              ["s13-cks-barefoot", -1400, -120, -6],
              ["s13-rocks", 80, 850, -3]
            ];
            entrances.forEach(([id, x, y, rotation], i) => {
              const actor = document.getElementById(id);
              if (actor) window._s13Tl.fromTo(actor,
                { x, y, rotation, opacity: 1 },
                { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.65,
                  ease: "back.out(1.15)", immediateRender: true },
                0.95 + i * 0.1);
            });
          }
        } else {
          flyEl.dataset.dropped = "0";
          gsap.killTweensOf(flyEl);
          gsap.set(flyEl, { yPercent: -112, y: 0 });
          gsap.set(actors, { visibility: "hidden" });
          gsap.set(intro, { visibility: "visible" });
        }
      }
    }

    if (slide.num === 14) {
      const board = document.getElementById("s14-eight-board");
      if (board) board.classList.toggle("focus-core", curStep >= 1);
    }

    if (slide.num === 15) {
      const mysteryP = document.getElementById("s15-mystery-p");
      const cks15 = document.getElementById("s15-cks-img");
      if (mysteryP) mysteryP.style.display = curStep === 0 ? "" : "none";
      if (cks15) {
        const targetSrc = curStep >= 1 ? "assets/cks_found_teeth.webp" : "assets/cks_point_mouth.webp";
        if (!cks15.src.endsWith(targetSrc)) {
          cks15.src = targetSrc;
          gsap.fromTo(cks15, { scale: 0.96 }, { scale: 1, duration: 0.34, ease: "power2.out" });
        }
      }
    }

    if (slide.num === 21) {
      const mapLayer = document.getElementById("s21-map-layer");
      const photoLayer = document.getElementById("s21-photo-layer");
      const pDate = document.getElementById("s21-plaque-date");
      const pPlace = document.getElementById("s21-plaque-place");
      const isArrived = curStep >= 1;
      if (mapLayer && photoLayer) {
        mapLayer.classList.toggle("is-hidden", isArrived);
        photoLayer.classList.toggle("is-hidden", !isArrived);
      }
      if (pDate && pPlace) {
        const nextDate = isArrived ? "1936.12.26" : "1936.12.25";
        const nextPlace = isArrived ? "南京" : "西安 ➔ 南京";
        if (pDate.textContent !== nextDate) {
          pDate.textContent = nextDate;
          pPlace.textContent = nextPlace;
          gsap.fromTo([pDate, pPlace], { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.34 });
        }
      }
    }

    if (slide.num === 22) {
      const flat = document.getElementById("s22-photo-flat");
      const img = document.getElementById("s22-photo-img");
      const cap = document.getElementById("s22-photo-cap");
      const callouts = document.getElementById("s22-callouts");
      const isArrest = curStep >= 1;
      if (callouts) callouts.style.display = isArrest ? "none" : "";
      if (flat && img && cap) {
        const src = isArrest ? "assets/hist_zxl_house_arrest.webp" : "assets/hist_pardon_doc.webp";
        const capTxt = isArrest ? "軟禁期間的張學良與趙一荻（歷史原照）" : "特赦並交軍事委員會嚴加管束史料";
        const kind = isArrest ? "photo" : "doc";
        if (!img.src.endsWith(src)) {
          img.src = src;
          img.alt = capTxt;
          cap.textContent = capTxt;
          flat.dataset.zoomSrc = src;
          flat.dataset.zoomCap = capTxt;
          flat.dataset.zoomKind = kind;
          const badge = flat.querySelector(".hist-photo-badge");
          if (badge) {
            badge.outerHTML = histBadgeHTML(kind);
          }
          gsap.fromTo(img, { opacity: 0.5 }, { opacity: 1, duration: 0.36 });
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
      if (slide.num === 13 && req === 1 && curStep === 1 && window._s13Tl && window._s13Tl.isActive()) {
        el.style.visibility = "hidden";
        window._s13Tl.set(el, { visibility: "visible" }, 0.95);
        window._s13Tl.call(() => runElementAnim(el, el.dataset.anim || ""), [], 0.95);
        return;
      }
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
    if (SLIDES[curIdx].num === 18 && e.code === "Space" && e.target.closest?.(".arrivals-controls button, .arrivals-stage button")) return;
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
    "assets/bg_01_luoyang.webp", "assets/shou_plaque_transparent.png", "assets/birthday_gift_user.png", "assets/cks_brain_cutaway.png",
    ...window.XianArrivals.assets,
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
    "assets/manifesto_user.webp", "assets/bg_huaqing_onsen.webp", "assets/hist_huaqing_hall.webp", "assets/hist_lishan_after.webp",
    "assets/hist_sml_xian.webp", "assets/hist_nanjing_group.webp", "assets/cks_forehead.webp"
  ];
  setTimeout(() => {
    PRELOAD_ASSETS.forEach((u, i) => {
      setTimeout(() => { const im = new Image(); im.src = u; }, i * 35);
    });
  }, 400);

  // Expose helper for programmatic inspection/testing
  window.goToSlide = goToSlide;
  window.stepNext = stepNext;
  window.stepPrev = stepPrev;
  window.toggleContextDrawer = toggleContextDrawer;

  goToSlide(0, 0);
})();
