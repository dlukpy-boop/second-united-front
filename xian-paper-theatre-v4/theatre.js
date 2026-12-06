/* ==========================================================================
   《西安事變》互動立體紙板劇場引擎 (16 場完整敘事 × 多圖層遮擋 × 紀實轉場)
   所有素材路徑 100% 對應 assets/manifest.json 實測檔案
   ========================================================================== */

(() => {
  // 16-Beat Master Script using Teacher's Verified Custom Paper-Cutout Assets
  const BEATS = [
    // BEAT 0: Opening V2 Poster
    {
      id: 0,
      type: "opening",
      menu: "01｜電影海報開場",
      pill: "序幕",
      pillClass: "",
      tag: "1936.10 — 12 西安事變",
      ccp: {
        year: "1936.10",
        kicker: "同期中共動態 • 1936 年 10 月",
        title: "紅軍三大主力會師甘肅會寧",
        body: "紅軍長征宣告結束，主力駐守陝北延安與保安一帶。中共早於 1935 年發表《八一宣言》，呼籲停止內戰、建立抗日民族統一戰線。"
      }
    },

    // BEAT 1: 10.22 西安督剿 (02 西安軍事辦公室)
    {
      id: 1,
      type: "theatre",
      defaultMode: "theatre",
      menu: "02｜10.22 西安督剿",
      pill: "史實",
      tag: "1936.10.22 西安軍事辦公室",
      bg: "assets/bg_02_xian_off.webp",
      lighting: "radial-gradient(circle at 50% 18%, rgba(255,228,168,0.16), transparent 62%)",
      cam: { scale: 1.0, x: 0, y: 0 },
      date: "1936.10.22",
      caption: "蔣介石飛抵西安督剿紅軍；張學良當面反對內戰，遭蔣嚴厲訓斥。",
      ccp: {
        year: "1936.10",
        kicker: "同期中共動態 • 1936 年 10 月",
        title: "紅軍甫抵陝北・面臨大軍圍剿",
        body: "中央紅軍與二、四方面軍會師西北，兵力疲憊；蔣介石企圖趁勢動員東北軍、西北軍與中央軍徹底消滅紅軍。"
      },
      subBeats: [
        {
          label: "① 張學良面諫",
          cam: { scale: 1.0, x: 0, y: 0 },
          entities: [
            { id: "bg_troops", src: "assets/crowd_central.webp", left: 4, bottom: 16, h: 42, z: 10, enter: "left", opacity: 0.92 },
            { id: "desk", src: "assets/prop_desk.webp", left: 32, bottom: 8, h: 31, z: 24, isFurniture: true },
            { id: "lamp", src: "assets/prop_lamp.webp", left: 53, bottom: 32, h: 17, z: 28, isProp: true },
            { id: "docs", src: "assets/prop_docs.webp", left: 38, bottom: 32, h: 11, z: 28, isProp: true },
            { id: "zxl", src: "assets/zxl_explain.webp", left: 16, bottom: 7, h: 61, z: 32, enter: "left", live: true },
            { id: "cks", src: "assets/cks_forehead.webp", left: 64, bottom: 7, h: 62, z: 32, enter: "right", live: true }
          ],
          bubbles: [
            { spk: "張學良", cls: "", kind: "戲劇對白", left: 12, top: 10, text: "「委員長，日軍逼近華北，應停止剿共、一致對外！」" }
          ]
        },
        {
          label: "② 蔣介石暴怒訓斥",
          cam: { scale: 1.06, x: -34, y: 8 },
          entities: [
            { id: "bg_troops", src: "assets/crowd_central.webp", left: 4, bottom: 16, h: 42, z: 10, opacity: 0.85 },
            { id: "desk", src: "assets/prop_desk.webp", left: 32, bottom: 8, h: 31, z: 24, isFurniture: true },
            { id: "lamp", src: "assets/prop_lamp.webp", left: 53, bottom: 32, h: 17, z: 28, isProp: true },
            { id: "docs", src: "assets/prop_docs.webp", left: 38, bottom: 32, h: 11, z: 28, isProp: true },
            { id: "zxl", src: "assets/zxl_bow.webp", left: 16, bottom: 7, h: 61, z: 32, live: true },
            { id: "cks", src: "assets/cks_angry_full.webp", left: 62, bottom: 7, h: 63, z: 34, live: true }
          ],
          bubbles: [
            { spk: "蔣介石", cls: "red", kind: "史實立場・戲劇對白", left: 50, top: 10, text: "「攘外必先安內！剿共未竟，絕不言停！」" }
          ]
        }
      ],
      explain: {
        kicker: "HISTORICAL CONTEXT • 政策矛盾",
        title: "10.22 西安督剿：先安內後攘外",
        bullets: [
          "蔣介石堅持<span class='kw'>「先安內後攘外」</span>，親自督令張學良、楊虎城圍剿陝北紅軍。",
          "東北軍官兵家鄉淪陷於日軍之手，普遍厭倦內戰、渴望打回東北老家。",
          "張學良當面提出停止內戰建議，即遭蔣介石嚴辭訓斥。"
        ],
        modalBtn: { key: "decree", label: "檢視史料原件：蔣介石《安內攘外》訓示手稿" },
        under: "點按劇場上方按鈕可切換張學良「面諫 ⇄ 遭斥」表情動作。"
      }
    },

    // BEAT 2: 10.29 洛陽賀壽 & 11.27 上書請纓 (01 洛陽賀壽宴會廳)
    {
      id: 2,
      type: "theatre",
      defaultMode: "theatre",
      menu: "03｜10.29 洛陽賀壽",
      pill: "史實",
      tag: "1936.10.29 洛陽賀壽宴會廳 ＆ 11.27 上書",
      bg: "assets/bg_01_luoyang.webp",
      lighting: "radial-gradient(circle at 50% 15%, rgba(255,212,126,0.22), transparent 65%)",
      date: "10.29 / 11.27",
      caption: "張學良赴洛陽祝壽婉勸聯共抗日，反遭蔣怒斥；11.27 上書請纓抗戰再遭嚴詞拒絕。",
      ccp: {
        year: "1936.11",
        kicker: "同期中共動態 • 1936 年 11 月",
        title: "山城堡戰役與統戰書信",
        body: "紅軍於甘肅山城堡擊敗進犯胡宗南部，同時毛澤東、周恩來持續致信張學良、楊虎城，爭取西北停止內戰。"
      },
      subBeats: [
        {
          label: "① 捧賀禮祝壽進諫",
          cam: { scale: 1.0, x: 0, y: 0 },
          entities: [
            { id: "shou_sign", src: "assets/prop_shou_sign.webp", left: 41, bottom: 48, h: 25, z: 12, isProp: true },
            { id: "banquet", src: "assets/prop_banquet_tbl.webp", left: 29, bottom: 9, h: 31, z: 24, isFurniture: true },
            { id: "peach", src: "assets/prop_peach_a.webp", left: 42, bottom: 34, h: 18, z: 29, isProp: true },
            { id: "giftbox", src: "assets/prop_giftbox.webp", left: 32, bottom: 34, h: 15, z: 28, isProp: true },
            { id: "zxl", src: "assets/zxl_gift.webp", left: 14, bottom: 7, h: 61, z: 32, enter: "left", live: true },
            { id: "cks", src: "assets/cks_smug.webp", left: 66, bottom: 7, h: 61, z: 32, enter: "right", live: true }
          ],
          bubbles: [
            { spk: "張學良", cls: "", kind: "戲劇對白", left: 10, top: 10, text: "「祝委員長五十華誕！懇請順應民心，聯共抗日。」" }
          ]
        },
        {
          label: "② 壽宴翻臉怒斥",
          cam: { scale: 1.05, x: -24, y: 6 },
          entities: [
            { id: "shou_sign", src: "assets/prop_shou_sign.webp", left: 41, bottom: 48, h: 25, z: 12, isProp: true },
            { id: "banquet", src: "assets/prop_banquet_tbl.webp", left: 29, bottom: 9, h: 31, z: 24, isFurniture: true },
            { id: "peach", src: "assets/prop_peach_a.webp", left: 42, bottom: 34, h: 18, z: 29, isProp: true },
            { id: "giftbox", src: "assets/prop_giftbox.webp", left: 32, bottom: 34, h: 15, z: 28, isProp: true },
            { id: "zxl", src: "assets/zxl_forehead.webp", left: 14, bottom: 7, h: 61, z: 32, live: true },
            { id: "cks", src: "assets/cks_angry_full2.webp", left: 63, bottom: 7, h: 63, z: 34, live: true }
          ],
          bubbles: [
            { spk: "蔣介石", cls: "red", kind: "戲劇對白", left: 52, top: 10, text: "「共產黨乃心腹之患！不許再提聯共！」" }
          ]
        }
      ],
      explain: {
        kicker: "ESCALATION • 勸諫受挫",
        title: "洛陽祝壽與上書請纓俱遭拒",
        bullets: [
          "<span class='kw'>10.29 洛陽祝壽</span>：張學良藉蔣五十壽誕婉勸聯共抗日，遭蔣當場怒斥。",
          "<span class='kw'>11.27 上書請纓</span>：綏遠抗戰爆發，張學良上書請求率東北軍北上禦敵，再遭蔣<span class='kw-red'>嚴詞拒絕</span>。"
        ],
        under: "兩次體制內和平建言皆碰壁，張學良內心苦悶加劇。"
      }
    },

    // BEAT 3: 12.4–12.7 華清池苦諫 (05 華清池五間廳日景)
    {
      id: 3,
      type: "theatre",
      defaultMode: "theatre",
      menu: "04｜12.4–7 華清池苦諫",
      pill: "史實",
      tag: "1936.12.4 — 12.7 臨潼華清池五間廳",
      bg: "assets/bg_05_huaqing_d.webp",
      lighting: "linear-gradient(180deg, rgba(190,215,240,0.08), rgba(20,28,42,0.12))",
      date: "12.4 — 12.7",
      caption: "12.4 蔣調集大軍進剿，張、楊聯袂進諫遭斥；12.7 張赴華清池苦諫三小時，聲淚俱下仍遭拒。",
      ccp: {
        year: "1936.12 初",
        kicker: "同期中共動態 • 1936 年 12 月初",
        title: "密切關注蔣抵西安動向",
        body: "蔣介石攜大批中央軍將領飛抵西安並下榻臨潼華清池，準備頒布第六次剿共總動員令，陝北蘇區面臨生死危機。"
      },
      subBeats: [
        {
          label: "① 12.4 張楊同諫",
          cam: { scale: 1.0, x: 0, y: 0 },
          entities: [
            { id: "yhc", src: "assets/yhc_stand.webp", left: 10, bottom: 8, h: 58, z: 28, enter: "left", live: true },
            { id: "zxl", src: "assets/zxl_explain.webp", left: 28, bottom: 7, h: 60, z: 32, enter: "left", live: true },
            { id: "cks", src: "assets/cks_forehead.webp", left: 66, bottom: 7, h: 61, z: 32, enter: "right", live: true }
          ],
          bubbles: [
            { spk: "張學良・楊虎城", cls: "teal", kind: "戲劇對白", left: 10, top: 10, text: "「大敵當前，西北將士實不願再打內戰！」" }
          ]
        },
        {
          label: "② 12.7 華清池痛哭苦諫",
          cam: { scale: 1.06, x: 18, y: 10 },
          entities: [
            { id: "yhc", src: "assets/yhc_pace.webp", left: 9, bottom: 9, h: 56, z: 26, opacity: 0.78 },
            { id: "zxl", src: "assets/zxl_tears.webp", left: 28, bottom: 7, h: 60, z: 34, live: true },
            { id: "cks", src: "assets/cks_angry_full.webp", left: 64, bottom: 7, h: 62, z: 34, live: true }
          ],
          bubbles: [
            { spk: "張學良（苦諫三小時）", cls: "", kind: "戲劇對白", left: 14, top: 10, text: "「東北父老流離失所，懇請委員長回心轉意……」" },
            { spk: "蔣介石", cls: "red", kind: "史實態度", left: 56, top: 10, text: "「你現在就是拿手槍打死我，我也不能改變剿共計畫！」" }
          ]
        }
      ],
      explain: {
        kicker: "BREAKING POINT • 華清池決裂",
        title: "12.7 華清池苦諫三小時無果",
        bullets: [
          "12 月 4 日蔣介石再抵西安調集中央軍重兵，張學良、楊虎城同諫遭訓斥。",
          "12 月 7 日張學良親赴<span class='kw'>臨潼華清池</span>與蔣激烈爭辯三小時，聲淚俱下仍遭嚴拒。"
        ],
        under: "注意此場景為五間廳日景，後續 12.12 兵諫將以同一構圖無縫切換夜景。"
      }
    },

    // BEAT 4: 12.8 深夜密議兵諫 (03 張楊密議書房)
    {
      id: 4,
      type: "theatre",
      defaultMode: "theatre",
      menu: "05｜12.8 密議兵諫",
      pill: "史實",
      tag: "1936.12.8 張楊密議書房",
      bg: "assets/bg_03_study.webp",
      lighting: "radial-gradient(circle at 50% 42%, rgba(255,196,108,0.22), rgba(14,16,28,0.34) 74%)",
      date: "1936.12.8",
      caption: "張學良與楊虎城深夜密議，認為哭諫已無效，決心策劃「兵諫」逼蔣抗日。",
      ccp: {
        year: "1936.12.8",
        kicker: "同期中共動態 • 1936 年 12 月上旬",
        title: "中共事先並不知情兵諫計畫",
        body: "史實確認：西安事變是由張學良與楊虎城秘密策劃與發動，中共中央事前並未參與策劃。"
      },
      subBeats: [
        {
          label: "① 燈下推演局勢",
          cam: { scale: 1.02, x: 0, y: 4 },
          entities: [
            { id: "desk", src: "assets/prop_desk.webp", left: 32, bottom: 8, h: 31, z: 24, isFurniture: true },
            { id: "map", src: "assets/prop_map.webp", left: 36, bottom: 32, h: 17, z: 28, isProp: true },
            { id: "lamp", src: "assets/prop_lamp.webp", left: 53, bottom: 32, h: 18, z: 29, isProp: true },
            { id: "phone", src: "assets/prop_phone.webp", left: 32, bottom: 33, h: 12, z: 28, isProp: true },
            { id: "zxl", src: "assets/zxl_think.webp", left: 16, bottom: 7, h: 61, z: 32, enter: "left", live: true },
            { id: "yhc", src: "assets/yhc_whisper.webp", left: 61, bottom: 7, h: 60, z: 32, enter: "right", live: true }
          ],
          bubbles: [
            { spk: "張學良", cls: "", kind: "課本對白", left: 10, top: 10, text: "「如今我國正值生死存亡之際，必須停止內戰，一致抗日！」" },
            { spk: "楊虎城", cls: "teal", kind: "課本對白", left: 53, top: 10, text: "「但蔣委員長不聽勸告，我們可能需透過另外的方法（兵諫）……」" }
          ]
        }
      ],
      explain: {
        kicker: "SECRET COUNCIL • 密議兵諫",
        title: "張學良與楊虎城的秘密決策",
        bullets: [
          "張、楊二人確認常規勸諫已不可能動搖蔣的剿共決心。",
          "密議採行<span class='kw'>「兵諫」</span>（扣留蔣介石迫其改策），而非謀害蔣氏。",
          "<span class='kw-red'>重要史實辨析</span>：西安事變由張、楊二人策動，並非由共產黨發起。"
        ],
        under: "書房暖黃枱燈營造深夜密談張力，家具層與桌上軍事地圖形成立體前景。"
      }
    },

    // BEAT 5: 12.9 學生請願遊行 (04 西安街道)
    {
      id: 5,
      type: "theatre",
      defaultMode: "theatre",
      menu: "06｜12.9 學生請願",
      pill: "史實",
      tag: "1936.12.9 西安街道與臨潼路上",
      bg: "assets/bg_04_street.webp",
      lighting: "linear-gradient(180deg, rgba(215,228,240,0.06), rgba(16,20,28,0.14))",
      date: "1936.12.9",
      caption: "一二九運動週年西安學生遊行赴臨潼請願；張學良出面勸阻，含淚承諾「一週內以事實答覆」。",
      ccp: {
        year: "1936.12.9",
        kicker: "同期救亡浪潮 • 1936 年 12 月 9 日",
        title: "一二九運動一週年",
        body: "西安萬餘名青年學生上街遊行紀念一二九運動，高呼「停止內戰、一致抗日」，欲赴臨潼向蔣請願，激發張學良決心。"
      },
      subBeats: [
        {
          label: "① 學生高舉橫額遊行",
          cam: { scale: 1.0, x: 0, y: 0 },
          entities: [
            { id: "students", src: "assets/crowd_students.webp", left: 6, bottom: 13, h: 56, z: 18, enter: "left" },
            { id: "zxl", src: "assets/zxl_walk.webp", left: 68, bottom: 7, h: 61, z: 32, enter: "right", live: true }
          ],
          bubbles: [
            { spk: "請願學生", cls: "ochre", kind: "歷史口號", left: 10, top: 10, text: "「停止內戰！一致抗日！打回東北老家去！」" }
          ]
        },
        {
          label: "② 張學良敬禮承諾",
          cam: { scale: 1.05, x: -30, y: 8 },
          entities: [
            { id: "students", src: "assets/crowd_students.webp", left: 5, bottom: 13, h: 55, z: 18 },
            { id: "zxl", src: "assets/zxl_salute.webp", left: 66, bottom: 7, h: 62, z: 34, live: true }
          ],
          bubbles: [
            { spk: "張學良", cls: "", kind: "史實承諾", left: 50, top: 10, text: "「請同學們回校！一週之內，我必以事實答覆大家！」" }
          ]
        }
      ],
      explain: {
        kicker: "STUDENT PETITION • 民心催化",
        title: "12.9 勸阻學生請願與承諾",
        bullets: [
          "蔣介石聞訊下令軍警武力阻攔遊行學生，張學良恐釀流血慘案，趕往勸阻。",
          "張學良面對愛國青年深受觸動，含淚許下<span class='kw'>「一週內以事實答覆」</span>的承諾。"
        ],
        modalBtn: { key: "students", label: "檢視真實歷史照片：一二九學生抗日遊行" },
        under: "紙板愛國學生隊伍橫額文字即為真實歷史口號「停止內戰、一致抗日」。"
      }
    },

    // BEAT 6: 12.10–12.11 密開剿共會・最後哭諫・部隊部署 (05 華清池轉黃昏)
    {
      id: 6,
      type: "theatre",
      defaultMode: "theatre",
      menu: "07｜12.10–11 決裂部署",
      pill: "史實",
      tag: "1936.12.10 — 12.11 華清池與西安城防",
      bg: "assets/bg_05_huaqing_d.webp",
      lighting: "linear-gradient(180deg, rgba(160,82,42,0.22), rgba(20,24,44,0.42))",
      date: "12.10 — 12.11",
      caption: "12.10 蔣密開剿共會議決撤換張楊；12.11 張最後哭諫無果，當晚密令東北軍與十七路軍部署行動。",
      ccp: {
        year: "1936.12.11",
        kicker: "同期局勢 • 1936 年 12 月 11 日晚",
        title: "第六次剿共令發布前夕",
        body: "蔣介石原定於 12 月 12 日正式公布撤換張、楊職務並下達總攻擊令，陝北與西北局勢已達最後關頭。"
      },
      subBeats: [
        {
          label: "① 12.10 蔣密令進剿・12.11 哭諫無果",
          cam: { scale: 1.0, x: 0, y: 0 },
          entities: [
            { id: "guard17", src: "assets/crowd_17_guard.webp", left: 4, bottom: 16, h: 45, z: 12, enter: "left", opacity: 0.92 },
            { id: "zxl", src: "assets/zxl_tears.webp", left: 32, bottom: 7, h: 59, z: 32, enter: "left", live: true },
            { id: "yhc", src: "assets/yhc_march.webp", left: 52, bottom: 7, h: 59, z: 32, enter: "right", live: true },
            { id: "ne_salute", src: "assets/crowd_ne_salute.webp", left: 66, bottom: 16, h: 44, z: 14, enter: "right" }
          ],
          bubbles: [
            { spk: "張學良・楊虎城", cls: "teal", kind: "12.11 深夜密令", left: 28, top: 10, text: "「哭諫已絕望——東北軍赴華清池，十七路軍控西安城，翌日零時行動！」" }
          ]
        }
      ],
      explain: {
        kicker: "EVE OF THE COUP • 箭在弦上",
        title: "12.10 剿共密會與 12.11 最後佈署",
        bullets: [
          "12.10 蔣介石於華清池召開高級軍事會議，決定撤換張學良、楊虎城職務，強制全面進剿紅軍。",
          "12.11 張學良最後一次哭諫無果；當晚與楊虎城召開秘密會議，定於<span class='kw-red'>12 月 12 日零時</span>發動兵諫。"
        ],
        under: "黃昏濾鏡預告暴風雨前夕；下一拍將以同視角無縫切入五間廳夜景！"
      }
    },

    // BEAT 7: 12.12 零時 華清池兵諫突襲 (06 華清池夜景 — 同構圖日轉夜！)
    {
      id: 7,
      type: "theatre",
      defaultMode: "theatre",
      menu: "08｜12.12 零時兵諫",
      pill: "史實",
      tag: "1936.12.12 零時・臨潼華清池五間廳夜景",
      bg: "assets/bg_06_huaqing_n.webp",
      lighting: "radial-gradient(circle at 52% 45%, rgba(210,50,55,0.16), rgba(8,14,28,0.36) 72%)",
      date: "12.12 零時",
      caption: "東北軍突襲華清池！蔣介石聞槍聲驚醒，不及穿鞋披睡袍跳窗、爬牆、赤腳逃往後山。",
      ccp: {
        year: "1936.12.12",
        kicker: "同期中共動態 • 1936 年 12 月 12 日",
        title: "延安聞訊震動・緊急開會研判",
        body: "12 月 12 日張學良急電延安通報兵諫並邀派代表共商大計；中共中央起初震驚，隨即連夜研議應對之策。"
      },
      subBeats: [
        {
          label: "① 東北軍突襲・蔣驚醒跳窗",
          cam: { scale: 1.03, x: 0, y: 0 },
          entities: [
            { id: "ne_run", src: "assets/crowd_ne_run.webp", left: 8, bottom: 10, h: 52, z: 26, enter: "left" },
            { id: "slippers", src: "assets/prop_slippers.webp", left: 54, bottom: 10, h: 12, z: 36, isProp: true },
            { id: "cks", src: "assets/cks_panic.webp", left: 63, bottom: 9, h: 58, z: 34, enter: "right", live: true }
          ],
          bubbles: [
            { spk: "凌晨五間廳槍聲", cls: "red", kind: "史實還原", left: 46, top: 10, text: "東北軍突襲華清池！蔣介石驚醒，遺落布拖鞋與假牙，倉皇跳窗！" }
          ]
        },
        {
          label: "② 爬牆負傷・赤腳狼狽逃逸",
          cam: { scale: 1.08, x: -36, y: 6 },
          entities: [
            { id: "ne_run", src: "assets/crowd_ne_run.webp", left: 16, bottom: 10, h: 53, z: 26 },
            { id: "slippers", src: "assets/prop_slippers.webp", left: 46, bottom: 10, h: 12, z: 36, isProp: true },
            { id: "cks", src: "assets/cks_run.webp", left: 64, bottom: 9, h: 59, z: 34, live: true }
          ],
          bubbles: [
            { spk: "華清池後牆", cls: "red", kind: "史實細節", left: 44, top: 10, text: "翻越後院高牆時摔傷腰背，嚴寒冬夜中赤腳向後山驪山奔逃！" }
          ]
        }
      ],
      explain: {
        kicker: "DOUBLE TWELVE INCIDENT • 雙十二事變",
        title: "12.12 零時：華清池突襲爆發",
        bullets: [
          "1936 年 12 月 12 日凌晨，東北軍衛隊營突襲臨潼華清池五間廳。",
          "蔣介石不及穿戴鞋襪與假牙，僅披睡袍<span class='kw-red'>跳窗、爬牆、赤腳逃跑</span>，翻牆時摔傷腰背。",
          "同日張學良、楊虎城通電全國，提出抗日救國八項主張。"
        ],
        under: "從第 05 場景日景無縫切換至第 06 場景夜景，展現深夜驟變的戲劇張力。"
      }
    },

    // BEAT 8: 12.12 黎明 驪山冬夜尋獲 + 解說模式看《八項主張》 (07 驪山冬夜)
    {
      id: 8,
      type: "theatre",
      defaultMode: "explain",
      menu: "09｜驪山尋獲・八項主張",
      pill: "史實",
      tag: "1936.12.12 黎明・驪山冬夜",
      bg: "assets/bg_07_lishan.webp",
      lighting: "linear-gradient(180deg, rgba(16,28,54,0.16), rgba(10,16,32,0.28))",
      date: "12.12 黎明",
      caption: "東北軍於驪山虎斑石縫尋獲蔣介石並禮送西安軟禁；張、楊通電全國提出八項抗日主張。",
      ccp: {
        year: "1936.12.12",
        kicker: "同期中共動態 • 1936 年 12 月 12 日",
        title: "張學良電邀中共派代表共商",
        body: "兵諫當日張學良致電毛澤東、周恩來，說明扣留蔣介石是為逼其抗日，並請中共立即派代表赴西安會商。"
      },
      subBeats: [
        {
          label: "驪山石縫尋獲（前景岩石遮擋）",
          cam: { scale: 1.0, x: 0, y: 0 },
          entities: [
            { id: "ne_run", src: "assets/crowd_ne_run.webp", left: 6, bottom: 13, h: 48, z: 16, enter: "left" },
            // Chiang standing BEHIND foreground Lishan rocks (real Z occlusion!)
            { id: "cks", src: "assets/cks_fur.webp", left: 54, bottom: 13, h: 58, z: 20, enter: "right", live: true },
            { id: "rocks", src: "assets/prop_rocks.webp", left: 40, bottom: 2, h: 33, z: 30, isFurniture: true }
          ],
          bubbles: [
            { spk: "東北軍搜山", cls: "", kind: "史實還原", left: 8, top: 8, text: "「報告！在後山石縫尋獲蔣委員長，請禮送西安！」" }
          ]
        }
      ],
      explain: {
        kicker: "HISTORICAL FACT • 八項主張通電",
        title: "驪山被扣與《八項抗日主張》",
        bullets: [
          "黎明時分，東北軍於驪山虎斑石後石縫尋獲凍傷腰傷的蔣介石，披上狐皮大衣禮送西安新城大樓軟禁。",
          "張、楊隨即通電全國提出<span class='kw'>八項抗日主張</span>：改組南京政府、停止一切內戰、釋放愛國領袖與政治犯、開放民眾愛國運動等。",
          "張、楊明確聲明扣留僅為<span class='kw-red'>「兵諫促其反省」</span>，保障蔣氏人身安全。"
        ],
        modalBtn: { key: "eight-points", label: "檢視《抗日救國八項主張》完整條文" },
        under: "【解說模式】左側立體劇場保留「驪山岩石前景遮擋」效果；可按底部按鈕隨時放大回全幅劇場。"
      }
    },

    // BEAT 9: 歷史逸聞小劇場——尋找假牙！(02 西安軍事辦公室 / 戲劇化重構明確標示!)
    {
      id: 9,
      type: "theatre",
      defaultMode: "theatre",
      menu: "10｜逸聞：尋找假牙",
      pill: "歷史逸聞・戲劇化重構",
      pillClass: "anecdote",
      tag: "西安扣留期間・尋找假牙逸聞（戲劇化重構）",
      bg: "assets/bg_02_xian_off.webp",
      lighting: "radial-gradient(circle at 60% 35%, rgba(255,220,152,0.18), transparent 68%)",
      date: "歷史逸聞",
      caption: "【歷史逸聞・戲劇化重構】兵諫倉皇逃跑遺落假牙，蔣介石無法進食，直至副官以紅絲綢包裹尋回方得緩解。",
      ccp: {
        year: "1936.12 中旬",
        kicker: "同期局勢 • 西安扣留期間",
        title: "張學良力保蔣安全與生活照料",
        body: "張學良對蔣始終執部屬之禮，安排飲食起居並派人回華清池細心尋回假牙與衣物，力證兵諫並非加害。"
      },
      subBeats: [
        {
          label: "① 副官送早餐・蔣拒絕進食",
          cam: { scale: 1.0, x: 0, y: 0 },
          entities: [
            { id: "adj", src: "assets/adjutant_food.webp", left: 18, bottom: 8, h: 59, z: 32, enter: "left", live: true },
            { id: "desk", src: "assets/prop_desk.webp", left: 37, bottom: 9, h: 28, z: 24, isFurniture: true },
            { id: "cks", src: "assets/cks_refuse_food.webp", left: 63, bottom: 8, h: 58, z: 34, enter: "right", live: true }
          ],
          bubbles: [
            { spk: "端送早餐副官", cls: "ochre", kind: "歷史逸聞・戲劇重構", left: 10, top: 10, text: "「委員長，請用早點！」" },
            { spk: "蔣介石", cls: "red", kind: "歷史逸聞・戲劇重構", left: 56, top: 10, text: "（雙手抱胸撇頭拒食，神情慍怒沉默）" }
          ]
        },
        {
          label: "② 指着嘴巴・原來沒假牙！",
          cam: { scale: 1.06, x: -30, y: 8 },
          entities: [
            { id: "adj", src: "assets/adjutant_food.webp", left: 18, bottom: 8, h: 59, z: 32, live: true },
            { id: "desk", src: "assets/prop_desk.webp", left: 37, bottom: 9, h: 28, z: 24, isFurniture: true },
            { id: "cks", src: "assets/cks_point_mouth.webp", left: 63, bottom: 8, h: 58, z: 34, live: true }
          ],
          bubbles: [
            { spk: "蔣介石（指着嘴巴）", cls: "red", kind: "歷史逸聞・戲劇重構", left: 48, top: 10, text: "「昨夜倉皇跳窗，我的活動假牙留在華清池了，如何吃得下！」" }
          ]
        },
        {
          label: "③ 紅絲綢包裹尋回假牙",
          cam: { scale: 1.04, x: 0, y: 4 },
          entities: [
            { id: "adj", src: "assets/adjutant_food.webp", left: 14, bottom: 8, h: 58, z: 30, live: true },
            { id: "desk", src: "assets/prop_desk.webp", left: 33, bottom: 9, h: 28, z: 24, isFurniture: true },
            { id: "silk", src: "assets/prop_red_silk.webp", left: 37, bottom: 30, h: 14, z: 36, isProp: true },
            { id: "dentures", src: "assets/prop_dentures.webp", left: 48, bottom: 31, h: 10, z: 37, isProp: true },
            { id: "cks", src: "assets/cks_found_teeth.webp", left: 64, bottom: 8, h: 58, z: 34, live: true }
          ],
          bubbles: [
            { spk: "尋回假牙（紅絲綢包裹）", cls: "teal", kind: "歷史逸聞・戲劇重構", left: 26, top: 10, text: "部屬折返五間廳尋回假牙，以紅絲綢仔細包好呈上——蔣見狀神情稍緩。" }
          ]
        },
        {
          label: "④ 疲倦坐下・轉入思考",
          cam: { scale: 1.0, x: 0, y: 0 },
          entities: [
            { id: "desk", src: "assets/prop_desk.webp", left: 32, bottom: 9, h: 28, z: 24, isFurniture: true },
            { id: "silk", src: "assets/prop_red_silk.webp", left: 42, bottom: 30, h: 13, z: 30, isProp: true },
            { id: "cks", src: "assets/cks_tired_sit.webp", left: 60, bottom: 8, h: 58, z: 34, live: true }
          ],
          bubbles: [
            { spk: "劇場旁白", cls: "ochre", kind: "史料註記", left: 12, top: 10, text: "本場屬史書口述流傳之歷史逸聞戲劇化重構，側面反映兵諫當晚之倉促與張部禮遇。" }
          ]
        }
      ],
      explain: {
        kicker: "HISTORICAL ANECDOTE • 歷史逸聞說明",
        title: "為何在課堂提及「尋找假牙」逸聞？",
        bullets: [
          "<span class='kw-red'>性質界定</span>：屬歷史逸聞的戲劇化重構，並非核心條約史實，但有多方親歷者回憶錄佐證。",
          "側面印證 12.12 零時兵諫確係突發倉促（蔣未及穿鞋、戴假牙）。",
          "亦反映張學良對蔣仍保持禮敬，營造後續和平談判的心理空間。"
        ],
        under: "請點擊劇場左上角 ①→②→③→④ 按鈕，逐拍切換蔣介石四種表情與假牙道具！"
      }
    },

    // BEAT 10: 南京分歧——武力討伐 vs 和平營救 (08 南京國民政府辦公室)
    {
      id: 10,
      type: "theatre",
      defaultMode: "theatre",
      menu: "11｜南京分歧：討伐 vs 營救",
      pill: "史實",
      tag: "1936.12 中旬・南京國民政府辦公室",
      bg: "assets/bg_08_nanjing.webp",
      lighting: "linear-gradient(90deg, rgba(160,30,34,0.12) 0%, transparent 50%, rgba(220,180,100,0.12) 100%)",
      date: "南京方面",
      caption: "南京陷入嚴重分歧：何應欽力主武力討伐轟炸西安；宋美齡、宋子文堅決反對，力主和平營救。",
      ccp: {
        year: "1936.12.16",
        kicker: "同期南京危機 • 1936 年 12 月 16 日",
        title: "南京下達「討逆令」",
        body: "軍政部長何應欽被推為討逆軍總司令，大軍壓向潼關並計畫派空軍轟炸西安；內戰危機一觸即發。"
      },
      subBeats: [
        {
          label: "① 武力討伐派 vs 和平營救派",
          cam: { scale: 1.0, x: 0, y: 0 },
          entities: [
            { id: "desk", src: "assets/prop_desk.webp", left: 36, bottom: 9, h: 28, z: 22, isFurniture: true },
            { id: "phone", src: "assets/prop_phone.webp", left: 48, bottom: 32, h: 12, z: 28, isProp: true },
            { id: "telegram", src: "assets/prop_telegram.webp", left: 40, bottom: 32, h: 11, z: 28, isProp: true },
            { id: "hyq", src: "assets/hyq_map.webp", left: 8, bottom: 7, h: 61, z: 32, enter: "left", live: true },
            { id: "szw", src: "assets/szw_files.webp", left: 56, bottom: 8, h: 59, z: 30, enter: "right", live: true },
            { id: "sml", src: "assets/sml_phone.webp", left: 74, bottom: 7, h: 61, z: 34, enter: "right", live: true }
          ],
          bubbles: [
            { spk: "何應欽（主戰派）", cls: "red", kind: "史實立場", left: 6, top: 9, text: "「張、楊犯上作亂！立即派大軍進逼、空軍轟炸西安！」" },
            { spk: "宋美齡・宋子文（營救派）", cls: "plum", kind: "史實立場", left: 52, top: 9, text: "「轟炸只會危及委員長性命！必須暫停進攻，讓我們飛赴西安營救！」" }
          ]
        }
      ],
      explain: {
        kicker: "NANJING SPLIT • 南京立場分歧",
        title: "武力討伐 vs 和平營救",
        bullets: [
          "<span class='kw-red'>武力討伐派（何應欽等）</span>：主張迅速出兵並轟炸西安，一旦開戰不僅蔣性命堪虞，全國將陷入大規模內戰。",
          "<span class='kw'>和平營救派（宋美齡、宋子文等）</span>：力阻空軍轟炸，主張透過談判和平營救蔣介石返京。"
        ],
        under: "同一時間，遠在陝北的中共中央也在窯洞中作出關鍵抉擇——請看下一場。"
      }
    },

    // BEAT 11: 陝北決策——中共討論和平解決 (09 陝北保安窯洞)
    {
      id: 11,
      type: "theatre",
      defaultMode: "theatre",
      menu: "12｜陝北窯洞決策",
      pill: "史實",
      tag: "1936.12 中旬・陝北保安窯洞",
      bg: "assets/bg_09_cave.webp",
      lighting: "radial-gradient(circle at 46% 52%, rgba(255,184,84,0.28), rgba(24,18,14,0.22) 72%)",
      date: "陝北方面",
      caption: "中共權衡民族大義與蘇聯態度，決定放棄殺蔣、主張和平解決事變，派周恩來赴西安斡旋。",
      ccp: {
        year: "1936.12.17",
        kicker: "關鍵轉折 • 1936 年 12 月 17 日",
        title: "周恩來率中共代表團抵達西安",
        body: "中共確定「和平解決、逼蔣抗日」方針，周恩來親赴西安與張、楊及後來抵陝的宋氏兄妹展開歷史性會談。"
      },
      subBeats: [
        {
          label: "① 毛澤東讀電報研判",
          cam: { scale: 1.0, x: 0, y: 0 },
          entities: [
            { id: "bench", src: "assets/prop_cave_bench.webp", left: 10, bottom: 11, h: 20, z: 16, isFurniture: true },
            { id: "cave_tbl", src: "assets/prop_cave_tbl.webp", left: 32, bottom: 9, h: 28, z: 24, isFurniture: true },
            { id: "kerosene", src: "assets/prop_kerosene.webp", left: 45, bottom: 32, h: 17, z: 30, isProp: true },
            { id: "telegram", src: "assets/prop_telegram.webp", left: 37, bottom: 32, h: 10, z: 29, isProp: true },
            { id: "mao", src: "assets/mao_discuss.webp", left: 14, bottom: 8, h: 58, z: 32, enter: "left", live: true },
            { id: "zel", src: "assets/zel_backhand.webp", left: 64, bottom: 8, h: 60, z: 32, enter: "right", live: true }
          ],
          bubbles: [
            { spk: "毛澤東・中共中央", cls: "red", kind: "史實方針", left: 10, top: 10, text: "「若殺蔣必致更大內戰，正中日本下懷！應以民族大義為重，力爭和平解決。」" }
          ]
        },
        {
          label: "② 周恩來受命啟程赴西安",
          cam: { scale: 1.05, x: -24, y: 6 },
          entities: [
            { id: "cave_tbl", src: "assets/prop_cave_tbl.webp", left: 32, bottom: 9, h: 28, z: 24, isFurniture: true },
            { id: "kerosene", src: "assets/prop_kerosene.webp", left: 45, bottom: 32, h: 17, z: 30, isProp: true },
            { id: "mao", src: "assets/mao_explain.webp", left: 16, bottom: 8, h: 60, z: 32, live: true },
            { id: "zel", src: "assets/zel_pocket.webp", left: 64, bottom: 8, h: 61, z: 34, live: true }
          ],
          bubbles: [
            { spk: "周恩來", cls: "red", kind: "戲劇對白", left: 52, top: 10, text: "「我立即前往西安協商，務必促成停止內戰、共同抗日！」" }
          ]
        }
      ],
      explain: {
        kicker: "NORTH SHAANXI DECISION • 陝北決策",
        title: "中共為何主張「和平解決」？",
        bullets: [
          "若殺害蔣介石，南京親日或主戰派勢必擴大內戰，日本將乘虛全面亡華。",
          "蘇聯亦希望中國保持抗日領袖以牽制日本，反對殺蔣。",
          "中共決定派<span class='kw'>周恩來</span>赴西安，爭取蔣介石承諾停止內戰、聯共抗日。"
        ],
        under: "煤油燈暖光配合保安窯洞紙板場景，與南京歐式官邸形成鮮明空間對照。"
      }
    },

    // BEAT 12: 12.17–12.24 西安談判與口頭承諾 (10 西安談判會客室 — 解說模式對齊嚴謹史實！)
    {
      id: 12,
      type: "theatre",
      defaultMode: "explain",
      menu: "13｜12.17–24 西安談判",
      pill: "史實",
      tag: "1936.12.17 — 12.24 西安談判會客室",
      bg: "assets/bg_10_parlor.webp",
      lighting: "radial-gradient(circle at 50% 25%, rgba(255,232,184,0.18), transparent 68%)",
      date: "12.17 — 12.24",
      caption: "周恩來、宋美齡、宋子文與張、楊多方斡旋；12.24 蔣介石「口頭承諾」停止剿共、聯共抗日。",
      ccp: {
        year: "1936.12.24",
        kicker: "歷史會晤 • 1936 年 12 月 24 日晚",
        title: "周恩來面見蔣介石",
        body: "闊別十年後，周恩來於西安面見曾任黃埔軍校校長的蔣介石，表達中共擁護抗日立場；蔣口頭答應停止剿共並聯共抗日。"
      },
      subBeats: [
        {
          label: "① 各方齊聚西安會談",
          cam: { scale: 1.0, x: 0, y: 0 },
          entities: [
            // Rear seated/standing negotiators BEHIND the long conference table!
            { id: "yhc", src: "assets/yhc_stand.webp", left: 10, bottom: 16, h: 56, z: 16, enter: "left", live: true },
            { id: "zxl", src: "assets/zxl_listen.webp", left: 26, bottom: 16, h: 57, z: 17, enter: "left", live: true },
            { id: "zel", src: "assets/zel_forward.webp", left: 43, bottom: 16, h: 57, z: 18, enter: "left", live: true },
            { id: "szw", src: "assets/szw_cane.webp", left: 59, bottom: 16, h: 56, z: 17, enter: "right", live: true },
            { id: "sml", src: "assets/sml_stride.webp", left: 74, bottom: 16, h: 58, z: 18, enter: "right", live: true },
            // Long conference table OCCLUDING lower bodies naturally!
            { id: "long_tbl", src: "assets/prop_long_tbl.webp", left: 15, bottom: 5, h: 29, z: 26, isFurniture: true },
            { id: "docs", src: "assets/prop_docs.webp", left: 32, bottom: 26, h: 11, z: 30, isProp: true },
            { id: "telegram", src: "assets/prop_telegram.webp", left: 56, bottom: 26, h: 10, z: 30, isProp: true }
          ],
          bubbles: [
            { spk: "周恩來・宋美齡・張學良", cls: "teal", kind: "多方斡旋", left: 16, top: 4, text: "「停止內戰、一致抗日，保障蔣委員長安全返京！」" }
          ]
        }
      ],
      explain: {
        kicker: "HISTORICAL PRECISION • 嚴謹史實界定",
        title: "12.24 口頭承諾：和平解決",
        bullets: [
          "12.17 <span class='kw'>周恩來</span>抵西安；12.22 <span class='kw'>宋美齡、宋子文</span>飛抵西安展開關鍵斡旋。",
          "12.24 蔣介石會見周恩來後，作出<span class='kw'>口頭承諾</span>：同意停止剿共內戰、聯共抗日、改組政府並釋放愛國人士。"
        ],
        warn: "<span class='warn-stamp'>史實精準提醒</span>蔣介石是「以人格擔保作出口頭承諾」，並未正式簽署書面的《八項主張》條約，切勿誤寫為正式簽署！",
        under: "談判完成！下一拍起停止紙板劇場演出，以飛機轉場切入真實歷史黑白紀實影像。"
      }
    },

    // BEAT 13: 12.25 飛返南京（飛機轉場 -> 停止紙板劇場 -> 真實黑白歷史照片！）
    {
      id: 13,
      type: "documentary",
      docView: "return",
      menu: "14｜12.25 飛返南京（紀實）",
      pill: "紀實影像",
      pillClass: "doc",
      tag: "1936.12.25 飛返南京・停用紙板劇場轉入紀實",
      ccp: {
        year: "1936.12.25",
        kicker: "周恩來趕赴機場未及勸阻",
        title: "張學良毅然親自護送蔣返京",
        body: "周恩來聞訊趕往西安機場勸阻，但飛機已起飛。張學良為維護蔣的威望並擔起兵諫全責，堅持親送蔣返南京。"
      }
    },

    // BEAT 14: 命運逆轉——張學良與楊虎城後續（紀實報紙 ＋ 時間流逝動畫 1936 → 1990）
    {
      id: 14,
      type: "documentary",
      docView: "fate",
      menu: "15｜命運逆轉：時間流逝",
      pill: "紀實檔案",
      pillClass: "doc",
      tag: "1936 — 1990 張學良與楊虎城命運逆轉",
      ccp: {
        year: "1937.02",
        kicker: "同期中共動態 • 1937 年初",
        title: "國共展開正式合作談判",
        body: "1937 年 2 月中共致電國民黨五屆三中全會提出五項要求與四項保證，雙方就紅軍改編與抗日合作展開實質談判。"
      }
    },

    // BEAT 15: 歷史意義與 1936 vs 1937 嚴謹史實辨析
    {
      id: 15,
      type: "documentary",
      docView: "summary",
      menu: "16｜歷史意義：1936 vs 1937",
      pill: "考點總結",
      pillClass: "doc",
      tag: "西安事變歷史意義與史實精準辨析",
      ccp: {
        year: "1937.09",
        kicker: "第二次國共合作正式形成",
        title: "《共赴國難宣言》與軍隊改編",
        body: "1937 年七七事變後，紅軍改編為八路軍（朱德）與新四軍（葉挺）；9 月《共赴國難宣言》與蔣談話發表，標誌第二次國共合作正式形成。"
      }
    }
  ];

  const MODALS = {
    decree: `
      <h2 style="font-size:26px;font-weight:900;margin-bottom:12px;border-bottom:2px solid #1b1816;padding-bottom:8px;">史料原件：蔣介石親筆《攘外必先安內》訓示</h2>
      <img src="assets/photo_decree.webp" style="width:100%;max-height:390px;object-fit:contain;border:2px solid #1b1816;background:#fff;margin-bottom:12px;" alt="蔣介石親寫安內攘外的訓示" />
      <p style="font-family:var(--font-sans);font-size:17px;font-weight:700;line-height:1.6;">
        蔣介石堅持先徹底剿滅紅軍再對日抗戰的國策，激起全國民眾與東北軍將士強烈不滿，成為西安事變爆發的深層背景。
      </p>
    `,
    students: `
      <h2 style="font-size:26px;font-weight:900;margin-bottom:12px;border-bottom:2px solid #1b1816;padding-bottom:8px;">真實歷史照片：一二九抗日救亡學生遊行</h2>
      <img src="assets/photo_students.webp" style="width:100%;max-height:390px;object-fit:cover;filter:grayscale(100%) contrast(1.1);border:2px solid #1b1816;margin-bottom:12px;" alt="一二九學生遊行歷史照" />
      <p style="font-family:var(--font-sans);font-size:17px;font-weight:700;line-height:1.6;">
        全國青年學生高舉「收復東北失地、停止內戰」橫額走上街頭，要求國民政府改策抗日。
      </p>
    `,
    "eight-points": `
      <h2 style="font-size:26px;font-weight:900;margin-bottom:14px;border-bottom:2px solid #1b1816;padding-bottom:8px;">1936.12.12 張學良、楊虎城《抗日救國八項主張》</h2>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 16px;font-family:var(--font-sans);font-size:16.5px;font-weight:700;">
        <div style="background:#fdf9ef;border:1.5px solid #1b1816;padding:9px 12px;"><strong style="color:#c2232a;">一、</strong>改組南京政府，容納各黨各派共同負責救國</div>
        <div style="background:#fdf9ef;border:1.5px solid #1b1816;padding:9px 12px;"><strong style="color:#c2232a;">二、</strong>停止一切內戰</div>
        <div style="background:#fdf9ef;border:1.5px solid #1b1816;padding:9px 12px;"><strong style="color:#c2232a;">三、</strong>立即釋放上海被捕之愛國領袖</div>
        <div style="background:#fdf9ef;border:1.5px solid #1b1816;padding:9px 12px;"><strong style="color:#c2232a;">四、</strong>釋放全國一切政治犯</div>
        <div style="background:#fdf9ef;border:1.5px solid #1b1816;padding:9px 12px;"><strong style="color:#c2232a;">五、</strong>開放民眾愛國運動</div>
        <div style="background:#fdf9ef;border:1.5px solid #1b1816;padding:9px 12px;"><strong style="color:#c2232a;">六、</strong>保障人民集會結社一切政治自由</div>
        <div style="background:#fdf9ef;border:1.5px solid #1b1816;padding:9px 12px;"><strong style="color:#c2232a;">七、</strong>確實遵行總理（孫中山）遺囑</div>
        <div style="background:#fdf9ef;border:1.5px solid #1b1816;padding:9px 12px;"><strong style="color:#c2232a;">八、</strong>立即召開救國會議</div>
      </div>
    `
  };

  // DOM References
  const stageEl = document.getElementById("stage");
  const outerBg = document.getElementById("outer-bg");
  const openingGouache = document.getElementById("opening-gouache");
  const hangingOrnament = document.getElementById("hanging-ornament");
  const openingLayer = document.getElementById("opening-layer");
  const theatreWorkspace = document.getElementById("theatre-workspace");
  const dioramaCamera = document.getElementById("diorama-camera");
  const dioramaBg = document.getElementById("diorama-bg");
  const dioramaEntities = document.getElementById("diorama-entities");
  const dioramaLighting = document.getElementById("diorama-lighting");
  const dioramaBubbles = document.getElementById("diorama-bubbles");
  const theatreSubControls = document.getElementById("theatre-sub-controls");
  const crDate = document.getElementById("cr-date");
  const crText = document.getElementById("cr-text");
  const explainPanel = document.getElementById("explain-panel");
  const explainUnderNote = document.getElementById("explain-under-note");

  const docLayer = document.getElementById("doc-layer");
  const flightStage = document.getElementById("flight-stage");
  const paperPlane = document.getElementById("paper-plane");
  const docPhotoBg = document.getElementById("doc-photo-bg");
  const docContentWrap = document.getElementById("doc-content-wrap");

  const topTagPill = document.getElementById("top-tag-pill");
  const topTagText = document.getElementById("top-tag-text");
  const ccpWrap = document.getElementById("ccp-wrap");
  const ccpBtn = document.getElementById("ccp-btn");
  const ccpYear = document.getElementById("ccp-year");
  const ccpCardKicker = document.getElementById("ccp-card-kicker");
  const ccpCardTitle = document.getElementById("ccp-card-title");
  const ccpCardBody = document.getElementById("ccp-card-body");

  const chapterDrawer = document.getElementById("chapter-drawer");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnMenu = document.getElementById("btn-menu");
  const btnModeToggle = document.getElementById("btn-mode-toggle");
  const dockTrack = document.getElementById("dock-track");
  const dockFill = document.getElementById("dock-fill");
  const dockThumb = document.getElementById("dock-thumb");
  const dockCounter = document.getElementById("dock-counter");

  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalInner = document.getElementById("modal-inner");
  const modalClose = document.getElementById("modal-close");

  let curBeat = -1;
  let curSub = 0;
  let explainMode = false;
  let timelapseTimer = null;

  // 1. Mobile & Projector Safe 16:9 Scaling
  function fitStage() {
    const vv = window.visualViewport;
    const vw = Math.max(240, (vv ? vv.width : document.documentElement.clientWidth || window.innerWidth) - 8);
    const vh = Math.max(160, (vv ? vv.height : document.documentElement.clientHeight || window.innerHeight) - 8);
    const s = Math.min(vw / 1600, vh / 900);
    stageEl.style.transform = `translate(-50%, -50%) scale(${s})`;
  }
  window.addEventListener("resize", fitStage);
  window.addEventListener("orientationchange", () => setTimeout(fitStage, 120));
  if (window.visualViewport) window.visualViewport.addEventListener("resize", fitStage);
  fitStage();
  setTimeout(fitStage, 120);

  // 2. Build 16-Beat Chapter Drawer
  BEATS.forEach((b, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cd-item";
    btn.textContent = b.menu;
    btn.addEventListener("click", () => {
      goToBeat(i);
      chapterDrawer.classList.remove("open");
    });
    chapterDrawer.appendChild(btn);
  });

  // 3. Render Theatre Sub-Beat (5-Layer Depth, Occlusion & Restrained Cardboard Motion!)
  function renderSubBeat(beat, subIdx, animate = true) {
    curSub = subIdx;
    const sub = beat.subBeats[subIdx] || beat.subBeats[0];

    // Update sub-beat pill active state
    theatreSubControls.querySelectorAll(".sub-pill-btn").forEach((b, i) => {
      b.classList.toggle("active", i === subIdx);
    });

    // Camera subtle pan/zoom inside diorama
    const cam = sub.cam || { scale: 1, x: 0, y: 0 };
    if (animate) {
      gsap.to(dioramaCamera, { scale: cam.scale, x: cam.x, y: cam.y, duration: 0.85, ease: "power2.out" });
    } else {
      gsap.set(dioramaCamera, { scale: cam.scale, x: cam.x, y: cam.y });
    }

    // Build / diff layered entities cleanly
    dioramaEntities.innerHTML = "";
    sub.entities.forEach((ent, idx) => {
      const div = document.createElement("div");
      div.className = "layer-entity"
        + (ent.isFurniture ? " is-furniture" : "")
        + (ent.isProp ? " is-prop" : "")
        + (ent.flipX ? " flip-x" : "");
      div.style.left = ent.left + "%";
      div.style.bottom = ent.bottom + "%";
      div.style.height = ent.h + "%";
      div.style.zIndex = String(ent.z);

      const img = document.createElement("img");
      img.src = ent.src;
      img.alt = ent.id;
      if (ent.live) img.classList.add("standee-live");
      div.appendChild(img);
      dioramaEntities.appendChild(div);

      const targetOpacity = ent.opacity !== undefined ? ent.opacity : 1;
      if (animate) {
        const fromX = ent.enter === "left" ? -55 : ent.enter === "right" ? 55 : 0;
        const fromY = ent.isFurniture || ent.isProp ? 12 : 16;
        gsap.fromTo(
          div,
          { opacity: 0, x: fromX, y: fromY, scale: 0.96 },
          {
            opacity: targetOpacity,
            x: 0,
            y: 0,
            scale: 1,
            duration: ent.isFurniture ? 0.45 : 0.62,
            delay: idx * 0.045,
            ease: "power2.out"
          }
        );
      } else {
        gsap.set(div, { opacity: targetOpacity, x: 0, y: 0, scale: 1 });
      }
    });

    // Paper-cutout dialogue bubbles
    dioramaBubbles.innerHTML = "";
    (sub.bubbles || []).forEach((bub, i) => {
      const el = document.createElement("div");
      el.className = "paper-speech";
      el.style.left = bub.left + "%";
      el.style.top = bub.top + "%";
      el.innerHTML = `
        <div class="ps-header">
          <span class="ps-speaker ${bub.cls || ""}">${bub.spk}</span>
          <span class="ps-kind">${bub.kind || ""}</span>
        </div>
        <p>${bub.text}</p>
      `;
      dioramaBubbles.appendChild(el);
      if (animate) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 14, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.46, delay: 0.2 + i * 0.16, ease: "power2.out" }
        );
      }
    });
  }

  function setExplainMode(isExplain) {
    explainMode = isExplain;
    theatreWorkspace.classList.toggle("mode-explain", isExplain);
    btnModeToggle.textContent = isExplain ? "放大紙板劇場" : "打開史料解說";
  }

  // 4. Render Documentary Views (Beats 13–15: Stop Paper Theatre!)
  function renderDocumentary(beat, animate = true) {
    if (timelapseTimer) { clearInterval(timelapseTimer); timelapseTimer = null; }

    if (beat.docView === "return") {
      docPhotoBg.style.opacity = "1";
      docPhotoBg.style.filter = "grayscale(100%) contrast(1.12) brightness(0.52)";
      docContentWrap.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:28px;">
          <div class="doc-newspaper" style="max-width:740px;">
            <div style="font-family:var(--font-mono); font-size:13px; font-weight:900; color:#c2232a; letter-spacing:0.14em; margin-bottom:4px;">ARCHIVE DOCUMENTARY • 1936.12.25</div>
            <h2 style="font-size:36px; font-weight:900; letter-spacing:0.06em; border-bottom:3px double #1b1816; padding-bottom:10px; margin-bottom:12px;">蔣委員長安抵南京・張學良親自護送</h2>
            <p style="font-family:var(--font-sans); font-size:20px; font-weight:700; line-height:1.55; color:#1b1816;">
              1936 年 12 月 25 日，蔣介石與宋美齡乘機由西安飛返南京。張學良不顧勸阻親自陪同護送，欲負荊請罪並維護領袖威望；飛機落地一刻，<span class="kw-red">紙板劇場謝幕，真實歷史命運隨即逆轉</span>。
            </p>
          </div>
          <div style="background:rgba(247,240,226,0.95); border:3px solid #1b1816; padding:12px 12px 14px 12px; width:470px; box-shadow:10px 12px 0 rgba(0,0,0,0.52); transform:rotate(1.4deg);">
            <img src="assets/photo_return.webp" style="width:100%; height:255px; object-fit:cover; filter:grayscale(100%) contrast(1.12); border:2px solid #1b1816; display:block;" alt="蔣介石與宋美齡返抵南京歷史照片" />
            <div style="margin-top:8px; display:flex; justify-content:space-between; font-size:15px; font-weight:800;">
              <span>歷史真跡：12.25 蔣宋返抵南京</span>
              <span style="font-family:var(--font-mono); color:#c2232a;">ARCHIVE</span>
            </div>
          </div>
        </div>

        <div class="doc-media-slot">
          <span>預留紀實媒體槽位：日後可於此直接嵌入「1936 西安事變返京新聞紀錄片短片」或補充老報紙原件，無須更動版面結構。</span>
          <span style="font-family:var(--font-mono); color:#e3af49; white-space:nowrap;">[ MEDIA SLOT READY ]</span>
        </div>
      `;

      // Play Vintage Paper Airplane Landing Animation (西安 ➔ 南京) before dissolving into B&W photo!
      if (animate) {
        flightStage.classList.add("flying");
        const proxy = { t: 0 };
        gsap.to(proxy, {
          t: 1,
          duration: 1.75,
          ease: "power2.inOut",
          onUpdate: () => {
            const t = proxy.t;
            // Quadratic Bezier: P0(210,330), P1(660,155), P2(1085,375)
            const x = (1 - t) * (1 - t) * 210 + 2 * (1 - t) * t * 660 + t * t * 1085;
            const y = (1 - t) * (1 - t) * 330 + 2 * (1 - t) * t * 155 + t * t * 375;
            const dx = 2 * (1 - t) * (660 - 210) + 2 * t * (1085 - 660);
            const dy = 2 * (1 - t) * (155 - 330) + 2 * t * (375 - 155);
            const deg = Math.atan2(dy, dx) * (180 / Math.PI);
            paperPlane.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
          },
          onComplete: () => {
            setTimeout(() => flightStage.classList.remove("flying"), 320);
          }
        });
      } else {
        flightStage.classList.remove("flying");
      }
    } else if (beat.docView === "fate") {
      flightStage.classList.remove("flying");
      docPhotoBg.style.opacity = "1";
      docPhotoBg.style.filter = "grayscale(100%) contrast(1.18) brightness(0.32)";
      docContentWrap.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-end; gap:30px;">
          <div>
            <div style="font-family:var(--font-mono); font-size:14px; font-weight:900; color:#e3af49; letter-spacing:0.2em; margin-bottom:6px;">TIME LAPSE • 命運逆轉紀實</div>
            <h2 style="font-size:40px; font-weight:900; color:#f7f0e2; letter-spacing:0.08em; text-shadow:2px 3px 0 rgba(0,0,0,0.7);">從少帥到半世紀幽禁：張學良與楊虎城後續</h2>
          </div>
          <div style="text-align:right;">
            <div style="font-family:var(--font-sans); font-size:14px; font-weight:700; color:rgba(247,240,226,0.75); letter-spacing:0.12em;">軟禁歲月流逝</div>
            <div class="timelapse-year" id="tl-year-counter">1936</div>
          </div>
        </div>

        <div class="timelapse-nodes" id="tl-nodes">
          <div class="tl-node" data-y="1936">
            <div class="ny">1936.12.31</div>
            <h4>高等軍事法庭判刑</h4>
            <p>張學良抵南京即遭扣留，軍法判處<span class="kw">有期徒刑十年</span>，褫奪公權五年。</p>
          </div>
          <div class="tl-node" data-y="1937">
            <div class="ny">1937.01.04</div>
            <h4>特赦卻「嚴加管束」</h4>
            <p>國民政府形式特赦，隨即改交軍事委員會長期<span class="kw-red">軟禁</span>，輾轉奉化、貴州、台灣。</p>
          </div>
          <div class="tl-node" data-y="1949">
            <div class="ny">1949.09</div>
            <h4>楊虎城遭囚禁遇害</h4>
            <p>楊虎城先被迫出國，抗戰爆發返國請纓即遭長期監禁，1949 年於重慶遇害。</p>
          </div>
          <div class="tl-node" data-y="1990">
            <div class="ny">1990 年代</div>
            <h4>半世紀後重獲自由</h4>
            <p>張學良被軟禁逾<span class="kw-red">五十餘年</span>，至晚年方得自由，2001 年病逝夏威夷。</p>
          </div>
        </div>

        <div class="doc-newspaper" style="padding:14px 22px; display:flex; align-items:center; justify-content:space-between;">
          <span style="font-family:var(--font-sans); font-size:19px; font-weight:800;">張學良以個人半生自由為代價，推動國家走出十年內戰，成為中國現代史最具悲劇色彩的轉折人物之一。</span>
          <button class="ex-action-btn" id="btn-replay-tl" type="button">重播時間流逝</button>
        </div>
      `;

      const runTimelapse = () => {
        const yEl = document.getElementById("tl-year-counter");
        const nodes = Array.from(document.querySelectorAll("#tl-nodes .tl-node"));
        nodes.forEach((n) => n.classList.remove("lit"));
        let yr = 1936;
        if (timelapseTimer) clearInterval(timelapseTimer);
        timelapseTimer = setInterval(() => {
          yr += 1;
          if (yEl) yEl.textContent = String(yr);
          nodes.forEach((n) => {
            if (yr >= Number(n.dataset.y)) n.classList.add("lit");
          });
          if (yr >= 1990) {
            clearInterval(timelapseTimer);
            timelapseTimer = null;
          }
        }, 46);
      };

      if (animate) {
        runTimelapse();
      } else {
        const yEl = document.getElementById("tl-year-counter");
        if (yEl) yEl.textContent = "1990";
        document.querySelectorAll("#tl-nodes .tl-node").forEach((n) => n.classList.add("lit"));
      }
      const repBtn = document.getElementById("btn-replay-tl");
      if (repBtn) repBtn.addEventListener("click", runTimelapse);

    } else if (beat.docView === "summary") {
      flightStage.classList.remove("flying");
      docPhotoBg.style.opacity = "0.5";
      docPhotoBg.style.filter = "grayscale(100%) contrast(1.1) brightness(0.24)";
      docContentWrap.innerHTML = `
        <div style="text-align:center;">
          <div style="font-family:var(--font-mono); font-size:13.5px; font-weight:900; color:#e3af49; letter-spacing:0.22em; margin-bottom:6px;">HISTORICAL SIGNIFICANCE • 嚴謹史實辨析</div>
          <h2 style="font-size:40px; font-weight:900; color:#f7f0e2; letter-spacing:0.08em;">西安事變的歷史意義：1936 轉折 → 1937 合作形成</h2>
        </div>

        <div style="display:grid; grid-template-columns:1fr 64px 1fr; align-items:stretch; gap:8px;">
          <div class="doc-newspaper" style="display:flex; flex-direction:column; gap:12px;">
            <span style="align-self:flex-start; background:#22548a; color:#fff; font-family:var(--font-mono); font-size:15px; font-weight:900; padding:4px 12px;">1936 年 12 月 • 西安事變和平解決</span>
            <h3 style="font-size:27px; font-weight:900;">結束十年內戰・<span class="kw">奠定合作基礎</span></h3>
            <ul class="ex-bullets">
              <li>迫使蔣介石放棄「先安內後攘外」，<span class="kw">口頭承諾</span>停止剿共、聯共抗日。</li>
              <li>國共十年武裝內戰基本停止，抗日民族統一戰線<span class="kw">初步形成</span>。</li>
              <li>注意：此時尚未完成正式合作協議與軍隊改編。</li>
            </ul>
          </div>

          <div style="display:flex; align-items:center; justify-content:center; font-size:46px; font-weight:900; color:#e3af49;">→</div>

          <div class="doc-newspaper" style="display:flex; flex-direction:column; gap:12px; border-color:#c2232a;">
            <span style="align-self:flex-start; background:#c2232a; color:#fff; font-family:var(--font-mono); font-size:15px; font-weight:900; padding:4px 12px;">1937 年 7–9 月 • 全面抗戰爆發後</span>
            <h3 style="font-size:27px; font-weight:900;"><span class="kw-red">第二次國共合作正式形成</span></h3>
            <ul class="ex-bullets">
              <li>1937.7.7 七七事變爆發，蔣介石發表《廬山談話》宣布全面抗戰。</li>
              <li>紅軍正式改編為國民革命軍<span class="kw">八路軍（朱德）</span>與<span class="kw">新四軍（葉挺）</span>。</li>
              <li>1937.9 中共《共赴國難宣言》與蔣談話公布，標誌第二次國共合作<span class="kw-red">正式確立</span>。</li>
            </ul>
          </div>
        </div>

        <div class="doc-newspaper" style="padding:13px 22px; background:#faf3e4; text-align:center;">
          <strong style="font-size:19px; color:#821218;">中三溫書金句：</strong>
          <span style="font-family:var(--font-sans); font-size:19px; font-weight:700;">1936 年西安事變和平解決是「<span class="kw">由內戰轉向共同抗日的關鍵轉捩點</span>」，為 1937 年第二次國共合作正式形成奠定基礎。</span>
        </div>
      `;
    }
  }

  // 5. Master Navigation Controller
  function goToBeat(targetIdx, animate = true) {
    targetIdx = Math.max(0, Math.min(BEATS.length - 1, targetIdx));
    curBeat = targetIdx;
    stageEl.scrollTop = 0;
    stageEl.scrollLeft = 0;
    const b = BEATS[targetIdx];

    // Update top tag & CCP Medallion
    topTagPill.textContent = b.pill;
    topTagPill.className = "tag-pill" + (b.pillClass ? " " + b.pillClass : "");
    topTagText.textContent = b.tag;

    ccpYear.textContent = b.ccp.year;
    ccpCardKicker.textContent = b.ccp.kicker;
    ccpCardTitle.textContent = b.ccp.title;
    ccpCardBody.textContent = b.ccp.body;
    ccpWrap.classList.remove("open");

    // Update Dock
    btnMenu.textContent = b.menu.replace(/^\d+｜/, "") + " ▾";
    dockCounter.textContent = `${String(targetIdx + 1).padStart(2, "0")} / ${BEATS.length}`;
    btnPrev.disabled = targetIdx === 0;
    btnNext.disabled = targetIdx === BEATS.length - 1;
    const pct = (targetIdx / (BEATS.length - 1)) * 100;
    dockFill.style.width = pct + "%";
    dockThumb.style.left = pct + "%";
    chapterDrawer.querySelectorAll(".cd-item").forEach((el, i) => el.classList.toggle("active", i === targetIdx));

    // Switch Top-Level Visual Layer
    openingLayer.classList.toggle("active", b.type === "opening");
    openingGouache.classList.toggle("visible", b.type === "opening");
    theatreWorkspace.classList.toggle("active", b.type === "theatre");
    docLayer.classList.toggle("active", b.type === "documentary");

    // Hanging ornament bright on opening, gently faded during theatre/doc so never distracting
    hangingOrnament.style.opacity = b.type === "opening" ? "1" : "0.18";

    if (b.type === "opening") {
      outerBg.className = "french-outer-bg mood-poster";
      btnModeToggle.style.display = "none";
      if (animate) {
        gsap.fromTo(".op-duo", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" });
        gsap.fromTo(".op-title-zone", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.72, delay: 0.14, ease: "power2.out" });
      }
    } else if (b.type === "theatre") {
      outerBg.className = "french-outer-bg" + (b.id >= 9 ? " mood-warm" : "");
      btnModeToggle.style.display = "inline-block";

      // Load backdrop & lighting
      dioramaBg.src = b.bg;
      dioramaLighting.style.background = b.lighting || "none";
      crDate.textContent = b.date;
      crText.textContent = b.caption;

      // Build Sub-Beat interactive buttons if > 1 subBeat
      theatreSubControls.innerHTML = "";
      if (b.subBeats.length > 1) {
        b.subBeats.forEach((sb, i) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "sub-pill-btn" + (i === 0 ? " active" : "");
          btn.textContent = sb.label;
          btn.addEventListener("click", () => renderSubBeat(b, i, true));
          theatreSubControls.appendChild(btn);
        });
      }

      // Populate Right Explain Panel & Under-Theatre Strip
      const ex = b.explain;
      explainPanel.innerHTML = `
        <div class="ex-kicker">${ex.kicker}</div>
        <h3 class="ex-title">${ex.title}</h3>
        <ul class="ex-bullets">${ex.bullets.map((li) => `<li>${li}</li>`).join("")}</ul>
        ${ex.warn ? `<div class="ex-box-warn">${ex.warn}</div>` : ""}
        ${ex.modalBtn ? `<button class="ex-action-btn" type="button" data-modal="${ex.modalBtn.key}">${ex.modalBtn.label}</button>` : ""}
      `;
      explainUnderNote.innerHTML = `
        <div style="font-family:var(--font-sans); font-size:18px; font-weight:700; line-height:1.5; color:#1b1816;">${ex.under}</div>
        <button class="ex-action-btn" type="button" id="btn-back-theatre">放大回全幅紙板劇場</button>
      `;

      // Bind modal triggers & back-to-theatre button
      explainPanel.querySelectorAll("[data-modal]").forEach((mBtn) => {
        mBtn.addEventListener("click", () => openModal(mBtn.dataset.modal));
      });
      const backT = document.getElementById("btn-back-theatre");
      if (backT) backT.addEventListener("click", () => setExplainMode(false));

      setExplainMode(b.defaultMode === "explain");
      renderSubBeat(b, 0, animate);
    } else if (b.type === "documentary") {
      outerBg.className = "french-outer-bg mood-doc";
      btnModeToggle.style.display = "none";
      renderDocumentary(b, animate);
    }
  }

  // Smart Step Forward: advances through sub-beats inside a theatre scene first, then next beat!
  function stepNext() {
    const b = BEATS[curBeat];
    if (b && b.type === "theatre" && curSub < b.subBeats.length - 1) {
      renderSubBeat(b, curSub + 1, true);
    } else if (curBeat < BEATS.length - 1) {
      goToBeat(curBeat + 1, true);
    }
  }

  function stepPrev() {
    const b = BEATS[curBeat];
    if (b && b.type === "theatre" && curSub > 0) {
      renderSubBeat(b, curSub - 1, true);
    } else if (curBeat > 0) {
      goToBeat(curBeat - 1, true);
    }
  }

  function openModal(key) {
    if (!MODALS[key]) return;
    modalInner.innerHTML = MODALS[key];
    modalBackdrop.classList.add("open");
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
  }

  // Events
  btnPrev.addEventListener("click", stepPrev);
  btnNext.addEventListener("click", stepNext);
  btnMenu.addEventListener("click", (e) => { e.stopPropagation(); chapterDrawer.classList.toggle("open"); });
  btnModeToggle.addEventListener("click", () => setExplainMode(!explainMode));
  ccpBtn.addEventListener("click", (e) => { e.stopPropagation(); ccpWrap.classList.toggle("open"); });

  document.addEventListener("click", (e) => {
    if (!chapterDrawer.contains(e.target) && e.target !== btnMenu) chapterDrawer.classList.remove("open");
    if (!ccpWrap.contains(e.target)) ccpWrap.classList.remove("open");
  });

  dockTrack.addEventListener("click", (e) => {
    const r = dockTrack.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    goToBeat(Math.round(ratio * (BEATS.length - 1)), true);
  });

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => { if (e.target === modalBackdrop) closeModal(); });

  window.addEventListener("keydown", (e) => {
    if (modalBackdrop.classList.contains("open")) {
      if (e.key === "Escape") closeModal();
      return;
    }
    if (e.code === "Space" || e.key === "ArrowRight") { e.preventDefault(); stepNext(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); stepPrev(); }
  });

  let touchX = null;
  stageEl.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  stageEl.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) { dx < 0 ? stepNext() : stepPrev(); }
    touchX = null;
  }, { passive: true });

  window.goToBeat = goToBeat;
  window.renderSubBeat = (subIdx) => renderSubBeat(BEATS[curBeat], subIdx, false);
  window.setExplainMode = setExplainMode;

  goToBeat(0, false);
})();
