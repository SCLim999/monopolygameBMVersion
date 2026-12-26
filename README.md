# 槟威大亨 · Taikun Pulau Pinang · Penang Tycoon

以槟岛和威省为棋盘的 3D 大富翁式网页游戏。手机和电脑浏览器都能玩，支持中文、Bahasa Melayu 和 English。

![标题画面、乔治市、兰卡威和峇都交湾工业区](docs/play.jpg)

![电脑版画面](docs/desktop.jpg)

## 开始玩

- **线上：** <https://sclim999.github.io/monopolygameBMVersion/>
- **本机：** 下载后用浏览器打开 `index.html`。需要网络，因为 three.js 和标题字体从 CDN 载入。

2 到 4 位玩家，可以对电脑，也可以几个人轮流用同一台手机。让对手破产，或时间到时总资产最高就赢。

## 地图

![槟岛、威省和兰卡威全图](docs/map.jpg)

棋盘按槟城实际地形和地名排列，共 117 格。北边的兰卡威自成一圈，要坐船或搭飞机才能到。过海可以走一桥、二桥，或搭渡轮；威省有铁路，大山脚火车站是交汇点。光大、峇六拜和大山脚有岔路。为了放得下格子，海峡画得比实际宽，南北两端略有压缩，铁路走向也简化了。

## 玩法

| 系统 | 内容 |
| --- | --- |
| 地段 | 40 块地分成商业、住宅、酒店、工厂、公园五种用途，各有五层建筑和不同的赚钱方式 |
| 企业 | 码头、升旗山缆车、机场、北海中环、大山脚火车站、ViTrox、兰卡威缆车和巨鹰广场，拥有越多，过路费越高 |
| 物价 | 每月调整东西和地价，各区涨跌不同，新闻也会影响 |
| 运气 | 七级运气值，影响机会和命运抽到好事还是坏事 |
| 日期和节日 | 从 2027 年 1 月 1 日开始，每回合 5 天，19 个节日有通知和效果，可以打开月历 |
| 天气 | 晴天、多云、下雨、雷雨、烟霾、酷热，影响步数和过路费，雨量参考槟城各月份 |
| 天灾 | 水灾、山体滑坡、强风暴、火灾、地震余波、骨痛热症，部分有警报，可以买保险 |
| 渡轮 | 在槟岛码头和北海买票过海，也能转火车到大山脚，雷雨停航 |
| 火车 | 从大山脚火车站或北海中环，搭到打昔汝莪、新邦安拔、高渊等站；买下车站可以免费搭，还能收车费 |
| 兰卡威 | 从槟岛码头坐快船，或从槟城机场搭飞机。岛上加盖便宜两成，免税购物城五折（现实中，槟城直达兰卡威的客船在疫情后已停航） |
| 工业区 | 峇央峇鲁、北海和峇都交湾各一个，每月生产收入高；三个全拿，收入加倍 |
| 每局不同 | 开局抽一条特别规则，共 9 条；也可以选「经典」。电脑对手有四种性格 |
| 快玩 | 共 12 回合，约 10 分钟，开局每人就有三块地 |
| 新手教学 | 第一次玩有 6 步指引，可以跳过 |
| 衣橱 | 8 套服装，达成目标就解锁 |
| 成绩卡 | 游戏结束后生成一张图，可以保存或分享 |
| 省电画质 | 手机太慢时自动打开，也能在菜单开关 |
| 突发事件 | 猴子抢卡、大风吹、劫富济贫、空投宝箱等 8 种；地底还埋了宝箱 |
| 小游戏 | 抢红包雨、接榴梿、夜市转盘、碰面猜拳 |
| 日夜交替 | 每回合换一个时段，会影响过路费 |
| 隐藏角色 | 玩完 1 局解锁阿吉，赢 2 局解锁维维 |
| 结局 | 领奖台、输家反应和本局精彩回顾 |
| 交通工具 | 步行、脚车、摩多、国产车各有功能，在卡片行更换；掷骰前也能叫 Grab 车、Rapid On-Demand 或德士 |
| 世界旅客 | 停在槟城机场，迎接 20 个城市的旅客，带旺其中一区的过路费 3 回合 |
| 资产总结 | 每月初公布资产排名，每人开一份神秘礼物，成长最快的「本月之星」有特写表扬 |
| 广场 | 5 座广场，停下来就要消费，每样东西都有好处，节日全场五折 |
| 明德正校 | 在大山脚，可以参观或捐款 |
| 美食 | 7 个美食站、21 道地道美食，吃了有不同好处，可以收集图鉴 |
| 景点 | 75 个地点介绍，第一次到访可以盖章，知名景点有 3D 地标和特写镜头 |
| ViTrox College | 停下来答一题，共 15 题编程、数据库、机器视觉、槟城常识和创业故事 |
| ViTrox 创办故事 | 七幕 3D 图画故事，从菜单或 ViTrox 景点卡打开 |
| 其他 | 16 种卡片、8 只虚构股票、神明附身、银行、幸运号码、夜市转盘、接榴梿 |

![火车、明德正校、广场和 ViTrox 创办故事](docs/new.jpg)

![衣橱、新手教学、C++ 小考和成绩卡](docs/v21.jpg)

![2.0：特别规则、夜景、猜拳和领奖台](docs/v2.jpg)

