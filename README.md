# 槟威大亨

以槟岛和威省为棋盘的 3D 大富翁式网页游戏。2 到 4 人，可以对电脑，也可以轮流用同一台手机。

## 怎么打开

- **线上：** 开启 GitHub Pages 后，网址是 https://sclim999.github.io/monopolygameBMVersion/
- **本机：** 用浏览器打开 `index.html`。需要网络，因为 three.js 和标题字体从 CDN 载入。

开启 Pages：仓库 Settings → Pages → Source 选 “Deploy from a branch” → 分支 `main`，文件夹 `/ (root)` → Save。

## 文件

| 文件 | 内容 |
| --- | --- |
| `index.html` | 页面、样式 |
| `data.js` | 地图、地价、角色、卡片、事件、景点介绍、ViTrox College 小考题目 |
| `world.js` | 3D 地形、建筑、角色、镜头 |
| `game.js` | 规则、界面、电脑对手 |

不需要安装或编译。改文字、地价或题目，只要改 `data.js`。`QUIZ` 里每一题的第一个选项是正确答案，游戏会自动打乱顺序。

## 说明

- 进度和景点图鉴存在玩家自己的浏览器里。
- 角色、美术和音乐为原创；股市里的公司都是虚构的。
- 景点资料请在正式使用前再核对。

3D 使用 [three.js](https://threejs.org/) r128（MIT 授权）。
