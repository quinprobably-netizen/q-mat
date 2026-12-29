# Q-MAT BBS · q’s projects

Play [Q-MAT](https://quinprobably-netizen.github.io/q-mat/) or run `node build.mjs` and open `dist/index.html` in a browser. It’s a bulletin board with 32 of my projects on it. Ten of them are games you can play, seven share a page about Blood, and the rest have a card on the lab bench.

The build makes twelve HTML files: `index.html`, `blood.html` and one for each game. With JavaScript enabled, every one of them holds the whole site. Nothing is fetched until you follow a link, to GitHub or to Buy Me a Coffee. No accounts, analytics or stored preferences. The games simulate the projects locally.

To host the site, extract the `night-shift.zip` produced by `./package.sh` into one directory on any static host. Keep all twelve files together so direct links, new tabs, refreshes and the no-script pages work. No URL rewriting or backend is needed.

## Alleycat BBS II

| Area | Files | A name opens |
| --- | --- | --- |
| `1 PUBLIC` | 12 | A game. The archived arc-fan and the blitz fork go to GitHub. |
| `2 BLOOD` | 7 | The Blood page, on that project’s floor. |
| `3 LAB` | 8 | A card on the bench. |
| `4 GAMES` | 5 | A card on the bench. |

Every area has its own colors and its own skyline. Click a name to open it, or click its picture to inspect the qat who guards it. ↑ and ↓ move through the list, 1 to 4 change the area, and Enter opens the selected file. Click the large picture in **Qat cam** to send that qat to the tray or bring it back. **PSPSPS** coaxes the next one downstairs. Click the tray to pet everyone in it, or to vend the selected qat when it’s empty. All 32 fit.

An open view takes the right side and the file list stays on the left. **Manager** moves to the top bar and the tray waits until you’re back. Changing the area while something is open selects the first file there, and the open file keeps its mark. On a narrow screen the list becomes a grid with four qats to a row, below the preview or the open view. Switching keeps your place in every game. Back takes you to the board or the desk.

Choose **Get the manager** or press M to open the selected project’s support ticket. You can escalate, reopen, pet the technician or jump to the project. **C0 · Coffee** is a toy. **Buy q a coffee ↗** is the real link.

Press / to focus the Qat shell. Run `help` for commands. Try `cd blood`, `select A6`, `sudo`, then `run qarc`. `reqall remember` and `reqall recall` share their notes with the reqall game. Use ↑ and ↓ inside the prompt for command history and Escape to return to the file list. The shell only operates the page. It keeps the last 32 commands in memory until reload. A line that looks like a key or a password is left out of that and shows up as `[redacted]`.

## Blood

[Blood](https://github.com/anomalyco/blood) is an open-source language by anomalyco. The Blood page is about what I build with it, and `blood-qepler` is by FrankenLABS. **Send a job** drops a question through six projects onto a Tesla K80 from 2014. Switch from **NVIDIA’s R470** to **Our driver** and the supervisor refuses, because our driver can’t enforce a power cap or read all of the memory-health checks yet. ↑ and ↓ walk between the floors. Sanguine has a guillotine to hang windows in.

The walk is a toy. Each floor says what has really run on the card.

## Games

| Game | What to try |
| --- | --- |
| torquil | Twelve videos, then good night. G opens the Guide. Type `under 30, no trains` into Feed. `under 24` leaves out a video of 24 minutes and `at most 24` keeps it. |
| squelch | Send a cat GIF and a tracker down the model railway. |
| qberrypi | Block ads in the whole house, then make exceptions. |
| qonifer | Shake the snow globe. |
| omarchy-fans | Draw a fan curve. The cat is the noise meter. |
| qarc | Ask for 190 W. |
| omarchy-oc | Push the overclock and let the watchdog catch it. |
| omarchy-power-plugin | Close the lid with the record player on. |
| reqall | Eight mornings with Claude, Codex and Gemini. Play them once with a memory and once without. |
| i3322 | Beat zero without quantum mechanics. Then stop trying and add two qubits. |

## Original desk

Choose **Original desk** below the shell, or open [the desk directly](https://quinprobably-netizen.github.io/q-mat/#desk).

| Where to look | What opens |
| --- | --- |
| Screen | torquil. Pick cats twice on the desk screen, then go back to meet the keyboard cat. |
| Router | Squelch’s model railway and Loquat’s house (qberrypi). |
| Fans | omarchy-fans, qarc and omarchy-oc. Try 190 W on the qarc wall. |
| Notes | reqall’s eight mornings. |
| Boxes | i3322’s quantum boxes. |
| Plant | Qonifer’s snow globe. |
| Lights | omarchy-power-plugin’s record player. |
| Mug | A coffee break. The support link is in the bar at the top of every page. |
| All projects | All 32, by area. |

When you open a game, use **← Q-MAT** or **← Desk**, Escape or browser Back to return to the view you came from. The same tab remembers the feed and game settings until reload. Direct project links work independently.

GitHub Pages serves the root of the `gh-pages` branch. It contains the twelve generated HTML files and a `.nojekyll` marker. The editable source lives on `main`.

## Build and edit

Run `node build.mjs` with a current Node.js installation. The build uses only built-in modules. Edit files under [src](src) and rebuild. The output under [dist](dist) is generated.

- [projects.json](src/projects.json) is the catalog. It holds the area, status, description, support ticket and qat of all 32 projects, and the facts on their bench cards. An `object` puts a game on the desk. The order here is the order everywhere.
- [qmat](src/qmat) holds the BBS: the board, terminal, skylines and support dialog. The layout is in style.css. session.css fits the older games into the board.
- [projects](src/projects) has a folder for each game with markup, scoped styles and a `play(root)` function. [blood](src/blood) and [bench](src/bench) are built the same way, and all bench cards share one.
- [kit.js](src/kit.js) has the pixel art, the qats, the small bitmap font, the animation clock and the notes that the shell and reqall share.
- [build.mjs](build.mjs) sets the GitHub account and support URL, generates the catalog and packages all views into each entry page. [navigation.js](src/navigation.js) handles in-page navigation. Hosted links use relative HTML filenames. Opening the homepage from disk uses URL fragments.
- [scene.js](src/scene.js) draws the room. [desk.js](src/desk.js) connects the objects and feed. The house, fan curve and record player share [pixels.js](src/pixels.js) and [pixels.css](src/pixels.css).
- [fonts](src/fonts) has a subset of JetBrains Mono under the SIL Open Font License. The build puts it into the pages.

Only the twelve public repositories get a GitHub link. The build never writes one for anything else, and the tests check that.

## Verify and package

Run `./package.sh` from this folder with Node.js, Bash, zip and unzip installed. It builds, checks the generated files with `node test/package.mjs`, writes the test pages with `node test/render.mjs`, and validates a fresh ZIP. Only the twelve HTML files go into the archive.

Set `CHROMIUM` to a Chromium or headless shell binary and it also runs `node test/browser.mjs`. That needs no packages and takes under a minute. It runs the four test pages at desktop, quarter-tile and phone sizes, once more with reduced motion, and the history tests over HTTP too. It opens all twelve pages as entries from 320 to 1920 pixels, from disk and over HTTP. It also checks them without JavaScript, that a reload followed by Back ends on the board, and that the main buttons, the shell and the Blood stack fit on the first screen. Add words to pick runs, for example `node test/browser.mjs games 390x844`. Words that match no run are an error.

You can also open `test/output/machine.html`, `games.html`, `desk.html` and `history.html` yourself. Each prints PASS or the reasons it failed. The `-no-script.html` files next to them show the fallbacks with scripts removed.
