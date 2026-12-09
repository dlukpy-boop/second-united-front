# 民國歷史地圖石印版

地圖入口為 `gis-map-art-v3.html`。選「地圖選單」切換場景及圖層。拖曳平移，滑鼠滾輪或右下按鈕縮放，按 **0** 重設鏡頭。歷史場景支援拖動時間軸、暫停、跟隨及重播。西安事變教學可直接連結至 `gis-map-art-v3.html?scene=xian36`。

## 素材清單

色彩取樣自 `GIS_01_Art_Direction.webp`。紋理和插畫來自 `GIS_02_Lithograph_Assets.png`。色版做了週期接邊及色階調整，插畫以透明 WebP 輸出。版面顆粒由程式生成。

| 類別 | 檔案 |
| --- | --- |
| `textures/` 石印色版 | `indigo.webp`、`cream.webp`、`gold.webp`、`vermilion.webp`、`sage.webp`、`ochre.webp` |
| `textures/` 疊印 | `press-grain.webp` |
| `illustrations/` 地形與植物 | `mountains-high.webp`、`mountains-ridge.webp`、`trees-conifer.webp`、`trees-deciduous.webp` |
| `illustrations/` 長城 | `wall-watchtowers.webp`（完整原件裁片）、`watchtower.webp`（沿路徑使用的獨立烽火台） |
| `illustrations/` 雲與海浪 | `cloud-bank.webp`、`cloud-billow.webp`、`cloud-wisps.webp`、`waves.webp` |
| `illustrations/` 工業與交通 | `steam-train.webp`、`factory.webp`、`harbor-crane.webp`、`ships.webp`、`clock-tower.webp` |
| `illustrations/` 歷史敘事 | `sunburst.webp` |

## 地理與史料

沿用 `gis-map-v2.html` 的墨卡托投影、29 個省級多邊形、57 條河流及陸地路徑。省界由原始省級多邊形的共用邊線繪製。鐵路按大連、遼陽、瀋陽、鐵嶺及長春站點繪製主線概圖。長城沿用原版地理路徑，牆體以印刷線條和單獨烽火台拼接。佔領填色使用原始 GIS 政區作區域概示，塘沽協定範圍沿用原版近似路徑。七七事變只標記交戰地點。箭嘴、空中航線及其移動速度均為教學示意。

- 九一八事變、滿洲國成立、東北佔領及七七事變。[Britannica：Manchukuo](https://www.britannica.com/event/Manchukuo) · [Britannica：Marco Polo Bridge Incident](https://www.britannica.com/event/Marco-Polo-Bridge-Incident)
- 一二八事變、熱河戰役、塘沽協定、冀東自治政府。[January 28 incident](https://en.wikipedia.org/wiki/January_28_incident) · [Battle of Rehe](https://en.wikipedia.org/wiki/Battle_of_Rehe) · [Tanggu Truce](https://en.wikipedia.org/wiki/Tanggu_Truce) · [East Hebei Autonomous Council](https://en.wikipedia.org/wiki/East_Hebei_Autonomous_Council)
- 南滿鐵路主線。[South Manchuria Railway](https://en.wikipedia.org/wiki/South_Manchuria_Railway)
- 西安事變的扣留、談判、獲釋與返京。[Britannica：Xi’an Incident](https://www.britannica.com/event/Xian-Incident) · [Xi’an Incident](https://en.wikipedia.org/wiki/Xi%27an_Incident)
