# 本地联机协议与验证 / Local relay protocol

[中文主页](../README.md) · [English guide](../README.en.md) · [Source](../relay.mjs)

## 启动 / Start

在仓库根目录使用 Node.js 22.4+（本地验证版本 24）。只启动中继即可。直接执行 `node relay.mjs` 会尝试读取仓库外的 `../web/index.html`，独立克隆时可能报 ENOENT。

Bash:

```bash
ARC_RELAY_ONLY=1 node relay.mjs
```

Windows PowerShell:

```powershell
$env:ARC_RELAY_ONLY = "1"
node .\relay.mjs
```

另开终端 / In a second terminal, run [the smoke test](../scripts/relay-smoke.mjs):

```bash
node scripts/relay-smoke.mjs
```

预期输出包含 `ARC relay 8`、`host start` 和 `enter start`。两条 start 顺序可变。测试只连接本机，六秒内未收到两个开赛事件则失败。默认检查到开赛即止。保持本机中继运行，另开终端可选测冲线与结算：

```bash
node scripts/relay-smoke.mjs --finish
```

该模式只向本机发送模拟数据。赛道 0 长度为 6224，两个客户端每 250 毫秒发送一次 state，分别在 48 秒和 49 秒发送 finish。等待双方收到 result 并核对 time 和 rank。预期出现 `host 48 1` 和 `enter 49 2`，顺序不限。含倒计时约需 54 秒，70 秒超时。此测试不覆盖游戏画面、结算弹窗或线上服务。用 Ctrl+C 停止中继。

## 接口 / Endpoints

- HTTP GET `/health` → 200, plain text. In relay-only mode the root also returns health information.
- WebSocket `ws://127.0.0.1:5174/race` → JSON text frames. 下例使用默认同步版本、独立中继和两个连接。

| 顺序 / Step | 发送内容 / Frame | 结果 / Expected reply |
| --- | --- | --- |
| 1. 房主 Host | `{"type":"join","mode":"host","track":0,"car":0,"level":0,"limit":2}` | `waiting` with a six-digit string in `code` |
| 2. 客人 Guest | `{"type":"join","mode":"enter","code":"123456","track":0,"car":0,"level":0,"limit":2}` | Replace 123456 with the actual code. Both receive `waiting` with `count: 2`. |
| 3. 房主 Host | `{"type":"launch"}` | Both receive `start`. |

赛道 track 0–5，车辆 car 0–4，等级 level 0–5，均为整数。房间人数 limit 可选 2、4、6、8。同步版本 2/3 另有 ready 和 green 阶段，不能用上面的 start 判断已经发车。

连接后约 10 秒内发送 join。房间等待超时约 180 秒。常规独立中继每帧上限 512 字节，每连接每秒最多 50 条消息。超时检查按间隔执行。

## 配置 / Configuration

| Variable | Meaning |
| --- | --- |
| ARC_RELAY_ONLY | Set to 1 to skip loading the external HTML file. |
| ARC_PORT | Default 5174. Docker uses 3000. The smoke test expects host port 5174. |
| ARC_ORIGIN | Additional exact browser origin, including scheme and port. Built-in origin rules still apply. |
| ARC_WEEKLY_FILE | Weekly storage. Defaults to .arc-weekly.json in the working directory, or /data/weekly.json in Docker. |

默认仅监听回环地址。--lan 会监听所有 IPv4 接口。容器测试可用 `docker run --rm -p 127.0.0.1:5174:3000 arc-run-relay`。测试不会访问周榜或正式游戏页面。
