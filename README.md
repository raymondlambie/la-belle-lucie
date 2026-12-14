# La Belle Lucie

A web-app version of **La Belle Lucie**, the classic "fan" solitaire, built to play well on an iPad and installable to the Home Screen so it runs full screen and offline.

**Play it:** <https://raymondlambie.github.io/la-belle-lucie/>

This is a personal, non-commercial attempt to reproduce the look and feel of the now-defunct iPad game *La Belle Lucie* from Enigram Software. It is an independent recreation, built from screenshots and the published rules. It is not affiliated with or endorsed by Enigram Software, and it contains none of their code or artwork.

## The game

Eighteen fans of three cards are dealt. Four foundations are built up in suit from ace to king.

- **Foundations:** start each with an ace and build up in suit to the king.
- **Fans (tableau):** build down in suit, one card at a time (some variants change the rule). Only the top card of a fan can be played.
- **Redeals:** twice per game, the fans are gathered, shuffled and dealt again in threes (variants change this too).
- **Emptied fans stay empty**, unless a variant says otherwise.

### Variants (More ▾ → Gameplay)

- **La Belle Lucie**: the standard game, with two redeals.
- **Trefoil**: the aces start on the foundations and the layout is sixteen fans.
- **Three Shuffles and a Draw**: a one-time draw (the *merci*) after the last redeal, letting you bring any buried card to the top of its fan.
- **The Fan**: no redeals, but a king may fill an empty fan.
- **Even Spread**: each redeal shuffles the remaining cards and deals them evenly across all 18 fans, so the fans get shallower as the game goes on and emptied fans fill up again.
- **Super Flower Garden**: build down on the fans regardless of suit.
- **Shamrocks**: aces start on the foundations and kings go to the bottom of their fans at the deal. Build up *or* down by one rank, any suit, with at most three cards per fan, and no redeals.
- **Hidden Fans**: the two bottom cards of each fan start face down and turn up when uncovered (including after each redeal), so you play with partial information.
- **Custom rules**: mix and match. Besides the options above you can build down in suit, in colour or in any suit, choose none, one to three or unlimited redeals, make the merci draw available any time (once per game) instead of only after the last redeal, and let a king fill an empty fan. With unlimited redeals the stats show the average number of redeals used, since you could otherwise win just by reshuffling.

## Features

- Deal animation from the REDEAL box, with adjustable deal and move speed.
- Tap a card to play it automatically, or drag it. Optional auto-move of eligible cards to the foundations.
- Undo and redo, move counter and a timer that pauses while the app is in the background.
- Statistics per variant: win rate, streaks, average and best times, fewest moves, average cards placed, average redeals used, and your last ten results.
- Hints that search for a route to the next foundation card (an exact, goal-directed search for the standard rules and a bounded search for the others), explain themselves, and can be shown step by step, with a "Play it" button to make the suggested move for you. Tap a foundation pile to find its next card. An optional alert tells you when you are stuck, and the game flags a deal that can no longer be won (a king stacked above a card of its own suit in the final round, with no way to move kings; not used in Shamrocks or Hidden Fans). In Hidden Fans, hints only use the cards you can see.
- Optional drag helpers for long fans: drag a whole stack to an empty spot, drag a king (with the cards on it) from inside a stack, and drag the table sideways to reach the right-hand fans.
- Numbered deals: every game has a number (More → Game number), so you can replay a deal or play a friend's. A game in progress, with its undo history, is saved on the device and resumes when you reopen the app. Nothing is sent anywhere: there is no tracking, and settings, saves and statistics stay in the browser's local storage.
- Synthesised sound effects (optional, no audio files), a card cascade when you win, and an offer to finish the game once every remaining card can go straight to a foundation (when auto-move is off).
- Layout adapts to the device size and orientation, including iPad landscape and portrait.
- Installable web app (PWA) that works offline.

## Installing on an iPad

1. Open the link above in Safari.
2. Tap **Share**, then **Add to Home Screen**.
3. Launch it from the Home Screen. Updates arrive after you fully close and reopen the app.

It also runs in any modern desktop or mobile browser.

## Running locally

It is a single static page with no build step. Serve the folder with any static file server, for example:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. (A server is needed rather than opening the file directly, so the service worker and card images load.)

## Project layout

- `index.html`: the whole game (HTML, CSS and JavaScript).
- `sw.js`: service worker for offline use.
- `manifest.webmanifest`, `icons/`: web-app metadata and Home Screen icons.
- `cards/`: the card faces, pre-rendered to PNG.
- `felt.png`: the table texture.

## Credits

- Card artwork: the public-domain vector playing cards by [Byron Knoll](https://github.com/notpeter/Vector-Playing-Cards), via Peter Tripp's collection. The PNGs here are renders of that artwork, adjusted slightly (corner indices, pip layout) to suit this game. The collection has no card back, so the blue back is my own drawing in the same style.
- The game La Belle Lucie itself is a traditional patience (solitaire) game. The reference game that inspired this recreation was by Enigram Software.

## Built with Claude Code

This project was designed and written in conversation with [Claude Code](https://claude.com/claude-code), Anthropic's AI coding tool, with the author directing the design, testing it on a real iPad and deciding what to keep.

## Licence

The game's code and the project's own assets are licensed under [Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)](https://creativecommons.org/licenses/by-nc/4.0/): you may share and adapt it for non-commercial purposes, as long as you give credit (to `raymondlambie`) and indicate any changes.

The card artwork is by Byron Knoll and is in the public domain (see Credits); the licence above does not restrict it.
