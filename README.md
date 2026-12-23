# Q-MAT BBS · q’s projects

Play [Q-MAT](https://quinprobably-netizen.github.io/q-mat/) or run `node build.mjs` and open `dist/index.html` in a browser. With JavaScript enabled, each of the nine pages includes the whole BBS and all eight playable scenes. Nothing is fetched until you follow a link to GitHub or Buy Me a Coffee. No accounts, analytics or stored preferences. The games simulate the projects locally.

To host the site, extract the `night-shift.zip` produced by `./package.sh` into one directory on any static host. Keep all nine files together so direct links, new tabs, refreshes and the no-script directory work. No URL rewriting or backend is needed.

## Alleycat BBS

Click a project name to play. Click a thumbnail or use ↑ and ↓ to inspect a qat. Hit Enter to play the selected project. Click the large picture in **Qat cam** to send that qat to the tray or bring it back. **PSPSPS** coaxes the next one downstairs. Click the full tray to pet all eight.

On a narrow screen the file list becomes two rows of four qats below the preview. While playing or at the desk, tap the picture or the name to switch projects. Switching games keeps your place in each one. Back takes you to the original BBS or desk view.

Choose **Get the manager** or press M to open the selected project’s support ticket. You can escalate, reopen, pet the technician or jump into the game. **C0 · Coffee** is a toy. **Buy q a coffee ↗** is the real link.

Press / to focus the Qat shell. Run `help` for commands. Try `select B2`, `sudo`, then `run qarc`. Use ↑ and ↓ inside the prompt for command history and Escape to return to the file list. The shell only operates the page. It keeps the last 32 commands in memory until reload.

## Original desk

Choose **Original desk** below the shell, or open [the desk directly](https://quinprobably-netizen.github.io/q-mat/#desk).

| Where to look | What opens |
| --- | --- |
| Screen | Torquil’s feed editor. Pick cats twice on the desk screen, then go back to meet the keyboard cat. |
| Router | Squelch’s model railway and Loquat’s house (qberrypi). |
| Fans | omarchy-fans, qarc and omarchy-oc. Try 190 W on the qarc wall. |
| Plant | Qonifer’s snow globe. |
| Lights | omarchy-power-plugin’s record player. |
| Mug | A coffee break. The support link is also on every project page. |
| All projects | All eight games, the archived arc-fan project and the blitz fork. |

When you open a game, use **← Q-MAT** or **← Desk**, Escape or browser Back to return to the view you came from. The same tab remembers the feed and game settings until reload. Direct project links work independently.

GitHub Pages serves the root of the `gh-pages` branch. It contains the nine generated HTML files and a `.nojekyll` marker. The editable source lives on `main`.

## Build and edit

Run `node build.mjs` with a current Node.js installation. The build uses only built-in modules. Edit files under [src](src) and rebuild. The output under [dist](dist) is generated.

- [qmat](src/qmat) holds the BBS, terminal, pixel skyline and support dialog. The bay order in machine.html matches the project and ticket data in machine.js. The shared layout and mobile selector live in session.css.
- [projects.json](src/projects.json) maps each public repository to a desk object or a directory-only status. Each active name has its own folder under [projects](src/projects) containing markup, scoped styles and a `play(root)` function. The BBS uses each description for the Qat cam preview and the directory. The shared header supplies the repository and coffee links.
- [build.mjs](build.mjs) sets the GitHub account and support URL, generates the catalog and packages all scenes into each entry page. [navigation.js](src/navigation.js) handles in-page navigation. Hosted links use relative HTML filenames. Opening the homepage from disk uses URL fragments.
- [scene.js](src/scene.js) draws the room. [desk.js](src/desk.js) connects the objects and feed. The house, fan curve and record player share [pixels.js](src/pixels.js) and [pixels.css](src/pixels.css).

## Verify and package

Run `./package.sh` from this folder with Node.js, Bash, zip and unzip installed. It builds, checks the generated files with `node test/package.mjs`, generates the offscreen tests with `node test/render.mjs`, and validates a fresh ZIP. Only the nine HTML files go into the archive.

Render the generated `test/output/machine.html`, `test/output/desk.html`, `test/output/games.html` and `test/output/history.html` tests offscreen. Each prints PASS or a failure reason. The games test advances the railway animation and watchdog timers deterministically. The history test uses browser Back and Forward. Serve it over HTTP too, since file URLs skip its site root check. Check phone and desktop widths. The `test/output/index-no-script.html` and `test/output/qarc-no-script.html` fixtures show the fallbacks with scripts removed.
