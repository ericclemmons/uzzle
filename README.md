# Quarter Turn

A 3D block-matching race for two to four phones. One person starts a game, everyone else scans the QR code, and the first to turn their blocks into the picture on the card wins it.

**[Play it at uzzle.ericclemmons.workers.dev](https://uzzle.ericclemmons.workers.dev)**

<p>
  <img src="docs/home.png" width="240" alt="Home screen with four painted 3D blocks">
  <img src="docs/race.png" width="240" alt="Mid-race: the card to match, both players' progress, and the blocks">
  <img src="docs/won.png" width="240" alt="A won round, with the blocks pushed together into the finished picture">
</p>

## How to play

- **Swipe** a block to roll it.
- **Tap** it, or twist with two fingers, to spin it.
- **Hold, then drag** to swap two blocks.

First to three cards wins the match. The four levels go from Easy (4 blocks, already in the right places) to Wild (9 blocks).

## Run it

```sh
npm install
npm run dev      # serves on port 8787, including to phones on your Wi-Fi
npm run deploy   # publishes to your own Cloudflare account
```

These use [`cf`, the Cloudflare CLI](https://developers.cloudflare.com/cf/), with Vite. The Worker is configured in `cloudflare.config.ts`. Run `npx cf auth login` before your first deploy.

To use a phone locally, open the game at your computer's network address rather than `localhost`, so that the QR code points somewhere the other phone can reach.

`npm test` checks the rules, then plays full matches on two simulated phones with real touch events. It needs Chrome and a running `npm run dev`.

## How it works

- `src/worker.js`: a Cloudflare Worker with one Durable Object per room. The Durable Object holds the state, checks every board, and decides who finished first. Players connect over hibernating WebSockets, and a phone that drops out gets its board back.
- `src/shared.js`: blocks, rotations and card generation, shared by server and client. Every card is built from a real arrangement, so every card can be solved.
- `client/board.js`: the three.js blocks and touch handling.
- `client/app.js`: screens, QR code and game flow.

## Credits

Inspired by the tabletop game The Uzzle. This is an independent project with its own block patterns and is not affiliated with or endorsed by its makers.

Code is [MIT licensed](LICENSE). The Rubik typeface is under the [SIL Open Font License](docs/Rubik-OFL.txt).
