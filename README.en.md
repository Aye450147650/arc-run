# Arc Run

[中文说明](README.md) · [Local relay protocol](docs/PROTOCOL.md) · [Changelog](CHANGELOG.md)

Arc Run is a 3D racing game for browsers and WeChat Mini Games. The repository includes playable builds and a standalone WebSocket relay. You can test multiplayer room creation without launching the game or contacting a hosted server.

## Try the game

Open [index.html](index.html) locally in a browser for the full game or [quick30.html](quick30.html) for the short challenge. The builds may contact hosted services. On desktop, use the arrow keys to select a car, Q/E to change tracks, Enter to race and H for help.

For WeChat, import the repository root as a Mini Game in WeChat DevTools. Use your own AppID for device previews. The game entry point is [game.js](game.js).

## Run the relay independently

Use Node.js 22.4 or later. From the repository root in Bash:

```bash
ARC_RELAY_ONLY=1 node relay.mjs
```

This skips an external HTML file that the default server expects outside the checkout. In another terminal run:

```bash
node scripts/relay-smoke.mjs
```

The test checks HTTP health, creates a room, joins it from a second socket and verifies that both sockets receive the start event. For a local results check, run `node scripts/relay-smoke.mjs --finish`. Two simulated drivers finish track 0 in 48 and 49 seconds. The test checks both times and ranks, takes about 54 seconds and times out after 70 seconds. Neither mode tests browser rendering or hosted gameplay. See [protocol examples and PowerShell commands](docs/PROTOCOL.md).

## Contribute

Start with [the contribution guide](CONTRIBUTING.md). A useful bug report includes your platform, build, race mode, reproduction steps and expected versus actual behavior. For relay changes, include the smoke test output and describe any changes to message fields. Report sensitive issues through [the security policy](SECURITY.md).

## Reuse

The game logic and relay use the [MIT license](LICENSE). Artwork, track data, sound and branding have [separate terms](LICENSE-ASSETS.md). Use your own assets and branding when building a new game. Check bundled third-party notices before redistribution.
