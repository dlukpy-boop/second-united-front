(() => {
  "use strict";

  const assetRoot = "assets/arrivals";
  const people = [
    { id: "zel", name: "周恩來", day: "12 月 17 日", date: "1936 年 12 月 17 日",
      photo: "assets/arrivals/zel-user-portrait.webp",
      role: "中共代表。應邀赴西安，參與調停，促成以談判和平解決事變。",
      slot: 454, tag: 335, pin: 49.8, tilt: -5, sway: -1, fall: 0.48, drift: 1.92, cycle: 3.4 },
    { id: "szw", name: "宋子文", day: "12 月 20 日", date: "1936 年 12 月 20 日",
      photo: "assets/arrivals/szw-user-portrait.webp",
      role: "國民政府前財政部長。20 日先赴西安了解情況，22 日陪同宋美齡再到西安，參與談判。",
      slot: 751, tag: 872, pin: 50, tilt: 4.5, sway: 1, fall: 0.53, drift: 2.18, cycle: 3.9 },
    { id: "sml", name: "宋美齡", day: "12 月 22 日", date: "1936 年 12 月 22 日",
      photo: "assets/arrivals/sml-user-portrait.webp",
      role: "蔣介石夫人。親赴西安與各方斡旋，協助以談判方式促成蔣介石獲釋。",
      slot: 1009, tag: 1145, pin: 49.5, tilt: -4, sway: -1, fall: 0.5, drift: 2.38, cycle: 3.65 }
  ];
  const assets = [
    `${assetRoot}/xian.png`,
    ...people.flatMap(({ id }) => [`${assetRoot}/${id}.png`, `${assetRoot}/${id}-name.png`])
  ];

  let stage;
  let activeBeat = -1;
  let cue;
  let replaying = false;
  let replayAdvancing = false;
  let soundEnabled = false;
  let audio;
  const audioVoices = new Set();

  function render(visual, narrative) {
    visual.innerHTML = `
      <div class="arrivals-stage" aria-label="三方人物依次抵達西安">
        <div class="arrivals-toy">
          <img src="${assetRoot}/xian.png" alt="有城牆、鐘樓和發條匙的西安鐵皮模型" decoding="async" />
        </div>
        ${people.map((person) => `
          <div class="arrivals-person" data-person="${person.id}" hidden
            style="--slot:${person.slot}px; --tag:${person.tag}px; --pin:${person.pin}%; --cycle:${person.cycle}s;">
            <span class="arrivals-socket" aria-hidden="true"></span>
            <div class="arrivals-figure-window">
            <button type="button" class="arrivals-figure" aria-label="${person.name}人物介紹" disabled>
              <img src="${assetRoot}/${person.id}.png" alt="" decoding="async" />
            </button>
            </div>
            <div class="arrivals-tag-position">
              <button type="button" class="arrivals-tag" aria-label="${person.name}名牌，${person.day}抵達" disabled>
                <img src="${assetRoot}/${person.id}-name.png" alt="" decoding="async" />
              </button>
              <span class="arrivals-date">${person.day}</span>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    narrative.innerHTML = `
      <div class="juice-slide-header pos-tl arrivals-heading">
        <span class="jsh-num">18</span>
        <h2 class="jsh-title">各方代表抵達西安</h2>
      </div>
      <section class="arrivals-info-card interactive" hidden role="dialog" aria-label="人物介紹">
        <button type="button" class="arrivals-info-close" aria-label="關閉人物介紹">×</button>
        <img class="arrivals-info-photo" alt="" />
        <div class="arrivals-info-copy"><p class="arrivals-info-date"></p><h3></h3><p class="arrivals-info-body"></p></div>
      </section>
      <div class="arrivals-main-copy" style="position:absolute;left:32px;bottom:90px;width:250px;padding:16px 20px;background:#f5efdf;color:#28231d;font-size:26px;line-height:1.5;z-index:25;pointer-events:none;"></div>
      <div class="arrivals-controls interactive">
        <button type="button" data-arrivals-replay>重播本幕</button>
        <button type="button" data-arrivals-sound aria-pressed="${soundEnabled}">音效${soundEnabled ? "開" : "關"}</button>
      </div>
    `;
  }

  function stopSound() {
    for (const voice of audioVoices) {
      try { voice.stop(); } catch { /* A voice may already have ended. */ }
    }
    audioVoices.clear();
  }

  function sound(type) {
    if (!soundEnabled || audio?.state !== "running") return;
    const recipes = {
      wind: [[190, 0.11, 0.025], [250, 0.09, 0.02], [315, 0.08, 0.016]],
      click: [[630, 0.12, 0.055], [1080, 0.07, 0.028]],
      spring: [[370, 0.10, 0.025], [298, 0.09, 0.015], [237, 0.08, 0.009]],
      air: [[148, 0.31, 0.012], [205, 0.26, 0.007]]
    };
    for (const [i, [frequency, duration, level]] of recipes[type].entries()) {
      const start = audio.currentTime + i * 0.038;
      const voice = audio.createOscillator();
      const envelope = audio.createGain();
      voice.type = type === "spring" ? "sine" : "triangle";
      voice.frequency.setValueAtTime(frequency, start);
      voice.frequency.exponentialRampToValueAtTime(frequency * 0.76, start + duration);
      envelope.gain.setValueAtTime(0.0001, start);
      envelope.gain.exponentialRampToValueAtTime(level, start + 0.018);
      envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      voice.connect(envelope).connect(audio.destination);
      audioVoices.add(voice);
      voice.onended = () => {
        audioVoices.delete(voice);
        voice.disconnect();
        envelope.disconnect();
      };
      voice.start(start);
      voice.stop(start + duration);
    }
  }

  function bind(callbacks) {
    const info = document.querySelector(".arrivals-info-card");
    const closeInfo = () => { info.hidden = true; };
    info.querySelector(".arrivals-info-close").onclick = closeInfo;
    info.onkeydown = (event) => { if (event.key === "Escape") closeInfo(); };
    for (const person of people) {
      const item = stage.querySelector(`[data-person="${person.id}"]`);
      for (const button of item.querySelectorAll("button")) {
        button.addEventListener("click", () => {
          const same = !info.hidden && info.dataset.person === person.id;
          info.hidden = same;
          if (same) return;
          info.dataset.person = person.id;
          info.style.left = "360px";
          const toyImage = stage.querySelector(".arrivals-toy img");
          info.style.height = "350px";
          const photo = info.querySelector(".arrivals-info-photo");
          photo.src = person.photo;
          photo.alt = person.name + "歷史照片";
          info.querySelector(".arrivals-info-date").textContent = person.date;
          info.querySelector("h3").textContent = person.name;
          info.querySelector(".arrivals-info-body").textContent = person.role;
          info.querySelector('[data-media]')?.remove();
          if (person.id === 'sml') info.querySelector('.arrivals-info-copy').insertAdjacentHTML('beforeend',window.XianMedia.button('soong','民視節目影像・約10秒'));
        });
      }
    }
    const narrative = document.getElementById("narrative-stage");
    narrative.querySelector("[data-arrivals-replay]").addEventListener("click", () => {
      replaying = true;
      callbacks.restart();
    });
    const toggle = narrative.querySelector("[data-arrivals-sound]");
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) {
      toggle.hidden = true;
      return;
    }
    toggle.addEventListener("click", async () => {
      soundEnabled = !soundEnabled;
      if (soundEnabled) {
        try {
          audio ||= new Audio();
          await audio.resume();
        } catch {
          soundEnabled = false;
        }
      } else {
        stopSound();
      }
      const liveToggle = document.querySelector("[data-arrivals-sound]");
      if (!liveToggle) return;
      liveToggle.textContent = `音效${soundEnabled ? "開" : "關"}`;
      liveToggle.setAttribute("aria-pressed", String(soundEnabled));
    });
  }

  function setPerson(item, shown, ready = shown) {
    item.hidden = !shown;
    item.classList.toggle("is-settled", ready);
    item.querySelectorAll("button").forEach((button) => { button.disabled = !ready; });
    gsap.set(item.querySelectorAll(".arrivals-figure, .arrivals-tag, .arrivals-date"), {
      clearProps: "transform,opacity,visibility,translate,rotate,scale"
    });
  }

  function playPerson(item, person, start) {
    const figure = item.querySelector(".arrivals-figure");
    const tag = item.querySelector(".arrivals-tag");
    const date = item.querySelector(".arrivals-date");
    const socket = item.querySelector(".arrivals-socket");
    const toy = stage.querySelector(".arrivals-toy");
    const land = start + person.fall;
    setPerson(item, true, false);
    cue.set(figure, { y: -625, rotation: person.tilt }, 0)
      .set(tag, { y: -405, x: -30 * person.sway, rotation: -12 * person.sway }, 0)
      .set(date, { autoAlpha: 0 }, 0)
      .fromTo(socket, { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, start)
      .to(figure, { y: 0, rotation: person.tilt, duration: person.fall, ease: "power2.in" }, start)
      .set(socket, { opacity: 0 }, land)
      .call(() => sound("click"), [], land)
      .to(toy, { keyframes: [{ y: 3, duration: 0.045 }, { y: -2, duration: 0.045 }, { y: 0, duration: 0.065 }], ease: "none" }, land)
      .call(() => sound("spring"), [], land + 0.08)
      .to(figure, { keyframes: [
        { rotation: -person.tilt, duration: 0.12 },
        { rotation: person.tilt * 0.62, duration: 0.14 },
        { rotation: -person.tilt * 0.38, duration: 0.14 },
        { rotation: person.tilt * 0.21, duration: 0.14 },
        { rotation: 0, duration: 0.21 }
      ], ease: "none" }, land);

    const floatStart = land + 0.20;
    cue.call(() => sound("air"), [], floatStart)
      .to(tag, { y: 0, duration: person.drift, ease: "power1.out" }, floatStart)
      .to(tag, { keyframes: [
        { x: 25 * person.sway, rotation: 10 * person.sway, duration: person.drift * 0.31 },
        { x: -15 * person.sway, rotation: -6 * person.sway, duration: person.drift * 0.27 },
        { x: 7 * person.sway, rotation: 3 * person.sway, duration: person.drift * 0.23 },
        { x: 0, rotation: 0, duration: person.drift * 0.19 }
      ], ease: "none" }, floatStart)
      .to(date, { autoAlpha: 1, duration: 0.25 }, floatStart + person.drift - 0.14)
      .call(() => setPerson(item, true), [], floatStart + person.drift + 0.11);
  }

  function sync(visual, beat, entry, callbacks) {
    const nextStage = visual.querySelector(".arrivals-stage");
    const previousBeat = activeBeat;
    if (!entry && beat === previousBeat && nextStage === stage) return;
    if (!entry && !replayAdvancing) replaying = false;
    cue?.kill();
    stopSound();

    if (nextStage !== stage) {
      stage = nextStage;
      bind(callbacks);
    }
    activeBeat = beat;
    const mainCopy = document.querySelector(".arrivals-main-copy");
    if (mainCopy) mainCopy.textContent = people[beat].day + "，" + people[beat].name + "：" + people[beat].role;

    const items = [...stage.querySelectorAll(".arrivals-person")];
    const toy = stage.querySelector(".arrivals-toy");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    items.forEach((item, index) => setPerson(item, index <= beat));
    gsap.set(toy, { y: 0 });
    gsap.set(stage.querySelectorAll(".arrivals-socket"), { opacity: 0 });
    const info = document.querySelector(".arrivals-info-card");
    if (info) info.hidden = true;
    cue = gsap.timeline();

    const opening = entry && beat === 0;
    if (opening && !reduced) {
      cue.call(() => sound("wind"), [], 0.01)
        .fromTo(toy, { y: 540 }, { y: 0, duration: 0.64, ease: "power3.out" }, 0)
        .to(toy, { keyframes: [{ y: -5, duration: 0.045 }, { y: 3, duration: 0.065 }, { y: 0, duration: 0.05 }] }, 0.64);
    }
    if (!reduced && (opening || (!entry && beat > previousBeat))) {
      playPerson(items[beat], people[beat], opening ? 1.30 : 0.05);
    }
    if (replaying && beat < people.length - 1) {
      cue.call(() => {
        replayAdvancing = true;
        callbacks.next();
        replayAdvancing = false;
      }, [], cue.duration() + 0.75);
    } else if (beat === people.length - 1) {
      replaying = false;
    }
  }

  function leave() {
    if (!stage) return;
    cue?.kill();
    stopSound();
    stage = null;
    activeBeat = -1;
    replaying = false;
  }

  window.XianArrivals = { assets, render, sync, leave };
})();