![世界旅客、资产总结、本月之星和叫车](docs/more.jpg)

![景点特写](docs/places.jpg)

![21 道美食](docs/food.jpg)

## 修改内容

不需要安装或编译，改完文件刷新网页就行。

| 文件 | 内容 |
| --- | --- |
| `data.js` | 地图、地价、地段用途、角色、卡片、事件、节日、天气、天灾、景点、美食、小考题目、铁路、创办故事 |
| `lang.js` | 马来文和英文翻译 |
| `world.js` | 3D 地形、建筑、角色、食物模型、镜头 |
| `game.js` | 规则、界面、电脑对手 |
| `index.html` | 页面和样式 |

- **改小考题目：** 编辑 `data.js` 的 `QUIZ`。每题的第一个选项是正确答案，游戏会自动打乱顺序。
- **改文字：** 中文写在 `data.js` 或 `game.js`，翻译在 `lang.js`，每行格式是 `中文|Bahasa Melayu|English`。改了中文，`lang.js` 里对应的中文也要一起改，否则那一句不会翻译。
- **改创办故事：** 编辑 `data.js` 的 `STORY`，翻译在 `lang.js`。
- **改特别规则、性格、突发事件：** 说明在 `data.js` 的 `RULES`、`TYPES`、`SURP`，效果在 `game.js`。
- **改日夜的过路费：** 编辑 `data.js` 的 `TOD`。
- **改服装和解锁条件：** 编辑 `data.js` 的 `WEAR`，外形在 `world.js` 的 `dress`。
- **改 C++ 题库：** 编辑 `data.js` 的 `CPP`，第一个选项是答案。
- **改兰卡威：** 编辑 `data.js` 的 `LKT`（岛上的格子，要放在最后面，旧存档才不会乱）。
- **改画面质感：** 材质和灯光在 `world.js` 的 `matHi`、`skin` 和 `DAY`，界面样式在 `index.html` 最后一段 `<style>`。
- **改交通工具：** 编辑 `data.js` 的 `VEH`（自己的车）和 `CAB`（叫车起价和每格收费）。
- **改世界旅客：** 编辑 `data.js` 的 `WORLD`（城市和问候语）和 `WISH`（心愿和适合的区）。
- **改神秘礼物：** 编辑 `game.js` 的 `GIFT`。
- **改铁路：** 编辑 `data.js` 的 `RAIL`（轨道坐标）和 `STN`（车站）。
- **改节日：** 编辑 `data.js` 的 `HOL`。每年不同日期的节日要写年份，2027 年按公布日期，2028 年是预估，之后沿用 2028 年。
- **改天气和天灾：** 编辑 `data.js` 的 `RAIN`、`WX` 和 `DIS`。
- **调物价：** 编辑 `game.js` 的 `inflate`。

## 活动和课堂用法

在网址后面加上这些字：

| 网址结尾 | 作用 |
| --- | --- |
| `?booth` | 摊位模式：默认快玩，每次都有新手教学，两分钟没人碰就回到标题 |
| `?quiz=cpp` | ViTrox College 小考改用 C++ 题库 |
| `?booth&quiz=cpp` | 两个一起用 |

## 更新线上版本

推送到 `main` 分支后，GitHub Pages 会自动更新，通常等一两分钟。看到旧版的话，刷新页面。

## 说明

- 进度、景点图鉴和美食图鉴存在玩家自己的浏览器里，不会上传。
- 角色、美术和音乐为原创，股市里的公司都是虚构的。
- Grab 和 Rapid 是各自公司的品牌，游戏只提到名字，没有使用商标，也没有合作关系，车费是游戏设定。
- ViTrox 创办故事根据 ViTrox 官网和公开报道编写，讲的是真实人物，正式宣传前请先让公司过目。
- 景点、美食介绍和马来文翻译，正式用于教学或宣传前请再核对。

---

## Bahasa Melayu

Permainan papan 3D gaya Monopoly dengan peta Pulau Pinang dan Seberang Perai. Beli tanah, bina kediaman, hotel, kilang dan taman, cuba 21 hidangan tempatan, kenali 75 tempat menarik, sambut 19 perayaan, tempuhi cuaca dan bencana, dan naik feri serta kereta api. Pilih basikal, motosikal atau kereta, panggil Grab, Rapid On-Demand atau teksi, sambut pelawat dunia di lapangan terbang, dan buka hadiah misteri setiap bulan. Setiap permainan ada peraturan khas dan kejadian mengejut. Untuk 2 hingga 4 pemain, menentang komputer atau berkongsi satu telefon. Buka `index.html` dalam pelayar dan pilih bahasa di skrin utama.

## English

A 3D Monopoly-style board game set on a map of Penang Island and Seberang Perai. Buy land, build homes, hotels, factories and parks, taste 21 local dishes, discover 75 places, celebrate 19 festivals, face the weather and disasters, and ride the ferry and the train. Choose a bicycle, motorbike or car, call a Grab, Rapid On-Demand van or taxi, greet world visitors at the airport, and open a mystery gift every month. Every game draws a special rule and has its own surprises. For 2 to 4 players, against the computer or sharing one phone. Open `index.html` in a browser and pick your language on the title screen.

---

3D 使用 [three.js](https://threejs.org/) r128（MIT 授权）。
