# 更新记录（CHANGELOG）

本文件按版本倒序记录**玩法、联机、发布**三方面的改动。格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循语义化版本。

## [v1.1.0] - 2026-12-19

网页试玩页从早期 2D 版升级为 3D 立体互动版，线上试玩与主版本表现对齐。

### 新增

- 网页试玩 `index.html` 换为 3D 立体互动版（单文件 1,891,190 字节）：3D 赛道视角、护盾 / 氮气 / 磁吸金币三种道具、行人慢车路障随机生成、难度随里程递增
- 载入页 `#load` 增加 18 秒超时兜底，以及 `webglcontextlost` 上下文丢失兜底，弱网或掉显卡上下文时不白屏
- `arc-build` 构建标记随文件更新，便于确认线上此刻跑的是哪一版

### 变更

- 原 2D 版 `index.html`（877,360 字节）不再对外提供，改为保留在 Git 历史中（对应 v0.8.0 产物），需要时可直接回滚该文件
- 网页版仍为单文件内联 Three.js，无外部依赖、无构建步骤，直链或本地双击均可运行

### 发布物

- 覆盖仓库根 `index.html`，GitHub Pages 地址不变：<https://aye450147650.github.io/arc-run/>

## [未发布] - 2026-12-18

### 新增（仓库协作）

- `.github/ISSUE_TEMPLATE/bug_report.md`：问题反馈模板（环境、复现步骤、期望与实际结果）
- `.github/ISSUE_TEMPLATE/feature_request.md`：功能建议模板（想解决的问题、影响范围、是否愿意参与实现）
- `.github/ISSUE_TEMPLATE/config.yml`：关闭空白 Issue，并给出一条「在线试玩（先确认现象）」入口
- `.github/pull_request_template.md`：PR 核对清单（自测项、联机字段两端同步、是否更新本文件）
- README 增加「参与贡献」小节，并把更新记录接到本文件
- `CONTRIBUTING.md`：本地运行方式、代码约束、提 PR 流程
- `SECURITY.md`：安全问题私下报告的渠道、范围与响应承诺
- `CODE_OF_CONDUCT.md`：行为准则与不当行为处理方式
- `docs/PROTOCOL.md`：联机服务端口、环境变量、来源校验、消息字段、超时与周榜存档说明
- `.github/workflows/ci.yml`：语法检查（`node --check`）、JSON 合法性、必需文件齐全、文档端口与实现一致
- `.github/dependabot.yml`：Docker 与 GitHub Actions 每周依赖更新
- `.editorconfig`、`.gitattributes`：换行与编码统一，并把三个生成型大文件标记为 generated

### 修复（文档）

- README 与文档中的联机服务端口由 8787 更正为实际默认值 **5174**（镜像内为 `ARC_PORT=3000`），端口、来源白名单、存档路径统一指向 `docs/PROTOCOL.md`

## [v1.0.0] - 2026-12-18

立体互动版首个公开版本。

### 新增

- 3D 视角赛车（单文件内联 Three.js，无外部依赖、无构建步骤）
- 三种道具：护盾、氮气、磁吸金币；持有数量受金币余额约束
- 城市赛道：行人、慢车、路障随机出现，车速与难度随里程递增
- 周榜联机中继服务 `relay.mjs`（WebSocket，单文件）与对应 `Dockerfile`
- 网页试玩版 `index.html`，通过 GitHub Pages 提供在线演示
- MIT `LICENSE`，内联 three.js 的许可信息在文件末尾注明

### 修复

- 网页版的域名白名单校验只允许官方域名，导致 GitHub Pages 打开时提示「请使用弧光竞速官方链接打开」；已将 `*.github.io` 页面加入白名单

### 发布物

- `arc-run-wxgame-v1.0.0.zip`：微信小游戏工程，导入微信开发者工具即可运行

## [v0.9.0] - 2026-12-17

### 新增

- 赛事版节奏：发车倒计时、追逐模式、完赛结算
- 道具系统与超载模式的实验性参数

### 变更

- 车辆手感参数按赛道分别调校，转向与刹车曲线分离

## [v0.8.0] - 2026-12-14

### 新增

- 首个完整可玩版本（2D 网页版）：赛道、车辆选择、改装与金币系统
- 该版本曾是 `index.html` 使用的版本（v1.1.0 起网页试玩已换成 3D 立体互动版，此版仅保留在 Git 历史中）

## 说明

- 早期实验版本（赛事版、道具版、超载版）为试玩性质的参数试验，未单独打包发布。
- 微信小游戏对外发布需使用自有 AppID，仓库内 `project.config.json` 中的 AppID 为开发用。
