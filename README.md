# 槟威大亨 · Taikun Pulau Pinang · Penang Tycoon

以槟城、吉打和霹雳为棋盘的 3D 大富翁式网页游戏。手机和电脑浏览器都能玩，支持中文、Bahasa Melayu 和 English。

![标题画面、乔治市、兰卡威和峇都交湾工业区](docs/play.jpg)

![电脑版画面](docs/desktop.jpg)

## 开始玩

- **线上：** <https://sclim999.github.io/monopolygameBMVersion/>
- **本机：** 下载后用浏览器打开 `index.html`。需要网络，因为 three.js 和标题字体从 CDN 载入。

2 到 4 位玩家，可以对电脑，也可以几个人轮流用同一台手机，或各用各的手机联机。让对手破产，或时间到时总资产最高就赢。

### 全屏

标题画面和游戏右边的工具列都有全屏按钮，再按一次就退出。手机可以直着玩，也可以横着玩。

- **Android 和电脑：** 按一下就全屏。
- **iPhone：** 用 Safari 打开网址，按「分享」，选「加入主屏幕」，再从主屏幕的图标打开。主屏幕版的进度和 Safari 里的分开存。

![横放的画面](docs/landscape.jpg)

## 联机对战

最多 4 个人，每人用自己的手机或电脑，不用注册。

1. 一个人按标题画面的「联机对战」，写名字，按「开新房间」，得到 6 位数的房间号。地图、长度和本钱用标题画面上选好的设定。
2. 其他人按「联机对战」，输入房间号，或直接打开房主分享的链接，然后选角色。
3. 房主选电脑对手的人数，按「开始游戏」。

![写名字、开房间、等房主开始、等别人行动](docs/online.jpg)

