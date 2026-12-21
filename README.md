# 蛋了个蛋

早餐主题的叠牌三消小游戏。支持手机触控和电脑鼠标，打开网页即可游玩。

## 怎么玩

点击没有被压住的牌，凑齐 3 张相同牌就能消除。暂存槽有 7 格。首次满槽会自动复活，左侧 3 张牌移到下方，点击就能取回。再次满槽则挑战失败。每局还能洗牌和撤回各一次。

第一关有 18 张牌。每次进入或重开第二关，游戏都会从「早餐牌桌」和「家务日常」中等概率抽取一个布局。两套布局各有 294 张牌和 14 种图案，洗牌时保留本局布局。每天首次通关任意一种第二关布局，会从还没收集的鸡蛋里随机抽取一枚，自动放入蛋筐。全套共 70 款。

蛋筐和音效设置保存在当前浏览器中。每日奖励按设备本地日期计算。不同浏览器或不同网站地址的收藏各自保存；开启云同步后，不同设备可以用同一个 GitHub 账号合并蛋筐收藏。

微信、QQ 等 App 的内置浏览器可能会清空本地存档。建议在 Chrome 或 Safari 中打开，并在游戏菜单中“添加到主屏幕”。游戏检测到微信 / QQ 内置浏览器时也会在顶部提示。

## 运行

下载项目并解压，用浏览器打开 `index.html`。也可以单独下载 `eggs-mobile.html`，用支持本地 HTML 的浏览器离线游玩。

## GitHub Pages

在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，选取 `main` 分支和 `/ (root)`，保存后即可使用页面上显示的站点链接。

## 安装到手机（离线打开）

第一次在有网时用 Chrome 或 Safari 打开站点，等页面加载完成（Service Worker 会缓存离线版），然后：

- **Android Chrome**：右上角菜单 → 添加到主屏幕 / 安装应用。
- **iPhone Safari**：分享 → 添加到主屏幕。

之后即使 GitHub Pages 偶尔打不开或断网，也可以从桌面图标打开缓存的单文件版。iPhone 主屏幕 Web App 的存储和 Safari 是分开的，需要在主屏幕图标里重新粘贴一次云同步令牌，蛋筐会从 Gist 拉回来。微信 / QQ 内置浏览器可能不支持或清理 Service Worker，建议用 Chrome / Safari。

## 云同步（可选）

蛋筐页的“云同步”会把收藏保存到你自己的 GitHub 私密 Gist：

1. 在 GitHub 的 **Settings → Developer settings → Personal access tokens → Tokens (classic)** 生成令牌（也可以直接打开游戏里的令牌链接），有效期尽量选长一些。
2. 勾选 **gist** 权限。如果使用 **Fine-grained tokens**，则在 **Account permissions** 中把 **Gists** 设为 **Read and write**。
3. 打开游戏 → 蛋筐 → 云同步，粘贴令牌并点“保存并同步”。另一台设备用同一个令牌即可自动合并收藏。

令牌只保存在当前浏览器，不会上传到本仓库；它只用于读写你的 Gist。微信 / QQ 清理浏览器数据时令牌也会被清掉，重新粘贴令牌即可从 Gist 取回收藏。丢失令牌后重新生成一个也能找回同一份存档。

## 更新离线版

修改 `index.html`、`style.css`、`game.js` 或 `assets/` 下的图案后，在项目根目录用 Node.js 运行 `node build-mobile.cjs`。它会重新生成 `eggs-mobile.html`，并自动把 `sw.js` 的缓存版本 `eggs-shell-vN` 加 1。上传时 `eggs-mobile.html` 和 `sw.js` 要一起更新；新增图标或修改清单时还要上传 `manifest.json` 和 `icons/`。
