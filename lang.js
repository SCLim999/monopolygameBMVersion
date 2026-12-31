'use strict';
// ===== 三语文字。每行：中文|Bahasa Melayu|English。{0} {1} 是会变的数字或名字 =====
const WORDS=`
槟威大亨|Taikun Pulau Pinang|Penang Tycoon
从槟岛一路买到吉打和霹雳|Dari Pulau Pinang ke Kedah dan Perak|From Penang to Kedah and Perak
点人物切换：真人、电脑、不上场。最多 4 位，真人可以轮流用同一台手机。|Ketik watak untuk tukar: pemain, AI atau rehat. Maksimum 4. Pemain boleh berkongsi satu telefon.|Tap a character to switch: player, AI or sitting out. Up to 4. Players can share one phone.
真人|Pemain|Player
电脑|AI|AI
休息|Rehat|Out
长度|Tempoh|Length
4 个月|4 bulan|4 months
8 个月|8 bulan|8 months
12 个月|12 bulan|12 months
打到破产|Sampai muflis|Last standing
本钱|Modal|Cash
RM1 万|RM10,000|RM10,000
RM2 万|RM20,000|RM20,000
RM4 万|RM40,000|RM40,000
景点图鉴|Album tempat|Places album
继续上局|Sambung|Resume
开始游戏|Mula main|Start game
正在铺路、种树、起楼…|Sedang membina Pulau Pinang…|Building Penang…
槟城和威省的 3D 棋盘|Papan permainan 3D Pulau Pinang dan Seberang Perai|3D board of Penang Island and Seberang Perai
看全图|Lihat seluruh peta|Show whole map
拉近|Zum masuk|Zoom in
拉远|Zum keluar|Zoom out
速度|Kelajuan|Speed
卡片|Kad|Cards
股市|Saham|Stocks
资产|Aset|Assets
菜单|Menu|Menu
掷骰子|Baling|Roll
破产|Muflis|Bankrupt
第 {0} 年 {1} 月 {2} 日{3}|Tahun {0}, {2}/{1}{3}|Year {0}, {2}/{1}{3}
乌龟：走 1 步|Kura-kura: 1 langkah|Turtle: 1 step
{0}，{1} 粒|{0}, {1} dadu|{0}, {1} dice
{0} 粒骰子|{0} dadu|{0} dice
关闭|Tutup|Close
，{0}区|, daerah {0}|, {0} district
{0}区|Daerah {0}|{0} district
，交通与景点企业|, perniagaan pengangkutan & tarikan|, transport & landmark business
交通与景点企业|Perniagaan pengangkutan & tarikan|Transport & landmark business
地主：{0}{1}，过路费|Pemilik: {0}{1}, sewa|Owner: {0}{1}, rent
还没有地主，售价|Belum dimiliki, harga|Unowned, price
经过领 RM2,000 薪水，还能选一块自己的地付费加盖。|Lalu di sini untuk gaji RM2,000, dan bayar untuk menaik taraf satu tanah anda.|Pass here for RM2,000 salary, and pay to upgrade one of your lots.
发生影响全体的大新闻。|Berita besar yang memberi kesan kepada semua.|Big news that affects everyone.
用点券买卡片和交通工具。|Beli kad dan kenderaan dengan mata.|Buy cards and vehicles with points.
经过或停留都能存取现金，每月有 3% 利息。|Simpan atau keluarkan tunai semasa lalu atau berhenti. Faedah 3% sebulan.|Deposit or withdraw when you pass or stop. 3% interest a month.
受伤的人在这里休息。|Pemain yang cedera berehat di sini.|Injured players rest here.
被扣留的人在这里喝茶。|Pemain yang ditahan duduk di sini.|Detained players wait here.
上香，可能请到好神明，也能送走坏神明。|Berdoa untuk dapat dewa baik atau halau dewa malang.|Pray to gain a good spirit or drive off a bad one.
拿到点券。|Dapat mata.|Collect points.
缴过桥费 RM200。|Bayar tol RM200.|Pay a RM200 toll.
转夜市转盘。|Putar roda pasar malam.|Spin the night market wheel.
接榴梿换点券和现金。|Tangkap durian untuk mata dan tunai.|Catch durians for points and cash.
买一张幸运号码，月底开奖。|Pilih nombor bertuah, cabutan hujung bulan.|Pick a lucky number, drawn at month end.
上一堂课，答对问题得 50 点券和一张卡片。|Hadiri kelas. Jawab betul untuk 50 mata dan satu kad.|Take a class. Answer correctly for 50 points and a card.
推荐：{0}|Cadangan: {0}|Tip: {0}
盖到{0}的景点章，得 15 点券。|Dapat cap {0}, 15 mata.|Stamped {0}, 15 points.
。集满{0}，再得 60 点券！|. Set {0} lengkap, 60 mata lagi!|. {0} set complete, 60 more points!
到此一游|Dah sampai|I was here
第一次来，得 15 点券。图鉴 {0}/{1}{2}|Kali pertama di sini, dapat 15 mata. Album {0}/{1}{2}|First visit, 15 points. Album {0}/{1}{2}
以后不自动介绍|Jangan papar lagi|Stop showing these
继续|Teruskan|Continue
已盖章|Dicap|Stamped
槟城景点图鉴|Album tempat Pulau Pinang|Penang places album
已盖章 {0}/{1}。没去过的也可以先看，点一个地方就带你飞过去。|{0}/{1} dicap. Ketik mana-mana tempat untuk terbang ke sana.|{0}/{1} stamped. Tap any place to fly there.
回图鉴|Ke album|Back to album
同一地主有 {0} 家|{0} perniagaan dimiliki|{0} owned by same player
{0}过路费|Sewa {0}|{0} rent
每加盖一层|Kos naik taraf|Upgrade cost
同区每多一块自己的地，过路费加两成半。|Setiap tanah tambahan di daerah sama menaikkan sewa 25%.|Each extra lot you own in the district adds 25% rent.
，{0}附身 {1} 回合|, {0} bersama anda, {1} pusingan|, {0} with you for {1} rounds
，第 {0} 名|, tempat ke-{0}|, rank {0}
企业|Perniagaan|Business
还没有|Belum ada|None yet
总资产 {0}|Jumlah aset {0}|Total assets {0}
总资产{0}|Jumlah aset{0}|Total assets{0}
现金|Tunai|Cash
存款|Simpanan|Savings
股票|Saham|Stocks
地产|Hartanah|Property
点券|Mata|Points
交通工具|Kenderaan|Vehicle
地产 {0} 处|{0} hartanah|{0} properties
槟城股市|Pasaran saham|Stock market
可用 {0}，每手 100 股。卖出的钱进存款，月底派息 2%。公司都是虚构的。|Ada {0}. Satu lot 100 saham. Hasil jualan masuk simpanan, dividen 2% sebulan. Semua syarikat rekaan.|{0} available. One lot is 100 shares. Sales go to savings, 2% monthly dividend. All companies are fictional.
持有 {0} 股|Pegang {0} saham|Holding {0} shares
买 1 手|Beli 1 lot|Buy 1 lot
买 5 手|Beli 5 lot|Buy 5 lots
全部卖出|Jual semua|Sell all
关掉自动介绍|Tutup info automatik|Turn off place info
打开自动介绍|Buka info automatik|Turn on place info
怎么玩|Cara main|How to play
最近发生的事|Peristiwa terkini|Recent events
关掉声音|Tutup bunyi|Sound off
打开声音|Buka bunyi|Sound on
回到标题|Ke skrin utama|Title screen
继续玩|Teruskan|Keep playing
语言|Bahasa|Language
回到标题？|Kembali ke skrin utama?|Go to the title screen?
进度已经存在这台设备，可以从标题继续。|Kemajuan disimpan pada peranti ini. Anda boleh sambung kemudian.|Your progress is saved on this device. You can resume later.
留下|Kekal|Stay
目标：|Matlamat:|Goal:
让对手破产，或者时间到时总资产最高。|Muflisi lawan, atau miliki aset tertinggi apabila masa tamat.|Bankrupt your rivals, or have the most assets when time runs out.
走路：|Bergerak:|Moving:
掷骰子前进。光大、峇六拜、大山脚有岔路，可以自己选。开局骑摩多，最多掷两粒；换国产车能掷三粒。|Baling dadu untuk bergerak. Pilih laluan di KOMTAR, Bayan Lepas dan Bukit Mertajam. Mula dengan motosikal (2 dadu), kereta boleh 3 dadu.|Roll to move. Choose your route at KOMTAR, Bayan Lepas and Bukit Mertajam. You start with a motorbike (2 dice), a car rolls 3.
地产：|Hartanah:|Property:
停在空地可以买，再停一次，或经过光大时，可以付费加盖，最高五层。同区地越多，收得越多。|Beli tanah kosong tempat anda berhenti. Berhenti lagi atau lalu KOMTAR untuk naik taraf, hingga tahap 5. Lebih banyak tanah sedaerah, lebih tinggi sewa.|Buy empty lots you stop on. Stop again, or pass KOMTAR, to upgrade up to level 5. More lots in a district means higher rent.
点券：|Mata:|Points:
到卡片行换卡片和车。每回合掷骰前都能用卡片。|Tukar dengan kad dan kenderaan di Kedai Kad. Guna kad sebelum membaling dadu.|Trade for cards and vehicles at the Card Shop. Use cards before you roll.
神明：|Dewa:|Spirits:
路上的小神明碰到就会附身，有好有坏。|Dewa kecil di jalan akan mengikut anda. Ada yang baik, ada yang malang.|Little spirits on the road will follow you. Some are lucky, some are not.
景点：|Tempat:|Places:
真人第一次停在一个地方，会看到景点介绍并得 15 点券。集满一区再得 60 点券，全部收在图鉴里。|Kali pertama berhenti di sesuatu tempat, anda dapat info dan 15 mata. Lengkapkan satu daerah untuk 60 mata lagi.|Your first stop at a place shows its story and gives 15 points. Complete a district for 60 more.
看地图：|Peta:|Map:
单指拖动，双指缩放，点任何一格看资料。|Seret dengan satu jari, zum dengan dua jari, ketik petak untuk maklumat.|Drag with one finger, pinch to zoom, tap any tile for details.
周转不灵，六折卖掉{0}。|Kurang tunai, jual {0} pada harga 60%.|Short of cash, sold {0} at 60%.
破产了！{0}|Muflis! {0}|Bankrupt! {0}
{0}附身|{0} mengikut anda|{0} joins you
{0}，维持 7 回合。|{0}, selama 7 pusingan.|{0}, for 7 rounds.
知道了|Faham|Got it
{0}附身，{1}。|{0} mengikut saya. {1}.|{0} joins me. {1}.
+{0} 点券|+{0} mata|+{0} points
下一站 {0}|Seterusnya {0}|Next: {0}
{0}路口，走哪边？|Simpang {0}, ke mana?|{0} junction, which way?
经过光大，领薪水 RM2,000。|Lalu KOMTAR, terima gaji RM2,000.|Passed KOMTAR, collected RM2,000 salary.
碰到路障，停下来了。|Terkena sekatan jalan, berhenti.|Hit a roadblock and stopped.
加盖一块自己的地？|Naik taraf satu tanah anda?|Upgrade one of your lots?
{0} 变 {1}，{2}|{0} ke {1}, {2}|{0} to {1}, {2}
{0} 变 {1}|{0} ke {1}|{0} to {1}
银行|Bank|Bank
存款每月有 3% 利息，也不怕均富卡；现金不会被查税。|Simpanan dapat faedah 3% sebulan dan selamat daripada Kad Sama Rata. Tunai tidak dicukai.|Savings earn 3% a month and are safe from the Share Card. Cash is never taxed.
身上现金|Tunai di tangan|Cash in hand
银行存款|Simpanan bank|Bank savings
确定|Sahkan|Confirm
踩到地雷！车没了，人进医院。|Terpijak periuk api! Kenderaan musnah, masuk hospital.|Stepped on a mine! Vehicle gone, off to hospital.
大伯公保佑，{0}免费归我！|Berkat Tua Pek Kong, {0} jadi milik saya percuma!|Blessed by Tua Pek Kong, {0} is mine for free!
{0}要 {1}，钱不够。|{0} berharga {1}, tak cukup wang.|{0} costs {1}, not enough money.
，同区已有 {0} 块|, {0} tanah di daerah ini|, {0} lots in this district
售价|Harga|Price
，你有 {0}{1}。|, anda ada {0}{1}.|, you have {0}{1}.
不买|Tak beli|Don't buy
买下 {0}|Beli {0}|Buy {0}
巡视自己的企业，得 20 点券。|Melawat perniagaan sendiri, dapat 20 mata.|Visited my own business, 20 points.
{0}已经是地标大楼了。|{0} sudah jadi mercu tanda.|{0} is already a landmark tower.
福神帮忙，免费加盖！|Dewa Tuah bantu, naik taraf percuma!|Lucky Spirit helps, free upgrade!
加盖{0}|Naik taraf {0}|Upgrade {0}
现在过路费|Sewa sekarang|Rent now
加盖后|Selepas naik taraf|After upgrade
你有|Anda ada|You have
先不要|Bukan sekarang|Not now
加盖 {0}|Naik taraf {0}|Upgrade {0}
塞车|kesesakan jalan|a traffic jam
{0}还在{1}，不用付过路费！|{0} masih di {1}, tak perlu bayar sewa!|{0} is stuck at {1}, no rent to pay!
强购{0}？|Beli paksa {0}?|Force-buy {0}?
付 {0} 给{1}，这里就是你的。|Bayar {0} kepada {1}, dan tempat ini milik anda.|Pay {0} to {1} and this place is yours.
不用|Tidak|No
使用强购卡|Guna kad|Use card
强购{0}，现在是我的了！|{0} dibeli paksa, kini milik saya!|Force-bought {0}, now it's mine!
用免租卡，省下 {0}！|Guna Kad Bebas Sewa, jimat {0}!|Used a Free Rent Card, saved {0}!
{0}是{1}的，过路费 {2}。{3}|{0} milik {1}, sewa {2}. {3}|{0} belongs to {1}, rent {2}. {3}
搭渡轮吹海风|Naik feri, angin laut nyaman|Sea breeze on the ferry
过大桥看海景|Pemandangan laut dari jambatan|Sea views from the bridge
捡到点券|Jumpa mata|Found some points
{0}，得 {1} 点。|{0}, dapat {1} mata.|{0}, {1} points.
正好停在光大，多领 RM1,000！|Berhenti tepat di KOMTAR, tambahan RM1,000!|Landed right on KOMTAR, RM1,000 extra!
到银行办事。|Ada urusan di bank.|Banking errands.
来医院探病，顺便吃碗粥。|Melawat hospital, sempat makan bubur.|Visiting the hospital, had some porridge.
路过扣留所，快走快走。|Lalu depan lokap, cepat jalan.|Passing the lock-up, keep walking.
到极乐寺上香，坏神明走了。|Berdoa di Kek Lok Si, dewa malang pergi.|Prayed at Kek Lok Si, the bad spirit left.
在极乐寺放生池喂乌龟，心情平静，得 30 点券。|Beri kura-kura makan di Kek Lok Si, hati tenang, 30 mata.|Fed the turtles at Kek Lok Si, feeling calm, 30 points.
好|OK|OK
槟城快讯：{0}|Berita Pulau Pinang: {0}|Penang news: {0}
到卡片行买了点好东西。|Beli barang bagus di Kedai Kad.|Bought something nice at the Card Shop.
最多掷 {0} 粒骰子|Sehingga {0} dadu|Up to {0} dice
{0} 点|{0} mata|{0} pts
点券，卡片 {0}/8 张。|mata, {0}/8 kad.|points, {0}/8 cards.
离开|Keluar|Leave
ViTrox College 小考|Kuiz ViTrox College|ViTrox College quiz
答对了！|Betul!|Correct!
差一点|Hampir betul|Not quite
得 50 点券和一张卡片。|Dapat 50 mata dan satu kad.|You get 50 points and a card.
认真上课也有 10 点券。|10 mata kerana hadir ke kelas.|10 points for attending class.
答案是：|Jawapan:|Answer:
在 ViTrox College 学到新技能！|Belajar kemahiran baharu di ViTrox College!|Learned a new skill at ViTrox College!
下次再来 ViTrox College 上课。|Akan datang lagi ke ViTrox College.|I'll be back at ViTrox College.
幸运号码|Nombor bertuah|Lucky number
奖池|Hadiah terkumpul|Jackpot
，月底开奖。一张 RM200。|, cabutan hujung bulan. RM200 setiap nombor.|, drawn at month end. RM200 each.
选了幸运号码 {0}。|Pilih nombor bertuah {0}.|Picked lucky number {0}.
20 点|20 mata|20 pts
60 点|60 mata|60 pts
再来过|Cuba lagi|Try again
神明|Dewa|Spirit
夜市转盘|Roda pasar malam|Night market wheel
老板说，每个人都有奖。|Kata tauke, semua orang boleh menang.|The boss says everyone gets a spin.
转！|Putar!|Spin!
夜市转盘转到：{0}。|Roda berhenti di: {0}.|The wheel landed on: {0}.
接榴梿|Tangkap durian|Durian catch
左右拖动篮子，15 秒内接越多越好。金榴梿 30 分，椰子扣 15 分。|Seret bakul ke kiri dan kanan. Tangkap sebanyak mungkin dalam 15 saat. Durian emas 30, kelapa tolak 15.|Drag the basket left and right. Catch as many as you can in 15 seconds. Golden durian 30, coconut minus 15.
开始|Mula|Start
{0} 分|{0}|{0}
{0} 秒|{0}s|{0}s
接榴梿 {0} 分，得 {1} 点券和 {2}。|Markah durian {0}, dapat {1} mata dan {2}.|Durian score {0}, got {1} points and {2}.
选一个对手|Pilih lawan|Choose a rival
取消|Batal|Cancel
要走几步？|Berapa langkah?|How many steps?
{0}放在哪里？|Letak {0} di mana?|Where to place the {0}?
没有可以加盖的地。|Tiada tanah untuk dinaik taraf.|No lot to upgrade.
加盖哪一块？|Naik taraf yang mana?|Upgrade which lot?
对手还没有盖房子。|Lawan belum ada bangunan.|Rivals have no buildings yet.
拆哪一块？|Robohkan yang mana?|Demolish which one?
大塞车，动不了啦！|Jalan sesak, tak boleh bergerak!|Traffic jam, can't move!
怎么突然走得像乌龟？|Kenapa tiba-tiba lambat macam kura-kura?|Why am I suddenly slow as a turtle?
均富！每人现金变成 {0}。|Sama rata! Tunai semua orang jadi {0}.|Share it out! Everyone now has {0} cash.
被查税，缴了 {0}。|Kena audit cukai, bayar {0}.|Audited, paid {0} tax.
对手都没有卡片。|Lawan tiada kad.|Rivals have no cards.
从{0}那里拿到{1}。|Dapat {1} daripada {0}.|Took a {1} from {0}.
身上没有神明。|Tiada dewa bersama anda.|No spirit is with you.
你持有 {0} 股|Anda pegang {0} saham|You hold {0} shares
{0}用在哪只股？|Guna {0} pada saham mana?|Use the {0} on which stock?
大涨| naik| up
大跌| turun| down
{0}{1} 25%！|{0}{1} 25%!|{0}{1} 25%!
走到对手地上时会问你要不要用。|Anda akan ditanya apabila berhenti di tanah lawan.|You'll be asked when you land on a rival's lot.
付过路费时会自动使用。|Diguna automatik semasa bayar sewa.|Used automatically when you pay rent.
使用|Guna|Use
还没有卡片|Belum ada kad|No cards yet
我的卡片|Kad saya|My cards
点券 {0}，到卡片行可以买。|{0} mata. Beli kad di Kedai Kad.|{0} points. Buy cards at the Card Shop.
你有|Anda ada|You have
使用{0}！|Guna {0}!|Using {0}!
轮到{0}|Giliran {0}|{0}'s turn
把手机交给这位玩家。|Serahkan telefon kepada pemain ini.|Pass the phone to this player.
准备好了|Sedia|Ready
还在医院休息。|Masih berehat di hospital.|Still resting in hospital.
塞在路上，动不了。|Tersangkut dalam kesesakan.|Stuck in traffic.
还在扣留所喝茶。|Masih di lokap.|Still in the lock-up.
走 {0} 步|{0} langkah|{0} steps
月初结算：存款利息 3%，股票派息 2%。|Awal bulan: faedah simpanan 3%, dividen saham 2%.|New month: 3% interest on savings, 2% stock dividend.
{0}独得 {1}！|{0} menang {1}!|{0} wins {1}!
没人中，奖池累积。|tiada pemenang, hadiah terkumpul.|no winner, the jackpot grows.
幸运号码开出 {0}，{1}|Nombor bertuah {0}, {1}|Lucky number is {0}, {1}
地价跟着上涨。|Harga tanah naik.|Land prices rise.
{0}成为槟威大亨！|{0} ialah Taikun Pulau Pinang!|{0} is the Penang Tycoon!
再玩一局|Main lagi|Play again
欢迎来到槟城！大家从光大出发。|Selamat datang ke Pulau Pinang! Kita mula dari KOMTAR.|Welcome to Penang! Everyone starts at KOMTAR.
乔治市|George Town|George Town
北海滩|Pantai Utara|North Coast
山区|Kawasan Bukit|Hills
东南岛|Tenggara Pulau|Southeast Island
威南|SP Selatan|South Mainland
威中|SP Tengah|Central Mainland
威北|SP Utara|North Mainland
过海|Selat|The Strait
吉打|KEDAH|KEDAH
霹雳|PERAK|PERAK
居林|Kulim|Kulim
槟威海峡|Selat Pulau Pinang|Penang Strait
空地|Tanah kosong|Empty lot
小贩档|Gerai|Hawker stall
老店屋|Rumah kedai|Shophouse
娘惹大宅|Rumah agam Nyonya|Nyonya mansion
高层公寓|Pangsapuri|Apartment
地标大楼|Menara|Landmark tower
步行|Jalan kaki|On foot
摩多|Motosikal|Motorbike
国产车|Kereta nasional|Local car
财神|Dewa Rezeki|God of Wealth
每回合得 RM300，过路费减半|RM300 setiap pusingan, sewa separuh harga|RM300 every round, half rent
大伯公|Tua Pek Kong|Tua Pek Kong
踩到无主空地，免费送给你|Tanah tanpa pemilik jadi milik anda percuma|Unowned lots you land on are free
福神|Dewa Tuah|Lucky Spirit
踩到自己的地，免费加盖|Naik taraf percuma di tanah sendiri|Free upgrades on your own lots
衰神|Dewa Malang|Unlucky Spirit
过路费加倍|Sewa dua kali ganda|Double rent
穷神|Dewa Miskin|Poverty Spirit
每回合掉 RM250|Hilang RM250 setiap pusingan|Lose RM250 every round
遥控骰子|Dadu Kawalan|Remote Dice
自己决定走 1 到 6 步|Pilih sendiri 1 hingga 6 langkah|Choose 1 to 6 steps
路障|Sekatan Jalan|Roadblock
放在前方，经过的人都要停下|Letak di hadapan, sesiapa yang lalu mesti berhenti|Place it ahead, anyone passing must stop
地雷|Periuk Api|Mine
停在上面的人送医院 3 回合|Sesiapa yang berhenti di atasnya masuk hospital 3 pusingan|Whoever stops on it goes to hospital for 3 rounds
加盖卡|Kad Bina|Build Card
自己一块地加盖一层|Naik taraf satu tanah anda|Upgrade one of your lots
拆屋卡|Kad Roboh|Wrecking Card
对手一块地拆掉两层|Turunkan bangunan lawan dua tahap|Knock two levels off a rival's lot
强购卡|Kad Beli Paksa|Takeover Card
站在对手地上时，照价买下|Beli tanah lawan yang anda pijak|Buy the rival lot you are standing on
塞车卡|Kad Jalan Sesak|Traffic Card
让对手在桥头塞车 2 回合|Lawan tersangkut 2 pusingan|A rival is stuck for 2 rounds
乌龟卡|Kad Kura-kura|Turtle Card
对手 3 回合内每次只走 1 步|Lawan hanya 1 langkah selama 3 pusingan|A rival moves 1 step for 3 rounds
免租卡|Kad Bebas Sewa|Free Rent Card
过路费超过 RM500 时自动抵销|Batalkan sewa melebihi RM500 secara automatik|Cancels rent above RM500 automatically
均富卡|Kad Sama Rata|Share Card
所有人的现金平均分|Tunai semua orang dibahagi sama rata|Everyone's cash is split evenly
查税卡|Kad Cukai|Tax Card
对手存款上缴两成|Lawan bayar 20% simpanan|A rival pays 20% of savings
妙手卡|Kad Curi|Sneaky Card
抽走对手一张卡片|Ambil satu kad lawan|Take a card from a rival
请神卡|Kad Jemput Dewa|Summon Card
请一位好神明附身 7 回合|Jemput dewa baik selama 7 pusingan|A good spirit joins you for 7 rounds
送神卡|Kad Hantar Dewa|Send-off Card
把身上的神明送给对手|Hantar dewa anda kepada lawan|Send your spirit to a rival
利好卡|Kad Berita Baik|Good News Card
一只股票大涨|Satu saham melonjak|One stock jumps
利空卡|Kad Berita Buruk|Bad News Card
一只股票大跌|Satu saham jatuh|One stock falls
槟岛芯片|Cip Pulau|Island Chips
海峡渡轮|Feri Selat|Strait Ferries
豆蔻食品|Makanan Pala|Nutmeg Foods
白咖啡控股|Kopi Putih Holdings|White Coffee Holdings
榴梿国际|Durian Antarabangsa|Durian International
大桥建设|Binaan Jambatan|Bridge Builders
北海港务|Pelabuhan Butterworth|Butterworth Ports
升旗山旅游|Pelancongan Bukit Bendera|Penang Hill Tours
新年新气象，全岛放烟花，每人得 20 点券。|Tahun baharu, bunga api di seluruh pulau. Semua dapat 20 mata.|New Year fireworks across the island. Everyone gets 20 points.
农历新年！长辈派红包，每人 RM888。|Tahun Baru Cina! Semua dapat ang pau RM888.|Chinese New Year! Everyone gets a RM888 ang pow.
开斋节 Open House，每人获得一张卡片。|Rumah terbuka Hari Raya Aidilfitri. Semua dapat satu kad.|Hari Raya Aidilfitri open house. Everyone gets a card.
清明时节，房地产交投旺，地价上涨。|Musim Qing Ming, pasaran hartanah rancak.|Qing Ming season, the property market is busy.
卫塞节花车游行，身上的坏神明都走了。|Perarakan Hari Wesak, semua dewa malang pergi.|Wesak Day procession, all bad spirits leave.
榴梿季开跑，榴梿国际大涨。|Musim durian bermula, Durian Antarabangsa melonjak.|Durian season begins, Durian International jumps.
乔治市艺术节，乔治市地主每块地得 RM400。|Festival George Town. Pemilik tanah George Town dapat RM400 setiap lot.|George Town Festival. George Town owners get RM400 per lot.
中元盂兰胜会，坏神明满街走。|Pesta Hantu Lapar, dewa malang merata-rata.|Hungry Ghost Festival, bad spirits roam the streets.
中秋提灯会，每人得 30 点券。|Pesta Tanglung, semua dapat 30 mata.|Mid-Autumn lanterns, everyone gets 30 points.
屠妖节万家灯火，每人 RM500。|Deepavali yang bercahaya, semua dapat RM500.|Deepavali lights, everyone gets RM500.
年中大塞车，全体下一步只走 1 格。|Kesesakan teruk, semua hanya 1 langkah pada giliran seterusnya.|Massive jam, everyone moves only 1 step next turn.
圣诞年终大促，点券加倍送，每人 40 点。|Jualan Krismas, semua dapat 40 mata.|Christmas sale, everyone gets 40 points.
在汕头街帮游客带路，获得小费。|Tunjuk jalan kepada pelancong di Lebuh Kimberley, dapat tip.|Guided tourists on Kimberley Street and got a tip.
你画的壁画被游客疯传，收到打赏。|Mural anda tular, ramai memberi sumbangan.|Your mural went viral and donations came in.
关仔角放风筝比赛冠军！|Juara pertandingan layang-layang di Padang Kota Lama!|Kite contest champion at the Esplanade!
榴梿大丰收，猫山王全部卖完。|Durian lebat, Musang King habis dijual.|Bumper durian harvest, Musang King sold out.
搭错巴士，直接到了浮罗山背。|Tersalah naik bas, terus sampai Balik Pulau.|Wrong bus, straight to Balik Pulau.
朋友顺路载你回光大。|Kawan tumpangkan anda balik ke KOMTAR.|A friend gives you a lift back to KOMTAR.
抽中一辆二手摩多！|Menang motosikal terpakai!|Won a second-hand motorbike!
排队买煎蕊，捡到一叠点券。|Beratur beli cendol, terjumpa mata.|Found points while queueing for cendol.
升旗山看日出，心情大好，福神跟着你下山。|Tengok matahari terbit di Bukit Bendera, Dewa Tuah ikut turun.|Sunrise on Penang Hill, and the Lucky Spirit follows you down.
老街坊送你一张卡片。|Jiran lama beri anda satu kad.|An old neighbour gives you a card.
市政厅修路，顺便帮你加盖一层。|Majlis bandaraya baiki jalan dan naik taraf bangunan anda.|The council fixes the road and upgrades your building too.
亚依淡路边摊推荐码奖励。|Ganjaran kod gerai di Air Itam.|Referral reward from an Air Itam stall.
罚单！停在双黄线上。|Saman! Letak kereta di garisan kuning berkembar.|Fined! Parked on double yellow lines.
大桥塞车，迟到被扣钱。|Jambatan sesak, lambat dan dipotong gaji.|Bridge jam, late and docked pay.
吃太多亚参叻沙，肚子痛，进医院。|Terlalu banyak asam laksa, sakit perut, masuk hospital.|Too much asam laksa, stomach ache, off to hospital.
误闯封路区，进扣留所喝茶。|Tersesat ke kawasan ditutup, masuk lokap.|Wandered into a closed road, taken to the lock-up.
水灾！清理店面要花钱。|Banjir! Kena bayar kos membersihkan kedai.|Flood! Cleaning the shop costs money.
猴子抢走你的钱包。|Monyet rampas dompet anda.|A monkey grabbed your wallet.
榴梿砸中车顶，车报销了。|Durian jatuh atas kenderaan, rosak teruk.|A durian hit your vehicle. It's a write-off.
白蚁入侵，一间房子降了一层。|Anai-anai menyerang, satu bangunan turun satu tahap.|Termites! One building drops a level.
衰神在路口等你。|Dewa Malang menunggu di simpang.|The Unlucky Spirit is waiting at the corner.
穷神借你家住几天。|Dewa Miskin menumpang di rumah anda.|The Poverty Spirit moves in for a few days.
屋顶漏水，按地产数量付维修费。|Bumbung bocor, bayar baik pulih ikut jumlah hartanah.|Leaky roofs, pay repairs for each property.
旧存折找回来了。|Jumpa semula buku bank lama.|Found your old bank book.
乔治市入遗周年庆，全体地主得奖金。|Ulang tahun Warisan Dunia George Town, semua pemilik dapat bonus.|George Town heritage anniversary, all owners get a bonus.
国际芯片大厂到峇都交湾设厂，科技股大涨。|Syarikat cip antarabangsa buka kilang di Batu Kawan, saham teknologi naik.|A global chipmaker opens in Batu Kawan, tech stocks jump.
大桥维修，建筑股受惠。|Jambatan dibaiki, saham pembinaan naik.|Bridge repairs lift construction stocks.
榴梿出口破纪录！|Eksport durian pecah rekod!|Durian exports hit a record!
榴梿滞销，满山没人捡。|Durian berlebihan, tiada orang kutip.|Durian glut, nobody is picking them up.
渡轮停航检修。|Feri berhenti untuk penyelenggaraan.|Ferries stop for maintenance.
旅游旺季，升旗山大排长龙。|Musim cuti, barisan panjang di Bukit Bendera.|Peak season, long queues at Penang Hill.
股市恐慌，全线下跌。|Pasaran panik, semua saham jatuh.|Market panic, everything falls.
外资涌入，全线上涨。|Dana asing masuk, semua saham naik.|Foreign funds pour in, everything rises.
派糖！政府发每人 RM500。|Bantuan kerajaan, RM500 setiap orang.|Government handout, RM500 each.
门牌税调整，每人缴存款 5%。|Cukai pintu diubah, semua bayar 5% simpanan.|Assessment tax change, everyone pays 5% of savings.
首富乐捐日：最有钱的人捐 RM1000 给最穷的人。|Hari derma: pemain terkaya beri RM1000 kepada yang termiskin.|Charity day: the richest player gives RM1000 to the poorest.
往北海滩|Ke pantai utara|To the north coast
往亚依淡、升旗山|Ke Air Itam dan Bukit Bendera|To Air Itam and Penang Hill
走二桥，游威南|Jambatan Kedua, ke SP Selatan|Second Bridge, to the south mainland
走一桥，直达北赖|Jambatan Pertama, terus ke Perai|First Bridge, straight to Perai
往北赖|Ke Perai|To Perai
往威北|Ke SP Utara|To the north mainland
头家文|Tauke Boon|Towkay Boon
咖啡店老板|Pemilik kopitiam|Kopitiam owner
好地点，开分店！|Lokasi bagus, buka cawangan!|Great spot, let's open a branch!
哎哟，一杯咖啡才两块八…|Aiyo, kopi secawan baru RM2.80…|Aiyo, a coffee is only RM2.80…
生意兴隆啦！|Bisnes maju!|Business is booming!
歹势，今天收档。|Maaf, hari ini tutup kedai.|Sorry, closing up for the day.
娘惹珍|Nyonya Jen|Nyonya Jen
娘惹糕点师|Pembuat kuih Nyonya|Nyonya kuih maker
这里卖九层糕最合适。|Sesuai jual kuih lapis di sini.|Perfect place to sell kuih lapis.
贵到我珠鞋都要当掉。|Mahalnya, kena gadai kasut manik.|So pricey, I'd have to pawn my beaded shoes.
甜到心里去！|Manis sampai ke hati!|Sweet all the way through!
唉，糕都蒸焦了。|Alahai, kuih hangus.|Oh dear, burnt the kuih.
阿兹兰|Azlan|Azlan
渡轮船长|Kapten feri|Ferry captain
Jom！靠岸插旗！|Jom! Berlabuh dan pacak bendera!|Jom! Dock and plant the flag!
Aduh，风浪有点大。|Aduh, ombak besar.|Aduh, rough seas.
一帆风顺！|Belayar lancar!|Smooth sailing!
Alamak，搁浅了。|Alamak, terkandas.|Alamak, run aground.
普莉雅|Priya|Priya
芯片工程师|Jurutera cip|Chip engineer
数据说可以买。|Data kata boleh beli.|The data says buy.
这个 bug 很贵。|Mahal betul pepijat ini.|That's an expensive bug.
良率百分百！|Hasil 100%!|100% yield!
需要重新启动…|Perlu mula semula…|Need a reboot…
榴小弟|Adik Durian|Durian Kid
山背果园少年|Budak dusun Balik Pulau|Balik Pulau orchard kid
种一棵先！|Tanam sepokok dulu!|Plant a tree first!
三粒猫山王没了！|Hilang tiga biji Musang King!|There go three Musang Kings!
树上熟的最香！|Masak di pokok paling wangi!|Tree-ripened smells best!
被榴梿砸到头。|Kena durian atas kepala.|Hit on the head by a durian.
凯凯|Kai Kai|Kai Kai
街头壁画家|Pelukis mural|Street muralist
这面墙归我画。|Dinding ini saya lukis.|This wall is mine to paint.
颜料钱没了啦。|Habis duit cat.|There goes the paint money.
灵感和钱都来了！|Ilham dan wang datang!|Ideas and money, both here!
画布破洞了…|Kanvas koyak…|The canvas ripped…
光大|KOMTAR|KOMTAR
槟岛码头|Pengkalan Weld|Weld Quay
姓周桥|Jeti Chew|Chew Jetty
打铜仔街|Lebuh Armenian|Armenian Street
汕头街|Lebuh Kimberley|Kimberley Street
关仔角|Padang Kota Lama|Esplanade
新关仔角|Persiaran Gurney|Gurney Drive
极乐寺|Kek Lok Si|Kek Lok Si
升旗山|Bukit Bendera|Penang Hill
国家公园|Taman Negara|National Park
夜市|Pasar Malam|Night Market
榴梿园|Dusun Durian|Durian Orchard
槟城机场|Lapangan Terbang|Penang Airport
机会|Peluang|Chance
命运|Nasib|Fate
新闻|Berita|News
卡片行|Kedai Kad|Card Shop
医院|Hospital|Hospital
扣留所|Lokap|Lock-up
一桥|Jambatan Pertama|First Bridge
二桥|Jambatan Kedua|Second Bridge
一桥收费站|Tol Jambatan Pertama|First Bridge Toll
二桥收费站|Tol Jambatan Kedua|Second Bridge Toll
渡轮|Feri|Ferry
北海中环|Penang Sentral|Penang Sentral
稻田乐园|Sawah Padi|Rice Fields
机器视觉系统用什么来「看」产品？|Apakah yang digunakan sistem penglihatan mesin untuk "melihat" produk?|What does a machine vision system use to "see" products?
相机和影像算法|Kamera dan algoritma imej|Cameras and image algorithms
麦克风和喇叭|Mikrofon dan pembesar suara|Microphones and speakers
温度计|Termometer|A thermometer
指南针|Kompas|A compass
相机拍下影像，再由算法判断有没有瑕疵。|Kamera menangkap imej, kemudian algoritma mengesan kecacatan.|Cameras capture images, then algorithms look for defects.
电脑最底层用哪两个数字表示资料？|Dua digit apakah yang mewakili data pada tahap paling asas komputer?|Which two digits represent data at a computer's lowest level?
0 和 1|0 dan 1|0 and 1
1 和 2|1 dan 2|1 and 2
5 和 10|5 dan 10|5 and 10
2 和 8|2 dan 8|2 and 8
这叫二进制，每一个 0 或 1 是一个位元（bit）。|Ini sistem perduaan. Setiap 0 atau 1 ialah satu bit.|This is binary. Each 0 or 1 is one bit.
一个字节（byte）通常有几个位元？|Berapa bit dalam satu bait (byte)?|How many bits are usually in one byte?
8 个|8|8
4 个|4|4
10 个|10|10
100 个|100|100
8 个位元可以表示 256 种不同的值。|8 bit boleh mewakili 256 nilai berbeza.|8 bits can represent 256 different values.
想让程式重复做同一件事，应该用什么？|Apakah yang digunakan untuk mengulang arahan dalam atur cara?|What do you use to make a program repeat something?
循环 loop|Gelung (loop)|A loop
注释 comment|Komen (comment)|A comment
常数 constant|Pemalar (constant)|A constant
标题 title|Tajuk (title)|A title
for 和 while 都是常见的循环写法。|for dan while ialah gelung yang biasa digunakan.|for and while are common kinds of loop.
C++ 里，哪个符号用来判断两个值是否相等？|Dalam C++, simbol manakah menguji sama ada dua nilai adalah sama?|In C++, which symbol tests whether two values are equal?
一个等号是赋值，两个等号才是比较。|Satu tanda = ialah umpukan, dua == ialah perbandingan.|One = assigns a value, two == compares.
数据库里，用来唯一识别每一笔记录的栏位叫什么？|Apakah medan yang mengenal pasti setiap rekod secara unik dalam pangkalan data?|In a database, which field uniquely identifies each record?
主键 primary key|Kunci primer (primary key)|Primary key
备注|Catatan|Remarks
标题|Tajuk|Title
颜色|Warna|Colour
例如学生证号码，每个人都不一样。|Contohnya nombor matrik pelajar, setiap orang berbeza.|For example a student ID, different for everyone.
AOI 是电子厂常见的检测技术，中间的 O 代表什么？|AOI ialah teknologi pemeriksaan elektronik. Apakah maksud O?|AOI is a common inspection technology in electronics. What does the O stand for?
Optical 光学|Optical (optik)|Optical
Orange 橙色|Orange (oren)|Orange
Online 在线|Online (dalam talian)|Online
Open 开放|Open (terbuka)|Open
AOI 是 Automated Optical Inspection，自动光学检测。|AOI ialah Automated Optical Inspection, pemeriksaan optik automatik.|AOI is Automated Optical Inspection.
WBL 工作本位学习的重点是什么？|Apakah tumpuan utama WBL?|What is the focus of WBL?
在真实工作环境中学习|Belajar dalam persekitaran kerja sebenar|Learning in a real workplace
只背课本|Menghafal buku teks sahaja|Only memorising textbooks
只看影片|Menonton video sahaja|Only watching videos
不用考核|Tiada penilaian|Having no assessment
WBL 是 Work-Based Learning，把课堂和职场连在一起。|WBL ialah Work-Based Learning, menghubungkan kelas dengan tempat kerja.|WBL is Work-Based Learning, linking class and workplace.
网页的内容结构主要用什么写？|Apakah yang digunakan untuk menulis struktur kandungan laman web?|What is used to write the structure of a web page?
HTML 管结构，CSS 管外观，JavaScript 管互动。|HTML untuk struktur, CSS untuk rupa, JavaScript untuk interaksi.|HTML handles structure, CSS the look, JavaScript the interaction.
二桥连接峇都交湾和岛上的哪里？|Jambatan Kedua menghubungkan Batu Kawan dengan tempat manakah di pulau?|The Second Bridge links Batu Kawan to which place on the island?
二桥 2014 年通车，全长 24 公里。|Jambatan Kedua dibuka pada 2014, panjangnya 24 km.|The Second Bridge opened in 2014 and is 24 km long.
找出并修正程式里的错误，叫做什么？|Apakah nama proses mencari dan membaiki ralat dalam atur cara?|What is finding and fixing errors in a program called?
除错 debug|Nyahpepijat (debug)|Debugging
下载 download|Muat turun (download)|Downloading
登出 logout|Log keluar (logout)|Logging out
备份 backup|Sandaran (backup)|Backing up
每个程式员每天都在做这件事。|Setiap pengatur cara melakukannya setiap hari.|Every programmer does it daily.
乔治市哪一年列入世界文化遗产？|Bilakah George Town disenaraikan sebagai Tapak Warisan Dunia?|When did George Town become a World Heritage Site?
2008 年|2008|2008
1957 年|1957|1957
1985 年|1985|1985
2020 年|2020|2020
同一年入选的还有马六甲。|Melaka disenaraikan pada tahun yang sama.|Melaka was listed in the same year.
听错消息投资失败，亏了一笔。|Tersalah dengar khabar angin, pelaburan rugi.|Bad tip, your investment lost money.
在夜市买到假名牌，钱白花了。|Terbeli barang tiruan di pasar malam.|Bought a fake at the night market.
帮朋友做担保，被拖累了。|Jadi penjamin kawan, akhirnya anda yang bayar.|Stood guarantor for a friend and had to pay.
抄近路转错弯，摩多陷进水沟。|Ambil jalan pintas, kenderaan masuk longkang.|Took a shortcut and drove into a drain.
赶工加盖出问题，拆掉一层。|Kerja tergesa-gesa bermasalah, satu tahap dirobohkan.|A rushed build went wrong. One level comes down.
爬山贪快扭伤脚，进医院。|Mendaki terlalu laju, kaki terseliuh, masuk hospital.|Rushed up the hill and sprained an ankle. Off to hospital.
失散多年的叔公留给你一笔钱。|Datuk saudara yang lama terpisah meninggalkan wang kepada anda.|A long-lost granduncle left you some money.
大伯公托梦，醒来就附身了。|Bermimpi Tua Pek Kong, bangun-bangun dia mengikut anda.|Tua Pek Kong came to you in a dream, and stayed.
财神半夜敲门。|Dewa Rezeki mengetuk pintu tengah malam.|The God of Wealth knocks at midnight.
后院的榴梿树突然结果。|Pokok durian di belakang rumah tiba-tiba berbuah.|The durian tree out back suddenly bears fruit.
老房子被选为文化遗产，免费翻新。|Rumah lama dipilih sebagai warisan, dibaik pulih percuma.|Your old house is listed as heritage and restored for free.
算命师说你有贵人，果然收到卡片。|Tukang tilik kata ada orang akan membantu, betul dapat kad.|The fortune teller promised a helper, and a card arrived.
大雨过后，水沟边捡到一叠点券。|Selepas hujan lebat, terjumpa mata di tepi longkang.|After the rain, you find points by the drain.
大凶|Sangat malang|Very unlucky
凶|Malang|Unlucky
小衰|Kurang bertuah|A bit unlucky
平平|Biasa|Neutral
小吉|Agak bertuah|A bit lucky
吉|Bertuah|Lucky
大吉|Sangat bertuah|Very lucky
运气|Tuah|Luck
运气：{0}|Tuah: {0}|Luck: {0}
好运|Nasib baik|Good luck
坏运|Nasib buruk|Bad luck
运气 +{0}|Tuah +{0}|Luck +{0}
运气 {0}|Tuah {0}|Luck {0}
运气：|Tuah:|Luck:
机会和命运都有好有坏，机会好事较多，命运比较难料。运气越高，越容易抽到好事。上香、好神明、答对小考会加运气，坏神明和地雷会减。倒霉过后运气会回升，每月也会慢慢回到平平。|Peluang dan Nasib ada yang baik dan buruk. Peluang lebih kerap baik, Nasib sukar diduga. Tuah tinggi memudahkan anda dapat yang baik. Berdoa, dewa baik dan jawapan betul menambah tuah, dewa malang dan periuk api mengurangkannya. Tuah pulih selepas malang, dan perlahan-lahan kembali biasa setiap bulan.|Chance and Fate both hold good and bad cards. Chance leans good, Fate is harder to call. Higher luck means better draws. Praying, good spirits and correct quiz answers raise luck, bad spirits and mines lower it. Luck recovers after misfortune and drifts back to neutral each month.
抽一张机会，好事较多，也有陷阱。|Ambil kad Peluang. Selalunya baik, tetapi ada juga perangkap.|Draw a Chance card. Mostly good, with some traps.
抽一张命运，好坏难料。|Ambil kad Nasib. Baik atau buruk, sukar diduga.|Draw a Fate card. It could go either way.
商业|Perniagaan|Shops
住宅|Kediaman|Homes
酒店|Hotel|Hotel
工厂|Kilang|Factory
公园|Taman|Park
过路费稳定，没有特别加成。|Sewa stabil, tiada bonus khas.|Steady rent with no special bonus.
加盖便宜，每月收一点租金。|Murah dinaik taraf, ada sedikit pendapatan bulanan.|Cheap to upgrade, with a small monthly income.
加盖较贵，过路费最高。|Mahal dinaik taraf, sewa paling tinggi.|Costly to upgrade, highest rent.
过路费低，每月生产收入高。|Sewa rendah, pendapatan pengeluaran bulanan tinggi.|Low rent, high monthly production income.
过路费低，但会拉高你在同区其他地段的过路费，每层一成。来玩的人运气会变好。|Sewa rendah, tetapi menaikkan sewa tanah anda yang lain di daerah sama, 10% setiap tahap. Pengunjung mendapat tuah.|Low rent, but it lifts rent on your other lots in the district, 10% per level. Visitors gain luck.
甘榜屋|Rumah kampung|Kampung house
排屋|Rumah teres|Terrace houses
半独立洋房|Rumah berkembar|Semi-detached homes
公寓|Pangsapuri|Apartments
豪华公寓|Kondominium mewah|Luxury condo
民宿|Inap desa|Homestay
精品旅店|Hotel butik|Boutique hotel
商务酒店|Hotel bisnes|Business hotel
度假村|Resort|Resort
五星酒店|Hotel lima bintang|Five-star hotel
小工坊|Bengkel kecil|Small workshop
厂房|Bangunan kilang|Factory hall
装配厂|Kilang pemasangan|Assembly plant
自动化工厂|Kilang automatik|Automated plant
智慧工厂|Kilang pintar|Smart factory
草坪|Padang rumput|Lawn
儿童乐园|Taman permainan|Playground
花园|Taman bunga|Garden
水上乐园|Taman air|Water park
主题公园|Taman tema|Theme park
{0}地段：|Tanah {0}:|{0} lot:
每月收入|Pendapatan bulanan|Monthly income
每层每月收入|Pendapatan bulanan setiap tahap|Monthly income per level
月初收入：住宅租金和工厂生产共 {0}。|Pendapatan awal bulan: kediaman dan kilang {0}.|Monthly income from homes and factories: {0}.
在自己的公园散步，得 15 点券。|Bersiar-siar di taman sendiri, dapat 15 mata.|A stroll in your own park, 15 points.
地段用途：|Jenis tanah:|Lot types:
商业过路费稳定；住宅加盖便宜，每月收租；酒店过路费最高；工厂每月生产赚钱；公园拉高同区其他地段的过路费，来玩的人运气会变好。|Perniagaan memberi sewa stabil. Kediaman murah dinaik taraf dan ada pendapatan bulanan. Hotel mengenakan sewa tertinggi. Kilang menjana pendapatan setiap bulan. Taman menaikkan sewa tanah lain di daerah sama dan memberi tuah kepada pengunjung.|Shops give steady rent. Homes are cheap to upgrade and pay monthly. Hotels charge the highest rent. Factories earn every month. Parks lift rent on your other lots in the district and give visitors luck.
美食站|Medan Selera|Food Court
美食图鉴|Album makanan|Food album
运气升一级|Tuah naik satu tahap|Luck goes up one level
下次多走 3 步|3 langkah tambahan pusingan depan|3 extra steps next roll
下次过路费减半|Sewa seterusnya separuh harga|Half off your next rent
得 25 点券|Dapat 25 mata|Get 25 points
赶走坏神明，并得 10 点券|Halau dewa malang, dan 10 mata|Drives off a bad spirit, plus 10 points
亚参叻沙|Asam laksa|Asam laksa
炒粿条|Char koay teow|Char koay teow
啰惹|Rojak buah|Fruit rojak
煎蕊|Cendol|Cendol
蚝煎|Telur tiram goreng|Oyster omelette
暹罗叻沙|Laksa Siam|Siam laksa
豆蔻汁|Jus buah pala|Nutmeg juice
山背榴梿|Durian Balik Pulau|Balik Pulau durian
福建虾面|Mi Hokkien udang|Hokkien prawn mee
亚参鱼|Asam pedas ikan|Asam fish
沙爹|Satay|Satay
武吉淡汶螃蟹|Ketam Bukit Tambun|Bukit Tambun crab
印度煎饼|Roti canai|Roti canai
咖椰烤面包配咖啡|Roti bakar kaya dan kopi|Kaya toast and coffee
鸭肉粿条汤|Koay teow th'ng itik|Duck koay teow soup
咖喱面|Mi kari|Curry mee
豆沙饼|Tau sar pneah|Tau sar pneah
椰浆饭|Nasi lemak|Nasi lemak
嘛嘛炒面|Mi goreng mamak|Mamak mee goreng
扁担饭|Nasi kandar|Nasi kandar
娘惹糕|Kuih Nyonya|Nyonya kuih
甘榜鱼熬汤，加亚参和姜花，酸辣开胃，最后淋一匙虾膏。|Kuah ikan kembung dengan asam dan bunga kantan, masam pedas, ditambah sesudu petis udang.|Mackerel broth with tamarind and torch ginger, sour and spicy, finished with a spoon of prawn paste.
大火快炒的粿条，有虾、血蚶、豆芽和蛋，讲究的是镬气。|Koay teow digoreng dengan api besar bersama udang, kerang, taugeh dan telur.|Flat noodles fried over fierce heat with prawns, cockles, bean sprouts and egg. It is all about the wok hei.
青芒果、黄梨、沙葛等水果拌上浓稠虾膏，再撒花生碎。|Mangga muda, nanas dan sengkuang digaul dengan petis udang pekat dan kacang tumbuk.|Green mango, pineapple and jicama tossed in thick prawn paste with crushed peanuts.
椰奶碎冰配班兰粉条、红豆和椰糖，热天的救星。|Santan dan ais dengan cendol pandan, kacang merah dan gula melaka. Penyelamat pada hari panas.|Coconut milk and ice with pandan jelly, red beans and palm sugar. A lifesaver on hot days.
鲜蚝加蛋和薯粉浆煎到边缘香脆，蘸辣椒酱吃。|Tiram segar digoreng dengan telur dan bancuhan tepung hingga garing, dicicah sos cili.|Fresh oysters fried with egg and starch batter until crisp at the edges, dipped in chilli sauce.
浮罗山背的名物，鱼汤里加椰浆和香草，比亚参叻沙更香浓。|Hidangan terkenal Balik Pulau, kuah ikan dengan santan dan herba, lebih lemak daripada asam laksa.|A Balik Pulau favourite. Fish broth with coconut milk and herbs, richer than asam laksa.
用山背豆蔻果肉做的饮料，酸甜清凉，是槟城才常见的味道。|Minuman daripada isi buah pala Balik Pulau, masam manis dan menyegarkan, memang khas Pulau Pinang.|A drink made from Balik Pulau nutmeg fruit, tangy and cooling, a taste mostly found in Penang.
树上熟、自然掉落的本地榴梿，苦中带甜。|Durian tempatan yang masak dan gugur sendiri, pahit-pahit manis.|Local durian, ripened on the tree until it drops. Bittersweet.
槟城人说的福建面是汤面，用虾壳慢熬出红亮汤头。|Di Pulau Pinang, mi Hokkien ialah mi sup dengan kuah merah daripada kulit udang yang direneh lama.|In Penang, Hokkien mee is a soup, its red broth slow-simmered from prawn shells.
南岸渔村的鲜鱼，用亚参酱汁煮，酸辣下饭。|Ikan segar dari kampung nelayan selatan, dimasak asam pedas, sedap dengan nasi.|Fresh fish from the southern villages cooked in tamarind sauce. Perfect with rice.
炭火烤的腌肉串，配花生酱、黄瓜和马来粽。|Daging perap dibakar atas arang, dihidang dengan kuah kacang, timun dan ketupat.|Marinated skewers grilled over charcoal, with peanut sauce, cucumber and rice cakes.
威南海鲜镇的招牌，辣椒、奶油或清蒸都好吃。|Hidangan utama pekan makanan laut di selatan, sedap dimasak cili, mentega atau kukus.|The star of the southern seafood town, good with chilli, butter or simply steamed.
面团甩薄再煎，外脆内软，撕开蘸咖喱。|Doh ditebar nipis dan digoreng, garing di luar, lembut di dalam, dicicah kari.|Dough flipped thin and griddled, crisp outside and soft inside. Tear and dip in curry.
炭火烤面包夹咖椰和牛油，再来一杯浓咖啡，老派早餐。|Roti bakar arang dengan kaya dan mentega bersama kopi pekat, sarapan gaya lama.|Charcoal toast with kaya and butter plus strong coffee, an old-school breakfast.
清甜汤头配滑粿条、鸭肉和鱼丸，大山脚人的早餐。|Sup jernih dengan koay teow licin, daging itik dan bebola ikan, sarapan orang Bukit Mertajam.|Clear sweet broth with silky noodles, duck and fish balls. Breakfast in Bukit Mertajam.
槟城的咖喱面汤头偏白，辣椒酱另外放，自己调辣度。|Kuah mi kari Pulau Pinang berwarna lebih putih, sambal diletak berasingan supaya boleh dilaras.|Penang curry mee has a pale broth. The chilli paste comes on the side, so you set the heat.
酥皮包绿豆馅，咸甜都有，是最多人带走的槟城手信。|Biskut rangup berinti kacang hijau, manis atau masin, ole-ole Pulau Pinang yang popular.|Flaky biscuits filled with mung bean, sweet or savoury. A favourite Penang souvenir.
椰浆煮的香饭，配参巴、江鱼仔、花生和蛋，香蕉叶包着吃。|Nasi santan wangi dengan sambal, ikan bilis, kacang dan telur, dibungkus daun pisang.|Fragrant coconut rice with sambal, anchovies, peanuts and egg, wrapped in banana leaf.
印度穆斯林摊子的炒面，甜辣带酱香，挤一点酸柑更好吃。|Mi goreng gerai mamak, manis pedas, lebih sedap dengan perahan limau.|Fried noodles from the mamak stall, sweet and spicy, better with a squeeze of lime.
从前小贩用扁担挑着卖而得名，白饭淋上好几种咖喱汁。|Namanya daripada kayu kandar yang dipikul penjaja dahulu. Nasi disiram pelbagai jenis kuah kari.|Named after the shoulder pole hawkers once used. Rice flooded with several curry gravies.
椰香糯米和班兰做的彩色糕点，九层糕要一层一层撕着吃。|Kuih berwarna-warni daripada santan, pulut dan pandan. Kuih lapis dimakan selapis demi selapis.|Colourful cakes of coconut, glutinous rice and pandan. Peel kuih lapis one layer at a time.
品尝当地招牌菜，每道有不同好处。|Cuba hidangan tempatan, setiap satu ada kelebihan.|Try local dishes, each with its own perk.
美食站，想吃什么？|Medan Selera, nak makan apa?|Food court, what would you like?
想吃什么？|Nak makan apa?|What would you like?
每次选一道，第一次吃到的菜再得 10 点券。|Pilih satu hidangan. Hidangan baharu dapat 10 mata lagi.|Pick one dish. New ones earn 10 extra points.
新|Baharu|New
不饿|Tak lapar|Not hungry
好吃！|Sedap!|Delicious!
第一次吃，再得 10 点券。|Kali pertama cuba, 10 mata lagi.|First taste, 10 more points.
吃了{0}，{1}。|Makan {0}. {1}.|Had {0}. {1}.
吃饱有力气，多走 3 步！|Kenyang dan bertenaga, 3 langkah lagi!|Well fed, 3 extra steps!
吃饱好讲价，过路费减半。|Perut kenyang, pandai tawar. Sewa separuh harga.|Good food, good bargaining. Half rent.
已尝过 {0}/{1}。到美食站品尝，每道菜有不同好处。|{0}/{1} telah dicuba. Singgah di Medan Selera untuk mencuba.|{0}/{1} tasted. Visit a Food Court to try more.
已尝过|Dah cuba|Tasted
回菜单|Ke senarai|Back to list
美食：|Makanan:|Food:
地图上有七个美食站，每区菜色不同。吃了可能加运气、多走几步、过路费减半、得点券或赶走坏神明。吃过的菜收在美食图鉴里。|Ada tujuh Medan Selera di peta dengan menu berbeza. Makanan boleh menambah tuah, langkah atau mata, memotong sewa, atau menghalau dewa malang. Semuanya direkod dalam album makanan.|Seven food courts dot the map, each with its own menu. Dishes can raise luck, add steps or points, halve rent or drive off bad spirits. Everything you taste goes into the food album.
国际芯片大厂到峇都交湾设厂，科技股和威南地价大涨。|Syarikat cip antarabangsa buka kilang di Batu Kawan, saham teknologi dan tanah SP Selatan naik.|A global chipmaker opens in Batu Kawan. Tech stocks and south mainland land jump.
全球油价上涨，百物涨价。|Harga minyak dunia naik, semua barang jadi mahal.|Global oil prices rise and everything costs more.
面粉和食油涨价，小贩统统加价。|Tepung dan minyak masak naik harga, semua gerai naikkan harga.|Flour and cooking oil go up, so do hawker prices.
政府推出平价百货，物价回落。|Kerajaan lancar jualan murah, harga barang turun.|The government launches discount sales, prices ease.
新轻快铁路线公布，东南岛地价大涨。|Laluan LRT baharu diumumkan, tanah tenggara pulau melonjak.|A new LRT line is announced, southeast island land jumps.
威北稻田旁要盖新镇，地价上涨。|Bandar baharu dirancang di SP Utara, harga tanah naik.|A new town is planned in the north mainland, land rises.
浮罗山背民宿爆红，地价上涨。|Inap desa Balik Pulau tular, harga tanah naik.|Balik Pulau homestays go viral, land rises.
乔治市老屋变成抢手货。|Rumah lama George Town jadi rebutan.|Old George Town houses are in hot demand.
海滩被水母占领，北海滩地价回落。|Obor-obor memenuhi pantai, harga tanah Pantai Utara turun.|Jellyfish take over the beach, North Coast land dips.
山坡限制发展，山区地价回落。|Pembangunan lereng bukit dihadkan, harga tanah bukit turun.|Hillside building limits, hill land dips.
经过领薪水，还能选一块自己的地付费加盖。|Lalu di sini untuk gaji, dan bayar untuk menaik taraf satu tanah anda.|Pass here for your salary, and pay to upgrade one of your lots.
缴过桥费，会随物价调整。|Bayar tol. Kadarnya ikut harga barang.|Pay the toll. It follows consumer prices.
，月底开奖。一张 {0}。|, cabutan hujung bulan. {0} setiap nombor.|, drawn at month end. {0} each.
经过光大，领薪水 {0}。|Lalu KOMTAR, terima gaji {0}.|Passed KOMTAR, collected {0} salary.
缴过桥费 {0}。|Bayar tol {0}.|Pay a {0} toll.
地价比开局 {0}|Harga tanah sejak mula {0}|Land price since start {0}
本月物价 {0}。地价涨最多：{1} {2}，最弱：{3} {4}。|Harga barang bulan ini {0}. Tanah paling naik: {1} {2}, paling lemah: {3} {4}.|Prices this month {0}. Strongest land: {1} {2}, weakest: {3} {4}.
物价行情|Harga semasa|Price watch
每月初调整一次。涨跌都是和开局比较。|Dilaras setiap awal bulan. Perubahan dikira sejak permulaan.|Adjusted at the start of each month. Changes are since the game began.
物价指数|Indeks harga barang|Consumer prices
食物、过桥费、薪水、加盖费|Makanan, tol, gaji, kos naik taraf|Food, tolls, salary, upgrade costs
各区地价|Harga tanah mengikut daerah|Land by district
盖的楼越多，那一区涨得越快。|Lebih banyak bangunan, lebih cepat harga daerah itu naik.|The more that is built, the faster a district rises.
日常价钱|Harga harian|Everyday prices
过桥费|Tol jambatan|Bridge toll
光大薪水|Gaji KOMTAR|KOMTAR salary
物价 {0}|Harga {0}|Prices {0}
物价：|Harga:|Prices:
每月初，东西、过桥费、薪水和地价都会调整。各区涨幅不同，盖的楼越多涨得越快，新闻也会影响。早买地、买对区，资产就会升值。左上角可以看行情。|Setiap awal bulan, harga barang, tol, gaji dan tanah dilaras. Setiap daerah berbeza, lebih banyak bangunan lebih cepat naik, dan berita turut memberi kesan. Beli awal di daerah yang betul untuk untung. Lihat harga di kiri atas.|At the start of each month, goods, tolls, salary and land are repriced. Districts differ, rising faster the more is built, and news matters too. Buy early in the right district and your assets grow. Check prices at the top left.
开局 {0}|asal {0}|was {0}
元旦|Tahun Baharu|New Year's Day
全岛放烟花迎接新年。|Bunga api menyambut tahun baharu.|Fireworks welcome the new year across the island.
每人得 20 点券|Semua dapat 20 mata|Everyone gets 20 points
大宝森节|Thaipusam|Thaipusam
信徒抬着卡瓦迪，走上瀑布区的山顶神庙，沿路有人派水派食物。|Penganut memikul kavadi ke kuil di atas bukit Waterfall, dengan minuman dan makanan percuma di sepanjang jalan.|Devotees carry kavadi up to the hilltop Waterfall temple, with free drinks and food along the way.
每人运气升一级|Tuah semua orang naik satu tahap|Everyone's luck goes up one level
农历新年|Tahun Baru Cina|Chinese New Year
舞狮、贺年糕点和团圆饭，极乐寺整夜亮灯。|Tarian singa, kuih raya dan makan besar. Kek Lok Si bercahaya sepanjang malam.|Lion dances, festive cookies and reunion dinners. Kek Lok Si glows all night.
每人收到红包 RM888|Semua dapat ang pau RM888|Everyone gets a RM888 ang pow
天公诞|Hari Jadi Maharaja Jed|Jade Emperor's Birthday
福建人的大日子。姓周桥摆出长长的供桌，午夜一起拜天公。|Hari besar masyarakat Hokkien. Jeti Chew dipenuhi meja persembahan menjelang tengah malam.|A big night for the Hokkien community. Long offering tables line Chew Jetty at midnight.
元宵节|Chap Goh Meh|Chap Goh Meh
单身男女到关仔角海边抛柑，祈求好姻缘。|Orang bujang membaling limau ke laut di Padang Kota Lama untuk mencari jodoh.|Singles toss oranges into the sea at the Esplanade, wishing for a good match.
开斋节|Hari Raya Aidilfitri|Hari Raya Aidilfitri
斋戒月结束，家家户户开放门户，请大家吃马来粽和仁当。|Selepas Ramadan, rumah terbuka menjamu ketupat dan rendang.|Ramadan ends and homes open their doors with ketupat and rendang.
每人得一张卡片|Semua dapat satu kad|Everyone gets a card
哈芝节|Hari Raya Aidiladha|Hari Raya Haji
清真寺举行祈祷和宰牲仪式，把肉分给有需要的人。|Solat dan ibadah korban di masjid, daging diagihkan kepada yang memerlukan.|Prayers and sacrifice at the mosques, with meat shared among those in need.
每人得 RM300|Semua dapat RM300|Everyone gets RM300
卫塞节|Hari Wesak|Wesak Day
纪念佛陀诞生、成道和涅槃，晚上有花车游行。|Memperingati kelahiran, pencerahan dan kemangkatan Buddha, dengan perarakan kereta berhias.|Marks the Buddha's birth, enlightenment and passing, with a float procession at night.
所有坏神明离开|Semua dewa malang pergi|All bad spirits leave
端午节|Pesta Duanwu|Dragon Boat Festival
家家户户包粽子，娘惹粽加了蓝花，特别香。|Semua keluarga membuat bak chang. Versi Nyonya diwarnakan dengan bunga telang.|Families wrap rice dumplings. The Nyonya version is tinted with blue pea flower.
吃饱粽子，每人下次多走 3 步|Kenyang, semua dapat 3 langkah tambahan|Well fed, everyone gets 3 extra steps
榴梿季|Musim durian|Durian season
山背榴梿开始掉落，路边摊摆满猫山王和红虾。|Durian Balik Pulau mula gugur, gerai tepi jalan penuh dengan Musang King dan Ang Heh.|Balik Pulau durians start to drop, and stalls fill with Musang King and Ang Heh.
榴梿国际股价大涨|Saham Durian Antarabangsa naik|Durian International shares jump
乔治市入遗日|Hari Warisan George Town|George Town Heritage Day
2008 年 7 月 7 日，乔治市列入世界文化遗产，老街有表演和导览。|George Town disenaraikan sebagai Tapak Warisan Dunia pada 7 Julai 2008. Ada persembahan dan lawatan.|George Town joined the World Heritage List on 7 July 2008. Expect shows and guided walks.
乔治市地主每块地得 RM400|Pemilik tanah George Town dapat RM400 setiap lot|George Town owners get RM400 per lot
中元节|Pesta Hantu Lapar|Hungry Ghost Festival
大山脚的大士爷很有名，街上搭棚做戏，请好兄弟看。|Patung Tai Su Yeah di Bukit Mertajam terkenal, dengan pentas opera di tepi jalan.|Bukit Mertajam is known for its giant Tai Su Yeah figure, with street opera for the wandering spirits.
路上的神明都变成坏神明|Semua dewa di jalan jadi dewa malang|Every spirit on the road turns bad
国庆日|Hari Kebangsaan|National Day
纪念 1957 年马来亚独立，大家高喊 Merdeka。|Memperingati kemerdekaan Malaya pada 1957. Merdeka!|Marks Malaya's independence in 1957, with cries of Merdeka.
每人得 RM500|Semua dapat RM500|Everyone gets RM500
中秋节|Pesta Tanglung|Mid-Autumn Festival
小朋友提灯笼，大人吃月饼赏月。|Kanak-kanak membawa tanglung, orang dewasa menikmati kuih bulan.|Children carry lanterns while the grown-ups enjoy mooncakes under the moon.
每人得 30 点券|Semua dapat 30 mata|Everyone gets 30 points
马来西亚日|Hari Malaysia|Malaysia Day
纪念 1963 年马来西亚成立。|Memperingati penubuhan Malaysia pada 1963.|Marks the formation of Malaysia in 1963.
每人得 16 点券|Semua dapat 16 mata|Everyone gets 16 points
九皇爷诞|Pesta Dewa Sembilan Maharaja|Nine Emperor Gods Festival
连续九天吃素，北海斗母宫香火鼎盛，街上插满黄旗。|Sembilan hari makan sayur. Tokong Tow Boo Kong di Butterworth penuh, jalan dihiasi bendera kuning.|Nine days of vegetarian food. Tow Boo Kong in Butterworth is packed and yellow flags line the streets.
屠妖节|Deepavali|Deepavali
点起油灯，门口画上彩色米粉图案，小印度特别热闹。|Pelita dinyalakan dan kolam berwarna dihias di pintu rumah. Little India sangat meriah.|Oil lamps are lit and colourful kolam decorate the doorsteps. Little India is at its liveliest.
大桥马拉松|Maraton Jambatan|Penang Bridge Marathon
凌晨封桥开跑，在海峡中央看日出。|Jambatan ditutup awal pagi untuk larian, matahari terbit di tengah selat.|The bridge closes before dawn for the race, with sunrise over the strait.
热身完毕，每人下次多走 3 步|Sudah panas badan, semua dapat 3 langkah tambahan|All warmed up, everyone gets 3 extra steps
圣诞节|Krismas|Christmas
商场挂满灯饰，教堂唱圣诗，朋友互相串门。|Pusat beli-belah berhias lampu, nyanyian di gereja dan rumah terbuka.|Malls sparkle, churches ring with carols and friends visit one another.
每人得 40 点券|Semua dapat 40 mata|Everyone gets 40 points
晴天|Cerah|Sunny
多云|Mendung|Cloudy
下雨|Hujan|Rain
雷雨|Ribut petir|Thunderstorm
烟霾|Jerebu|Haze
酷热|Panas terik|Heatwave
游客多，酒店和公园过路费较高。|Ramai pelancong, sewa hotel dan taman lebih tinggi.|Plenty of visitors. Hotels and parks charge more.
天气平稳，没有影响。|Cuaca tenang, tiada kesan.|Calm weather, no effect.
路滑，少走 1 步，公园人少。|Jalan licin, kurang 1 langkah, taman lengang.|Slippery roads, 1 step fewer, and parks are quiet.
少走 2 步，公园和酒店生意差。|Kurang 2 langkah, taman dan hotel lengang.|2 steps fewer. Parks and hotels suffer.
空气差，公园和酒店没什么人。|Udara tercemar, taman dan hotel lengang.|Poor air. Parks and hotels are nearly empty.
大家躲进商店吹冷气，商业地段过路费较高。|Semua orang cari penghawa dingin di kedai, sewa perniagaan naik.|Everyone hides in air-conditioned shops, so shop rent rises.
水灾|Banjir|Flood
山体滑坡|Tanah runtuh|Landslide
强风暴|Ribut kuat|Severe storm
火灾|Kebakaran|Fire
地震余波|Gegaran gempa|Earth tremor
骨痛热症|Demam denggi|Dengue fever
低洼地区淹水，停业 2 回合，部分房屋受损。|Kawasan rendah ditenggelami air, tutup 2 pusingan, sebahagian bangunan rosak.|Low-lying areas are under water. Closed for 2 rounds, with some buildings damaged.
山路被泥石堵住，附近房屋受损。|Jalan bukit ditutup lumpur, bangunan berdekatan rosak.|Mud and rock block the hill road and damage nearby buildings.
狂风吹倒大树，掀掉屋顶。|Angin kencang menumbangkan pokok dan menerbangkan bumbung.|Fierce winds topple trees and tear off roofs.
一场大火烧掉两层楼。|Kebakaran memusnahkan dua tahap bangunan.|A blaze destroys two levels of a building.
邻国地震传来摇晃，楼有裂缝，股市下跌。|Gempa di negara jiran terasa di sini, bangunan retak dan saham jatuh.|A quake in a neighbouring country is felt here. Buildings crack and stocks fall.
蚊子肆虐，有人病倒要住院 1 回合。|Nyamuk merebak, seorang pemain masuk hospital 1 pusingan.|Mosquitoes spread and one player spends a round in hospital.
，剩 {0} 回合|, {0} pusingan lagi|, {0} rounds left
{0}还有 {1} 回合|{0} dalam {1} pusingan|{0} in {1} rounds
今天是{0}|Hari ini {0}|Today is {0}
气象局警报：{0}下回合可能有{1}。|Amaran cuaca: {1} mungkin melanda {0} pusingan depan.|Weather warning: {1} possible in {0} next round.
警报解除，{0}平安无事。|Amaran ditamatkan, {0} selamat.|Warning lifted, {0} is safe.
{0}：{1}|{0}: {1}|{0}: {1}
{0}（{1}）|{0} ({1})|{0} ({1})
受损：{0}|Rosak: {0}|Damaged: {0}
没有房屋受损。|Tiada bangunan rosak.|No buildings were damaged.
保险赔偿 {0}。|Pampasan insurans {0}.|Insurance pays {0}.
你没有买保险，要自己承担。|Anda tiada insurans, kena tanggung sendiri.|You have no insurance, so the loss is yours.
{0}淹水停业，不用付过路费。|{0} ditutup kerana banjir, tak perlu bayar sewa.|{0} is closed by the flood, no rent to pay.
{0}，少走 {1} 步。|{0}, kurang {1} langkah.|{0}, {1} steps fewer.
现在|Sekarang|Now
下回合|Pusingan depan|Next round
日历与天气|Kalendar dan cuaca|Calendar and weather
天灾警报|Amaran bencana|Disaster warning
{0}可能有{1}|{1} mungkin melanda {0}|{1} possible in {0}
天灾保险|Insurans bencana|Disaster insurance
房屋被天灾损坏时，赔偿加盖费的 1.2 倍。|Bayar pampasan 1.2 kali kos naik taraf jika bangunan rosak akibat bencana.|Pays 1.2 times the upgrade cost when a disaster damages your buildings.
还有 {0} 回合有效|Sah untuk {0} pusingan lagi|Valid for {0} more rounds
买 12 回合 {0}|Beli 12 pusingan {0}|Buy 12 rounds {0}
接下来的节日|Perayaan akan datang|Coming festivals
上个月|Bulan lepas|Previous
下个月|Bulan depan|Next
太好了！|Bagus!|Lovely!
过节快乐：{0}|Selamat menyambut {0}|Celebrating {0}
日期和天气：|Tarikh dan cuaca:|Dates and weather:
每回合是 5 天，节日照日历发生。天气会影响步数和过路费，九月十月雨水最多。点左上角的日期可以看日历、下回合天气和天灾警报。|Setiap pusingan ialah 5 hari dan perayaan ikut kalendar. Cuaca memberi kesan kepada langkah dan sewa, paling banyak hujan pada September dan Oktober. Ketik tarikh di kiri atas untuk kalendar, ramalan dan amaran.|Each round is 5 days and festivals follow the calendar. Weather affects steps and rent, with the most rain in September and October. Tap the date at the top left for the calendar, forecast and warnings.
天灾：|Bencana:|Disasters:
水灾、滑坡和风暴会先有警报，火灾和地震没有。可以在日历里买保险，警报期间保费较贵。|Banjir, tanah runtuh dan ribut ada amaran awal, kebakaran dan gempa tiada. Beli insurans dalam kalendar, harganya lebih mahal semasa amaran.|Floods, landslides and storms come with a warning, fires and tremors do not. Buy insurance from the calendar. It costs more during a warning.
剩 {0} 回合|{0} pusingan lagi|{0} rounds left
{0} 回合后|{0} pusingan lagi|in {0} rounds
{0} {1}：{2}|{0} {1}: {2}|{0} {1}: {2}
看特写|Lihat dekat|Close-up
拖动旋转，双指缩放|Seret untuk pusing, cubit untuk zum|Drag to turn, pinch to zoom
看到乔治市的天际线，拍了好多照片，得 20 点券。|Ambil banyak gambar pemandangan George Town, dapat 20 mata.|Snapped the George Town skyline, 20 points.
海豚跟着船游，运气升一级！|Ikan lumba-lumba mengiringi feri, tuah naik!|Dolphins swim alongside, luck goes up!
船上遇到老朋友，请你喝咖啡，下次多走 3 步。|Terjumpa kawan lama yang belanja kopi, 3 langkah lagi pusingan depan.|An old friend on board buys you coffee, 3 extra steps next roll.
风平浪静，睡了个好觉。|Laut tenang, sempat tidur lena.|Calm seas and a good nap.
帮游客指路，得到一张卡片。|Bantu pelancong, dapat satu kad.|Helped a tourist and got a card.
雷雨太大，渡轮停航。|Ribut petir, feri dihentikan.|Thunderstorm, no ferries running.
{0}，要搭渡轮吗？|{0}, naik feri?|{0}, take the ferry?
上船后这回合就不再走了，到岸直接处理那一格。船上常有小惊喜。|Pergerakan tamat apabila naik feri, dan petak di seberang terus dikira. Selalu ada kejutan kecil di atas feri.|Boarding ends your move and you land on the tile across the water. Small surprises often happen on board.
渡轮到北海|Feri ke Butterworth|Ferry to Butterworth
过海约一首歌的时间|Perjalanan singkat merentas selat|A short trip across the strait
渡轮加火车到大山脚|Feri dan kereta api ke Bukit Mertajam|Ferry and train to Bukit Mertajam
在北海中环转火车|Tukar kereta api di Penang Sentral|Change to the train at Penang Sentral
渡轮到槟岛码头|Feri ke Pengkalan Weld|Ferry to Weld Quay
直达乔治市|Terus ke George Town|Straight to George Town
不搭，继续走|Tidak, teruskan perjalanan|No, keep going
搭渡轮去！|Naik feri!|Taking the ferry!
到北海中环转火车…|Tukar kereta api di Penang Sentral…|Changing trains at Penang Sentral…
渡轮：|Feri:|Ferry:
经过槟岛码头或北海时可以买票上船，过海到对岸，或转火车去大山脚。雷雨会停航。|Beli tiket semasa lalu Pengkalan Weld atau Butterworth untuk menyeberang, atau sambung kereta api ke Bukit Mertajam. Feri berhenti ketika ribut petir.|Buy a ticket as you pass Weld Quay or Butterworth to cross over, or connect by train to Bukit Mertajam. Ferries stop in thunderstorms.
大山脚火车站|Stesen KTM Bukit Mertajam|Bukit Mertajam Station
窗外是绿油油的稻田，拍了好多照片，得 20 点券。|Sawah menghijau di luar tingkap, banyak gambar diambil, dapat 20 mata.|Green paddy fields outside the window, lots of photos, 20 points.
邻座阿姨请你吃咸煎饼，运气升一级！|Mak cik sebelah belanja ham chim peng, tuah naik!|The auntie beside you shares her ham chim peng, luck goes up!
火车准时到站，心情好，下次多走 3 步。|Kereta api tiba tepat masa, 3 langkah lagi pusingan depan.|Right on time! 3 extra steps next roll.
冷气太强，打了个喷嚏，运气降一级。|Penyaman udara terlalu sejuk, bersin, tuah turun.|The air-con is freezing. Achoo! Luck goes down.
捡到乘客的钱包，交给站长，得到一张卡片。|Terjumpa dompet dan serahkan kepada ketua stesen, dapat satu kad.|Handed a lost wallet to the station master and got a card.
{0}，要搭火车吗？|{0}, naik kereta api?|{0}, take the train?
这是你的车站，免费搭！|Ini stesen anda, naik percuma!|This is your station, ride for free!
上车后这回合就不再走了，到站直接处理那一格。|Pergerakan tamat apabila naik, dan petak di destinasi terus dikira.|Boarding ends your move and you land on the tile at your stop.
水灾，火车不停|Banjir, kereta api tidak berhenti|Flooded, no stop
免费|Percuma|Free
停驶|Tiada|Closed
搭火车去{0}！|Naik kereta api ke {0}!|Taking the train to {0}!
火车：|Kereta api:|Train:
经过大山脚火车站，或停在其他有火车站的格子时，可以搭火车，最远到怡保和亚罗士打。买下车站就能免费搭，还能收别人的车费。|Semasa lalu Stesen Bukit Mertajam, atau berhenti di petak lain yang ada stesen, anda boleh naik kereta api sejauh Ipoh dan Alor Setar. Jika stesen itu milik anda, naik percuma dan kutip tambang pemain lain.|Pass Bukit Mertajam Station, or stop on any other tile with a station, to ride as far as Ipoh and Alor Setar. Own the station to ride free and collect fares from others.
东京|Tokyo|Tokyo
首尔|Seoul|Seoul
台北|Taipei|Taipei
香港|Hong Kong|Hong Kong
上海|Shanghai|Shanghai
曼谷|Bangkok|Bangkok
新加坡|Singapura|Singapore
雅加达|Jakarta|Jakarta
胡志明市|Bandar Ho Chi Minh|Ho Chi Minh City
金奈|Chennai|Chennai
迪拜|Dubai|Dubai
伊斯坦布尔|Istanbul|Istanbul
伦敦|London|London
巴黎|Paris|Paris
柏林|Berlin|Berlin
开罗|Kaherah|Cairo
内罗毕|Nairobi|Nairobi
悉尼|Sydney|Sydney
纽约|New York|New York
圣保罗|São Paulo|São Paulo
想看老街和壁画|mahu melihat jalan lama dan mural|want to see old streets and murals
想踏浪晒太阳|mahu ke pantai|want sun and waves
想上山吹凉风|mahu menikmati udara bukit|want cool hill air
想到果园吃榴梿|mahu makan durian di dusun|want durian straight from the orchard
想逛商场买手信|mahu membeli-belah dan cenderamata|want to shop for souvenirs
想看红树林和萤火虫|mahu melihat paya bakau dan kelip-kelip|want to see mangroves and fireflies
想拜访老教堂和老庙|mahu melawat gereja dan tokong lama|want to visit old churches and temples
想看稻田风光|mahu melihat sawah padi|want to see the paddy fields
世界旅客|Pelawat dunia|World visitors
雷雨，航班延误。|Ribut petir, penerbangan lewat.|Thunderstorm, flights delayed.
{0}的旅客到槟城了！他们{1}。|Pelawat dari {0} tiba di Pulau Pinang! Mereka {1}.|Visitors from {0} have landed in Penang! They {1}.
第一次遇见，得 15 点券。世界旅客 {0}/{1}|Pertama kali bertemu, dapat 15 mata. Pelawat dunia {0}/{1}|First meeting, 15 points. World visitors {0}/{1}
欢迎光临！|Selamat datang!|Welcome!
带他们去哪一区？|Bawa mereka ke zon mana?|Where will you take them?
旅客会玩 3 回合，那一区的过路费上涨。对手的地也会涨，选对自己有利的。|Mereka tinggal 3 pusingan dan sewa di zon itu naik, termasuk tanah lawan. Pilih yang menguntungkan anda.|They stay 3 rounds and rents rise in that district, rivals' land included. Pick what suits you.
你有 {0} 块，对手有 {1} 块|Anda {0}, lawan {1}|You own {0}, rivals {1}
最想去 +100%|Pilihan utama +100%|Top wish +100%
{0}的旅客去{1}玩，那里过路费涨 {2}%，我得小费 {3}。|Pelawat dari {0} ke {1}, sewa di sana naik {2}%. Saya dapat tip {3}.|Visitors from {0} head to {1}, rents there rise {2}%. I got a {3} tip.
机场收到降落费 {0}。|Lapangan terbang menerima bayaran pendaratan {0}.|The airport collects a {0} landing fee.
世界旅客回家了，过路费恢复正常。|Pelawat dunia sudah pulang, sewa kembali biasa.|The visitors have gone home, rents are back to normal.
{0}的航班抵达槟城！旅客{1}，{2}过路费涨 100%。|Penerbangan dari {0} tiba! Pelawat {1}, sewa {2} naik 100%.|A flight from {0} has landed! Visitors {1}, {2} rents up 100%.
停在槟城机场就能迎接他们。已遇见 {0}/{1}，全部遇见再得 100 点券。|Berhenti di Lapangan Terbang untuk menyambut mereka. Sudah bertemu {0}/{1}, jumpa semua untuk 100 mata lagi.|Stop at Penang Airport to greet them. Met {0}/{1}, meet them all for 100 more points.
还没遇见|Belum bertemu|Not met yet
{0}的旅客在这一区玩，过路费涨 {1}%，还有 {2} 回合。|Pelawat dari {0} di zon ini, sewa naik {1}%, {2} pusingan lagi.|Visitors from {0} are here, rents up {1}%, {2} rounds left.
世界旅客：|Pelawat dunia:|World visitors:
停在槟城机场，会有世界各地的旅客到访。你决定带他们去哪一区，那里的过路费会涨 3 回合。机场主人每班飞机都能收降落费，雷雨时航班延误。|Berhenti di Lapangan Terbang untuk menyambut pelawat dari seluruh dunia. Pilih zon untuk mereka dan sewa di situ naik selama 3 pusingan. Pemilik lapangan terbang menerima bayaran bagi setiap pendaratan. Ribut petir melewatkan penerbangan.|Stop at Penang Airport to greet visitors from around the world. You choose their district and rents there rise for 3 rounds. The airport's owner earns a fee for every landing. Thunderstorms delay flights.
地产大王|Raja Hartanah|Property King
地产最多，眼光独到！|Paling banyak hartanah, pandai memilih!|The most property, with a sharp eye!
建筑高手|Jaguh Pembinaan|Master Builder
楼盖得最高，槟城因你更漂亮！|Paling banyak membina, Pulau Pinang makin cantik!|You built the most, and Penang looks better for it!
股市高手|Jaguh Saham|Stock Star
股票赚得最多，出手又快又准！|Saham paling bernilai, pantas dan tepat!|The biggest share portfolio, quick and sharp!
点券达人|Juara Mata|Points Champion
点券最多，四处都有好收获！|Paling banyak mata, untung di mana-mana!|The most points, a win at every stop!
理财高手|Pakar Kewangan|Money Manager
存款最多，稳稳当当！|Simpanan paling banyak, mantap!|The biggest savings, steady and safe!
进步之星|Bintang Harapan|Rising Star
每一步都算数，继续加油！|Setiap langkah bermakna, teruskan!|Every step counts, keep going!
第 {0} 名|No. {0}|No. {0}
大红包|Ang pau besar|Big ang pow
一笔现金直接进口袋。|Wang tunai terus ke poket.|Cash straight into your pocket.
点券大礼|Hadiah mata|Points bonus
80 点券，去卡片行尽情换。|80 mata untuk ditukar di Kedai Kad.|80 points to spend at the Card Shop.
神奇卡包|Pek kad ajaib|Magic card pack
三张随机卡片。|Tiga kad rawak.|Three random cards.
幸运星|Bintang tuah|Lucky star
运气升到最高，大吉大利！|Tuah naik ke tahap tertinggi!|Your luck jumps to the very top!
国产车钥匙|Kunci kereta nasional|Car keys
全新国产车，马上能掷三粒骰子。|Kereta baharu, terus boleh baling tiga dadu.|A brand new car, so you can roll three dice.
建筑队|Pasukan pembinaan|Building crew
自己的一块地免费加盖一层。|Satu tingkat percuma di tanah anda.|One free level on a lot you own.
神秘地契|Geran tanah misteri|Mystery land title
一块没有主人的地，免费送给你！|Sebidang tanah tanpa pemilik, percuma untuk anda!|An unowned lot, yours for free!
{0}是我的了！|{0} milik saya!|{0} is mine!
本月之星加送一份！|Satu lagi untuk Bintang Bulan Ini!|One more for the Star of the Month!
{0}的神秘礼物|Hadiah misteri {0}|{0}'s mystery gift
神秘礼物|Hadiah misteri|Mystery gift
三个盒子，选一个打开。|Pilih satu daripada tiga kotak.|Three boxes. Pick one to open.
收下|Terima|Take it
打开神秘礼物，得到{0}！|Buka hadiah misteri dan dapat {0}!|Opened a mystery gift: {0}!
上个月资产总结|Ringkasan aset bulan lepas|Last month's assets
看看谁是本月之星|Siapa Bintang Bulan Ini?|Who is Star of the Month?
本月之星：{0}|Bintang Bulan Ini: {0}|Star of the Month: {0}
{0}这个月资产成长最快，现在有 {1}。|{0} Aset paling pantas berkembang, kini {1}.|{0} Fastest growing assets, now {1}.
这个月资产成长最快，现在有 {0}。| Aset paling pantas berkembang, kini {0}.| Fastest growing assets, now {0}.
掌声鼓励！|Tepukan gemuruh!|A round of applause!
看资产总结|Lihat ringkasan aset|See the summary
最后资产总结|Ringkasan aset akhir|Final asset summary
总资产 {0}，{1}|Jumlah aset {0}. {1}|Total assets {0}. {1}
资产总结：|Ringkasan aset:|Asset summary:
每个月初公布大家的资产。每人都能打开一份神秘礼物，资产成长最快的是本月之星，有特写表扬，礼物加倍。|Aset semua pemain diumumkan setiap awal bulan. Setiap pemain membuka hadiah misteri. Pemain yang asetnya paling pantas berkembang menjadi Bintang Bulan Ini, diraikan dan mendapat dua hadiah.|Everyone's assets are announced at the start of each month. Every player opens a mystery gift. The fastest grower becomes Star of the Month, with a close-up cheer and a second gift.
脚车|Basikal|Bicycle
1 粒骰子。边走边逛，每回合得 5 点券。|1 dadu. Bersiar-siar, 5 mata setiap pusingan.|1 die. Stroll along for 5 points a turn.
最多 2 粒骰子。会钻车缝，塞车只停 1 回合。|Sehingga 2 dadu. Mencelah trafik, sesak hanya 1 pusingan.|Up to 2 dice. Slips through traffic, so a jam costs 1 turn only.
最多 3 粒骰子。下雨不减步数，不过会塞车。|Sehingga 3 dadu. Hujan tidak mengurangkan langkah, tetapi boleh tersangkut trafik.|Up to 3 dice. Rain never slows it, but it can get stuck in a jam.
1 粒骰子，掷完可以多踩 0 到 3 步。不怕塞车，每回合得 5 点券。|1 dadu, kemudian tambah 0 hingga 3 langkah. Bebas sesak, 5 mata setiap pusingan.|1 die, then pedal 0 to 3 extra steps. Never jammed, 5 points a turn.
Grab 车|Kereta Grab|Grab car
前方 10 格内，想停哪里就停哪里。下雨会加价。|Berhenti di mana-mana dalam 10 petak di hadapan. Harga naik ketika hujan.|Stop anywhere within 10 tiles ahead. Prices surge in the rain.
共乘小巴，同一区内随你选，最便宜。有时要先送别的乘客。|Van kongsi, pilih mana-mana dalam zon yang sama, paling murah. Kadang-kadang singgah untuk penumpang lain.|A shared van to anywhere in the same district, and the cheapest. It may stop for other riders first.
德士|Teksi|Taxi
陆路哪里都到，按路程收费，下雨不加价。|Ke mana-mana di darat, bayar ikut jarak, harga tetap ketika hujan.|Goes anywhere by road, priced by distance, no rain surge.
叫车|Panggil kereta|Get a ride
叫车（{0} 回合后）|Kereta ({0} pusingan lagi)|Ride (in {0} rounds)
这回合不掷骰子，直接坐车去目的地。坐完要等 3 回合才能再叫。|Tiada dadu pusingan ini, terus ke destinasi. Tunggu 3 pusingan sebelum panggil lagi.|No dice this turn, ride straight there. Then wait 3 rounds before the next ride.
{0} 起|dari {0}|from {0}
没有服务|Tiada servis|No service
不叫了|Batal|Never mind
去哪里？|Ke mana?|Where to?
去哪里？下雨加价 {0} 倍|Ke mana? Harga hujan {0} kali ganda|Where to? Rain surge {0}x
自己的|Milik anda|Yours
{0}的，过路费 {1}|Milik {0}, sewa {1}|{0}'s, rent {1}
空地，售价 {0}|Tiada pemilik, harga {0}|Unowned, price {0}
司机要先送别的乘客，在前一站下车。|Van singgah untuk penumpang lain, anda turun di hentian itu.|The van drops off other riders first, so you get off there.
搭{0}去{1}，车费 {2}。|Naik {0} ke {1}, tambang {2}.|{0} to {1}, fare {2}.
自己的车到卡片行用点券换。叫车每回合都能用，坐完等 3 回合。|Tukar kenderaan sendiri dengan mata di Kedai Kad. Selepas memanggil kereta, tunggu 3 pusingan.|Swap points for your own wheels at the Card Shop. After calling a ride, wait 3 rounds.
渡轮和火车|Feri dan kereta api|Ferry and train
码头、北海和火车站才有，经过时可以买票。|Di jeti, Butterworth dan stesen sahaja, beli tiket semasa lalu.|Only at the piers and stations, buy a ticket as you pass.
掷到 {0} 步，要多踩几步？|Dapat {0} langkah, tambah berapa?|You rolled {0}. Pedal how many more?
交通工具：|Pengangkutan:|Transport:
步行、脚车、摩多和国产车各有好处，到卡片行更换。掷骰前也可以叫车：Grab 车去前方 10 格内任何一格，Rapid On-Demand 在同一区内最便宜，德士全槟城都到。|Berjalan, basikal, motosikal dan kereta ada kelebihan masing-masing, tukar di Kedai Kad. Sebelum baling dadu, anda juga boleh panggil kereta: Grab untuk 10 petak di hadapan, Rapid On-Demand paling murah dalam zon yang sama, teksi ke seluruh Pulau Pinang.|Walking, bicycles, motorbikes and cars each have their perks, swap at the Card Shop. Before rolling you can also get a ride: Grab for any of the next 10 tiles, Rapid On-Demand for the cheapest trip within a district, or a taxi to anywhere in Penang.
本局规则|Peraturan kali ini|This game's rule
每局不同：|Setiap permainan berbeza:|Every game is different:
开局会抽一条特别规则，电脑对手也各有性格。中途会有突发事件，地上和地底都有宝箱。|Satu peraturan khas dicabut pada permulaan dan setiap lawan komputer ada perangai sendiri. Akan ada kejadian mengejut, serta peti harta di atas dan di bawah tanah.|A special rule is drawn at the start and each computer rival has a personality. Expect surprises along the way, plus treasure chests above and below ground.
日夜：|Siang dan malam:|Day and night:
每回合换一个时段。傍晚商业地段过路费较高，夜晚酒店和商业较高，工厂和公园较低。|Waktu berubah setiap pusingan. Sewa kedai naik pada waktu senja. Pada waktu malam sewa hotel dan kedai naik, kilang dan taman turun.|The time of day changes every round. Shop rents rise at dusk. At night hotels and shops earn more, factories and parks less.
碰面：|Bertembung:|Meeting up:
停在同一格会遇到对方，可以猜拳，输的给钱。|Jika berhenti di petak yang sama, anda boleh main batu, gunting, kertas. Yang kalah membayar.|Land on the same tile as a rival and you can play rock, paper, scissors. The loser pays.
捡到宝箱！|Jumpa peti harta!|You found a chest!
脚下有东西，挖到宝箱！|Ada sesuatu di bawah kaki, peti harta!|Something underfoot. You dug up a chest!
宝箱里有 {0}！|Dalam peti ada {0}!|There is {0} inside!
宝箱里有 60 点券！|Dalam peti ada 60 mata!|There are 60 points inside!
宝箱里有两张卡片！|Dalam peti ada dua kad!|There are two cards inside!
宝箱里跳出一只猫，跟你回家。运气升两级！|Seekor kucing melompat keluar dan ikut anda pulang. Tuah naik dua tahap!|A cat jumps out and follows you home. Luck goes up two levels!
突发事件|Kejadian mengejut|Surprise
看看会怎样|Tengok apa jadi|See what happens
突发事件：{0}|Kejadian mengejut: {0}|Surprise: {0}
怎么跑到{0}来了？我和{1}对调了！|Eh, kenapa saya di {0}? Saya bertukar tempat dengan {1}!|How did I get to {0}? I swapped places with {1}!
{0}请客，我收到 {1}！|{0} belanja, saya dapat {1}!|{0} is paying. I got {1}!
猴子抢走我的{0}，送给了{1}！|Monyet rampas {0} saya dan beri kepada {1}!|The monkey stole my {0} and gave it to {1}!
风停了，大家都换了地方。|Angin reda, semua orang sudah bertukar tempat.|The wind drops. Everyone is somewhere new.
宝箱掉在{0}附近！|Peti jatuh berhampiran {0}!|Chests landed near {0}!
抢到 {0} 分红包，得 {1}！|{0} mata ang pau, dapat {1}!|{0} ang pow points, worth {1}!
空地半价，把握机会！|Tanah kosong separuh harga, rebut peluang!|Empty lots are half price. Don't miss out!
全城一起跳！每人得 40 点券。|Semua menari! Setiap orang dapat 40 mata.|The whole city is dancing! 40 points each.
红包雨|Hujan ang pau|Ang pow rain
{0}准备！10 秒内点红包，金的 3 分，红的 1 分，鞭炮扣 2 分。|{0}, sedia! Ketik ang pau dalam 10 saat. Emas 3 mata, merah 1 mata, mercun tolak 2 mata.|Get ready, {0}! Tap ang pows for 10 seconds. Gold is 3 points, red is 1, firecrackers cost 2.
石头|batu|rock
剪刀|gunting|scissors
布|kertas|paper
{0}碰到{1}！|{0} bertembung {1}!|{0} bumps into {1}!
猜拳决胜负，输的给对方 {0}。{1}出什么？|Batu, gunting, kertas. Yang kalah bayar {0}. {1} pilih apa?|Rock, paper, scissors. The loser pays {0}. What does {1} play?
挥挥手就好|Lambai sahaja|Just wave
下次再玩！|Lain kali kita main!|Next time, then!
{0}，吃饱了没？两人各得 10 点券。|{0}, sudah makan? Kedua-duanya dapat 10 mata.|{0}, have you eaten? 10 points each.
{0}出{1}，{2}出{3}。|{0}: {1}. {2}: {3}. |{0}: {1}. {2}: {3}. 
平手，各得 10 点券！|Seri, 10 mata setiap orang!|A tie, 10 points each!
我赢了！|Saya menang!|I win!
槟城冷知识：{0}，{1}。|Tahukah anda? {0}: {1}.|Did you know? {0}: {1}.
猜猜这是什么美食？|Teka makanan apa ini?|Guess the food!
猜猜这是哪里？|Teka di mana ini?|Guess the place!
{0}来猜，答对得 40 点券，答错也没关系。|Giliran {0} meneka. Betul dapat 40 mata, salah pun tidak mengapa.|{0} is guessing. 40 points if right, no harm if wrong.
答对了，是{0}！得 40 点券。|Betul, {0}! Dapat 40 mata.|Right, it's {0}! 40 points.
原来是{0}，安慰奖 5 点券。|Rupanya {0}. Hadiah saguhati 5 mata.|It was {0}. 5 points for trying.
卡片狂欢，每人送一张卡片！|Pesta kad, satu kad untuk setiap orang!|Card carnival, a card for everyone!
有新角色！|Watak baharu!|New character!
解锁隐藏角色：{0}|Watak tersembunyi dibuka: {0}|Hidden character unlocked: {0}
{0}。下一局可以选他上场。|{0}. Boleh dipilih dalam permainan seterusnya.|{0}. Pick them in your next game.
最痛的一次|Bayaran paling pedih|Most painful payment
{0}在{1}付了 {2} 给{3}|{0} di {1}, bayar {2} kepada {3}|{0} at {1}, paid {2} to {3}
最值钱的地|Tanah paling berharga|Top earning lot
{0}，过路费 {1}|{0}, sewa {1}|{0}, rent {1}
猜拳王|Raja batu gunting kertas|Rock paper scissors champ
{0}，赢了 {1} 次|{0}, menang {1} kali|{0}, {1} wins
寻宝王|Raja harta karun|Treasure hunter
{0}，开了 {1} 个宝箱|{0}, buka {1} peti|{0}, chests opened: {1}
飞上天的人|Yang terbang ke langit|Blasted into the sky
本局精彩回顾|Detik menarik permainan ini|Highlights
对手性格|Perangai lawan|Your rivals
开始！|Mula!|Start!
玩法|Mod|Mode
每局不同|Kejutan|Surprise rules
经典|Klasik|Classic
2 个月|2 bulan|2 months
大旺年|Tahun Makmur|Boom Year
经过光大，薪水加倍。|Gaji berganda setiap kali lalu KOMTAR.|Double pay every time you pass KOMTAR.
过路费大战|Perang Sewa|Rent War
全部过路费多五成，小心踩别人的地。|Semua sewa naik separuh. Berhati-hati di tanah lawan.|All rents are up by half. Watch where you land.
建筑半价|Bina Separuh Harga|Half-Price Building
加盖和升级只要一半价钱，快起高楼！|Bina dan naik taraf pada separuh harga!|Build and upgrade for half the price!
神明满街|Dewa di Merata Tempat|Gods Everywhere
街上的神明多一倍，好的坏的都有。|Dua kali ganda dewa di jalan, yang baik dan yang nakal.|Twice as many gods on the streets, good and bad.
卡片狂欢|Pesta Kad|Card Carnival
开局多三张卡片，每 3 回合再送一张。|Tiga kad tambahan pada permulaan, satu lagi setiap 3 pusingan.|Three extra cards to start, and one more every 3 rounds.
开局送地|Tanah Percuma|Free Land
每人一开始就有三块地。|Setiap pemain bermula dengan tiga bidang tanah.|Everyone starts with three lots.
旅游旺年|Tahun Melawat|Tourist Boom
世界旅客常常来，过路费涨不停。|Pelawat dunia kerap datang, sewa terus naik.|World visitors keep coming and rents keep rising.
藏宝局|Buru Harta|Treasure Hunt
地底埋了十个宝箱，停对地方就挖得到。|Sepuluh peti tersembunyi di bawah tanah. Berhenti di tempat yang betul untuk menggalinya.|Ten chests are buried. Stop in the right spot to dig one up.
热闹过头|Riuh Rendah|Total Chaos
突发事件多一倍，什么事都可能发生。|Kejadian mengejut dua kali ganda, apa-apa pun boleh berlaku.|Twice the surprises. Anything can happen.
没有特别规则，靠真本事。|Tiada peraturan khas, bergantung pada kemahiran.|No special rule, just skill.
买地狂|Kaki tanah|Land grabber
看到空地就想买，常常花到没钱。|Nampak tanah terus beli, selalu kehabisan wang.|Buys any empty lot, and often runs out of cash.
存钱派|Kaki simpan|Saver
钱包看得很紧，慢慢来。|Berjimat cermat dan tidak tergesa-gesa.|Guards the wallet and takes it slow.
股票迷|Kaki saham|Stock fan
有钱就丢进股市。|Semua wang masuk pasaran saham.|Throws spare cash into stocks.
捣蛋鬼|Kaki usik|Prankster
最爱用卡片作弄人。|Suka mengusik orang dengan kad.|Loves playing cards on people.
大搬风|Tukar Tempat|Big Switch
一阵怪风，两位玩家交换了位置！|Angin pelik bertiup, dua pemain bertukar tempat!|A strange gust makes two players swap places!
劫富济贫|Si Kaya Belanja|Rich Pay Poor
最有钱的人，请最穷的人吃饭。|Yang paling kaya belanja yang paling miskin.|The richest player treats the poorest.
猴子抢卡|Monyet Curi Kad|Monkey Heist
植物园的猴子跑出来，抢走一张卡片送给别人！|Monyet dari Taman Botani merampas sekeping kad lalu memberikannya kepada orang lain!|A monkey from the Botanic Gardens grabs a card and gives it to someone else!
大风吹|Angin Kencang|Blown Away
大风吹，吹到哪里算哪里！全部人换地方。|Semua orang ditiup ke tempat lain!|Everyone gets blown somewhere new!
空投宝箱|Peti dari Langit|Chest Drop
三个宝箱掉在地图上，经过就能捡！|Tiga peti jatuh di atas peta. Lalu sahaja untuk mengutipnya!|Three chests fall onto the map. Pass by to grab one!
天上掉红包，快抢！|Ang pau jatuh dari langit, cepat rebut!|Ang pows are falling from the sky. Grab them!
地皮大减价|Jualan Tanah|Land Sale
两回合内，空地买价打对折。|Tanah kosong separuh harga selama dua pusingan.|Empty lots are half price for two rounds.
全城派对|Pesta Kota|City Party
大家一起跳舞，每人得 40 点券。|Semua menari bersama, 40 mata setiap orang.|Everyone dances and gets 40 points.
早晨|pagi|morning
中午|tengah hari|noon
傍晚|senja|dusk
夜晚|malam|night
玩完 1 局|Main 1 kali|Play 1 game
赢 2 局|Menang 2 kali|Win 2 games
阿吉|Aji|Aji
植物园小猴|Monyet Taman Botani|Botanic Gardens monkey
吱吱！这棵树我要了！|Cit cit! Pokok ini milik saya!|Eek eek! This tree is mine!
我的香蕉钱！|Duit pisang saya!|My banana money!
香蕉大丰收！|Banyaknya pisang!|A bumper banana harvest!
回树上睡觉去…|Balik tidur atas pokok…|Back up the tree for a nap…
维维|Vivi|Vivi
看图机器人|Robot penglihatan|Vision robot
扫描完成，买！|Imbasan selesai, beli!|Scan complete. Buy!
警告：钱包电量不足。|Amaran: dompet kehabisan bateri.|Warning: wallet battery low.
胜率计算正确！|Pengiraan tepat!|Win rate calculated correctly!
自动关机，晚安。|Tutup sendiri, selamat malam.|Shutting down. Good night.
衣橱|Almari|Wardrobe
图鉴|Album|Album
原本的样子|Asal|Original
穿着|Dipakai|Wearing
{0}（{1}/{2}）|{0} ({1}/{2})|{0} ({1}/{2})
，{0}|, {0}|, {0}
完成|Siap|Done
衣橱有新服装：{0}|Pakaian baharu dalam almari: {0}|New in your wardrobe: {0}
手机有点慢，已打开省电画质。可以在菜单里关掉。|Telefon agak perlahan, mod jimat bateri dihidupkan. Boleh dimatikan di menu.|Your phone is running slow, so battery saver graphics are on. Turn them off in the menu.
关掉省电画质|Matikan grafik jimat|Saver graphics off
打开省电画质|Hidupkan grafik jimat|Saver graphics on
峇迪衣|Baju batik|Batik shirt
玩完 2 局|Main 2 kali|Play 2 games
舞狮头|Kepala singa|Lion dance head
赢 1 局|Menang 1 kali|Win 1 game
小黄雨衣|Baju hujan kuning|Yellow raincoat
开 5 个宝箱|Buka 5 peti|Open 5 chests
小贩围裙|Apron penjaja|Hawker apron
尝过 8 种美食|Rasa 8 makanan|Taste 8 dishes
海边度假装|Baju pantai|Beach outfit
遇见 5 个城市的旅客|Jumpa pelawat dari 5 bandar|Meet visitors from 5 cities
登山装|Baju mendaki|Hiking gear
盖 15 个景点章|Kumpul 15 cap tempat|Collect 15 place stamps
拳王装|Baju tinju|Boxer outfit
猜拳赢 5 次|Menang batu gunting kertas 5 kali|Win rock paper scissors 5 times
大亨披风|Jubah taikun|Tycoon cape
赢 5 局|Menang 5 kali|Win 5 games
小提示：|Petua:|Tip:
怎样算赢|Cara menang|How to win
买地、盖楼、收过路费。时间到时，总资产最高的人就是槟威大亨。|Beli tanah, bina bangunan dan kutip sewa. Pemain dengan aset terbanyak apabila masa tamat ialah Taikun Pulau Pinang.|Buy land, build and collect rent. When time is up, whoever has the most assets is the Penang Tycoon.
点这里前进。停在空地可以买，停在自己的地可以加盖。|Tekan di sini untuk bergerak. Beli tanah kosong, atau bina di tanah sendiri.|Tap here to move. Buy empty lots, or build on your own.
骰子和叫车|Dadu dan kereta|Dice and rides
想走远就多用一粒骰子。也可以叫车，直接去想去的地方。|Guna lebih banyak dadu untuk pergi jauh, atau panggil kereta terus ke destinasi.|Use more dice to go further, or get a ride straight to where you want.
掷骰子前可以用卡片，例如遥控骰子和免租卡。|Guna kad sebelum membaling dadu, contohnya dadu kawalan atau kad bebas sewa.|Play cards before you roll, such as remote dice or a rent-free card.
看地图|Lihat peta|Look around
拖动画面可以到处看，点格子能看地价。最下面的按钮调快慢。|Seret skrin untuk melihat peta dan ketik petak untuk harga. Butang paling bawah mengubah kelajuan.|Drag to look around and tap a tile for prices. The bottom button changes the speed.
日期和天气|Tarikh dan cuaca|Date and weather
天气、日夜和节日会影响过路费。点一下看月历。|Cuaca, waktu dan perayaan mempengaruhi sewa. Ketik untuk kalendar.|Weather, time of day and festivals change rents. Tap for the calendar.
跳过|Langkau|Skip
开始玩|Mula main|Play
下一个|Seterusnya|Next
看新手教学|Tutorial|Tutorial
同一区的地越多，每块收得越多。留一点钱付过路费。|Lebih banyak tanah dalam satu zon, lebih tinggi sewa setiap satu. Simpan sedikit wang untuk membayar sewa.|The more lots you own in a district, the more each one earns. Keep some cash for rent.
楼越高，过路费涨得越快，最高五层。|Lebih tinggi bangunan, lebih cepat sewa naik. Paling tinggi lima tingkat.|Rent climbs faster the higher you build, up to five levels.
黄圈标出下一站。不同的路会经过不同的区。|Bulatan kuning menunjukkan hentian seterusnya. Setiap jalan melalui zon berlainan.|Yellow rings mark the next stop. Each road passes different districts.
低价买，高价卖。每月还会派息。|Beli murah, jual mahal. Ada dividen setiap bulan.|Buy low, sell high. Dividends are paid monthly.
小考：C++ 题库|Kuiz: C++|Quiz: C++
小考：一般题库|Kuiz: umum|Quiz: general
ViTrox College 小考改用 C++ 题库。|Kuiz ViTrox College kini tentang C++.|The ViTrox College quiz now asks about C++.
ViTrox College 小考改用一般题库。|Kuiz ViTrox College kini tentang pengetahuan umum.|The ViTrox College quiz now asks general questions.
成绩卡|Kad keputusan|Score card
长按图片可以保存。|Tekan lama pada gambar untuk menyimpan.|Press and hold the picture to save it.
分享|Kongsi|Share
快玩|Pantas|Quick
本局规则：{0}|Peraturan: {0}|Rule: {0}
快玩：|Pantas:|Quick game:
一共 12 回合。每人先有三块盖好一层的地，过路费较高，电脑走得较快。|12 pusingan. Setiap pemain bermula dengan tiga tanah yang sudah dibina satu tingkat, sewa lebih tinggi dan komputer bergerak lebih pantas.|12 rounds. Everyone starts with three lots built to level one, rents are higher and the computer moves faster.
C++ 里，哪一行会在屏幕上显示 Hello？|Dalam C++, baris mana memaparkan Hello?|Which line prints Hello in C++?
cout 配 << 是输出，cin 配 >> 是输入。|cout dengan << untuk output, cin dengan >> untuk input.|cout with << is output, cin with >> is input.
int a = 7 / 2; 之后，a 是多少？|Selepas int a = 7 / 2; berapakah a?|After int a = 7 / 2; what is a?
两个整数相除，小数部分会直接舍去。|Pembahagian dua integer membuang bahagian perpuluhan.|Dividing two integers drops the decimal part.
7 % 3 的结果是多少？|Berapakah 7 % 3?|What is 7 % 3?
% 求的是余数，7 除以 3 余 1。|% memberi baki. 7 bahagi 3 berbaki 1.|% gives the remainder. 7 divided by 3 leaves 1.
哪种类型最适合存放 3.14？|Jenis data mana paling sesuai untuk 3.14?|Which type best stores 3.14?
double 可以存小数，int 只能存整数。|double menyimpan nombor perpuluhan, int hanya integer.|double holds decimals, int only whole numbers.
判断两个数是否相等，用哪个符号？|Simbol mana untuk menguji sama ada dua nombor sama?|Which symbol tests if two numbers are equal?
== 是比较，单个 = 是赋值，很容易写错。|== untuk perbandingan, satu = untuk umpukan. Mudah tersilap.|== compares, a single = assigns. They are easy to mix up.
for (int i = 0; i < 5; i++) 会执行几次？|Berapa kali for (int i = 0; i < 5; i++) berjalan?|How many times does for (int i = 0; i < 5; i++) run?
5 次|5 kali|5 times
4 次|4 kali|4 times
6 次|6 kali|6 times
无限次|Tanpa henti|Forever
i 从 0 到 4，一共 5 次。|i dari 0 hingga 4, jumlahnya 5 kali.|i goes from 0 to 4, so 5 times.
int a[5]; 里，最后一个元素是哪个？|Dalam int a[5]; yang mana elemen terakhir?|In int a[5]; which is the last element?
数组从 0 开始编号，所以最后一个是 a[4]。|Indeks tatasusunan bermula dari 0, jadi yang terakhir ialah a[4].|Arrays count from 0, so the last one is a[4].
C++ 程序从哪个函数开始执行？|Fungsi mana dijalankan dahulu dalam C++?|Which function does a C++ program start from?
每个 C++ 程序都要有一个 main 函数。|Setiap program C++ memerlukan fungsi main.|Every C++ program needs a main function.
C++ 的单行注释用哪个符号开头？|Simbol mana memulakan komen satu baris dalam C++?|What starts a single-line comment in C++?
// 后面的文字是给人看的，程序不会执行。|Teks selepas // untuk dibaca manusia, tidak dijalankan.|Text after // is for people to read and never runs.
int x = 5; x++; 之后，x 是多少？|Selepas int x = 5; x++; berapakah x?|After int x = 5; x++; what is x?
x++ 会把 x 加 1。|x++ menambah 1 kepada x.|x++ adds 1 to x.
true && false 的结果是什么？|Apakah hasil true && false?|What is true && false?
&& 表示「而且」，两边都是 true，结果才是 true。|&& bermaksud DAN. Hasilnya true hanya jika kedua-duanya true.|&& means AND. It is true only when both sides are true.
SQL 用哪个指令查询资料？|Arahan SQL mana untuk mendapatkan data?|Which SQL command reads data?
例如 SELECT name FROM student; 会列出学生名字。|Contohnya SELECT name FROM student; menyenaraikan nama pelajar.|For example, SELECT name FROM student; lists student names.
资料表里，用什么唯一识别每一行？|Apakah yang mengenal pasti setiap baris jadual secara unik?|What uniquely identifies each row in a table?
主键|Kunci utama|Primary key
外键|Kunci asing|Foreign key
主键（primary key）不能重复，例如学号。|Kunci utama tidak boleh berulang, contohnya nombor pelajar.|A primary key can't repeat, such as a student ID.
循环里的 break; 会做什么？|Apakah fungsi break; dalam gelung?|What does break; do inside a loop?
马上离开循环|Keluar dari gelung serta-merta|Leaves the loop at once
跳过这一次|Langkau pusingan ini|Skips this pass
重新开始循环|Mulakan gelung semula|Restarts the loop
结束整个程序|Tamatkan seluruh program|Ends the whole program
break 离开循环，continue 才是跳过这一次。|break keluar dari gelung, continue melangkau satu pusingan.|break leaves the loop, continue skips one pass.
没有返回值的函数，返回类型写什么？|Apakah jenis pulangan bagi fungsi yang tidak memulangkan nilai?|What return type does a function use if it returns nothing?
void 表示函数做完就好，不交回结果。|void bermaksud fungsi tidak memulangkan hasil.|void means the function returns no result.
峇央峇鲁工业区|Kawasan Industri Bayan Baru|Bayan Baru Industrial Area
北海工业区|Kawasan Industri Butterworth|Butterworth Industrial Area
峇都交湾工业区|Kawasan Industri Batu Kawan|Batu Kawan Industrial Area
工业区|Industri|Industrial
工业区：|Kawasan industri:|Industrial areas:
峇央峇鲁、北海和峇都交湾各有一个。拥有两个，生产收入多五成；三个全拿，收入加倍。|Ada satu di Bayan Baru, Butterworth dan Batu Kawan. Miliki dua untuk 50% lebih hasil pengeluaran, ketiga-tiganya untuk hasil berganda.|There is one each in Bayan Baru, Butterworth and Batu Kawan. Own two for 50% more production income, all three to double it.
每月生产收入高，日夜赶工不受晚上影响。三个工业区连成产业链：拥有两个，生产收入多五成；三个全拿，收入加倍。|Hasil pengeluaran bulanan tinggi dan tidak terjejas pada waktu malam. Rantaian tiga kawasan: miliki dua untuk 50% lebih hasil, ketiga-tiganya untuk hasil berganda.|High monthly production income, day and night. The three areas form a supply chain: own two for 50% more, all three to double it.
标准厂房|Kilang standard|Standard factory
电子厂|Kilang elektronik|Electronics plant
封装测试厂|Kilang pembungkusan dan ujian|Assembly and test plant
机器人工厂|Kilang robot|Robotics factory
晶圆厂|Kilang wafer|Wafer fab
三个工业区到手，产业链完成！工业区收入加倍。|Ketiga-tiga kawasan milik saya, rantaian lengkap! Hasil industri berganda.|All three areas are mine and the chain is complete! Industrial income doubles.
产业链连上两个工业区，生产收入多五成！|Dua kawasan industri bersambung, hasil pengeluaran naik 50%!|Two industrial areas linked, production income up 50%!
芯片订单大增，工业区地主每层楼得 RM300。|Tempahan cip melonjak, pemilik kawasan industri dapat RM300 setiap tingkat.|Chip orders surge. Industrial landlords get RM300 per level.
工业区大停电，工业区地主每层楼损失 RM100。|Bekalan elektrik kawasan industri terputus, pemilik rugi RM100 setiap tingkat.|Power cut in the industrial areas. Landlords lose RM100 per level.
兰卡威|Langkawi|Langkawi
瓜埠码头|Jeti Kuah|Kuah Jetty
免税购物城|Kompleks Bebas Cukai|Duty-Free Centre
兰卡威机场|Lapangan Terbang Langkawi|Langkawi Airport
兰卡威缆车|Langkawi SkyCab|Langkawi SkyCab
巨鹰广场|Dataran Lang|Eagle Square
珍南海滩|Pantai Cenang|Cenang Beach
七仙井|Telaga Tujuh|Seven Wells
黑沙滩|Pantai Pasir Hitam|Black Sand Beach
丹绒鲁|Tanjung Rhu|Tanjung Rhu
基林湿地|Kilim|Kilim Mangroves
想跳岛看海|mahu melawat pulau-pulau|want to go island hopping
坐船往返槟岛码头。每次经过，领环岛奖金。|Bot ke Pengkalan Weld. Dapat bonus pusingan pulau setiap kali lalu.|Boats to Weld Quay. Collect an island bonus every time you pass.
搭飞机往返槟城机场。|Penerbangan ke Lapangan Terbang Pulau Pinang.|Flights to Penang Airport.
海风好舒服，得 15 点券。|Angin laut sungguh nyaman, dapat 15 mata.|Lovely sea breeze, 15 points.
免税岛，全场五折！|Pulau bebas cukai, semua separuh harga!|Duty-free island, everything half price!
快船到兰卡威|Bot laju ke Langkawi|Fast boat to Langkawi
现实中疫情后已停航，游戏里照样开船！|Laluan sebenar terhenti sejak pandemik, tetapi dalam permainan ini bot tetap belayar!|The real route stopped with the pandemic, but it still sails in this game!
海上看到海豚跳出水面，得 30 点券。|Ikan lumba-lumba melompat dari air, dapat 30 mata.|Dolphins leap out of the water, 30 points.
浪有点大，晕船了，运气降一级。|Ombak besar, mabuk laut, tuah turun.|Choppy seas and a queasy stomach. Luck goes down.
船员教你看星星认方向，下次多走 3 步。|Anak kapal mengajar anda membaca bintang, 3 langkah lagi pusingan depan.|The crew teach you to steer by the stars. 3 extra steps next roll.
在甲板上吹海风，运气升一级！|Bersantai di geladak, tuah naik!|A breezy ride on deck. Luck goes up!
靠窗位看到整片海岛，得 30 点券。|Nampak semua pulau dari tingkap, dapat 30 mata.|You see all the islands from the window seat, 30 points.
机上抽奖中了一张卡片！|Menang satu kad dalam cabutan bertuah pesawat!|You win a card in the in-flight lucky draw!
行李晚到，买了新牙刷，花 RM60。|Bagasi lewat, beli berus gigi baharu, RM60.|Your bag is late, so you buy a toothbrush for RM60.
飞机早到，心情大好，运气升一级！|Kapal terbang tiba awal, tuah naik!|You land early in a great mood. Luck goes up!
去兰卡威度假！|Jom bercuti di Langkawi!|Off to Langkawi for a holiday!
玩够了，回槟城！|Puas bercuti, balik Pulau Pinang!|Holiday over, back to Penang!
环岛一圈，领奖金 {0}。|Satu pusingan pulau, bonus {0}.|Round the island, {0} bonus.
要搭飞机到{0}吗？|Terbang ke {0}?|Fly to {0}?
要坐船到{0}吗？|Naik bot ke {0}?|Take the boat to {0}?
上去后这回合就不再走了，到了直接处理那一格。| Pergerakan tamat apabila naik, dan petak di destinasi terus dikira.| Boarding ends your move and you land on the tile at your stop.
不去，继续走|Tidak, teruskan|No, keep going
出发 {0}|Pergi {0}|Go for {0}
免费出发|Pergi percuma|Go for free
兰卡威：|Langkawi:|Langkawi:
从槟岛码头坐快船，或从槟城机场搭飞机。岛上自成一圈，加盖便宜两成，免税购物城全年五折，每次经过瓜埠码头领环岛奖金。想回来，就到码头或机场。|Naik bot laju dari Pengkalan Weld atau terbang dari Lapangan Terbang Pulau Pinang. Pulau ini satu pusingan tersendiri. Bina 20% lebih murah, Kompleks Bebas Cukai sentiasa separuh harga, dan bonus setiap kali lalu Jeti Kuah. Untuk pulang, pergi ke jeti atau lapangan terbang.|Take the fast boat from Weld Quay or fly from Penang Airport. The island is its own loop. Building costs 20% less, the Duty-Free Centre is always half price, and you collect a bonus each time you pass Kuah Jetty. To return, use the jetty or the airport.
玻璃市|Perlis|Perlis
居林科技园|Kulim Hi-Tech Park|Kulim Hi-Tech Park
华玲|Baling|Baling
北方大学|Universiti Utara Malaysia|Universiti Utara Malaysia
林苍祐大道|Lebuhraya Tun Dr Lim Chong Eu|Tun Dr Lim Chong Eu Expressway
走一桥去威省|Jambatan Pertama ke Seberang Perai|First Bridge to the mainland
沿海边回乔治市|Ikut pantai ke George Town|Coast road back to George Town
槟岛|Pulau|Island
地图|Peta|Map
槟城|Pulau Pinang|Penang
加吉打|+ Kedah|+ Kedah
全图|Semua|All
只玩槟岛，不过桥。圈子小，最快碰头，适合快玩。|Pulau Pinang sahaja, tanpa jambatan. Pusingan kecil, sesuai untuk permainan pantas.|Penang Island only, no bridges. A short loop, best for a quick game.
槟岛和威省，有两座桥、渡轮和火车。|Pulau dan Seberang Perai, dengan dua jambatan, feri dan kereta api.|The island and the mainland, with two bridges, the ferry and trains.
槟城加吉打，火车可以搭到亚罗士打。|Pulau Pinang dan Kedah, dengan kereta api ke Alor Setar.|Penang and Kedah, with trains to Alor Setar.
槟城、吉打、霹雳和兰卡威都开放，适合玩久一点。|Pulau Pinang, Kedah, Perak dan Langkawi, sesuai untuk permainan panjang.|Penang, Kedah, Perak and Langkawi, best for a longer game.
这局的地图没有开放这里。开新局时可以选更大的地图。|Tempat ini tiada dalam peta permainan ini. Pilih peta lebih besar pada permainan baharu.|This place is not on this game's map. Pick a bigger map for your next game.
考古挖宝：挖三个地方，找出土文物。集齐六种有大奖。|Cari artifak: gali tiga tempat. Kumpul keenam-enam jenis untuk hadiah besar.|Dig for relics in three spots. Collect all six kinds for a big prize.
出土文物 {0}/{1}|Artifak {0}/{1}|Relics {0}/{1}
布央谷考古|Galian Lembah Bujang|Bujang Valley dig
文物藏在土里，你有三次机会。选一个地方挖吧。|Ada artifak tersembunyi dalam tanah. Anda boleh menggali tiga kali. Pilih satu tempat.|Relics are hidden in the soil. You get three digs. Pick a spot.
只有泥土|Tanah sahaja|Just soil
挖这里|Gali sini|Dig here
挖到{0}，得 {1} 点券。{2}|Jumpa {0}, dapat {1} mata. {2}|Found: {0}, {1} points. {2}
这里只有泥土，得 5 点券。|Hanya tanah di sini, dapat 5 mata.|Only soil here, 5 points.
把文物交给考古博物馆保管。|Artifak diserahkan kepada muzium arkeologi.|The relics go to the archaeology museum for safekeeping.
六种文物集齐，得 100 点券和 {0}！|Keenam-enam artifak lengkap, dapat 100 mata dan {0}!|All six relics found, 100 points and {0}!
在布央谷挖到文物，得 40 点券。|Menjumpai artifak di Lembah Bujang, dapat 40 mata.|Found relics in Bujang Valley, 40 points.
陶罐|Tempayan tanah liat|Clay pot
遗址里常见的陶器，现在展示在考古博物馆里。|Tembikar yang biasa ditemui di tapak ini, kini dipamerkan di muzium arkeologi.|Pottery often found at the sites, now on show in the archaeology museum.
外来瓷片|Serpihan seramik dagangan|Trade ceramic shard
各地商船带来的瓷器，是海上贸易的证据。|Seramik yang dibawa kapal dagang, bukti perdagangan laut.|Ceramics brought by merchant ships, proof of sea trade.
炼铁炉残片|Serpihan relau besi|Iron furnace fragment
双溪峇都有许多炼铁遗址，铁是当时的重要货物。|Sungai Batu mempunyai banyak tapak peleburan besi. Besi ialah barang dagangan penting ketika itu.|Sungai Batu has many smelting sites. Iron was a key trade good.
刻字石板|Batu bersurat|Inscribed stone tablet
石板上刻着古文字，帮助学者推算年代。|Tulisan lama padanya membantu pengkaji menentukan usianya.|Its ancient writing helps scholars work out dates.
石匣|Kotak batu|Stone box
武吉峇都巴辖古庙底下埋着六个这样的石匣。|Enam kotak batu begini ditemui di bawah Candi Bukit Batu Pahat.|Six boxes like this were found under the Bukit Batu Pahat temple.
金属饰物|Perhiasan logam|Metal ornament
和金属工具一起出土，说明这里的人懂得加工金属。|Ditemui bersama alat logam, bukti penduduk di sini mahir mengerjakan logam.|Found with metal tools, showing that people here knew how to work metal.
免费选一门课：商业管理、金融或资讯科技，各有奖励。|Pilih satu kursus percuma: pengurusan perniagaan, kewangan atau teknologi maklumat. Setiap satu ada ganjaran.|Pick one free course: business management, finance or IT. Each has its own reward.
来上一天短期课程，选哪一门？|Ikuti kursus sehari. Pilih yang mana?|Join a one-day course. Which one?
商业管理|Pengurusan perniagaan|Business management
学会管理地段，马上多收一笔收入|Urus tanah dengan lebih baik, terus dapat wang tambahan|Run your lots better and collect extra income now
金融|Kewangan|Finance
可以拿去买卡片或换车|Boleh beli kad atau tukar kenderaan|Spend them on cards or a new vehicle
40 点券|40 mata|40 points
资讯科技|Teknologi maklumat|Information technology
随机得一张卡片，运气升一级|Dapat satu kad rawak dan tuah naik|Get a random card and better luck
1 张卡片|1 kad|1 card
在北方大学修完金融课，得 40 点券。|Tamat kursus kewangan di UUM, dapat 40 mata.|Finished the finance course at UUM, 40 points.
在北方大学修完资讯科技课，得一张卡片。|Tamat kursus teknologi maklumat di UUM, dapat satu kad.|Finished the IT course at UUM and got a card.
在北方大学修完商业管理课，多收 {0}。|Tamat kursus pengurusan di UUM, dapat {0} tambahan.|Finished the management course at UUM, collected an extra {0}.
波各先那|Pokok Sena|Pokok Sena
亚罗士打塔|Menara Alor Setar|Alor Setar Tower
亚罗士打|Alor Setar|Alor Setar
查希尔清真寺|Masjid Zahir|Zahir Mosque
稻米博物馆|Muzium Padi|Paddy Museum
瓜拉吉打码头|Jeti Kuala Kedah|Kuala Kedah Jetty
日莱峰|Gunung Jerai|Mount Jerai
布央谷|Lembah Bujang|Bujang Valley
慕莫|Merbok|Merbok
双溪大年|Sungai Petani|Sungai Petani
瓜拉姆达|Kuala Muda|Kuala Muda
留在威北|Kekal di Seberang Perai Utara|Stay in the northern mainland
北上吉打|Ke utara, Kedah|North to Kedah
想看米乡和老城|mahu melihat sawah dan bandar lama Kedah|want to see rice country and old towns
参观景点，得 25 点券，运气升一级。|Lawati tempat menarik, dapat 25 mata dan tuah naik.|Visit the sight for 25 points and better luck.
坐船往返兰卡威。|Bot ke Langkawi.|Boats to Langkawi.
坐船往返槟岛码头和瓜拉吉打。每次经过，领环岛奖金。|Bot ke Pengkalan Weld dan Kuala Kedah. Dapat bonus pusingan pulau setiap kali lalu.|Boats to Weld Quay and Kuala Kedah. Collect an island bonus every time you pass.
参观{0}，得 25 点券，运气升一级。|Melawat {0}, dapat 25 mata dan tuah naik.|Visited {0}, 25 points and better luck.
经过亚罗士打，米乡丰收，领奖金 {0}。|Lalu Alor Setar, musim menuai, bonus {0}.|Passing Alor Setar at harvest time, {0} bonus.
坐船去吉打！|Naik bot ke Kedah!|Off to Kedah by boat!
要坐船离开吗？上船后这回合就不再走了，到了直接处理那一格。|Naik bot dari sini? Pergerakan tamat apabila naik, dan petak di destinasi terus dikira.|Leave by boat? Boarding ends your move and you land on the tile at your stop.
现实中每天都有船|Dalam dunia sebenar, ada bot setiap hari|In real life, boats run daily
现实中也有这条船线，大约两个半小时。|Laluan ini juga wujud dalam dunia sebenar, kira-kira dua jam setengah.|This route runs in real life too, taking about two and a half hours.
吉打：|Kedah:|Kedah:
在稻田乐园选「北上吉打」，绕亚罗士打一圈再回到威北，也可以搭火车，或者在「叫车」选「自己开车」走南北大道。每次经过亚罗士打领奖金，每块吉打的地每月多收米粮钱。瓜拉吉打有船去兰卡威。|Di Sawah Padi, pilih "Ke utara, Kedah" untuk mengelilingi Alor Setar dan kembali ke Seberang Perai Utara, naik kereta api, atau pilih "Pandu sendiri" di menu Panggil kereta untuk ikut Lebuhraya Utara-Selatan. Dapat bonus setiap kali lalu Alor Setar, dan setiap tanah di Kedah memberi wang padi tambahan setiap bulan. Ada bot dari Kuala Kedah ke Langkawi.|At the paddy fields, choose "North to Kedah" to loop round Alor Setar and back, go by train, or pick "Drive yourself" under Get a ride to take the North-South Expressway. Collect a bonus each time you pass Alor Setar, and every Kedah lot earns extra rice money each month. Boats run from Kuala Kedah to Langkawi.
自己开车|Pandu sendiri|Drive yourself
要有摩多或国产车。走南北大道，北到亚罗士打，南到怡保。摩多免过路费，只收一半。|Perlu motosikal atau kereta. Ikut Lebuhraya Utara-Selatan, dari Alor Setar hingga Ipoh. Motosikal bebas tol, separuh harga.|Needs your own motorbike or car. Take the North-South Expressway from Alor Setar down to Ipoh. Motorbikes skip the toll and pay half.
没有车|Tiada kenderaan|No vehicle
开车上南北大道，去{0}，路费 {1}。|Memandu di Lebuhraya Utara-Selatan ke {0}, kos {1}.|Driving the North-South Expressway to {0}, cost {1}.
免责声明|Penafian|Disclaimer
娱乐用途|Untuk hiburan|For fun
这是个人制作的休闲和学习游戏，没有真钱交易，也不能兑换现金。地价、过路费、车费、股票和奖金都是游戏设定，不是投资或理财建议。|Ini permainan santai dan pembelajaran buatan individu. Tiada wang sebenar terlibat dan hadiah tidak boleh ditukar dengan wang tunai. Harga tanah, sewa, tambang, saham dan hadiah hanyalah rekaan permainan, bukan nasihat pelaburan atau kewangan.|This is a casual, educational game made by an individual. No real money is involved and nothing can be exchanged for cash. Land prices, rents, fares, shares and prizes are made up for the game and are not investment or financial advice.
名称和商标|Nama dan tanda dagangan|Names and trademarks
地名、学校、公司和品牌只用来介绍本地生活，名称和商标属于各自的所有者。除非另外说明，提到它们不代表对方赞助、认可或参与。本游戏也和 Monopoly、大富翁系列的权利人没有关系。|Nama tempat, sekolah, syarikat dan jenama digunakan hanya untuk memperkenalkan kehidupan setempat, dan kekal milik pemilik masing-masing. Kecuali dinyatakan, sebutan nama tidak bermaksud mereka menaja, mengesahkan atau terlibat. Permainan ini juga tiada kaitan dengan pemilik hak Monopoly atau siri Richman.|Places, schools, companies and brands are mentioned only to show local life, and their names and trademarks belong to their owners. Unless stated otherwise, a mention does not mean sponsorship, endorsement or involvement. The game is not connected with the rights holders of Monopoly or the Richman series.
地图和交通|Peta dan pengangkutan|Map and transport
地图、距离、铁路、船线和建筑都经过简化，不能用来导航或安排行程。出门前请查看官方的班次和收费。|Peta, jarak, laluan kereta api, laluan feri dan bangunan telah dipermudahkan. Jangan gunakannya untuk navigasi atau merancang perjalanan. Semak jadual dan harga rasmi sebelum bertolak.|The map, distances, railways, ferry routes and buildings are simplified. Do not use them for navigation or trip planning. Check official schedules and fares before you travel.
历史和景点介绍|Sejarah dan tempat menarik|History and places
介绍内容整理自公开资料，可能有错漏或过时，只供参考。ViTrox 创办故事根据官网和公开报道改写，不是公司的正式声明。|Maklumat disusun daripada sumber umum, mungkin ada kesilapan atau sudah lapuk, dan hanya untuk rujukan. Kisah pengasas ViTrox ditulis semula daripada laman rasmi dan laporan umum, bukan kenyataan rasmi syarikat.|The descriptions come from public sources. They may contain mistakes or be out of date, and are for reference only. The ViTrox founders' story is retold from the official website and public reports and is not an official company statement.
人物和事件|Watak dan kejadian|Characters and events
游戏角色、对话、天灾和突发事件都是虚构的，如有雷同，纯属巧合。ViTrox 创办故事讲的是真实人物。|Watak, dialog, bencana dan kejadian mengejut dalam permainan adalah rekaan. Sebarang persamaan adalah kebetulan. Kisah pengasas ViTrox pula mengenai orang sebenar.|The game's characters, dialogue, disasters and surprise events are fictional, and any resemblance is a coincidence. The ViTrox founders' story is about real people.
你的资料|Data anda|Your data
游戏不用注册，进度和收集只存在你的浏览器里，清除浏览器资料就会消失。字体和 3D 程序从 Google Fonts 和 cdnjs 载入，它们可能会记录一般的连线资料。|Tidak perlu mendaftar. Kemajuan dan koleksi disimpan dalam pelayar anda sahaja dan akan hilang jika data pelayar dipadam. Fon dan program 3D dimuatkan dari Google Fonts dan cdnjs, yang mungkin merekodkan data sambungan biasa.|There is no sign-up. Your progress and collections stay in your browser only, and are lost if you clear its data. Fonts and the 3D library load from Google Fonts and cdnjs, which may log ordinary connection data.
泰国|Thailand|Thailand
亚娄|Arau|Arau
巴东勿刹|Padang Besar|Padang Besar
日得拉|Jitra|Jitra
南北大道|Lebuhraya Utara-Selatan|North-South Expressway
不去|Tidak pergi|Not today
邦咯岛|Pulau Pangkor|Pangkor Island
走高渊|Ikut Nibong Tebal|Stay on for Nibong Tebal
南下霹雳|Ke selatan, Perak|South to Perak
想喝白咖啡、看山洞|mahu minum kopi putih dan melihat gua|want white coffee and cave temples
加霹雳|+ Perak|+ Perak
槟城加霹雳，火车可以搭到怡保。|Pulau Pinang dan Perak, dengan kereta api ke Ipoh.|Penang and Perak, with trains to Ipoh.
芽菜鸡|Ayam taugeh|Bean sprout chicken
白斩鸡配肥短爽脆的怡保芽菜，淋上豉油和麻油，配一碗河粉。|Ayam rebus dengan taugeh Ipoh yang gemuk dan rangup, disiram kicap dan minyak bijan, dimakan dengan kuetiau.|Poached chicken with plump, crunchy Ipoh bean sprouts, soy sauce and sesame oil, served with flat noodles.
怡保白咖啡|Kopi putih Ipoh|Ipoh white coffee
咖啡豆用棕榈牛油慢火烘焙，味道香滑，配烤面包最好。|Biji kopi disangai perlahan dengan marjerin minyak sawit, rasanya wangi dan lembut. Paling sesuai dengan roti bakar.|The beans are slow-roasted with palm oil margarine for a smooth, fragrant cup. Best with toast.
金宝鸡仔饼|Biskut ayam Kampar|Kampar chicken biscuits
又甜又咸的薄脆饼，是金宝有名的手信。|Biskut nipis yang manis dan masin, buah tangan terkenal dari Kampar.|Thin, crisp, sweet and salty biscuits, a well-known gift from Kampar.
坐渡轮去邦咯岛玩。|Naik feri ke Pulau Pangkor.|Ferry trips to Pangkor Island.
洗琉琅小游戏：把锡米洗出来，照锡价卖钱。|Permainan mendulang: cari bijih timah dan jual ikut harga semasa.|Panning game: wash out tin ore and sell it at the current price.
坐渡轮去邦咯岛玩一天？玩完就回来，不影响下一回合。|Naik feri ke Pulau Pangkor untuk sehari? Anda akan balik semula, giliran seterusnya tidak terjejas.|Take the ferry to Pangkor Island for the day? You will be back in time for your next turn.
去玩 {0}|Pergi, {0}|Go for {0}
在邦咯岛浮潜看鱼，得 50 点券，运气升一级。|Snorkel di Pulau Pangkor, dapat 50 mata dan tuah naik.|Snorkelled at Pangkor Island, 50 points and better luck.
在邦咯岛吃海鲜、买鱼干，得一张卡片和 20 点券。|Makan makanan laut dan beli ikan kering di Pulau Pangkor, dapat satu kad dan 20 mata.|Ate seafood and bought dried fish on Pangkor Island, a card and 20 points.
在邦咯岛看日落，心情很好，运气升两级。|Melihat matahari terbenam di Pulau Pangkor, tuah naik dua tahap.|Watched the sunset on Pangkor Island, luck up two levels.
洗琉琅|Mendulang bijih timah|Tin panning
第 {0} 次，共 3 次。白点走到中间绿色时按「停」，锡米最多。|Cubaan {0} daripada 3. Tekan "Berhenti" apabila titik putih berada di tengah kawasan hijau untuk bijih paling banyak.|Try {0} of 3. Press "Stop" when the white dot is in the green middle for the most tin.
已洗到 {0} 斤|Sudah dapat {0} kati|{0} catties so far
停！|Berhenti!|Stop!
今天的锡价是平时的 {0} 倍。|Harga bijih timah hari ini {0} kali harga biasa.|Today's tin price is {0} times normal.
洗到 {0} 斤锡米，卖得 {1}。|Dapat {0} kati bijih timah, dijual dengan harga {1}.|Panned {0} catties of tin and sold them for {1}.
锡价变成平时的 {0} 倍，霹雳的地跟着调整收入。|Harga bijih timah kini {0} kali harga biasa. Pendapatan tanah di Perak ikut berubah.|Tin is now {0} times its normal price, and Perak lots earn to match.
经过怡保，喝了白咖啡，下回合多走 3 步，领奖金 {0}。|Lalu Ipoh dan minum kopi putih, giliran depan bergerak 3 langkah lagi, bonus {0}.|Passing Ipoh with a white coffee: 3 extra steps next turn and a {0} bonus.
霹雳：|Perak:|Perak:
在 Design Village 选「南下霹雳」，走一圈海岸、怡保和太平，再回到高渊，也可以搭火车或自己开车去。经过怡保有白咖啡和奖金；霹雳每块地每月收锡矿钱，锡价每月不同。|Di Design Village, pilih "Ke selatan, Perak" untuk mengelilingi pantai, Ipoh dan Taiping sebelum kembali ke Nibong Tebal, atau naik kereta api atau pandu sendiri. Lalu Ipoh untuk kopi putih dan bonus. Setiap tanah di Perak memberi wang bijih timah setiap bulan, dan harganya berubah-ubah.|At Design Village, choose "South to Perak" to loop along the coast, Ipoh and Taiping and back to Nibong Tebal, or go by train or your own car. Passing Ipoh gives white coffee and a bonus. Every Perak lot earns tin money each month, at a price that keeps changing.
在{0}拥有 2 块地|Miliki 2 tanah di {0}|Own 2 lots in {0}
把一栋建筑盖到 {0} 层|Bina satu bangunan sehingga {0} tingkat|Build one building up to level {0}
拥有 {0} 种不同用途的地|Miliki tanah dengan {0} jenis kegunaan|Own lots of {0} different types
拥有 {0} 家企业|Miliki {0} perusahaan|Own {0} enterprises
吃 {0} 次美食|Makan di gerai {0} kali|Eat local food {0} times
存到 {0} 点券|Kumpul {0} mata|Save up {0} points
一次收到 {0} 以上的过路费|Terima sewa {0} atau lebih sekali gus|Collect {0} or more in a single rent
停在{0}|Berhenti di {0}|Land on {0}
搭火车去{0}|Naik kereta api ke {0}|Take the train to {0}
坐一次渡轮或快船|Naik feri atau bot sekali|Take a ferry or boat once
本局任务：先完成的人领 {0} 和 40 点券|Tugasan: yang pertama siap dapat {0} dan 40 mata|Tasks: first to finish gets {0} and 40 points
还没有人完成|Belum disiapkan|Not done yet
{0}已完成|Disiapkan oleh {0}|Done by {0}
区域热潮：{0}|Kawasan hangat: {0}|Hot zone: {0}
过路费加倍，停在那里得 20 点券，坐德士去只收三成车费。还有 {0} 回合。|Sewa dua kali ganda, 20 mata apabila berhenti di sana, dan teksi ke sana hanya 30% harga. Tinggal {0} pusingan.|Double rents, 20 points for landing there, and taxis there cost only 30%. {0} rounds left.
完成任务「{0}」，领 {1} 和 40 点券！|Tugasan "{0}" siap, dapat {1} dan 40 mata!|Task done: {0}. Collected {1} and 40 points!
三个任务都是我完成的！再领 {0}。|Ketiga-tiga tugasan saya siapkan! Dapat {0} lagi.|I finished all three tasks! Another {0} for me.
区域热潮：{0}过路费加倍，停在那里得 20 点券，坐德士去只收三成！|Kawasan hangat: sewa di {0} dua kali ganda, 20 mata apabila berhenti, teksi ke sana 30% sahaja!|Hot zone: rents in {0} double, 20 points for landing there, and taxis there cost just 30%!
热潮|Hangat|Hot
任务 {0}/3|Tugasan {0}/3|Tasks {0}/3
热潮 {0}|Hangat: {0}|Hot: {0}
任务和热潮|Tugasan dan kawasan hangat|Tasks and hot zone
快速跳过|Langkau|Skip
电脑回合：自动快进|Giliran komputer: laju automatik|Computer turns: fast-forward
电脑回合：正常播放|Giliran komputer: biasa|Computer turns: normal
电脑回合会自动快进，和你有关的事才停下来。|Giliran komputer akan dilajukan, dan hanya perlahan apabila melibatkan anda.|Computer turns now fast-forward and slow down only when they involve you.
电脑回合改回正常播放。|Giliran komputer kembali biasa.|Computer turns are back to normal.
哪一州常被叫做「大马的米仓」？|Negeri manakah digelar "Jelapang Padi Malaysia"?|Which state is called "the rice bowl of Malaysia"?
柔佛|Johor|Johor
砂拉越|Sarawak|Sarawak
吉打有大片稻田，是大马主要的稻米产区。|Kedah mempunyai sawah yang luas dan merupakan pengeluar utama beras negara.|Kedah has vast paddy fields and is the country's main rice producer.
亚罗士打塔的造型像什么？|Menara Alor Setar menyerupai apa?|What is the Alor Setar Tower shaped like?
一束稻穗|Seikat padi|A bundle of rice stalks
一颗榴梿|Sebiji durian|A durian
一盏灯笼|Sebuah tanglung|A lantern
一艘船|Sebuah kapal|A ship
吉打盛产稻米，塔身像一束扎起来的稻穗。|Kedah terkenal dengan padi, jadi menara ini menyerupai seikat padi.|Kedah is rice country, so the tower looks like tied rice stalks.
怡保和金宝一带以前靠什么兴旺？|Apakah yang memajukan Ipoh dan Kampar dahulu?|What made Ipoh and Kampar rich in the past?
锡矿|Bijih timah|Tin
石油|Minyak|Oil
黄金|Emas|Gold
煤炭|Arang batu|Coal
近打谷曾经是世界有名的锡产区。|Lembah Kinta pernah menjadi kawasan bijih timah yang terkenal di dunia.|The Kinta Valley was once a world-famous tin field.
安顺斜塔原本是做什么用的？|Apakah kegunaan asal Menara Condong Teluk Intan?|What was the Leaning Tower of Teluk Intan built for?
储水|Menyimpan air|Storing water
关犯人|Mengurung banduan|Holding prisoners
导航|Panduan kapal|Guiding ships
天文台|Balai cerap|An observatory
它是 1885 年建的水塔，外形像一座宝塔。|Ia menara air yang dibina pada 1885 dan rupanya seperti pagoda.|It is a water tower built in 1885 that looks like a pagoda.
老师出题|Soalan guru|Teacher quiz
小考题库|Bank soalan|Quiz questions
一般题库|Soalan umum|General questions
电脑、机器视觉和本地知识|Komputer, penglihatan mesin dan pengetahuan tempatan|Computers, machine vision and local knowledge
C++ 题库|Soalan C++|C++ questions
程式设计基础|Asas pengaturcaraan|Programming basics
自己的题目|Soalan sendiri|My own questions
共 {0} 题|{0} soalan|{0} questions
还没有题目|Belum ada soalan|No questions yet
多久问一题|Kekerapan soalan|How often to ask
只在学院|Di kolej sahaja|College only
每 3 回合|Setiap 3 giliran|Every 3 turns
每回合|Setiap giliran|Every turn
编辑自己的题目|Edit soalan sendiri|Edit my questions
分享给学生|Kongsi dengan pelajar|Share with students
每题之间空一行。第一行写题目，第二行写正确答案，下面写 1 至 3 个错的答案。可以再加一行「说明：」。游戏会自动打乱答案。|Kosongkan satu baris antara soalan. Baris pertama ialah soalan, baris kedua jawapan betul, kemudian 1 hingga 3 jawapan salah. Boleh tambah satu baris "Nota:". Permainan akan mengocok jawapan.|Leave a blank line between questions. Line 1 is the question, line 2 the correct answer, then 1 to 3 wrong answers. You can add a line starting with "Note:". The game shuffles the answers.
读到 {0} 题|{0} soalan dibaca|{0} questions read
第 {0} 题格式不对|Format soalan {0} salah|Question {0} is not in the right format
第 {0} 题格式不对，请检查：每题要有题目、正确答案和 1 至 3 个错的答案，最多 60 题。|Format soalan {0} salah. Setiap soalan perlu ada soalan, jawapan betul dan 1 hingga 3 jawapan salah, maksimum 60 soalan.|Question {0} is not in the right format. Each one needs a question, the correct answer and 1 to 3 wrong answers, up to 60 questions.
C++ 用哪个指令在屏幕上显示文字？|Dalam C++, arahan manakah memaparkan teks pada skrin?|In C++, which command shows text on the screen?
cout 负责输出，cin 负责输入。|cout untuk output, cin untuk input.|cout is for output and cin is for input.
学生打开这个链接，就会用你的 {0} 道题。拿到链接的人都看得到题目和答案。|Pelajar yang membuka pautan ini akan menggunakan {0} soalan anda. Sesiapa yang ada pautan ini boleh melihat soalan dan jawapan.|Students who open this link will use your {0} questions. Anyone with the link can see the questions and answers.
链接比较长，有些聊天软件可能会截断。可以把题目分成两份。|Pautan ini panjang dan mungkin dipotong oleh sesetengah aplikasi. Boleh bahagikan soalan kepada dua set.|This link is long and some chat apps may cut it off. You can split the questions into two sets.
分享链接|Pautan kongsi|Share link
复制链接|Salin pautan|Copy link
链接已复制|Pautan disalin|Link copied
复制不到|Tidak dapat disalin|Could not copy
贴到 WhatsApp 或课程网页就可以了。|Tampal di WhatsApp atau halaman kursus.|Paste it into WhatsApp or your course page.
请长按链接，自己选取和复制。|Tekan lama pada pautan untuk memilih dan menyalin.|Press and hold the link to select and copy it.
读不到题目|Soalan tidak dapat dibaca|Could not read the questions
链接可能不完整，请老师再发一次。|Pautan mungkin tidak lengkap. Minta guru hantar semula.|The link may be incomplete. Ask your teacher to send it again.
老师给你 {0} 道题|Guru memberi anda {0} soalan|Your teacher sent {0} questions
要在这台设备上使用吗？{0}|Gunakan pada peranti ini? {0}|Use them on this device? {0}
原本自己的题目会被换掉。|Soalan sendiri yang sedia ada akan diganti.|Your current questions will be replaced.
老师考考你|Soalan daripada guru|Quiz from your teacher
得 25 点券和 {0}。|Dapat 25 mata dan {0}.|You get 25 points and {0}.
没关系，得 5 点券，下次再试。|Tidak mengapa, dapat 5 mata. Cuba lagi nanti.|Never mind, 5 points. Try again next time.
小考成绩|Keputusan kuiz|Quiz results
{0}答对 {1} 题，共 {2} 题|{0} menjawab {1} daripada {2} dengan betul|{0} got {1} of {2} right
答错的题目，再看一次|Soalan yang salah, lihat semula|Look again at the ones you missed
保存|Simpan|Save
吉打内陆|Pedalaman Kedah|Inland Kedah
霹雳内陆|Pedalaman Perak|Inland Perak
巴东色海|Padang Serai|Padang Serai
乌鲁乐岗温泉|Air Panas Ulu Legong|Ulu Legong Hot Springs
锡县|Sik|Sik
柏里斯湖|Tasik Beris|Beris Lake
佩杜湖|Tasik Pedu|Pedu Lake
巴东得腊|Padang Terap|Padang Terap
黑木山|Bukit Kayu Hitam|Bukit Kayu Hitam
樟仑|Changlun|Changlun
竹城|Bukit Selambau|Bukit Selambau
牛仑|Gurun|Gurun
稻田风光|Sawah Padi|Paddy View
丹绒马林|Tanjung Malim|Tanjung Malim
打巴|Tapah|Tapah
美罗|Bidor|Bidor
华都牙也|Batu Gajah|Batu Gajah
和丰|Sungai Siput|Sungai Siput
宜力|Gerik|Gerik
皇家柏隆|Royal Belum|Royal Belum
天猛莪湖|Tasik Temenggor|Lake Temenggor
司南马|Selama|Selama
峇眼色海|Bagan Serai|Bagan Serai
马登|Matang|Matang
甘文丁|Kamunting|Kamunting
走内陆，去居林和泰国边界|Ikut pedalaman, ke Kulim dan sempadan Thailand|Go inland to Kulim and the Thai border
直接北上，去亚罗士打|Terus ke utara, ke Alor Setar|Straight north to Alor Setar
走海岸，去实兆远和怡保|Ikut pantai, ke Sitiawan dan Ipoh|Follow the coast to Sitiawan and Ipoh
抄近路，去太平|Jalan pintas ke Taiping|Short cut to Taiping
想看湖和水果园|mahu melihat tasik dan dusun buah|want to see lakes and orchards
想看雨林和犀鸟|mahu melihat hutan hujan dan burung enggang|want to see rainforest and hornbills
联机对战|Main dalam talian|Play online
离开房间|Keluar bilik|Leave room
离开房间？|Keluar bilik?|Leave the room?
你走了以后，电脑会代你玩。房主离开的话，大家都要停下来。|Jika anda keluar, AI akan bermain untuk anda. Jika tuan rumah keluar, permainan berhenti untuk semua.|If you leave, the AI plays for you. If the host leaves, the game stops for everyone.
等{0}行动…|Menunggu {0}…|Waiting for {0}…
{0} 秒后自动选择|Pilihan automatik dalam {0} saat|Auto-choice in {0} s
{0} 秒后自动掷骰子|Dadu dibaling dalam {0} saat|Auto-roll in {0} s
{0}断线了，电脑先代打。|{0} terputus. AI ambil alih buat sementara.|{0} lost connection. The AI takes over for now.
找不到这个房间。请检查号码，或请房主重新开房。|Bilik tidak dijumpai. Semak nombor atau minta tuan rumah buka bilik baharu.|Room not found. Check the number or ask the host to open a new room.
连线程序载入失败，请检查网络。|Program sambungan gagal dimuatkan. Semak rangkaian anda.|The connection program did not load. Check your network.
连不上连线服务。请检查网络，或换成手机数据再试。联机只能在公开网址玩。|Tidak dapat menyambung. Semak rangkaian atau cuba data mudah alih. Mod ini hanya berfungsi di laman web awam.|Could not connect. Check your network or try mobile data. Online play works only on the public website.
玩家 {0}|Pemain {0}|Player {0}
房主|Tuan rumah|Host
你|Anda|You
移除|Keluarkan|Remove
电脑对手 {0} 位|{0} lawan AI|{0} AI opponents
电脑对手|Lawan AI|AI opponents
选你的角色|Pilih watak anda|Choose your character
{0} 个月|{0} bulan|{0} months
正在开房间…|Membuka bilik…|Opening a room…
你的房间|Bilik anda|Your room
朋友按「联机对战」，再输入这个号码：|Rakan tekan "Main dalam talian" dan masukkan nombor ini:|Friends tap "Play online" and enter this number:
分享加入链接|Kongsi pautan|Share the join link
房主要一直开着这个画面。每一步最多等 60 秒，之后自动选择。玩家的设备会直接连线，对方的设备可能得知你的网络地址，请只和认识的人玩。|Tuan rumah perlu biarkan skrin ini terbuka. Setiap langkah menunggu paling lama 60 saat, kemudian dipilih secara automatik. Peranti pemain bersambung terus dan mungkin mengetahui alamat rangkaian anda, jadi mainlah dengan orang yang dikenali sahaja.|The host must keep this screen open. Each step waits up to 60 seconds, then a choice is made automatically. Players' devices connect directly and may learn your network address, so play only with people you know.
关掉房间|Tutup bilik|Close room
等人加入…|Menunggu pemain…|Waiting for players…
来玩槟威大亨！房间号 {0}|Jom main Taikun Pulau Pinang! Nombor bilik {0}|Come play Penang Tycoon! Room {0}
链接已复制。|Pautan disalin.|Link copied.
正在重新打开房间…|Membuka semula bilik…|Reopening the room…
等朋友连回来…|Menunggu rakan menyambung semula…|Waiting for friends to reconnect…
请等一下。|Sila tunggu.|Please wait.
连线不成功|Sambungan gagal|Connection failed
这个房间已经开局了。|Permainan dalam bilik ini sudah bermula.|This room's game has already started.
这个房间满了，最多 4 个人。|Bilik penuh. Maksimum 4 orang.|This room is full. The limit is 4 people.
房主把你移出房间了。|Tuan rumah telah mengeluarkan anda dari bilik.|The host removed you from the room.
房主关掉了房间。|Tuan rumah telah menutup bilik.|The host closed the room.
房间 {0}|Bilik {0}|Room {0}
等房主按「开始游戏」。|Tunggu tuan rumah menekan "Mula main".|Wait for the host to tap "Start game".
连上了|Bersambung|Connected
最多 4 个人，每人用自己的手机。一个人开房间，其他人输入房间号。|Sehingga 4 orang, masing-masing guna telefon sendiri. Seorang buka bilik, yang lain masukkan nombor bilik.|Up to 4 people, each on their own phone. One opens a room and the others enter its number.
你的名字|Nama anda|Your name
房间号|Nombor bilik|Room number
加入朋友的房间才要填|Isi untuk menyertai rakan sahaja|Only needed to join a friend
加入房间|Sertai bilik|Join room
开新房间|Buka bilik|Open a room
请先写你的名字。|Tulis nama anda dahulu.|Enter your name first.
房间号是 6 个数字。|Nombor bilik ialah 6 digit.|A room number has 6 digits.
正在加入…|Sedang menyertai…|Joining…
断线了，正在连回房间…|Terputus. Menyambung semula…|Disconnected. Reconnecting…
连不回房间。房主可能已经离开。|Tidak dapat menyambung semula. Tuan rumah mungkin sudah keluar.|Could not reconnect. The host may have left.
联机用 PeerJS 的公共服务帮大家找到对方，之后玩家的设备通常直接连线。你取的名字和游戏进度会传给同房的人，对方的设备也可能得知你的网络地址。请不要用真实全名，也只和认识的人玩。|Mod dalam talian menggunakan perkhidmatan awam PeerJS untuk mencari pemain, kemudian peranti biasanya bersambung terus. Nama pilihan anda dan kemajuan permainan dihantar kepada orang dalam bilik yang sama, dan peranti mereka mungkin mengetahui alamat rangkaian anda. Jangan guna nama penuh sebenar dan mainlah dengan orang yang dikenali sahaja.|Online play uses PeerJS's public service to help players find each other, after which devices usually connect directly. Your chosen name and the game's progress are sent to people in the same room, and their devices may learn your network address. Don't use your real full name, and play only with people you know.
全屏|Skrin penuh|Full screen
离开全屏|Keluar skrin penuh|Exit full screen
全屏玩|Main skrin penuh|Play full screen
iPhone 的浏览器没有全屏按钮，要先把游戏加到主屏幕：|Pelayar iPhone tiada butang skrin penuh. Tambah permainan ke Skrin Utama dahulu:|iPhone browsers have no full-screen button, so add the game to your Home Screen first:
用 Safari 打开公开网址，按「分享」。|Buka laman awam dalam Safari dan tekan "Share".|Open the public website in Safari and tap Share.
选「加入主屏幕」。|Pilih "Add to Home Screen".|Choose Add to Home Screen.
从主屏幕的图标打开，就是全屏。|Buka dari ikon di Skrin Utama untuk skrin penuh.|Open it from the new icon to play full screen.
主屏幕版的进度和 Safari 里的分开存，之前的进度不会带过去。|Kemajuan versi Skrin Utama disimpan berasingan daripada Safari, jadi kemajuan lama tidak dibawa.|The Home Screen version saves separately from Safari, so earlier progress does not carry over.
这里不能全屏。请用 Chrome 打开公开网址再试。|Skrin penuh tidak tersedia di sini. Buka laman awam dalam Chrome.|Full screen isn't available here. Open the public website in Chrome.
明德正校|SJK(C) Beng Teik|SJK(C) Beng Teik
合您广场|Gurney Plaza|Gurney Plaza
皇后湾广场|Queensbay Mall|Queensbay Mall
双威嘉年华广场|Sunway Carnival Mall|Sunway Carnival Mall
葛尼道的老牌广场|Pusat beli-belah ikonik Persiaran Gurney|Gurney Drive's classic mall
2001 年落成，楼高九层，就在新关仔角海边，从服装、书店到电影院都有。|Siap pada 2001 dengan sembilan tingkat di tepi laut Persiaran Gurney, ada pakaian, kedai buku dan pawagam.|Completed in 2001, nine floors by the Gurney seafront with fashion, books and a cinema.
逛完走去小贩中心吃晚餐|Selepas itu, makan malam di medan selera berdekatan|Walk over to the hawker centre for dinner
东南岛最大的广场|Pusat beli-belah terbesar di tenggara pulau|The southeast island's biggest mall
2006 年开幕，有四百多间店，走出去就是海边，对面是木蔻山岛。|Dibuka pada 2006 dengan lebih 400 kedai. Laut di depan pintu, menghadap Pulau Jerejak.|Opened in 2006 with over 400 shops. The sea is right outside, facing Jerejak island.
傍晚到海边看一桥|Lihat Jambatan Pertama dari tepi laut waktu senja|See the First Bridge from the shore at dusk
槟城新海滨广场|Pusat beli-belah tepi laut baharu|Penang's new waterfront mall
2026 年 10 月 29 日试营业，在牛汝莪海边的 The Light City，外面有 750 米长的海滨步道。|Pembukaan awal pada 29 Oktober 2026 di The Light City, Gelugor, dengan laluan tepi laut sepanjang 750 meter.|Soft-opened on 29 October 2026 at The Light City in Gelugor, with a 750-metre seafront promenade.
买杯饮料到步道吹海风|Beli minuman dan nikmati angin laut|Grab a drink and enjoy the sea breeze
威省人的周末去处|Destinasi hujung minggu Seberang Perai|The mainland's weekend spot
2007 年开幕，在诗布朗再也市中心，是威省人气很旺的广场。|Dibuka pada 2007 di pusat Seberang Jaya, antara pusat beli-belah paling popular di tanah besar.|Opened in 2007 in the heart of Seberang Jaya, and one of the mainland's busiest malls.
不用过桥，也能逛一整天|Seharian membeli-belah tanpa perlu menyeberang|A full day of shopping without crossing the bridge
露天名牌折扣村|Kampung jualan jenama terbuka|Open-air outlet village
2016 年开幕，在峇都交湾，是绿树环绕的露天折扣城，靠近二桥。|Dibuka pada 2016 di Batu Kawan, pusat jualan jenama terbuka di celah pokok hijau dekat Jambatan Kedua.|Opened in 2016 in Batu Kawan, an open-air outlet mall among trees near the Second Bridge.
天气好时来逛，记得带帽子|Datang ketika cuaca baik dan bawa topi|Come in good weather and bring a hat
渡海重生的华小|Sekolah yang menyeberang laut dan bangkit semula|The school that crossed the sea
1945 年由惠安人在槟岛创办，是战后槟城第一所新办的华小。1998 年只剩 89 名学生，经过 13 年努力，迁到大山脚百利镇，2012 年新校舍启用，如今学生超过一千两百人。|Diasaskan di pulau pada 1945 oleh komuniti Hui Ann, sekolah rendah Cina pertama yang ditubuhkan di Pulau Pinang selepas perang. Pada 1998 hanya tinggal 89 murid. Selepas 13 tahun usaha, sekolah berpindah ke Bukit Mertajam, bangunan baharu dibuka pada 2012, dan kini ada lebih 1,200 murid.|Founded on the island in 1945 by the Hui Ann community, the first new Chinese primary school in Penang after the war. By 1998 only 89 pupils remained. After 13 years of effort it moved to Bukit Mertajam, opened its new building in 2012, and now has over 1,200 pupils.
校名取自《大学》：明德新民，止于至善|Namanya daripada kitab klasik "Pembelajaran Agung"|Its name comes from the classic "Great Learning"
看电影|Tonton wayang|Watch a movie
心情大好，运气升一级|Hati gembira, tuah naik satu tahap|Good mood, luck goes up one level
运动鞋|Kasut sukan|Running shoes
新衣服|Baju baharu|New clothes
得 30 点券|Dapat 30 mata|Get 30 points
新手机|Telefon baharu|New phone
得 40 点券和两张卡片|Dapat 40 mata dan dua kad|Get 40 points and two cards
名牌包包|Beg berjenama|Designer bag
得 90 点券|Dapat 90 mata|Get 90 points
盲盒公仔|Kotak kejutan|Blind box toy
运气好得 60 点券，不好得 5 点券|60 mata jika bertuah, 5 jika tidak|60 points if lucky, 5 if not
办日用品|Barang dapur|Groceries
保健品|Makanan kesihatan|Health supplements
赶走坏神明，运气升一级|Halau dewa malang, tuah naik satu tahap|Drives off a bad spirit, luck up one level
雨伞|Payung|Umbrella
6 回合内不怕下雨减步|Hujan tidak melambatkan anda selama 6 pusingan|Rain won't slow you for 6 rounds
手信礼盒|Kotak ole-ole|Souvenir box
得一张卡片|Dapat satu kad|Get a card
{0}，要买什么？|{0}, nak beli apa?|{0}, what will you buy?
来到广场就要消费，每样都有好处。|Datang ke sini mesti berbelanja, setiap barang ada kelebihan.|You came to spend. Everything has its perk.
节日大减价，全场五折！|Jualan perayaan, semua separuh harga!|Festive sale, everything half price!
只逛不买，停车费 {0}|Cuci mata sahaja, parkir {0}|Just looking, parking {0}
逛{0}，买了{1}。{2}！|Beli {1} di {0}. {2}!|Bought {1} at {0}. {2}!
{0}好好逛，什么都没买。|Cuci mata di {0}, tak beli apa-apa.|Window shopping at {0}, bought nothing.
花钱消费，每样东西都有好处。节日期间全场五折。|Belanja untuk pelbagai kelebihan. Separuh harga semasa perayaan.|Spend money for perks. Half price during festivals.
参观校园，或捐款帮助学校。|Lawat sekolah, atau derma untuk membantunya.|Tour the school, or donate to help it.
明德新民，止于至善。你想做什么？|Budi pekerti mulia, sentiasa memperbaiki diri. Apa anda mahu buat?|Bright virtue, always improving. What would you like to do?
参观校园|Lawat sekolah|Tour the school
看学生表演，得 15 点券|Tonton persembahan murid, dapat 15 mata|Watch the pupils perform, get 15 points
捐款支持学校|Derma kepada sekolah|Donate to the school
运气升两级，再得一张卡片|Tuah naik dua tahap dan dapat satu kad|Luck goes up two levels, plus a card
捐款给明德正校，全校师生鼓掌！|Menderma kepada SJK(C) Beng Teik, semua bertepuk tangan!|Donated to SJK(C) Beng Teik, and the whole school applauds!
参观明德正校，看了学生的精彩表演。|Melawat SJK(C) Beng Teik dan menonton persembahan murid.|Toured SJK(C) Beng Teik and enjoyed the pupils' show.
选这个|Pilih|Choose
广场：|Pusat beli-belah:|Malls:
地图上有八座广场，停下来就要消费，每样东西都有好处，节日期间全场五折。大山脚的明德正校可以参观或捐款。|Ada lapan pusat beli-belah di peta. Berhenti untuk berbelanja, setiap barang ada kelebihan, dan separuh harga semasa perayaan. Di Bukit Mertajam, lawat atau derma kepada SJK(C) Beng Teik.|There are eight malls on the map. Stop and spend, everything has a perk, and it is half price during festivals. In Bukit Mertajam you can tour SJK(C) Beng Teik or donate.
一台相机|Sebuah kamera|A camera
朱振荣小时候，妈妈送他一台相机，让他爱上摄影。这也成了日后「让机器看世界」的种子。|Semasa kecil, Chu Jenn Weng menerima sebuah kamera daripada ibunya dan jatuh cinta dengan fotografi. Itulah benih idea "mesin yang melihat".|As a boy, Chu Jenn Weng was given a camera by his mother and fell in love with photography. It planted the seed of machines that see.
实习时大开眼界|Terpegun semasa latihan industri|An eye-opening internship
在惠普实习时，他看到相机连着机器，引导机械臂在一瞬间夹起细小的零件，准确放到另一个位置。|Semasa latihan industri di Hewlett-Packard, dia melihat kamera memandu lengan robot mengambil komponen kecil dan meletakkannya dengan tepat dalam sekelip mata.|Interning at Hewlett-Packard, he saw a camera guide a robot arm to pick up a tiny part and place it precisely in a split second.
车库的启发|Ilham dari garaj|Inspired by a garage
他参观了惠普起家的车库。两位工程毕业生能从车库走向世界，他相信马来西亚的工程毕业生也做得到。|Dia melawat garaj tempat HP bermula. Jika dua graduan kejuruteraan boleh bermula di situ, dia yakin graduan Malaysia juga mampu.|He visited the garage where HP began. If two engineering graduates could start there, he believed Malaysian graduates could do it too.
睡房里的公司|Syarikat di dalam bilik tidur|A company in a bedroom
1998 年，他和大学同学兼同事萧国栋，在槟城 Sungai Dua 一间约一百平方英尺的租来睡房起步。本钱两万令吉，向亲友借来，电脑只有一台。|Pada 1998, dia dan rakan universiti serta sekerja, Steven Siaw Kok Tong, bermula di bilik tidur sewa kira-kira 100 kaki persegi di Sungai Dua, Pulau Pinang, dengan RM20,000 yang dipinjam daripada keluarga dan kawan, serta sebuah komputer.|In 1998, he and Steven Siaw Kok Tong, his university mate and colleague, started in a rented bedroom of about 100 square feet in Sungai Dua, Penang, with RM20,000 borrowed from family and friends, and one computer.
三个人，六个月|Tiga orang, enam bulan|Three people, six months
曾在惠普实习的杨学宏加入，成为第一名员工。三人在睡房里日夜钻研，六个月做出第一个产品，再到工厂连装三天三夜。|Yeoh Shih Hoong, bekas pelatih HP, menyertai sebagai pekerja pertama. Mereka bertiga bekerja siang malam dan menyiapkan produk pertama dalam enam bulan, kemudian memasangnya di kilang selama tiga hari tiga malam.|Yeoh Shih Hoong, a former HP intern, joined as the first employee. The three worked day and night, built their first product in six months, then spent three days and nights installing it at the factory.
从睡房到「眼睛」大楼|Dari bilik tidur ke bangunan "mata"|From bedroom to the "eye"
2000 年，ViTrox 正式成立，2005 年上市，2018 年搬进峇都交湾的 Campus 2.0。从空中看，大楼就像一只眼睛。|ViTrox ditubuhkan secara rasmi pada 2000, disenaraikan pada 2005, dan berpindah ke Campus 2.0 di Batu Kawan pada 2018. Dari udara, bangunannya seperti sebiji mata.|ViTrox was formally founded in 2000, listed in 2005 and moved to Campus 2.0 in Batu Kawan in 2018. From above, the building looks like an eye.
把机会传下去|Mewariskan peluang|Passing it on
公司每年拨出净利的 1% 用在教育和慈善，2020 年起办教育，后来有了 ViTrox College。下一个从睡房起步的人，也许就是你。|Syarikat memperuntukkan 1% keuntungan bersih untuk pendidikan dan kebajikan, dan mula menawarkan pendidikan pada 2020, yang kemudian menjadi ViTrox College. Mungkin anda yang seterusnya bermula dari bilik tidur.|The company sets aside 1% of net profit for education and charity. It moved into education in 2020, which led to ViTrox College. The next person to start in a bedroom might be you.
ViTrox 创办故事|Kisah pengasas ViTrox|The ViTrox founders' story
看创办故事|Baca kisah pengasas|Read the founders' story
第 {0} 幕，共 {1} 幕|Babak {0} daripada {1}|Part {0} of {1}
下一幕|Seterusnya|Next
上一幕|Sebelumnya|Back
说完了|Tamat|The end
资料来自 ViTrox 官网和公开报道。|Sumber: laman web ViTrox dan laporan media.|Sources: the ViTrox website and press reports.
听完创办故事，深受鼓舞！得 30 点券，运气升一级。|Terinspirasi oleh kisah pengasas! 30 mata dan tuah naik.|Inspired by the founders' story! 30 points and luck goes up.
ViTrox 最早是在哪里起步的？|Di manakah ViTrox bermula?|Where did ViTrox start out?
一间租来的睡房|Bilik tidur sewa|A rented bedroom
一座大工厂|Sebuah kilang besar|A big factory
一间购物广场|Sebuah pusat beli-belah|A shopping mall
一艘渡轮|Sebuah feri|A ferry
1998 年，从 Sungai Dua 一间约一百平方英尺的睡房开始。|Bermula pada 1998 di bilik tidur kira-kira 100 kaki persegi di Sungai Dua.|It began in 1998 in a bedroom of about 100 square feet in Sungai Dua.
ViTrox 的创业本钱是多少？|Berapakah modal permulaan ViTrox?|How much money did ViTrox start with?
两万令吉|RM20,000|RM20,000
两百万令吉|RM2 juta|RM2 million
两千万令吉|RM20 juta|RM20 million
两令吉|RM2|RM2
这笔钱是向家人和朋友借来的。|Wang itu dipinjam daripada keluarga dan kawan.|It was borrowed from family and friends.
是什么启发朱振荣想到机器视觉？|Apakah yang mengilhamkan Chu Jenn Weng tentang penglihatan mesin?|What inspired Chu Jenn Weng towards machine vision?
相机引导机械臂|Kamera memandu lengan robot|A camera guiding a robot arm
会唱歌的玩具|Mainan yang menyanyi|A singing toy
自动售卖机|Mesin layan diri|A vending machine
电风扇|Kipas angin|An electric fan
他在惠普实习时看到这个技术，十分震撼。|Dia melihatnya semasa latihan industri di HP dan sangat kagum.|He saw it as an intern at HP and was amazed.
`;
// 景点：格子名|标题|介绍|推荐
const SPOT_MS=`
巴东色海|Pekan di jalan ke Kulim|Pekan kecil di selatan Kedah, di jalan dari Butterworth ke Kulim. Ramai penduduk bekerja di Kulim dan Seberang Perai.|Singgah untuk makan jika lalu di sini
乌鲁乐岗温泉|Air panas yang dibuka hingga malam|Kolam air panas semula jadi di luar Baling, dengan kolam yang berlainan suhu dan dikelilingi bukit hijau.|Rendam kaki dahulu dan jangan berendam terlalu lama
锡县|Ladang anggur di tepi tasik|Sungai Muda, sungai terpanjang di Kedah, mengalir melalui Sik. Di tepi Tasik Beris ada ladang anggur, sesuatu yang jarang di kawasan tropika.|Nikmati jus anggur di tepi tasik
佩杜湖|Tasik buatan terbesar di Kedah|Takungan besar yang dikelilingi hutan hujan. Airnya mengairi sawah di Dataran Muda.|Sesuai untuk memancing dan berkhemah
巴东得腊|Daerah sempadan di kawasan hutan|Daerah di timur laut Kedah yang bersempadan dengan Thailand. Tasik Pedu terletak di daerah ini.|Isi minyak penuh sebelum masuk ke kawasan bukit
黑木山|Pintu masuk ke Thailand|Hujung paling utara Lebuhraya Utara-Selatan. Selepas pusat pemeriksaan ini ialah Thailand.|Jangan lupa bawa pasport
樟仑|Pekan di sebelah universiti|Pekan yang paling dekat dengan UUM. Pelajar selalu datang untuk makan dan membeli-belah.|Gerai makan meriah pada waktu malam
日得拉|Tempat berehat dalam perjalanan ke utara|Pusat daerah Kubang Pasu, di utara Alor Setar. Pertempuran Jitra pada 1941 berlaku di sini.|Berehat di sini sebelum ke Thailand
竹城|Peninggalan lama di tengah sawah|Kebanyakan penduduk menanam padi. Di bukit berhampiran juga ditemui tinggalan candi dari zaman Lembah Bujang.|Sawah paling cantik pada awal pagi
牛仑|Pekan industri di kaki Gunung Jerai|Pekan di tepi Lebuhraya Utara-Selatan dengan kilang motosikal. Gunung Jerai jelas kelihatan dari sini.|Mudah naik ke Gunung Jerai dari sini
丹绒马林|Tempat lahirnya para guru|Pekan paling selatan di Perak. Maktab Perguruan Sultan Idris dibuka di sini pada 1922, dan kini menjadi universiti pendidikan.|Bangunan lama di kampus sangat cantik
打巴|Simpang ke Cameron Highlands|Ramai yang membelok ke jalan bukit di sini untuk minum teh dan memetik strawberi di Cameron Highlands.|Jalan naik banyak selekoh, pandu perlahan
美罗|Jambu batu dan mi itik|Tempat berehat di jalan lama utara-selatan, terkenal dengan jambu batu tanpa biji, mi kaki itik dan biskut ayam.|Beli sebungkus jambu batu untuk perjalanan
华都牙也|Pekan lama di Lembah Kinta|Namanya bermaksud batu gajah. Pekan ini maju kerana bijih timah dan masih ada banyak bangunan zaman British, tidak jauh dari Kellie's Castle.|Lawati bersama Kellie's Castle
和丰|Pekan lama di tepi bukit|Pekan lama antara Kuala Kangsar dengan Ipoh. Darurat 1948 bermula selepas peristiwa berhampiran pekan ini.|Singgah di kedai kopi lama
宜力|Pintu ke hutan hujan|Pekan di utara Perak. Lebuhraya Timur-Barat ke Kelantan bermula di sini, begitu juga perjalanan ke Royal Belum.|Beli bekalan di pekan sebelum masuk ke hutan
皇家柏隆|Hutan hujan berusia 130 juta tahun|Antara hutan hujan tertua di dunia. Kesemua 10 spesies burung enggang di Malaysia ada di sini, begitu juga bunga Rafflesia.|Mohon permit dahulu dan masuk dengan bot bersama pemandu
天猛莪湖|Tasik buatan kedua terbesar di Semenanjung|Terbentuk apabila empangan dibina pada 1970-an, seluas 15,200 hektar dengan banyak pulau kecil. Ada rumah bot untuk bermalam.|Paling cantik ketika kabus pagi
司南马|Dusun dan ladang getah|Pekan kecil di utara Perak dekat Kedah, dikelilingi dusun, ladang getah dan hutan.|Datang ketika musim durian
峇眼色海|Jelapang padi daerah Kerian|Pekan kecil di utara Perak yang dikelilingi sawah, antara kawasan padi yang terkenal di negara ini.|Pada musim menanam, sawah kelihatan seperti cermin besar
马登|Hutan paya bakau simpan|Hutan paya bakau simpan terbesar di Malaysia, diurus dengan terancang selama lebih seratus tahun.|Berjalan perlahan-lahan di laluan papan
甘文丁|Pekan bijih timah di sebelah Taiping|Dahulu maju kerana bijih timah dan kini mempunyai kawasan industri, beberapa kilometer dari Taman Tasik Taiping.|Dilalui dahulu jika ke Taiping dari lebuh raya
巴里文打|Pintu utara Perak|Hanya dipisahkan sungai dari Nibong Tebal, dikelilingi sawah padi yang luas. Penduduk berulang-alik setiap hari.|Sawah keemasan pada musim menuai
十八丁|Dapur arang dan kelip-kelip|Kampung nelayan di tepi hutan bakau Matang, dengan dapur arang tradisional. Pada waktu malam boleh naik bot melihat kelip-kelip.|Lawat dapur arang dahulu, kemudian naik bot pada waktu senja
实兆远|Pekan orang Foochow|Pada 1903, sekumpulan pendatang Foochow membuka tanah di sini. Kong piah dan mi suah wain merah ialah makanan terkenalnya.|Cuba kong piah yang baru keluar dari ketuhar pada waktu pagi
红土坎码头|Feri ke Pulau Pangkor dari sini|Lumut ialah pekan tepi laut. Feri ke Pulau Pangkor bertolak setiap hari, kurang sejam perjalanan.|Beli tiket pergi balik supaya mudah
直落巴迪|Pantai Lumut|Teluk yang melengkung dengan pasir halus, tempat penduduk berkelah dan mandi pada hujung minggu.|Datang waktu petang untuk matahari terbenam
安顺斜塔|Menara air yang condong|Dibina pada 1885, tingginya kira-kira 25 meter. Asalnya menara air, rupanya seperti pagoda lapan tingkat, dan condong kerana tanahnya mendap.|Lebih cantik bergambar selepas lampu dipasang
安顺|Pekan lama di tepi Sungai Perak|Pekan pelabuhan sungai di hilir Sungai Perak, terkenal dengan chee cheong fun.|Banyak makanan ringan berhampiran menara condong
金宝|Daripada pekan lombong ke pekan universiti|Dahulu maju kerana bijih timah, kini ada universiti dan ramai pelajar. Biskut ayam dan ayam roti terkenal di sini.|Rumah kedai lama di pekan ini menarik
锡矿博物馆|Kisah bijih timah Lembah Kinta|Lembah Kinta pernah menjadi kawasan bijih timah yang terkenal di dunia. Muzium ini menunjukkan cara melombong, mendulang dan kehidupan pelombong.|Bayangkan betapa susahnya kerja pelombong dahulu
凯利古堡|Istana yang tidak siap|William Kellie Smith dari Scotland mula membinanya pada 1915. Rumah agam bata merah ini tidak siap selepas beliau meninggal dunia, dan ada banyak cerita tentangnya.|Pemandangan dari bumbung sangat cantik
三宝洞|Tokong gua dalam bukit batu kapur|Ipoh dikelilingi bukit batu kapur. Sam Poh Tong ialah antara tokong gua yang paling terkenal, dengan taman dan kolam kura-kura.|Pakai kasut yang selesa untuk menaiki tangga
怡保|Ibu negeri Perak|Bandar yang maju kerana bijih timah. Stesen kereta api lama, bandar lama dan mural semuanya menarik. Kopi putih dan ayam taugeh paling terkenal.|Minum kopi putih waktu pagi, jalan-jalan di bandar lama waktu petang
怡保旧街场|Rumah kedai lama dan kopi putih|Jalan yang penuh dengan rumah kedai lama, kedai kopi dan gerai kecil, dengan mural besar di dinding.|Kedai kecil di lorong paling menarik
乌布迪亚清真寺|Kubah emas yang besar|Masjid diraja di Kuala Kangsar dengan kubah emas dan menara putih, antara masjid tercantik di negara ini.|Berpakaian sopan dan elakkan waktu solat
瓜拉江沙|Bandar diraja Perak|Istana Sultan Perak terletak di sini. Ada pokok getah tua yang ditanam pada 1877, dan Kampung Sayong berhampiran membuat labu sayong yang hitam.|Duduk di tepi Sungai Perak menikmati pemandangan
玲珑谷|Tapak Warisan Dunia|Disenaraikan sebagai Tapak Warisan Dunia UNESCO pada 2012. Gua-guanya menyimpan kesan manusia purba, dan Perak Man ditemui di sini.|Lawati galeri arkeologi Lenggong dahulu
太平动物园|Zoo di dalam taman tasik|Terletak di dalam Taman Tasik Taiping, dikelilingi pokok besar dan tasik. Ada juga safari malam.|Elakkan panas tengah hari
太平|Bandar hujan dan pokok hujan|Terkenal sebagai bandar yang banyak hujan. Dahan pokok hujan berusia lebih seratus tahun menjulur ke atas jalan di tepi tasik. Landasan kereta api pertama negara bermula di sini.|Bawa payung, cantik juga ketika hujan
武吉美拉|Pulau orang utan di tasik|Ada tasik besar dan taman tema air. Sebuah pulau di tasik ini menjadi pusat pemuliharaan orang utan.|Kereta api melintasi tasik ini
居林|Pintu selatan Kedah|Kulim bersempadan dengan Seberang Perai dan mempunyai taman perindustrian teknologi tinggi pertama negara. Ramai yang berulang-alik antara Pulau Pinang dan Kulim untuk bekerja.|Ada laluan titian silara yang panjang di Sedim
居林科技园|Taman teknologi tinggi pertama negara|Ditubuhkan pada 1996, Kulim Hi-Tech Park ialah taman perindustrian teknologi tinggi pertama di Malaysia. Di sini dibuat wafer, sel suria dan komponen elektronik.|Jalan sesak pada waktu pergi dan balik kerja
华玲|Pekan bukit dan air panas|Pekan berbukit dekat sempadan Thailand, dikelilingi bukit batu kapur, dengan kolam air panas semula jadi berhampiran.|Berendam pada awal pagi paling nyaman
北方大学|Universiti di tengah hutan hijau|Ditubuhkan pada 1984 sebagai universiti awam keenam negara, UUM terkenal dengan bidang pengurusan. Kampus seluas 1,061 hektar di Sintok ini berdekatan sempadan Thailand dan dikelilingi hutan.|Kampusnya luas, paling mudah dengan kereta atau basikal
亚罗士打塔|Pemandangan sawah dari atas|Menara telekomunikasi setinggi 165.5 meter ini menyerupai seikat padi. Dari tingkat tinjau, nampak sawah di sekeliling bandar.|Naik pada waktu senja untuk matahari terbenam dan lampu bandar
亚罗士打|Ibu negeri Kedah|Bandar diraja dan pusat pentadbiran Kedah, dengan istana lama, rumah kedai dan Pekan Rabu yang meriah.|Cuba laksa Kedah dan kuih tradisional
查希尔清真寺|Lima kubah hitam|Siap pada 1912, antara masjid tertua dan tercantik di Malaysia, bergaya Moorish dengan lima kubah hitam yang besar.|Berpakaian sopan dan elakkan waktu solat
稻米博物馆|Kisah jelapang padi|Bangunannya seperti bakul padi, dan di dalamnya ada mural sawah 360 darjah tentang sejarah penanaman padi.|Gua di Gunung Keriang terletak di sebelah
瓜拉吉打码头|Bot ke Langkawi bertolak dari sini|Pekan nelayan dengan kota lama dan makanan laut. Dalam dunia sebenar, bot ke Langkawi bertolak setiap hari dan mengambil masa kira-kira dua jam setengah.|Makan makanan laut dahulu sebelum menaiki bot
日莱峰|Gunung paling terkenal di Kedah|Dari atas nampak sawah dan pantai, dan pada hari cerah nampak juga Pulau Pinang dan Langkawi. Udaranya sejuk.|Jalan berliku, berhati-hati ketika hujan
布央谷|Kerajaan dagang lebih seribu tahun dahulu|Terletak di selatan Gunung Jerai, inilah kawasan arkeologi paling kaya di Malaysia. Seramik, batu bersurat dan binaan yang ditemui bertarikh dari abad ke-5 hingga ke-14. Di Sungai Batu ada juga tapak peleburan besi dan jeti.|Lawati muzium arkeologi dahulu, kemudian empat tapak candi di luar
慕莫|Bakau di muara sungai|Muara Sungai Merbok mempunyai hutan bakau yang luas dan kampung nelayan. Boleh naik bot melihat burung.|Naik bot ketika air pasang
双溪大年|Antara bandar paling sibuk di Kedah|Bandar perniagaan dan perindustrian di selatan Kedah yang rapat dengan Pulau Pinang. Komuter Utara juga berhenti di sini.|Banyak makanan ringan di pekan lama
瓜埠码头|Pintu laut Langkawi|Kuah ialah pekan terbesar di Langkawi, tempat bot dari Kedah dan Perlis berlabuh. Feri terus dari Pulau Pinang terhenti sejak pandemik. Kini orang terbang dari Pulau Pinang, atau menaiki feri dari Kedah atau Perlis.|Dataran Lang hanya beberapa langkah dari jeti
免税购物城|Membeli-belah di pulau bebas cukai|Langkawi menjadi pulau bebas cukai pada 1987. Coklat, peralatan dapur dan minyak wangi antara buah tangan popular.|Ada had untuk barang bebas cukai yang dibawa keluar, semak dahulu
珍南海滩|Pantai paling meriah di pulau|Pantai pasir putih yang panjang, dengan restoran, hotel dan sukan air. Ramai datang menonton matahari terbenam.|Mandi laut pada waktu petang dan tunggu matahari terbenam
兰卡威机场|Cara paling cepat|Lapangan terbang di tepi laut, tidak jauh dari Pantai Cenang. Penerbangan dari Pulau Pinang kira-kira empat puluh minit.|Pilih tempat duduk tepi tingkap untuk melihat gugusan pulau
兰卡威缆车|Naik ke Gunung Machinchang|Kereta kabel mendaki Gunung Machinchang, yang batuannya berusia lebih 500 juta tahun. Di puncak ada Jambatan Langit yang melengkung, seolah-olah terapung di udara.|Kabus kurang pada waktu pagi, dan operasi berhenti apabila angin kuat
七仙井|Lagenda puteri mandi|Air terjun ini membentuk tujuh kolam bersambung. Menurut lagenda, puteri kayangan mandi di sini.|Batu licin, pakai kasut yang sesuai
黑沙滩|Mengapa pasirnya hitam|Pasirnya bercampur mineral berwarna gelap, jadi pantainya berjalur hitam dan putih.|Paling jelas ketika cuaca cerah
丹绒鲁|Pantai tenang di utara|Pokok ru, air cetek dan pulau batu kapur di kejauhan. Jauh lebih tenang daripada Pantai Cenang.|Boleh berjalan ke beting pasir ketika air surut
基林湿地|Batu kapur di tengah bakau|Naik bot melalui terusan bakau, dengan tebing batu kapur, gua dan helang berlegar. Pada 2007 Langkawi menjadi Geopark Global UNESCO pertama di Asia Tenggara, dan Kilim sebahagian daripadanya.|Pilih pengendali bot yang tidak memberi makan helang
巨鹰广场|Mercu tanda Langkawi|Patung helang gergasi di sebelah jeti menyambut pelawat. Nama Langkawi dikatakan berasal daripada helang dan warna perang kemerahan.|Cahaya pagi paling cantik untuk bergambar
峇央峇鲁工业区|Permulaan industri pembuatan Pulau Pinang|Bersebelahan Zon Perindustrian Bebas Bayan Lepas, zon perdagangan bebas pertama negara yang ditubuhkan pada 1972. Bandar Bayan Baru turut dibina, dan sawah bertukar menjadi kilang serta rumah.|Jalan sesak pada waktu pergi dan balik kerja, elakkan waktu itu
北海工业区|Kawasan industri lama di pinggir Butterworth|Diwakili Kawasan Perindustrian Mak Mandin, antara yang terawal di Seberang Perai. Dekat dengan pelabuhan dan landasan kereta api, mudah untuk menghantar barang.|Banyak makanan tempatan di pekan lama Butterworth
峇都交湾工业区|Pusat industri baharu Seberang Perai Selatan|Dahulu kawasan pertanian yang tenang, kini banyak syarikat antarabangsa membuat semikonduktor, alat perubatan dan elektronik di sini. Ibu pejabat ViTrox juga di Batu Kawan.|Cepat sampai melalui Jambatan Kedua, singgah juga di Design Village
大山脚火车站|Persimpangan rel Seberang Perai|Landasan dari Perai ke Bukit Mertajam dibuka pada 1899. Kini dua laluan Komuter Utara, ke Padang Besar dan ke Ipoh, bertemu di sini. ETS juga berhenti di stesen ini.|Perjalanan singkat ke barat sampai ke Butterworth untuk menaiki feri
光大|Menara KOMTAR|Menara bulat lebih 60 tingkat, mercu tanda George Town yang paling ketara. Pernah menjadi bangunan tertinggi negara apabila siap pada 1980-an. Dinamakan sempena Tun Abdul Razak, Perdana Menteri kedua.|Naik ke laluan kaca di puncak untuk melihat selat
槟岛码头|Pengkalan Weld dan feri|Tempat pertama yang anda lihat apabila naik feri dari Butterworth. Di sebelahnya ialah perkampungan jeti klan yang berusia seabad.|Boleh berjalan kaki ke jeti klan dan kawasan warisan
姓周桥|Perkampungan jeti klan|Pada akhir abad ke-19, pendatang dari Fujian membina rumah kayu di atas laut. Setiap jeti didiami satu marga. Jeti Chew ialah yang terbesar yang masih ada.|Berjalan ke hujung jeti waktu senja, dan hormati penduduk
打铜仔街|Jalan warisan dan mural|George Town disenaraikan sebagai Tapak Warisan Dunia UNESCO pada 2008. Pada 2012, pelukis Lithuania Ernest Zacharevic melukis "Kids on Bicycle" di sini.|Pusat Sun Yat Sen Pulau Pinang juga di jalan ini
汕头街|Jalan makanan Teochew|Siang hari ialah deretan kedai lama. Malamnya gerai dibuka dengan pelbagai makanan Teochew.|Koay chiap, tong sui dan char koay teow
关仔角|Padang Kota Lama dan Kota Cornwallis|Francis Light mendarat di kawasan ini pada 1786 dan kemudian membina Kota Cornwallis. Di sebelah padang ialah Dewan Bandaraya yang putih.|Ambil angin laut pada petang hari, kemudian makan di medan selera
新关仔角|Persiaran Gurney|Persiaran tepi laut yang paling terkenal, dengan bangunan tinggi di satu sisi, taman tepi laut dan medan selera di sisi lain.|Asam laksa, rojak dan cendol
丹绒道光|Tokong Tua Pek Kong Tanjung Tokong|Tokong lama di tepi laut yang memuliakan tiga perintis, Zhang Li, Qiu Zhaojin dan Ma Fuchun. Tempat penting bagi kepercayaan Tua Pek Kong di Asia Tenggara.|Upacara api pada bulan pertama kalendar Cina sangat terkenal
丹绒武雅|Masjid Terapung|Masjid ini dibina di atas tiang di tepi laut. Ketika air pasang, ia kelihatan terapung.|Paling cantik waktu matahari terbit dan senja, berpakaian sopan
夜市|Pasar malam Batu Ferringhi|Pada waktu malam, tepi jalan dipenuhi gerai pakaian, cenderamata dan makanan.|Jangan lupa tawar-menawar
峇都丁宜|Pantai Batu Ferringhi|Pantai paling popular di pulau ini, dengan banyak resort dan sukan air.|Main air pada petang, pasar malam selepas itu
直落巴巷|Taman rama-rama dan taman rempah|Kampung nelayan lama di barat laut pulau. Berdekatan taman rama-rama, taman rempah tropika dan empangan terbesar di pulau ini.|Sesuai untuk seharian bersama anak-anak
国家公园|Taman Negara Pulau Pinang|Ditubuhkan pada 2003 dan sering disebut taman negara terkecil di dunia. Ada tasik meromiktik yang jarang ditemui, air tawar di atas dan air masin di bawah tanpa bercampur.|Trek ke Pantai Kerachut untuk melihat tasik dan pusat penyu
双溪槟榔|Kampung nelayan pantai barat|Bahagian barat pulau lebih tenang, dengan kampung nelayan, sawah dan dusun.|Berbasikal santai di sini
亚依淡|Pekan Air Itam|Di kaki Bukit Bendera. Kawasan pasar penuh dengan gerai, dan di atas bukit ada Empangan Air Itam.|Asam laksa ialah hidangan utama
极乐寺|Pagoda Kek Lok Si|Dibina sejak 1890-an, antara tokong Buddha terbesar di Asia Tenggara. Pagoda tujuh tingkat siap pada 1930 dengan tapak gaya Cina, bahagian tengah Thai dan puncak Burma.|Seluruh tokong bercahaya pada malam Tahun Baru Cina
升旗山|Kereta api Bukit Bendera|Titik tertingginya 833 meter dan udaranya lebih sejuk. Kereta api kabel bermula pada 1923, lebih seabad lalu. Kawasan ini menjadi Rizab Biosfera UNESCO pada 2021.|Naik pada petang untuk matahari terbenam dan pemandangan malam
浮罗山背|Pekan dusun|Namanya bermaksud "belakang pulau". Ada dusun durian dan pala, sawah serta rumah kedai lama.|Durian ketika musimnya, laksa Balik Pulau pada bila-bila masa
浮罗勿洞|Kampung nelayan barat daya|Kampung kecil di hujung barat daya pulau. Bot berlabuh di muara dan tidak ramai pelancong.|Matahari terbenam
榴梿园|Dusun durian Balik Pulau|Durian Pulau Pinang banyak ditanam di lereng bukit dan dibiarkan gugur sendiri. Musim utama kira-kira Mei hingga Ogos.|Cuba Ang Heh, Hor Lor dan Musang King
直落公芭|Makanan laut pantai selatan|Pantai kampung nelayan di selatan pulau, dengan banyak restoran makanan laut.|Makan malam sambil melihat matahari terbenam
槟城机场|Lapangan Terbang Antarabangsa Pulau Pinang|Dibuka pada 1935, antara lapangan terbang tertua di Malaysia dan pintu masuk utama ke utara.|Tokong Ular berada berdekatan
峇六拜|Tokong Ular dan kawasan perindustrian|Tokong Ular dibina pada 1850 untuk Chor Soo Kong, dan ular kapak sering kelihatan di dahan. Sejak 1970-an, kawasan sekitarnya menjadi zon industri yang digelar Silicon Valley Timur.|Lihat sahaja, jangan sentuh ular
峇都茅|Tapak kaki Sam Poh dan Muzium Perang|Tokong tepi laut ini menyimpan tapak kaki besar pada batu, yang menurut lagenda ditinggalkan oleh Laksamana Cheng Ho. Kubu British di atas bukit kini Muzium Perang.|Jambatan Kedua bermula di sini
二桥|Jambatan Kedua Pulau Pinang|Panjangnya 24 km, 16.9 km di atas laut, jambatan terpanjang di Malaysia. Dibuka pada Mac 2014, menghubungkan Batu Maung dan Batu Kawan.|Sengaja dibina melengkung supaya pemandu kekal fokus
峇央峇鲁|Bandar baharu Bayan Baru|Berkembang bersama kawasan perindustrian. Pasar dan medan selera sibuk dari pagi hingga malam.|Sarapan di pasar
皇后湾|Queensbay dan Pulau Jerejak|Laut di sebelah pusat beli-belah. Pulau Jerejak di seberang pernah menjadi hospital kusta dan kemudian penjara.|Main layang-layang pada petang sambil melihat Jambatan Pertama
牛汝莪|Universiti Sains Malaysia|USM ditubuhkan pada 1969. Kampus utamanya dahulu berek tentera British dan penuh pokok besar.|Ada muzium di dalam kampus
一桥|Jambatan Pulau Pinang|Dibuka pada 1985, laluan jalan raya pertama antara pulau dan semenanjung. Panjangnya 13.5 km, 8.4 km di atas laut.|Pemandangan selat terbaik di bahagian tengah
渡轮|Feri Pulau Pinang|Feri antara Butterworth dan George Town mempunyai sejarah lebih seabad. Sebelum ada jambatan, semua orang bergantung padanya.|Lihat pemandangan George Town dari dek
北海|Butterworth lama dan Dewa Sembilan Maharaja|Ada lorong mural, Pantai Bersih dan Tokong Tow Boo Kong yang meriah semasa Pesta Dewa Sembilan Maharaja.|Lihat mural, kemudian matahari terbenam di pantai
北海中环|Hab pengangkutan|Kereta api, bas ekspres dan feri bertemu di sini. Ada kereta api elektrik terus dari Kuala Lumpur.|Turun kereta api dan naik feri, cara klasik masuk ke bandar
北赖|Sungai Perai dan jambatannya|Kawasan industri lama Seberang Perai dan hujung tanah besar Jambatan Pertama. Ada juga jambatan kabel merentasi Sungai Perai.|Dari sini naik jambatan ke pulau
诗布朗再也|Taman Burung Pulau Pinang|Lihat burung enggang, kakak tua dan banyak lagi dari dekat. Tempat keluarga yang lama digemari.|Datang pagi, burung lebih aktif
武吉丁雅|Kawasan makan SP Tengah|Antara Bukit Mertajam dan Perai. Kawasan Juru berdekatan meriah dengan restoran pada waktu malam.|Ajak kawan makan malam
大山脚|Gereja St Anne dan Tokong Xuan Tian|Gereja St Anne bermula pada 1846 dan menjadi basilika kecil pada 2019. Pestanya setiap Julai menarik ramai penziarah. Tokong di pekan lama ialah pusat kepercayaan masyarakat Cina setempat.|Makanan pekan lama murah dan sedap
武拉必|Bukit Mertajam dan Cherok Tokun|Bukit setinggi 545 meter ini titik tertinggi di Seberang Perai. Di kakinya ada hutan rekreasi dengan anak sungai dan denai.|Mendaki awal pagi, bawa air dan penghalau nyamuk
峇东埔|Kawasan universiti|Ada kampus UiTM dan politeknik, jadi ramai pelajar dan banyak makanan murah.|Pasar malam hujung minggu
打昔汝莪|Bukit Katak (Frog Hill)|Kolam biru kehijauan di bekas lombong, dikelilingi tanah kemerahan seperti di planet lain. Tempat bergambar yang popular.|Pakai kasut tidak licin. Kolamnya dalam, jangan masuk air
稻田乐园|Sawah padi SP Utara|Bahagian utara Seberang Perai ialah jelapang padi Pulau Pinang. Warnanya bertukar dari hijau ke emas mengikut musim.|Paling cantik keemasan sebelum menuai
甲抛峇底|Pekan lama SP Utara|Kampung halaman Tun Abdullah Ahmad Badawi, Perdana Menteri kelima. Di luar pekan ialah sawah, dan ada masjid yang dinamakan sempena datuknya.|Lihat sawah dan nikmati masakan Melayu
槟榔东海|Tepi Sungai Muda|Antara sempadan paling utara Pulau Pinang. Di seberang Sungai Muda ialah Kedah.|Nikmati pemandangan sungai
峇都交湾|Bandar baharu di pintu Jambatan Kedua|Dahulu dikelilingi sungai dan perlu naik bot untuk keluar masuk, dengan ladang tebu, getah dan kelapa sawit. Kini bandar industri dan perumahan baharu.|Lihat lampu Jambatan Kedua pada waktu malam
ViTrox|Ibu pejabat ViTrox, Campus 2.0|Diasaskan pada 2000 oleh alumni USM, membina peralatan penglihatan mesin yang mencari kecacatan untuk kilang semikonduktor dan elektronik. Berpindah ke Campus 2.0 pada 2018. Dari udara, bangunannya seperti mata, dengan panel solar di bumbung.|Fikirkan, bagaimana mesin "melihat" cip?
ViTrox College|Kolej di dalam taman perindustrian|Kolej swasta yang ditubuhkan oleh ViTrox di Batu Kawan. Menawarkan diploma elektronik, mekatronik, sains komputer dan perniagaan, dengan pembelajaran berasaskan kerja (WBL).|Berhenti di sini, jawab satu soalan dan menang mata
桂花城|Stadium Batu Kawan|Bandar Cassia ialah bandar baharu di Batu Kawan. Stadium Negeri Pulau Pinang berdekatan dibina untuk SUKMA 2000.|Beli-belah pada hujung minggu
武吉淡汶|Kampung makanan laut|Pekan makanan laut terkenal di selatan. Muaranya penuh dengan bot nelayan.|Ketam, udang dan ikan kukus
高渊|Kelip-kelip Sungai Kerian|Pekan lama berhampiran Sungai Kerian. Pada waktu malam boleh naik bot melihat kelip-kelip di pokok bakau.|Pilih malam tanpa bulan supaya lebih jelas
爪夷|Pekan luar bandar SP Selatan|Dahulu kawasan estet, kini masih ada ladang kelapa sawit dan kedai kampung lama.|Singgah minum kopi putih
双溪峇甲|Pekan gula lama|Pusat tanaman tebu pada abad ke-19. Keluarga Khaw meninggalkan rumah besar dan rumah leluhur di sini.|Lihat rumah lama dan pasar pagi
新邦安拔|Pekan simpang empat|Namanya bermaksud persimpangan empat jalan. Dekat dengan Lebuhraya Utara-Selatan dan berkembang pesat.|Ada pusat jualan jenama berdekatan
柔府|Laluan utama SP Tengah|Antara Perai dan Simpang Ampat, penuh dengan kilang dan restoran di tepi Lebuhraya Utara-Selatan.|Makan malam selepas kerja
孟光|Empangan Mengkuang|Empangan terbesar di Pulau Pinang, dengan laluan pejalan kaki dan latar bukit hijau. Ramai berjoging dan berbasikal pada waktu pagi.|Paling nyaman awal pagi
柏淡|Bandar baharu SP Utara|Bandar baharu yang berkembang di sebelah Kepala Batas, masih dikelilingi sawah.|Matahari terbenam di sawah
峇眼阿占|Tepi laut Butterworth|Kawasan lama di utara Butterworth dengan pemandangan George Town di seberang laut.|Matahari terbenam di Pantai Bersih
`;
const SPOT_EN=`
巴东色海|A town on the way to Kulim|A small town in southern Kedah on the road from Butterworth to Kulim. Many people here work in Kulim or Seberang Perai.|A good stop for a meal on the way
乌鲁乐岗温泉|Hot springs open into the night|Natural hot springs outside Baling, with pools of different temperatures and green hills all around.|Test the water with your feet and don't soak too long
锡县|A vineyard by the lake|The Muda, Kedah's longest river, runs through Sik. Beside Beris Lake is a vineyard, a rare sight in the tropics.|Sip grape juice by the lake
佩杜湖|Kedah's largest man-made lake|A big reservoir wrapped in rainforest. Its water feeds the paddy fields of the Muda plain.|Good for fishing and camping
巴东得腊|A border district in the hills|This district in northeast Kedah touches Thailand, and Pedu Lake lies inside it.|Fill the tank before heading into the hills
黑木山|The gateway to Thailand|The northern end of the North-South Expressway. Past the checkpoint is Thailand.|Remember your passport
樟仑|The town beside the university|The nearest town to UUM, where students come to eat and shop.|The food stalls are lively at night
日得拉|A rest stop on the way north|The seat of Kubang Pasu district, north of Alor Setar. The Battle of Jitra was fought here in 1941.|Take a break before Thailand
竹城|Old remains among the paddy|Most people here grow rice. Temple remains from the time of the Bujang Valley were found on a hill nearby.|The fields look best early in the morning
牛仑|An industrial town below Gunung Jerai|A town beside the expressway with a motorcycle factory and a clear view of Gunung Jerai.|An easy starting point for Gunung Jerai
丹绒马林|Where teachers are made|Perak's southernmost town. Sultan Idris Training College opened here in 1922 and later became a university of education.|The old campus buildings are lovely
打巴|The turn-off for Cameron Highlands|Many people take the hill road here to drink tea and pick strawberries in Cameron Highlands.|The climb has many bends, so drive slowly
美罗|Guava and duck noodles|A rest stop on the old north-south road, known for seedless guava, duck leg noodles and chicken biscuits.|Buy a bag of guava for the road
华都牙也|An old Kinta Valley town|The name means elephant rock. Tin built the town, and many British-era buildings remain, not far from Kellie's Castle.|Visit it together with Kellie's Castle
和丰|An old town by the hills|An old town between Kuala Kangsar and Ipoh. The Emergency of 1948 began after events near here.|Sit down in an old coffee shop
宜力|The door to the rainforest|A town in northern Perak. The East-West Highway to Kelantan starts here, and so do trips to Royal Belum.|Buy supplies in town before entering the forest
皇家柏隆|A rainforest 130 million years old|One of the oldest rainforests in the world, home to all 10 of Malaysia's hornbill species and to the Rafflesia.|Get a permit first and go in by boat with a guide
天猛莪湖|The Peninsula's second-largest man-made lake|Formed when a dam was built in the 1970s, it covers 15,200 hectares and is dotted with small islands. You can stay on a houseboat.|Loveliest in the morning mist
司南马|Orchards and rubber estates|A small town in northern Perak near Kedah, among orchards, rubber estates and forest.|Come in durian season
峇眼色海|Rice country in Kerian|A small town in northern Perak surrounded by paddy fields, in one of the country's well-known rice areas.|In planting season the fields are like a giant mirror
马登|A mangrove forest reserve|Malaysia's largest mangrove reserve, carefully managed for more than a hundred years.|Take your time on the boardwalk
甘文丁|A tin town next to Taiping|Once rich from tin and now home to an industrial area, a few kilometres from the Taiping Lake Gardens.|You pass it first when driving to Taiping
巴里文打|Perak's northern gateway|Just across the river from Nibong Tebal, among wide paddy fields. People cross over every day.|The fields turn gold at harvest time
十八丁|Charcoal kilns and fireflies|A fishing village beside the Matang mangroves, with traditional charcoal kilns and firefly boat trips at night.|See the kilns first, then take a boat at dusk
实兆远|A Foochow town|A group of Foochow settlers opened up land here in 1903. Kong piah buns and red wine noodles are the local favourites.|Go in the morning for buns fresh from the oven
红土坎码头|Ferries to Pangkor Island|Lumut is a seaside town with daily ferries to Pangkor Island, less than an hour away.|A return ticket is the easy choice
直落巴迪|Lumut's beach|A curved bay with fine sand, where locals swim and picnic at weekends.|Come in the evening for the sunset
安顺斜塔|A water tower that leans|Built in 1885 and about 25 metres high, it was a water tower that looks like an eight-storey pagoda. It leans because the ground sank.|Best photographed after the lights come on
安顺|Old town on the Perak River|A river port on the lower Perak River, known for its rice noodle rolls.|There are plenty of snacks near the leaning tower
金宝|From mining town to university town|It grew rich on tin and is now full of students. Chicken biscuits and curry chicken bread are famous here.|The old shophouses are worth a stroll
锡矿博物馆|The Kinta Valley tin story|The Kinta Valley was once a world-famous tin field. The museum shows how miners dug, panned and lived.|Imagine how hard the work was
凯利古堡|The castle that was never finished|Scottish planter William Kellie Smith began it in 1915. It was left unfinished after his death, with many tales about the brick mansion.|The view from the roof is lovely
三宝洞|A cave temple in a limestone hill|Ipoh is ringed by limestone hills. Sam Poh Tong is one of its best-known cave temples, with a garden and a tortoise pond.|Wear good shoes for the steps
怡保|The capital of Perak|A city built on tin. The old railway station, old town and murals are good to explore, and white coffee and bean sprout chicken are the stars.|White coffee in the morning, old town in the afternoon
怡保旧街场|Old shophouses and white coffee|Streets of old shophouses, coffee shops and stalls, with large murals on the walls.|The little shops in the lanes are the most fun
乌布迪亚清真寺|A great golden dome|The royal mosque of Kuala Kangsar, with a golden dome and white minarets, is one of the most beautiful in the country.|Dress modestly and avoid prayer times
瓜拉江沙|Perak's royal town|The Sultan of Perak's palace is here. The town has an old rubber tree planted in 1877, and nearby Sayong village makes black labu sayong pottery.|Sit by the Perak River and enjoy the view
玲珑谷|A World Heritage Site|Listed by UNESCO in 2012. Its caves hold traces of ancient people, and Perak Man was found here.|See the Lenggong archaeology gallery first
太平动物园|A zoo inside the lake gardens|It sits inside Taiping Lake Gardens among big trees and water, and has a night safari too.|Avoid the midday sun
太平|Rain city and old rain trees|Known for its rain. Century-old rain trees stretch over the lakeside road, and the country's first railway began in Taiping.|Bring an umbrella, it is pretty in the rain too
武吉美拉|Orangutan island on the lake|There is a big lake and a water park, and an island on the lake is an orangutan conservation centre.|Trains cross the lake here
居林|Kedah's southern gateway|Kulim borders the Penang mainland and has the country's first high-tech industrial park. Many people commute between Penang and Kulim.|There is a long treetop walk at nearby Sedim
居林科技园|The country's first high-tech park|Set up in 1996, Kulim Hi-Tech Park was Malaysia's first high-technology industrial park. It makes wafers, solar cells and electronic parts.|Roads are busy at the start and end of shifts
华玲|Hill town and hot springs|A hill town near the Thai border, ringed by limestone hills, with natural hot springs nearby.|An early morning soak is best
北方大学|A university in the forest|Founded in 1984 as the country's sixth public university, UUM is known for management studies. Its 1,061-hectare campus in Sintok lies near the Thai border, surrounded by greenery.|The campus is large, so go by car or bicycle
亚罗士打塔|Paddy fields from above|This 165.5-metre telecoms tower is shaped like a bundle of rice stalks. The deck looks out over fields on every side.|Go up at dusk for the sunset and the city lights
亚罗士打|The capital of Kedah|Kedah's royal town and seat of government, with an old palace, shophouses and the lively Pekan Rabu market.|Try the local laksa and traditional sweets
查希尔清真寺|Five black domes|Completed in 1912, it is one of Malaysia's oldest and most beautiful mosques, Moorish in style with five large black domes.|Dress modestly and avoid prayer times
稻米博物馆|The story of rice country|The building looks like a rice basket. Inside, a 360-degree mural of paddy fields tells the history of growing rice.|The caves of Gunung Keriang are next door
瓜拉吉打码头|Where boats leave for Langkawi|A fishing town with an old fort and seafood. In real life, boats to Langkawi leave daily and take about two and a half hours.|Have a seafood meal before you board
日莱峰|Kedah's best-known mountain|From the top you see paddy fields and the coast, and on clear days Penang and Langkawi too. The air is cool.|The road is winding, so take care in the rain
布央谷|A trading kingdom over a thousand years old|South of Gunung Jerai, this is Malaysia's richest archaeological area. The ceramics, inscriptions and buildings found here date from the 5th to the 14th century. Sungai Batu also has iron-smelting sites and jetty remains.|See the archaeology museum first, then the four temple ruins outside
慕莫|Mangroves at the river mouth|The Merbok estuary has wide mangrove forests and fishing villages, and boat trips for birdwatching.|High tide is best for boats
双溪大年|One of Kedah's busiest towns|A commercial and industrial town in southern Kedah with close ties to Penang. The northern Komuter trains stop here too.|The old town has plenty of snacks
瓜埠码头|Langkawi's sea gate|Kuah is the island's largest town, where boats from Kedah and Perlis come in. The direct ferry from Penang stopped with the pandemic, so today people fly from Penang or take a boat from Kedah or Perlis.|Eagle Square is a few steps from the jetty
免税购物城|Shopping on a duty-free island|Langkawi became duty-free in 1987. Chocolate, kitchenware and perfume are popular buys.|There are limits on taking duty-free goods off the island, so check first
珍南海滩|The island's liveliest beach|A long stretch of white sand with restaurants, hotels and water sports. Crowds gather for the sunset.|Swim in the afternoon and stay for sunset
兰卡威机场|The quickest way over|The airport sits by the sea, not far from Cenang Beach. The flight from Penang takes about forty minutes.|Take a window seat to see the islands before landing
兰卡威缆车|Up Mount Machinchang|The cable car climbs Mount Machinchang, whose rocks are over 500 million years old. Near the top is the curved SkyBridge, which feels like floating in the air.|Mornings are clearer, and it pauses in strong wind
七仙井|A legend of bathing fairies|The waterfall forms seven linked pools where, the legend goes, fairies come to bathe.|The rocks are slippery, so wear shoes with grip
黑沙滩|Why the sand is black|Dark minerals mixed into the sand give the beach its black and white streaks.|The contrast shows best on a sunny day
丹绒鲁|A quiet northern beach|Casuarina trees, shallow water and limestone islets in the distance. It is far calmer than Cenang.|At low tide you can walk out to the sandbanks
基林湿地|Limestone among the mangroves|Boats wind through mangrove channels past limestone cliffs and caves, with eagles circling above. In 2007 Langkawi became Southeast Asia's first UNESCO Global Geopark, and Kilim is part of it.|Choose a boat operator that does not feed the eagles
巨鹰广场|Langkawi's landmark|A giant eagle statue by the jetty spreads its wings to greet visitors. The island's name is said to come from the Malay words for eagle and reddish brown.|Morning light is best for photos
峇央峇鲁工业区|Where Penang's manufacturing began|Right next to the Bayan Lepas Free Industrial Zone, set up in 1972 as the country's first free trade zone. The new town of Bayan Baru grew with it, turning farmland into factories and homes.|Traffic is heavy at the start and end of shifts, so plan around it
北海工业区|An older industrial area beside Butterworth town|Represented here by the Mak Mandin industrial area, one of the earlier ones on the mainland. The port and the railway are close by, which makes shipping easy.|Old Butterworth town nearby has plenty of local food
峇都交湾工业区|The mainland south's new industrial hub|Once a quiet farming area, it now hosts many multinationals making semiconductors, medical devices and electronics. ViTrox has its headquarters in Batu Kawan too.|It is quick to reach by the Second Bridge, and Design Village is nearby
大山脚火车站|Where the mainland's lines meet|The railway from Prai to Bukit Mertajam opened in 1899. Today the two northern Komuter lines, to Padang Besar and to Ipoh, meet here, and ETS trains stop too.|It is a short ride west to Butterworth, where you can change to the ferry
光大|KOMTAR Tower|A round tower of over 60 floors and George Town's most visible landmark. It was the tallest in the country when finished in the 1980s, and is named after Tun Abdul Razak, the second prime minister.|Walk the glass skywalk at the top for views of the strait
槟岛码头|Weld Quay and the ferry|The first thing you see arriving by ferry from Butterworth. Next door are the clan jetties, water villages over a century old.|The clan jetties and heritage streets are within walking distance
姓周桥|The clan jetties|In the late 19th century, migrants from Fujian built wooden homes over the sea, one surname to each jetty. Chew Jetty is the largest that remains.|Walk to the end at dusk, and respect the residents
打铜仔街|Heritage streets and murals|George Town became a UNESCO World Heritage Site in 2008. In 2012, Lithuanian artist Ernest Zacharevic painted "Kids on Bicycle" here and started a mural craze.|The Sun Yat Sen museum is on this street too
汕头街|Teochew food street|Old shops by day. After dark the stalls light up with Teochew street food.|Koay chiap, sweet soups and char koay teow
关仔角|Esplanade and Fort Cornwallis|Francis Light landed near here in 1786, and Fort Cornwallis followed. Beside the seafront field stands the white City Hall.|Catch the evening breeze, then eat at the food court
新关仔角|Gurney Drive|Penang's best-known seafront drive, with towers on one side and a seaside park and hawker centre on the other.|Asam laksa, rojak and cendol
丹绒道光|Tanjung Tokong Tua Pek Kong Temple|An old seaside temple honouring three pioneers, Zhang Li, Qiu Zhaojin and Ma Fuchun. It is an important home of the Tua Pek Kong faith in Southeast Asia.|Its flame ceremony in the first lunar month is well known
丹绒武雅|Floating Mosque|The mosque stands on stilts by the shore. At high tide it seems to float on the water.|Best light at sunrise and dusk, dress modestly
夜市|Batu Ferringhi night market|After dark, the roadside by the beach fills with stalls selling clothes, souvenirs and snacks.|Remember to bargain
峇都丁宜|Batu Ferringhi beach|The island's most popular beach, lined with resorts and offering parasailing and water sports.|Swim in the afternoon, night market after
直落巴巷|Butterfly and spice gardens|An old fishing village in the northwest. Nearby are a butterfly park, a tropical spice garden and the island's largest dam.|A good full day out with children
国家公园|Penang National Park|Set up in 2003 and often called the world's smallest national park. It has a rare layered lake, fresh water above and seawater below, which do not mix.|Hike to Pantai Kerachut for the lake and turtle centre
双溪槟榔|West coast fishing village|The quieter side of the island, with fishing villages, paddy fields and orchards.|Explore slowly by bicycle
亚依淡|Air Itam town|At the foot of Penang Hill. Hawkers crowd around the market, and the Air Itam Dam lies uphill.|Asam laksa is the signature dish
极乐寺|Kek Lok Si pagoda|Begun in the 1890s, it is among Southeast Asia's largest Buddhist temples. The seven-storey pagoda of 1930 has a Chinese base, a Thai middle and a Burmese crown.|The whole temple lights up at Chinese New Year
升旗山|Penang Hill funicular|The highest point is 833 metres and the air is cooler. The funicular opened in 1923, over a century ago. The area became a UNESCO Biosphere Reserve in 2021.|Go up before sunset and stay for the night view
浮罗山背|Orchard town|The name means "back of the island". Expect durian and nutmeg orchards, paddy fields and old shophouses.|Durian in season, Balik Pulau laksa any time
浮罗勿洞|Southwest fishing village|A small village at the island's southwest tip, with boats moored in the river mouth and few tourists.|Come for the sunset
榴梿园|Balik Pulau durian orchards|Penang durians mostly grow on hillsides and are left to ripen and drop on their own. The main season is roughly May to August.|Try Ang Heh, Hor Lor and Musang King
直落公芭|South coast seafood|A fishing coast in the south of the island, with plenty of seafood restaurants.|Seafood dinner with a sunset
槟城机场|Penang International Airport|Opened in 1935, it is one of Malaysia's oldest airports and the main gateway to the north.|The Snake Temple is close by
峇六拜|Snake Temple and industrial zone|Built in 1850 for the deity Chor Soo Kong, the temple is known for pit vipers resting on its branches. Since the 1970s the area has grown into an industrial zone called the Silicon Valley of the East.|Look, but never touch the snakes
峇都茅|Sam Poh Footprint and War Museum|A seaside temple keeps a giant footprint in stone, said in legend to be Admiral Zheng He's. The old British fort on the hill is now a war museum.|The Second Bridge starts here
二桥|Second Penang Bridge|At 24 km, with 16.9 km over water, it is Malaysia's longest bridge. It opened in March 2014 and links Batu Maung with Batu Kawan.|Its curves were designed to keep drivers alert
峇央峇鲁|Bayan Baru new town|A town that grew with the industrial zone. The market and hawker centre are busy from morning to night.|Have breakfast at the market
皇后湾|Queensbay and Pulau Jerejak|The sea is right beside the mall. Jerejak island opposite was once a leprosy hospital, and later a prison.|Fly a kite at dusk with a view of the First Bridge
牛汝莪|Universiti Sains Malaysia|USM was founded in 1969. Its main campus was a British army barracks and is full of old trees.|There is a museum on campus
一桥|Penang Bridge|Opened in 1985, the first road link between the island and the peninsula. It is 13.5 km long, 8.4 km of it over water.|The cable-stayed middle has the best views
渡轮|Penang ferry|Ferries between Butterworth and George Town go back more than a century. Before the bridge, everyone relied on them.|Watch the George Town skyline from the deck
北海|Old Butterworth and the Nine Emperor Gods|Mural lanes, Pantai Bersih beach and the Tow Boo Kong Temple, which comes alive for the Nine Emperor Gods Festival.|Murals first, then a beach sunset
北海中环|Transport hub|Trains, express buses and ferries meet here. Electric trains run direct from Kuala Lumpur.|Step off the train and take the ferry, the classic way in
北赖|Perai River and its bridge|Seberang Perai's old industrial area and the mainland end of the First Bridge. A cable-stayed bridge also crosses the Perai River.|Cross to the island from here
诗布朗再也|Penang Bird Park|See hornbills, parrots and many other birds up close. A long-time favourite for families.|Go in the morning when the birds are active
武吉丁雅|Central mainland dining|Between Bukit Mertajam and Perai. The Juru area nearby is busy with restaurants at night.|Bring friends for dinner
大山脚|St Anne's Church and Xuan Tian Temple|St Anne's was founded in 1846 and became a minor basilica in 2019. Its July feast draws many pilgrims. The old town temple is the heart of the local Chinese community.|Old town snacks are cheap and authentic
武拉必|Bukit Mertajam hill and Cherok Tokun|At 545 metres this is the highest point on the Penang mainland. The forest park below has streams, tall trees and trails.|Climb early, bring water and insect repellent
峇东埔|University area|Home to a UiTM campus and a polytechnic, so there are many students and plenty of cheap food.|Weekend night market
打昔汝莪|Frog Hill|Blue-green pools in an abandoned mine, set in red earth like another planet. A popular photo spot.|Wear shoes with grip. The pools are deep, stay out of the water
稻田乐园|Northern paddy fields|The north of Seberang Perai is Penang's rice bowl. The fields turn from green to gold with the season.|Golden just before harvest
甲抛峇底|Old northern town|Hometown of the fifth prime minister, Tun Abdullah Ahmad Badawi. Paddy fields surround it, and a mosque bears his grandfather's name.|See the fields and enjoy Malay food
槟榔东海|By the Muda River|One of Penang's northern edges. Kedah lies across the Muda River.|Enjoy the river view
峇都交湾|New town at the Second Bridge|Once cut off by rivers and reached by boat, covered in sugar cane, rubber and oil palm. Now it is a new industrial and residential town.|See the Second Bridge lights at night
ViTrox|ViTrox headquarters, Campus 2.0|Founded in 2000 by USM alumni, ViTrox builds machine vision equipment that finds defects for chip and electronics factories. It moved to Campus 2.0 in 2018. From above the building looks like an eye, with solar panels on the roof.|Think about it, how does a machine "see" a chip?
ViTrox College|A college inside an industrial park|A private college set up by ViTrox in Batu Kawan. It offers diplomas in electronics, mechatronics, computer science and business, built around work-based learning (WBL).|Stop here to answer a question and win points
桂花城|Batu Kawan Stadium|Bandar Cassia is Batu Kawan's new township. The Penang State Stadium nearby was built for the 2000 Malaysia Games.|Weekend shopping
武吉淡汶|Seafood village|A well-known seafood town in the south, its river mouth full of fishing boats.|Crab, prawns and steamed fish
高渊|Kerian River fireflies|An old town near the Kerian River. At night, boats take you to see fireflies in the mangroves.|Pick a moonless night
爪夷|Southern countryside|Once plantation country. You can still see oil palm estates and old village shops.|Stop for a white coffee
双溪峇甲|Old sugar town|A centre of sugar cane planting in the 19th century. The Khaw family left a mansion and an ancestral hall here.|See the old houses and morning market
新邦安拔|Four-way junction town|The Malay name means "four-way junction". It is close to the North-South Expressway and growing fast.|There is a large outlet mall nearby
柔府|Central mainland crossroads|Between Perai and Simpang Ampat, packed with factories and restaurants beside the North-South Expressway.|Dinner after work
孟光|Mengkuang Dam|Penang's largest dam, with a lakeside path backed by green hills. People jog and cycle here in the morning.|Coolest in the early morning
柏淡|New northern town|A new township beside Kepala Batas, still ringed by paddy fields.|Sunset over the fields
峇眼阿占|Butterworth seafront|An old seaside district north of Butterworth, looking across to George Town.|Sunset at Pantai Bersih
`;
// ---- 查字典 ----
const DICT={},MISS=new Set();
for(const l of WORDS.split('\n'))if(l){const[a,b,c]=l.split('|');DICT[a]=[b,c]}
for(const n of N)if(!DICT[n.n]&&/[\u4e00-\u9fff]/.test(n.n))DICT[n.n]=[n.bm,n.bm];
[SPOT_MS,SPOT_EN].forEach((s,i)=>{for(const l of s.split('\n'))if(l){const[k,...t]=l.split('|');t.forEach((v,j)=>{(DICT[SPOT[k][j]]=DICT[SPOT[k][j]]||[])[i]=v})}});
let LANG='zh';try{const l=localStorage.getItem('binwei-lang');if(['zh','ms','en'].includes(l))LANG=l}catch(e){}
const LI=()=>LANG==='ms'?0:1, tr=v=>typeof v==='string'&&LANG!=='zh'&&DICT[v]?DICT[v][LI()]:v;
// _`…` 和 _('…')：只翻译标签外的文字，标签里的内容原样保留
const _=(a,...v)=>{const h=typeof a==='string'?a:a.reduce((s,q,i)=>s+'\u0001'+(i-1)+'\u0002'+q);if(LANG==='zh')return h.replace(/\u0001(\d+)\u0002/g,(x,i)=>v[i]);
 return h.split(/(<[^>]*>)/).map(t=>{if(t[0]==='<')return t.replace(/\u0001(\d+)\u0002/g,(x,i)=>v[i]);const c=t.trim();if(!c)return t;const ids=[];let k=c.replace(/\u0001(\d+)\u0002/g,(x,i)=>`{${ids.push(+i)-1}}`);
  if(DICT[k])k=DICT[k][LI()];else{if(/[\u4e00-\u9fff]/.test(k))MISS.add(k);k=k.replace(/，/g,', ').replace(/。/g,'. ').replace(/：/g,': ').replace(/！/g,'!').replace(/？/g,'?')}
  return t.match(/^\s*/)[0]+k.replace(/\{(\d+)\}/g,(x,i)=>tr(v[ids[i]]))+t.match(/\s*$/)[0]}).join('')};
