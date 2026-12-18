# 弧光竞速（arc-run）

[![许可证：MIT](https://img.shields.io/badge/%E8%AF%81%E5%8F%AF%E6%8E%9F-MIT-green.svg)](LICENSE)
[![在线试玩](https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E6%8B%9E%E6%B8%B8-GitHub%20Pages-blue.svg)](https://aye450147650.github.io/arc-run/)
[![基础检查](https://github.com/Aye450147650/arc-run/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Aye450147650/arc-run/actions/workflows/ci.yml)
[![最新版本](https://img.shields.io/badge/release-v1.0.0-orange.svg)](https://github.com/Aye450147650/arc-run/releases/tag/v1.0.0)

微信小游戏 · 3D 赛车竞速。最近更新：立体互动版（2026-12-18）。

**在线试玩：** https://aye450147650.github.io/arc-run/ （网页版，手机和电脑浏览器都能开，不上服务器也能跑）

![试玩截图](preview.png)

## 项目简介

个人独立维护的开源项目。核心是一份**零依赖、无构建步骤**的微信小游戏源码：`game.js` 单文件内联 Three.js（约 1.8MB），克隆下来用微信开发者工具导入即可编译运行，不需要 npm install，也不需要打包。

除了小游戏本体，仓库还附带几样可以直接用起来的东西：

- 浏览器能直接打开的网页试玩版（GitHub Pages 托管，`index.html`）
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

## 目录

| 文件 / 目录 | 说明 |
| --- | --- |
| `game.js` | 游戏主程序（微信小游戏版，已内联 Three.js，单文件，约 1.8MB） |
| `game.json` | 小游戏配置：横屏、隐藏状态栏 |
| `project.config.json` | 微信开发者工具工程配置，AppID `wxcee98b95476b210f` |
| `index.html` | 网页试玩版，GitHub Pages 用它做在线演示 |
| `relay.mjs` | 周榜联机中继服务（Node 单文件，WebSocket 路径 `/race`） |
| `Dockerfile` | 中继服务容器镜像（`ARC_PORT=3000`，存档挂 `/data`） |
| `docs/PROTOCOL.md` | 联机服务说明：端口、环境变量、来源校验、消息字段、超时 |
| `preview.png` | 试玩截图 |
| `CHANGELOG.md` | 版本更新记录（按版本倒序，历史记录保留） |
| `CONTRIBUTING.md` | 怎么提 Issue / PR、本地怎么跑、代码约束 |
| `SECURITY.md` | 安全问题私下报告方式与范围 |
| `.github/` | Issue 模板、PR 模板、CI 与依赖更新配置 |

## 本地运行

**微信小游戏（3D 立体互动版）**

1. 用微信开发者工具「导入项目」，目录选本仓库根目录，类型选「小游戏」
2. 直接编译即可在模拟器里跑；真机预览需要把 AppID 换成你自己的

**网页版**

直接用浏览器打开 `index.html`，或者访问上面的在线试玩地址（方向键选车、B 改装、G 体感、Q/E 切换赛道、回车开赛、H 看帮助）。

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

- [x] v1.0.0：3D 立体互动版、道具系统、周榜中继服务、Pages 在线试玩、MIT 许可证、发布包
- [x] 仓库基础设施：Issue / PR 模板、CI 基础检查、依赖更新、联机协议文档、安全与贡献说明
- [ ] 联机字段的自检脚本：把 `relay.mjs` 与客户端用的字段列表抽出来对比，改一端漏另一端时直接报错
- [ ] 玩法参数外置：赛道与道具参数从源码里挪成可编辑的配置，减少改数值就要碰 1.8MB 大文件的情况
- [ ] 回归清单脚本化：把所有赛道 / 道具组合的最小可跑路径列成清单，配合自动截图做通过性检查
- [ ] 网页版与 3D 版统一：目前 `index.html` 还是早期 2D 版，目标是让试玩页与主版本表现一致

想要其中哪一条，欢迎用「功能建议」模板提，或者直接开 PR。

## 参与贡献

欢迎提问题和想法，也欢迎直接提 PR。完整说明见 [CONTRIBUTING.md](CONTRIBUTING.md)。

- 遇到 bug 用「问题反馈」模板提交，写清设备、复现步骤和期望结果
- 想要新赛道、新道具、手感调整，用「功能建议」模板提交
- 提 PR 会自动带出核对清单（自测项、联机字段是否两端同步、是否更新 `CHANGELOG.md`）
- 安全问题不要开公开 Issue，按 [SECURITY.md](SECURITY.md) 私下报告

## 更新记录

完整版本记录见 [CHANGELOG.md](CHANGELOG.md)，历史版本不会删除。最近三版：

- 2026-12-18 v1.0.0 立体互动版：3D 视角、道具系统、城市赛道、周榜中继服务；补充网页试玩、MIT 许可证与发布包
- 2026-12-17 赛事版 / 道具版 / 超载版：赛事节奏、道具与超载模式试验
- 2026-12-14 首个可玩版本（2D 完整版，即 `index.html` 这一版）

## 许可证

MIT，详见 [LICENSE](LICENSE)。内联的 three.js 为 MIT 许可，版权归 three.js authors。
