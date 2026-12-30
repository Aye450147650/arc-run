# 弧光竞速（arc-run）

[![代码许可：MIT](https://img.shields.io/badge/code-MIT-green.svg)](LICENSE)
[![素材与品牌：保留所有权利](https://img.shields.io/badge/assets-No%20Commercial-red.svg)](LICENSE-ASSETS.md)
[![在线试玩](https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E8%AF%95%E7%8E%A9-GitHub%20Pages-blue.svg)](https://aye450147650.github.io/arc-run/)
[![基础检查](https://github.com/Aye450147650/arc-run/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Aye450147650/arc-run/actions/workflows/ci.yml)
[![最新版本](https://img.shields.io/badge/release-v1.2.0-orange.svg)](https://github.com/Aye450147650/arc-run/releases)
[![打开会话](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fabacus.jasoncameron.dev%2Fget%2Farcrun-byaye%2Fplay&query=%24.value&label=%E6%89%93%E5%BC%80%E4%BC%9A%E8%AF%9D&color=orange)](https://abacus.jasoncameron.dev/get/arcrun-byaye/play)
[![从知乎来](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fabacus.jasoncameron.dev%2Fget%2Farcrun-byaye%2Fsrc-zhihu&query=%24.value&label=%E4%BB%8E%E7%9F%A5%E4%B9%8E%E6%9D%A5&color=blue)](https://abacus.jasoncameron.dev/get/arcrun-byaye/src-zhihu)
[![直接打开](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fabacus.jasoncameron.dev%2Fget%2Farcrun-byaye%2Fsrc-direct&query=%24.value&label=%E7%9B%B4%E6%8E%A5%E6%89%93%E5%BC%80&color=lightgrey)](https://abacus.jasoncameron.dev/get/arcrun-byaye/src-direct)

微信小游戏 · 3D 赛车竞速。最近更新：**v1.2.0 车手成长、车库改装、多模式与多赛道（2026-12-23）**；2026-12-30 已同步开发者提供的更新网页版，保留历史访问统计。

**在线试玩：** https://aye450147650.github.io/arc-run/ （网页版，手机和电脑浏览器都能开，不上服务器也能跑，点开就是 3D 版）

**联机备用入口（腾讯云托管正式试玩版）：** [直接进入赛车房间入口](https://arcrun-d7gmzxpgeaa595b6e-1493666497.tcloudbaseapp.com/play/)。如果 GitHub Pages 联机服务握手失败，可使用此官方游戏试玩入口；两个网页端的服务来源限制可能不同。

> **👉 [点这里直接开玩](https://aye450147650.github.io/arc-run/)** —— 不下载、不注册，电脑和手机浏览器点开就能跑，3 秒进游戏。
>
> 玩完觉得有意思，麻烦点个 ⭐ **Star**；欢迎收藏；上方统计的是页面会话次数（可能包含重复与测试），不是去重玩家或完赛人数。玩出 bug、觉得手感不对、想要什么车或赛道，直接开个 [Issue](https://github.com/Aye450147650/arc-run/issues/new/choose) 骂我，我会改。

![试玩截图](preview.png)

## 项目简介

个人独立维护的开源项目：**代码逻辑采用 MIT 开源**，但**游戏素材与品牌（美术、关卡数据、音效、「弧光竞速 / Arc Run」名称标识）保留所有权利，禁止商业使用**——可以拿代码学、拿代码改、做出你自己的游戏，但不能拿这套画面和这个名字去赚钱或换皮上架（详见文末「许可证」）。核心是一份**零依赖、无构建步骤**的微信小游戏源码：`game.js` 单文件内联 Three.js（约 1.8MB），克隆下来用微信开发者工具导入即可编译运行，不需要 npm install，也不需要打包。

除了小游戏本体，仓库还附带几样可以直接用起来的东西：

- 浏览器能直接打开的网页试玩版（GitHub Pages 托管，`index.html`，与微信版同为 3D 立体互动版）
- 可选的自托管周榜中继服务（`relay.mjs` + `Dockerfile`，一条命令起容器，含 `/health` 探活）
- 每个版本的可导入发布包（Releases 附件）
- 一份写得比较细的联机协议说明（[docs/PROTOCOL.md](docs/PROTOCOL.md)），把端口、环境变量、消息字段、超时策略都落成文字

## 维护工作与需要辅助的地方

日常维护集中在这几类事情上：

| 维护工作 | 具体内容 | 难点 |
| --- | --- | --- |
| 玩法迭代 | 赛道、道具、车辆手感参数的调整 | 改完要人工跑完所有赛道 / 道具组合的回归，单文件源码 diff 很长，review 成本高 |
| 联机协议 | `relay.mjs` 与客户端的 WebSocket 消息格式必须严格对齐 | 一端改了字段，另一端没有编译期检查，只能靠实测 |
| 依赖安全 | 内联的 three.js 版本升级与许可证合规 | 内联后在文件里，常规依赖扫描工具看不到 |
| 发布流程 | 打 tag、写更新记录、生成可导入的工程包、同步文档 | 反复手工操作，容易漏项（端口这类细节就容易和文档走散） |

这些正是希望借助 Codex 减轻的部分：批量跑回归、审查单文件大 diff、检查联机协议两端字段是否一致、自动整理更新记录和发布说明。

## 玩法

- 手机横屏单手操作，虚拟摇杆左右变线，油门自动加速，撞车或超时即结束
- 三种道具：护盾、氮气、磁吸金币（持有数量受金币余额限制）
- 城市赛道：行人、慢车、路障随机出现，越往后车速越快、难度递增
- 本地最高分 + 周榜（可选，需要下面那台联机中继服务）
- 网页版快捷键：方向键选车、`Q/E` 换赛道、`B` 改装、`U` 升级、`G` 体感、`L` 联机、`Enter` 开赛、`H` 看帮助

## 目录

| 文件 / 目录 | 说明 |
| --- | --- |
| `game.js` | 游戏主程序（微信小游戏版，已内联 Three.js，单文件，约 1.8MB） |
| `game.json` | 小游戏配置：横屏、隐藏状态栏 |
| `project.config.json` | 微信开发者工具工程配置，AppID `wxcee98b95476b210f` |
| `index.html` | 网页试玩版（3D 立体互动版），GitHub Pages 用它做在线演示 |
| `relay.mjs` | 周榜联机中继服务（Node 单文件，WebSocket 路径 `/race`） |
| `Dockerfile` | 中继服务容器镜像（`ARC_PORT=3000`，存档挂 `/data`） |
| `docs/PROTOCOL.md` | 联机服务说明：端口、环境变量、来源校验、消息字段、超时 |
| `preview.png` | 试玩截图 |
| `LICENSE` | MIT 许可证：覆盖代码逻辑（含 `relay.mjs` 等） |
| `LICENSE-ASSETS.md` | 素材与品牌条款：美术、关卡数据、音效、名称标识保留所有权利，禁止商用 |
| `CHANGELOG.md` | 版本更新记录（按版本倒序，历史记录保留） |
| `CONTRIBUTING.md` | 怎么提 Issue / PR、本地怎么跑、代码约束 |
| `SECURITY.md` | 安全问题私下报告方式与范围 |
| `.github/` | Issue 模板、PR 模板、CI 与依赖更新配置 |

## 本地运行

**微信小游戏（3D 立体互动版）**

1. 用微信开发者工具「导入项目」，目录选本仓库根目录，类型选「小游戏」
2. 直接编译即可在模拟器里跑；真机预览需要把 AppID 换成你自己的

**网页版**

直接用浏览器打开 `index.html`，或者访问上面的在线试玩地址。

## 周榜服务（可选）

```bash
node relay.mjs            # 默认监听 127.0.0.1:5174
node relay.mjs --lan      # 额外监听 0.0.0.0，并打印局域网地址，方便手机连
```

容器方式：

```bash
docker build -t arc-run-relay .
docker run -p 3000:3000 -v arcdata:/data arc-run-relay
```

镜像内已设好 `ARC_RELAY_ONLY=1`、`ARC_PORT=3000`、`ARC_WEEKLY_FILE=/data/weekly.json`；想让周榜活过容器重建，记得挂 `/data`。

端口、来源白名单、存档路径全部走环境变量，完整清单见 [docs/PROTOCOL.md](docs/PROTOCOL.md)。不配这个服务也能玩单机，只是没有联机和周榜。

## 路线图

按「维护者一个人扛得住」的顺序排：

- [x] v1.0.0：3D 立体互动版、道具系统、周榜中继服务、Pages 在线试玩、发布包
- [x] v1.1.0：网页试玩页换成 3D 立体互动版，试玩与微信版表现统一
- [x] v1.2.0：网页试玩更新为车手成长 + 车库改装 + 多模式 + 多赛道版本（构建 v1223v12）
- [x] 许可证拆分：代码逻辑 MIT 开源，游戏素材与品牌保留所有权利（禁止商用）
- [x] 仓库基础设施：Issue / PR 模板、CI 基础检查、依赖更新、联机协议文档、安全与贡献说明
- [ ] 联机字段的自检脚本：把 `relay.mjs` 与客户端用的字段列表抽出来对比，改一端漏另一端时直接报错
- [ ] 玩法参数外置：赛道与道具参数从源码里挪成可编辑的配置，减少改数值就要碰 1.8MB 大文件的情况
- [ ] 回归清单脚本化：把所有赛道 / 道具组合的最小可跑路径列成清单，配合自动截图做通过性检查

想要其中哪一条，欢迎用「功能建议」模板提，或者直接开 PR。

## 参与贡献

欢迎提问题和想法，也欢迎直接提 PR。完整说明见 [CONTRIBUTING.md](CONTRIBUTING.md)。

- 遇到 bug 用「问题反馈」模板提交，写清设备、复现步骤和期望结果
- 想要新赛道、新道具、手感调整，用「功能建议」模板提交
- 提 PR 会自动带出核对清单（自测项、联机字段是否两端同步、是否更新 `CHANGELOG.md`）
- 安全问题不要开公开 Issue，按 [SECURITY.md](SECURITY.md) 私下报告
- 提交 PR 即视为你同意该贡献内容按本仓库的 [MIT 许可证](LICENSE)发布

## 更新记录

完整版本记录见 [CHANGELOG.md](CHANGELOG.md)，历史版本不会删除。最近几版：

- 2026-12-23 v1.2.0：网页试玩更新为车手成长、车库改装（引擎 / 悬挂 / 轮胎 / 镀膜 / 涂装 / 宽体）、休闲生存与幽灵挑战等模式、珠江等新赛道
- 2026-12-19 v1.1.0：网页试玩换成 3D 立体互动版；许可证拆分为「代码 MIT + 素材与品牌保留（禁止商用）」
- 2026-12-18 v1.0.0 立体互动版：3D 视角、道具系统、城市赛道、周榜中继服务；补充网页试玩与发布包
- 2026-12-17 赛事版 / 道具版 / 超载版：赛事节奏、道具与超载模式试验
- 2026-12-14 首个可玩版本（2D 完整版，当时作为网页试玩的上线版本）

## 许可证

分两层，别混在一起：

**1）代码 = MIT 开源**，全文见 [LICENSE](LICENSE)。代码逻辑、`relay.mjs` 中继服务、构建与发布脚本都可以自由使用、修改、分发，也可以商用（含售卖基于它的软件），只要保留版权声明与许可声明。这是本项目「开源项目」身份的来源。

**2）素材与品牌 = 保留所有权利**，全文见 [LICENSE-ASSETS.md](LICENSE-ASSETS.md)。美术模型与贴图、赛道与关卡数据、道具参数、音效、`preview.png` 与宣传素材，以及「弧光竞速」「Arc Run」名称与标识，**不随 MIT 授权**，一律禁止商业使用：不能卖、不能挂广告 / 内购 / 打赏，不能换皮改名上架任何平台（微信小游戏、抖音小游戏、App Store、Steam、itch.io 付费页等），也不能用于商业产品或付费培训。

**要商用（含发行、上架、宣发合作）**：请先通过 GitHub [@Aye450147650](https://github.com/Aye450147650) 联系作者取得书面授权。

一句话：**代码随你学、随你改；这套画面和这个名字，不经授权不能拿去赚钱。** 仓库内内联的 Three.js 依其自身 MIT 许可使用，版权归 Three.js authors。