- 每一步最多等 60 秒，之后自动选择。一直没人碰那台手机，就缩短到 12 秒。
- 有人断线约 20 秒后，由电脑代打。那个人的手机会自动连回来。
- 房主要一直开着游戏。房主离开，大家都要停下来；重新打开网页，按「继续上局」，就会用同一个房间号继续。
- 全房间用房主的语言。
- 只能在公开网址或自己的网站上联机。直接打开下载的 `index.html` 可能连不上。
- 连线用 [PeerJS](https://peerjs.com/) 的免费公共服务，不保证随时可用。学校或公司的 WiFi 可能会挡，可以改用手机数据。
- 玩家的设备通常直接连线，对方的设备可能得知你的网络地址。请只和认识的人玩，不要用真实全名。

## 地图

![槟岛、威省、吉打、霹雳和兰卡威全图](docs/map.jpg)

棋盘按槟城、吉打和霹雳的实际地形和地名排列，共 205 格。开局可以选地图大小：

| 地图 | 格数 | 适合 |
| --- | --- | --- |
| 槟岛 | 41 | 快玩，圈子小，最快碰头 |
| 槟城 | 107 | 槟岛和威省，有桥、渡轮、火车和 ViTrox |
| 加吉打 | 149 | 火车可以搭到亚罗士打 |
| 加霹雳 | 151 | 火车可以搭到怡保 |
| 全图 | 205 | 全部开放，包括兰卡威，适合玩久一点 |

没有自己选的话，快玩用槟岛，4 个月用槟城，更长的用全图。

去吉打从威北的「稻田乐园」出发，有两条路：走内陆大圈，经居林、华玲、锡县、佩杜湖、北方大学、黑木山和日得拉；或直接北上，经牛仑到亚罗士打。两条路都从海岸回到威北。去霹雳从 Design Village 往南，沿海岸到安顺和丹绒马林，再经怡保、宜力、皇家柏隆和太平回到高渊；也可以在十八丁抄近路去太平。内陆的地分成「吉打内陆」和「霹雳内陆」两区，各自算地价和过路费。兰卡威自成一圈，要坐船或搭飞机才能到。过海可以走一桥、二桥，或搭渡轮；威省有铁路，大山脚火车站是交汇点。光大、峇六拜、大山脚、稻田乐园、Design Village、十八丁和 The Waterfront Shoppes 有岔路；东岸的林苍祐大道把槟岛连成一圈。海岸线、州界、南北大道和铁路的方位参考真实地图；玻璃市和泰国只是背景，不能买。为了放得下格子，槟岛和海峡画得比实际大，南北距离缩短了，吉打、霹雳和兰卡威缩得更多。

![亚罗士打、北方大学、稻米博物馆和布央谷古迹园](docs/kedah.jpg)

![佩杜湖、乌鲁乐岗温泉、日得拉和皇家柏隆](docs/inland.jpg)

![怡保、乌布迪亚清真寺、安顺斜塔和洗琉琅](docs/perak.jpg)

## 玩法

| 系统 | 内容 |
| --- | --- |
| 地段 | 84 块地分成商业、住宅、酒店、工厂、公园五种用途，各有五层建筑和不同的赚钱方式 |
| 企业 | 码头、升旗山缆车、机场、北海中环、大山脚火车站、ViTrox、兰卡威缆车、巨鹰广场、亚罗士打塔、日莱峰、凯利古堡和太平动物园，拥有越多，过路费越高 |
| 物价 | 每月调整东西和地价，各区涨跌不同，新闻也会影响 |
| 运气 | 七级运气值，影响机会和命运抽到好事还是坏事 |
| 日期和节日 | 从 2027 年 1 月 1 日开始，每回合 5 天，19 个节日有通知和效果，可以打开月历 |
| 天气 | 晴天、多云、下雨、雷雨、烟霾、酷热，影响步数和过路费，雨量参考槟城各月份 |
| 天灾 | 水灾、山体滑坡、强风暴、火灾、地震余波、骨痛热症，部分有警报，可以买保险 |
| 渡轮 | 在槟岛码头和北海买票过海，也能转火车到大山脚，雷雨停航 |
| 火车 | 从大山脚火车站或北海中环，往南经高渊、太平到怡保，往北经双溪大年到亚罗士打；停在其他车站的格子也能上车；买下车站可以免费搭，还能收车费 |
| 兰卡威 | 从槟岛码头坐快船，或从槟城机场搭飞机。岛上加盖便宜两成，免税购物城五折（现实中，槟城直达兰卡威的客船在疫情后已停航） |
| 吉打 | 每次经过亚罗士打领丰收奖金，每块吉打的地每月多收米粮钱；瓜拉吉打有船往返兰卡威 |
| 本局任务 | 每局抽三个任务，先完成的人领奖金和 40 点券，三个都由同一人完成再加奖；「经典」玩法没有 |
| 区域热潮 | 从第 4 回合起，每 3 回合换一区：过路费加倍，停在那里得点券，坐德士去只收三成；「经典」玩法没有 |
| 快速跳过 | 电脑的回合可以快进，和真人玩家有关的事会自动放慢；菜单里可以设成每次自动快进 |
| 霹雳 | 每月锡价不同，霹雳每块地的月收入跟着变；经过怡保喝白咖啡，领奖金，下回合多走 3 步；红土坎有渡轮去邦咯岛玩 |
| 洗琉琅 | 在锡矿博物馆玩的小游戏，看准时机按「停」，洗到的锡米照锡价卖钱 |
| 北方大学 | 免费选一门课：商业管理多收一笔收入，金融得点券，资讯科技得卡片 |
| 布央谷考古 | 古迹园里九个土堆挖三个，收集六种出土文物，集齐有大奖；收集进度跨局保留 |
| 工业区 | 峇央峇鲁、北海和峇都交湾各一个，每月生产收入高；三个全拿，收入加倍 |
| 每局不同 | 开局抽一条特别规则，共 9 条；也可以选「经典」。电脑对手有四种性格 |
| 快玩 | 共 12 回合，约 10 分钟，开局每人就有三块地 |
| 新手教学 | 第一回合教三样，之后每回合教一样，可以跳过 |
| 衣橱 | 8 套服装，达成目标就解锁 |
| 成绩卡 | 游戏结束后生成一张图，可以保存或分享 |
| 省电画质 | 手机太慢时自动打开，也能在菜单开关；远处的树会自动简化 |
| 突发事件 | 猴子抢卡、大风吹、劫富济贫、空投宝箱等 8 种；地底还埋了宝箱 |
| 小游戏 | 抢红包雨、接榴梿、夜市转盘、碰面猜拳 |
| 日夜交替 | 每回合换一个时段，会影响过路费 |
| 隐藏角色 | 玩完 1 局解锁阿吉，赢 2 局解锁维维 |
| 结局 | 领奖台、输家反应和本局精彩回顾 |
| 交通工具 | 步行、脚车、摩多、国产车各有功能，在卡片行更换；掷骰前也能叫 Grab 车、Rapid On-Demand 或德士；有摩多或国产车，还能自己开车走南北大道，北到亚罗士打，南到怡保 |
| 世界旅客 | 停在槟城机场，迎接 20 个城市的旅客，带旺其中一区的过路费 3 回合 |
| 资产总结 | 每月初公布资产排名，每人开一份神秘礼物，成长最快的「本月之星」有特写表扬 |
| 广场 | 8 座广场，停下来就要消费，每样东西都有好处，节日全场五折 |
| 明德正校 | 在大山脚，可以参观或捐款 |
| 美食 | 18 个美食站、24 道地道美食，吃了有不同好处，可以收集图鉴 |
| 景点 | 129 个地点介绍，第一次到访可以盖章，知名景点有 3D 地标和特写镜头 |
| ViTrox College | 停下来答一题，共 19 题编程、数据库、机器视觉、北马常识和创业故事；也可以换成 C++ 题库或自己的题目 |
| ViTrox 创办故事 | 七幕 3D 图画故事，从菜单或 ViTrox 景点卡打开 |
| 其他 | 16 种卡片、8 只虚构股票、神明附身、银行、幸运号码、夜市转盘、接榴梿 |

![火车、明德正校、广场和 ViTrox 创办故事](docs/new.jpg)

![衣橱、新手教学、C++ 小考和成绩卡](docs/v21.jpg)

![2.0：特别规则、夜景、猜拳和领奖台](docs/v2.jpg)

![世界旅客、资产总结、本月之星和叫车](docs/more.jpg)

![景点特写](docs/places.jpg)

![24 道美食](docs/food.jpg)

## 修改内容

不需要安装或编译，改完文件刷新网页就行。

| 文件 | 内容 |
| --- | --- |
| `data.js` | 地图、地价、地段用途、角色、卡片、事件、节日、天气、天灾、景点、美食、小考题目、铁路、创办故事 |
| `lang.js` | 马来文和英文翻译 |
| `world.js` | 3D 地形、建筑、角色、食物模型、镜头 |
| `game.js` | 规则、界面、电脑对手 |
| `index.html` | 页面和样式 |
| `manifest.webmanifest`、`icon-*.png` | 加到主屏幕时用的名称和图标 |
| `peerjs.min.js` | 联机用的 PeerJS 1.5.5，按「联机对战」后才载入 |

- **改小考题目：** 编辑 `data.js` 的 `QUIZ`。每题的第一个选项是正确答案，游戏会自动打乱顺序。
- **改文字：** 中文写在 `data.js` 或 `game.js`，翻译在 `lang.js`，每行格式是 `中文|Bahasa Melayu|English`。改了中文，`lang.js` 里对应的中文也要一起改，否则那一句不会翻译。
- **改创办故事：** 编辑 `data.js` 的 `STORY`，翻译在 `lang.js`。
- **改特别规则、性格、突发事件：** 说明在 `data.js` 的 `RULES`、`TYPES`、`SURP`，效果在 `game.js`。
- **改日夜的过路费：** 编辑 `data.js` 的 `TOD`。
- **改服装和解锁条件：** 编辑 `data.js` 的 `WEAR`，外形在 `world.js` 的 `dress`。
- **改 C++ 题库：** 编辑 `data.js` 的 `CPP`，第一个选项是答案。
- **改兰卡威、吉打和霹雳：** 编辑 `data.js` 的 `LKT`（兰卡威）、`KDT`（吉打）和 `PKT`（霹雳）。三组都排在格子表的最后面，改动数量或顺序会影响旧存档。
- **改出土文物：** 编辑 `data.js` 的 `RELIC`（名称和介绍），图案在 `game.js` 的 `ART`。
- **改开局地图和免责声明：** 编辑 `data.js` 的 `AREA` 和 `NOTICE`。
- **改海岸线和州界：** 编辑 `data.js` 的 `MAIN`、`ISLE`、`BORDER`、`THAI`、`PERLISB`、`PERAKB`，地图上的南北大道是 `AH2`。
- **改大陆的大小：** 编辑 `data.js` 开头的 `BIGX`（东西向，现在 1.22 倍）和 `BIGZ`（吉打和霹雳的南北向，现在 1.18 倍）。
- **改吉打和霹雳的路线：** 路的形状在 `data.js` 的 `KDP`、`KDN`、`PKP`、`PKN`，格子的顺序在 `lay(...)`。新格子要加在最后面，旧存档才不会乱。
- **改南北大道出口：** 编辑 `data.js` 的 `HWY`。
- **改画面质感：** 材质和灯光在 `world.js` 的 `matHi`、`skin` 和 `DAY`，界面样式在 `index.html` 最后一段 `<style>`。
- **改交通工具：** 编辑 `data.js` 的 `VEH`（自己的车）和 `CAB`（叫车起价和每格收费）。
- **改世界旅客：** 编辑 `data.js` 的 `WORLD`（城市和问候语）和 `WISH`（心愿和适合的区）。
- **改神秘礼物：** 编辑 `game.js` 的 `GIFT`。
- **改铁路：** 编辑 `data.js` 的 `RAIL`（轨道坐标）和 `STN`（车站）。
- **改节日：** 编辑 `data.js` 的 `HOL`。每年不同日期的节日要写年份，2027 年按公布日期，2028 年是预估，之后沿用 2028 年。
- **改天气和天灾：** 编辑 `data.js` 的 `RAIN`、`WX` 和 `DIS`。
- **改联机：** 规则在 `game.js` 的「联机」那一段。等待时间改 `idle_`（秒）。分享链接的网址写在 `URL_`，搬到别的网站时要改。
- **调物价：** 编辑 `game.js` 的 `inflate`。

## 活动和课堂用法

### 老师出题

标题画面最下面按「老师出题」，或在游戏菜单选「小考题库」，就能写自己的题目（最多 60 题）：

```
C++ 用哪个指令在屏幕上显示文字？
cout
cin
return
说明：cout 负责输出，cin 负责输入。
```

- 每题之间空一行。第一行是题目，第二行是正确答案，下面是 1 至 3 个错的答案。也可以在正确答案前面加 `*`，放在哪一行都行。
- 可以选只在学院问、每 3 回合问，或每回合问。
- 按「分享给学生」会得到一个链接，学生打开后按「使用」就行。题目写在链接里，不经过服务器；拿到链接的人都看得到题目和答案，所以适合练习，不适合正式考试。
- 游戏结束时，会显示每人答对几题，并列出答错的题目。成绩只留在那台设备，不会传给老师。

![写题目、选题库、学生打开链接和答题](docs/teacher.jpg)

### 网址设定

在网址后面加上这些字：

| 网址结尾 | 作用 |
| --- | --- |
| `?booth` | 摊位模式：默认快玩和槟城地图，每次都有新手教学，两分钟没人碰就回到标题 |
| `?quiz=cpp` | ViTrox College 小考改用 C++ 题库 |
| `?booth&quiz=cpp` | 两个一起用 |

## 更新线上版本

推送到 `main` 分支后，GitHub Pages 会自动更新，通常等一两分钟。看到旧版的话，刷新页面。

## 免责声明

- **娱乐用途：** 这是个人制作的休闲和学习游戏，没有真钱交易，也不能兑换现金。地价、过路费、车费、股票和奖金都是游戏设定，不是投资或理财建议。
- **名称和商标：** 地名、学校、公司和品牌只用来介绍本地生活，名称和商标属于各自的所有者。除非另外说明，提到它们不代表对方赞助、认可或参与。本游戏也和 Monopoly、大富翁系列的权利人没有关系。
- **地图和交通：** 地图、距离、铁路、船线和建筑都经过简化，不能用来导航或安排行程。出门前请查看官方的班次和收费。
- **历史和景点介绍：** 介绍内容整理自公开资料，可能有错漏或过时，只供参考。ViTrox 创办故事根据官网和公开报道改写，不是公司的正式声明。
- **人物和事件：** 游戏角色、对话、天灾和突发事件都是虚构的，如有雷同，纯属巧合。ViTrox 创办故事讲的是真实人物。
- **你的资料：** 游戏不用注册，进度和收集只存在你的浏览器里，清除浏览器资料就会消失。字体和 3D 程序从 Google Fonts 和 cdnjs 载入，它们可能会记录一般的连线资料。
- **联机对战：** 联机用 PeerJS 的公共服务帮大家找到对方，之后玩家的设备通常直接连线。名字和游戏进度会传给同房的人，对方的设备也可能得知你的网络地址。

游戏的标题画面和菜单也能打开这份声明。

## 说明

- 进度、景点图鉴、美食图鉴和出土文物存在玩家自己的浏览器里。联机时，名字、角色和这一局的进度会传给同房的人。
- 角色、美术和音乐为原创，股市里的公司都是虚构的。
- 地图上的真实机构（例如 ViTrox、明德正校、北方大学）只用了名字，没有使用标志；建筑模型是简化的卡通造型。
- Grab 和 Rapid 是各自公司的品牌，游戏只提到名字，没有使用商标，也没有合作关系，车费是游戏设定。
- ViTrox 创办故事根据 ViTrox 官网和公开报道编写，讲的是真实人物，正式宣传前请先让公司过目。
- 景点、美食介绍和马来文翻译，正式用于教学或宣传前请再核对。

---

## Bahasa Melayu

Permainan papan 3D gaya Monopoly dengan peta Pulau Pinang, Seberang Perai, Kedah, Perak dan Langkawi. Beli tanah, bina kediaman, hotel, kilang dan taman, cuba 24 hidangan tempatan, kenali 129 tempat menarik, sambut 19 perayaan, tempuhi cuaca dan bencana, dan naik feri serta kereta api. Pilih basikal, motosikal atau kereta, panggil Grab, Rapid On-Demand atau teksi, sambut pelawat dunia di lapangan terbang, dan buka hadiah misteri setiap bulan. Setiap permainan ada peraturan khas dan kejadian mengejut. Untuk 2 hingga 4 pemain, menentang komputer atau berkongsi satu telefon. Buka `index.html` dalam pelayar dan pilih bahasa di skrin utama.

Main dalam talian: sehingga 4 orang, masing-masing dengan telefon sendiri. Seorang buka bilik, yang lain masukkan nombor bilik 6 digit.

**Penafian**

- **Untuk hiburan:** Ini permainan santai dan pembelajaran buatan individu. Tiada wang sebenar terlibat dan hadiah tidak boleh ditukar dengan wang tunai. Harga tanah, sewa, tambang, saham dan hadiah hanyalah rekaan permainan, bukan nasihat pelaburan atau kewangan.
- **Nama dan tanda dagangan:** Nama tempat, sekolah, syarikat dan jenama digunakan hanya untuk memperkenalkan kehidupan setempat, dan kekal milik pemilik masing-masing. Kecuali dinyatakan, sebutan nama tidak bermaksud mereka menaja, mengesahkan atau terlibat. Permainan ini juga tiada kaitan dengan pemilik hak Monopoly atau siri Richman.
- **Peta dan pengangkutan:** Peta, jarak, laluan kereta api, laluan feri dan bangunan telah dipermudahkan. Jangan gunakannya untuk navigasi atau merancang perjalanan. Semak jadual dan harga rasmi sebelum bertolak.
- **Sejarah dan tempat menarik:** Maklumat disusun daripada sumber umum, mungkin ada kesilapan atau sudah lapuk, dan hanya untuk rujukan. Kisah pengasas ViTrox ditulis semula daripada laman rasmi dan laporan umum, bukan kenyataan rasmi syarikat.
- **Watak dan kejadian:** Watak, dialog, bencana dan kejadian mengejut dalam permainan adalah rekaan. Sebarang persamaan adalah kebetulan. Kisah pengasas ViTrox pula mengenai orang sebenar.
- **Data anda:** Tidak perlu mendaftar. Kemajuan dan koleksi disimpan dalam pelayar anda sahaja dan akan hilang jika data pelayar dipadam. Fon dan program 3D dimuatkan dari Google Fonts dan cdnjs, yang mungkin merekodkan data sambungan biasa.

## English

A 3D Monopoly-style board game set on a map of Penang Island, Seberang Perai, Kedah, Perak and Langkawi. Buy land, build homes, hotels, factories and parks, taste 24 local dishes, discover 129 places, celebrate 19 festivals, face the weather and disasters, and ride the ferry and the train. Choose a bicycle, motorbike or car, call a Grab, Rapid On-Demand van or taxi, greet world visitors at the airport, and open a mystery gift every month. Every game draws a special rule and has its own surprises. For 2 to 4 players, against the computer or sharing one phone. Open `index.html` in a browser and pick your language on the title screen.

Play online: up to 4 people, each on their own phone. One opens a room and the others enter its 6-digit number.

**Disclaimer**

- **For fun:** This is a casual, educational game made by an individual. No real money is involved and nothing can be exchanged for cash. Land prices, rents, fares, shares and prizes are made up for the game and are not investment or financial advice.
- **Names and trademarks:** Places, schools, companies and brands are mentioned only to show local life, and their names and trademarks belong to their owners. Unless stated otherwise, a mention does not mean sponsorship, endorsement or involvement. The game is not connected with the rights holders of Monopoly or the Richman series.
- **Map and transport:** The map, distances, railways, ferry routes and buildings are simplified. Do not use them for navigation or trip planning. Check official schedules and fares before you travel.
- **History and places:** The descriptions come from public sources. They may contain mistakes or be out of date, and are for reference only. The ViTrox founders' story is retold from the official website and public reports and is not an official company statement.
- **Characters and events:** The game's characters, dialogue, disasters and surprise events are fictional, and any resemblance is a coincidence. The ViTrox founders' story is about real people.
- **Your data:** There is no sign-up. Your progress and collections stay in your browser only, and are lost if you clear its data. Fonts and the 3D library load from Google Fonts and cdnjs, which may log ordinary connection data.

---

3D 使用 [three.js](https://threejs.org/) r128（MIT 授权），联机使用 [PeerJS](https://peerjs.com/) 1.5.5（MIT 授权）。
