// The pixel kit. Qats, project art, lettering and one shared clock.
const PAL = {
  k: "#0b0d12",
  K: "#1d2436",
  g: "#3f4b68",
  G: "#8f9ab4",
  w: "#f4ebd9",
  W: "#ffffff",
  r: "#ea5b4a",
  R: "#8f2430",
  o: "#f0b34c",
  O: "#e3843b",
  y: "#ffe58a",
  c: "#84d6e8",
  C: "#3c7f9a",
  n: "#64c780",
  N: "#2c6b46",
  p: "#ff7cc8",
  v: "#8d71ff",
  V: "#4733a6",
  b: "#96643f",
  B: "#5a3a28",
  x: "#dc1f3a",
  X: "#ff2844",
  s: "#cfd6dc",
  S: "#6d7780",
};

// b body, d markings, w bib, e eye, p pupil, n nose, i ear
const POSE = {
  sit: "..d.........d...../..db.......bd...../..bib.....bib...../..bbbdbdbdbbb...../..bbbbdbdbbbb...../.dbeebbbbbeebd..../.bbepbbbbbepbb..../.dbbbwwnwwbbbd..../..bbbwwwwwbbb...../...bbbwwwbbb....bb/...dbbwwwbbd....db/..bbbwwwwwbbb...bb/..dbbwwwwwbbd...db/..bbbwwwwwbbbb.bb./..dbbbwwwbbbdbbb../..bwwwbbbwwwbb....",
  blink:
    "..d.........d...../..db.......bd...../..bib.....bib...../..bbbdbdbdbbb...../..bbbbdbdbbbb...../.dbbbbbbbbbbbd..../.bbppbbbbbppbb..../.dbbbwwnwwbbbd..../..bbbwwwwwbbb...../...bbbwwwbbb...bb./...dbbwwwbbd..bd../..bbbwwwwwbbb.bb../..dbbwwwwwbbd.db../..bbbwwwwwbbbbbb../..dbbbwwwbbbdbb.../..bwwwbbbwwwbb....",
  loaf: "..d......d........../..bi....ib........../..bbdbdbbbdbdbdb..../.bbebbbbebbbdbdbbb../.bbpbwnwpbbbbbbbbbb./..bbbwwwbbbdbbdbbdbb/..bbbbbbbbbbbbbbbbbb/...wwbbbbbbbbbbbbbb.",
  nap: "........bbbbbb....../.d..d.bbdbdbdbbb..../.bibibbbbdbdbdbbbb../.bbbbbbbbbbbbbbbbbb./.bpbbpbbbdbbdbbdbbbb/.bbwnwbbbbbbbbbbbbbb/..bbbbddbdbbdbbdbbb./...bbbbbbbbbbbbbbb..",
  walk1:
    "..............bb..../...............bb.../d..d...........bd.../bi.ib..........bb.../bbbbbbdbdbdbdbbbb.../bebebbbdbdbdbbbb..../wnwbbbbbbbbbbbbb..../.wwbbbbbbbbbbbbb..../...bbwwwwwwbbbbb..../...bb.bb..bb.bb...../..bb...bb.bb...bb.../..w.....w.w.....w...",
  walk2:
    "...............bb.../..............bb..../d..d...........db.../bi.ib..........bb.../bbbbbbdbdbdbdbbbb.../bebebbbdbdbdbbbb..../wnwbbbbbbbbbbbbb..../.wwbbbbbbbbbbbbb..../...bbwwwwwwbbbbb..../....bbbb...bbbb...../.....bb.....bb....../.....ww.....ww......",
  leap: "d..d................/bi.ib............bbb/bbbbbbbdbdbdb..bbbb./bebebbbdbdbdbbbbb.../wnwbbbbbbbbbbbbb..../.wwbbbbbbbbbbbbb..../..bbbbwwwwwbbbbbb.../bbb...........bbbb../w...............bbb./..................w.",
};

const COAT = {
  void: {
    b: "#1b1830",
    d: "#241f40",
    w: "#1b1830",
    e: "#ffd36c",
    p: "#5a3a10",
    n: "#ff7cc8",
    i: "#ac4384",
  },
  tux: {
    b: "#39435f",
    d: "#2f3852",
    w: "#f4ebd9",
    e: "#f5c24f",
    p: "#14100a",
    n: "#e8949f",
    i: "#e8949f",
  },
  ginger: {
    b: "#e3843b",
    d: "#a84e1c",
    w: "#f7dec0",
    e: "#8fe0a2",
    p: "#14251a",
    n: "#ea7863",
    i: "#f7b48c",
  },
  calico: {
    b: "#f4ebd9",
    d: "#e3843b",
    w: "#ffffff",
    e: "#f0b34c",
    p: "#2b1c16",
    n: "#e8949f",
    i: "#5a3a28",
  },
  snow: {
    b: "#dfe7f5",
    d: "#b9c6de",
    w: "#ffffff",
    e: "#59b7ff",
    p: "#10304c",
    n: "#f29bb1",
    i: "#f2b7c6",
  },
  smoke: {
    b: "#8794b0",
    d: "#67738f",
    w: "#c4cee2",
    e: "#f0b34c",
    p: "#1d2436",
    n: "#d88a99",
    i: "#c79aa8",
  },
  siam: {
    b: "#e8d5b5",
    d: "#6b4b3e",
    w: "#f7ecd8",
    e: "#6fb9ff",
    p: "#12304c",
    n: "#6b4b3e",
    i: "#6b4b3e",
  },
  tortie: {
    b: "#6b4630",
    d: "#e3843b",
    w: "#33211a",
    e: "#c6e06a",
    p: "#1c2409",
    n: "#ea7863",
    i: "#e3843b",
  },
  hood: {
    b: "#2a2422",
    d: "#dc1f3a",
    w: "#edece7",
    e: "#ff2844",
    p: "#ffffff",
    n: "#dc1f3a",
    i: "#dc1f3a",
  },
};

// One small object for every project, 16 by 12.
const ART = {
  torquil:
    "..g..........g../...g........g.../.bbbbbbbbbbbbbb./.bkkkkkkkkkkbyb./.bkoooooooookbb./.bkoookoooookyb./.bkoookkooookbb./.bkoookkkoookgb./.bkoookkooookgb./.bkkkkkkkkkkbbb./.bbbbbbbbbbbbbb./..BB........BB..",
  squelch:
    "....ss.........../...s..s........./..........rr...../.kk.rrrrrrrr...../.kkrwrwrwrwr..../rrrrwrwrwrwr..../rrrrrrrrrrrrr.../ggggggggggggg.../.oko.oko.oko..../.kKk.kKk.kKk..../GGGGGGGGGGGGGGGG/.b..b..b..b..b..",
  qberrypi:
    "......Nn......../.....NnnN......./....ooooo......./...oyyoooo....../...oyooooo....../...ooooooo....../....ooooo......./NNNNNNNNNNNNNNNN/NnGGnkkkknnrGGrN/NnGGnkkkknnrGGrN/NnnnnkkkknnnnnnN/NNNNNNNNNNNNNNNN",
  qonifer:
    ".....cccccc...../...cc.W..W.cc.../..c...n..W...c../..c.W.nn....Wc../.c....nnn.W...c./.c.W.nnnn.....c./.c...nrnnn.W..c./..c.nnnnon...c../..cWWWWWWWWWWc../...cccccccccc.../..bbbbbbbbbbbb../..BBBBooooBBBB..",
  "omarchy-fans":
    "...gggggggggg.../..gkkkGGkkkkkg../.gkkkGGGkkkkkkg./.gkGkkGGkkGGGkg./.gGGGkkGkGGGGkg./.gGGGGgoogGGkkg./.gkkGGgoogGGGGg./.gkGGGGkGkkGGGg./.gkGGGkkGGkkGkg./.gkkkkkkGGGkkkg./..gkkkkkGGkkkg../...gggggggggg...",
  qarc: ".r.....r.....r../..r...r.....r.../................/gggggggggggggggs/gKkkkKKkkkKCCCgs/gkGkGkkGkGkCcCgs/gkkokkkkokkCcCgs/gkGkGkkGkGkCcCgs/gKkkkKKkkkKCCCgs/ggggggggggggggg./..oooooooooo..../................",
  "omarchy-oc":
    "..G.G.G.G.G.G.../.NNNNNNNNNNNNN../GNoooooooooooNG./.NoKKKKKKKKKoN../GNoKkkkkkrkKoNG./.NoKkkkkrkkKoN../GNoKgkkrkkgKoNG./.NoKkgkokgkKoN../GNoKKKKKKKKKoNG./.NoooooooooooN../.NNNNNNNNNNNNN../..G.G.G.G.G.G...",
  "omarchy-power-plugin":
    "...gggggggggg.../...gkkkkkkkkg.../...gkyykkkkkg.../...gkkyykkkkg.../...gkkkyyykkg.../...gkkkkyykkg.../...gkkkkkkkkg.../...gggggggggg.../..gyoyoyoyoyog../.goyoyoyoyoyoyg./.ggggggGGgggggg./................",
  reqall:
    ".....oo..oo...../....oyyooyyo..../...oyyyoyyyyo.../...oyyyoyyyyo.../.oooyyoooyyooo../oyyooooccooooyyo/oyyyocccccoyyyyo/oyyyocccccoyyyyo/.oyyoocccooyyoo./..ooooyyooooo.../....oyyyyo....../.....oooo.......",
  i3322:
    "..yy.......yy.../....y.....y..y../...y........y.../................/.vvvvvv..CCCCCC./vVVVVVV.cCCCCCC./vVpVVpV.cCyCCyC./vVpVVpV.cCyCCyC./vVVVVVV.cCCCCCC./vVkkkkV.cCkkkkC./vVVVVVVccCCCCCC./................",
  "arc-fan":
    "s...gggggggg.../.s.gkkkkkkkkg../s.sgkGkkkGkkkg./.sskGGGkkGGkkkg/..ssskGGkGGkkkg/..gksskggkkkkkg/..gkksggggkGGkg/..gkkkGgkGGGGkg/..gkkGGGkkGGkkg/...gkkGGkkkkkg./....gkkkkkkkg../.....gggggggg..",
  blitz:
    "...ss...ss...../...ss...ss...../...ss...ss...../...ss...ss...../....ss.ss....../.....sss......./......s......../......s......../......s......../......s......../.....sss......./.....sss.......",
  "blood-qepler":
    "...S.S.S.S.S.../..xxxxxxxxxxx../.SxkkkkkkkkkxS./..xkXkXXkXkkx../.SxkXkkkkXXkxS./..xkkXXkXkkkx../.SxkXkXkkXkkxS./..xkkkXXkXXkx../.SxkkkkkkkkkxS./..xxxxxxxxxxx../...S.S.S.S.S.../...............",
  "blood-k80":
    "S................/SSSSSSSSSSSSSSSS/SkkkkkkkkkkkkkkS/SkSkSkSkSkSkSkxS/SkSkSkSkSkSkSkxS/SkkkkkkkkkkkkkxS/SkSkSkSkSkSkSkxS/SkSkSkSkSkSkSkxS/SkkkkkkkkkkkkkkS/SSSSSSSSSSSSSSSS/S..oooooooo...../S...............",
  qlinic:
    ".SSSSSSSSSSSSSS./.SkkkkkkkkkkkkS./.Skkc......ckkS./.Skkkc.cc.ckkkS./.SkkkkccccckkkS./.SkkcckcckcckkS./.SkkkkccccckkkS./.SkkcckcckcckkS./.SkkkkxxcckkkkS./.SkkkkkcckkkkkS./.SkkkkkkkkkkkkS./.SSSSSSSSSSSSSS.",
  bloodyecon:
    "...........x..../...........xx.../xxxxxxxxxxxxxx../...........xx.../wwww.......x..../wwww............/................/wwwwwww........./wwwwwww........./................/wwwwwwwwwwwwwww./wwwwwwwwwwwwwww.",
  quire:
    "..wwwwwwwwwww.../..wSSSSSSSSSw.../..wwwwwwwwwww.../..wSSSSSSwwww.../..wwwwwwwwwww.../xxxxxxxxxxxxxxx./xwkkkkkkkkkkkwx./xwwwwwwwwwwwwwx./xxxxxxxxxxxxxxx./..wSSSSSSSSww.../..wwwwwwwwwww.../..wSSSSSwwwww...",
  quarry:
    "......SSSS....../....SSssssSS..../..SSssssssssSS../.SssssssssssssSS./.SSSssssssssSSkS./.SSSSSssssSSkkkS./.SSSSSSSSSkkkkkS./.SSSSSxxSSkkkkkS./.SSSSSxxSSkkkkkS./..SSSSSSSkkkkS../....SSSSSkkS..../......SSSS......",
  sanguine:
    "SSSSSSSSSSSSSSSS/SS............SS/S.ssssssssssss.S/S.ssssssssssss.S/S.ssssssssssss.S/S..WWsssssssss.S/S.....WWssssss.S/S........xXssx.S/S...........x..S/S...........X..S/SSSSSS....SSSSSS/SSSSSSS..SSSSSSS",
  evolution:
    ".nn.....cc....../n..n...c..c...../.nn..n..cc...o../....n.n.....o.o./..c..n...n...o../.c.c....n.n...../..c...o..n...cc./.....o.o....c..c/.nn...o..oo..cc./n..n....o..o..../.nn......oo...n./..............n.",
  frank:
    "gggggggggggggggg/g..............g/g.SSSSSSSSSSSS.g/g.SkSkSkSkSkxS.g/g.SkSkSkSkSkxS.g/g.SSSSSSSSSSSS.g/g..............g/g.kkkk.NNNNNN.g/g.kGGk.NooNGN.g/g.kGGk.NooNGN.g/g.kkkk.NNNNNN.g/gggggggggggggggg",
  blackout:
    "GGGGGGGGGGGGGGGG/GkkkkkkkkkkkkkkG/GkvkkvvvvvkkvvkG/GkkkkkkkkkkkvvkG/GkvkkwwwkwwkkkkG/GkkkkwwwkwwkvvkG/GkvkkwwwkwwkvvkG/GkkkkkkkkkkkkkkG/GGGGGGGGGGGGGGGG/......GG......../......GG......../....GGGGGG......",
  watch:
    ".....gggggg...../.....gggggg...../....kkkkkkkk..../...kknnkkkkkkG../..kknnnnkkckkkG./..knnkkkkkcckk../..kkkkwkwkkckk../..kkkkwkwkkkkk../...kkpkkkkokk.../....kkkkkkkk..../.....gggggg...../.....gggggg.....",
  viz: "..........b...../....b.....b..b../.b..b..b..b..b../.b..b..b..b..b.b/bb.bb.bb.bb.bb.b/bb.bb.bb.bb.bb.b/bb.bb.bb.bb.bb.b/bb.bb.bb.bb.bb.b/.b.bb..b.bb..b.b/.b..b..b..b..b../....b.....b...../..........b.....",
  squeeze:
    "....gggggggg..../....gkkkkkkg..../....gknkkkkg..../....gkkkkkkg..../....gknnnkkg..../....gkkkkkkg..../....gknnnnkg..../....gkkkkkkg..../....gknkkkkg..../....gkkkkkkg..../....gggGGggg..../....gggggggg....",
  requiem:
    "......WWW......./.....WkWkW....../.....WWWWW....../......WkW......./...vvvvvvvvv..../..vVVVVVVVVVv.../..vVkvkvkvkVv.../..vVkvkvkvkVv.../..vVkvkvkvkVv.../..vVVVVVVVVVv.../..vvvvvvvvvvv.../................",
  torque:
    "..........GGG.../.........G...G../.........G..G.../........GGGG..../.......GGG....../......GGG......./.....GGG......../....GGG........./.GGGG........../G..G.....o....../G...G...ooo...../.GGG.....o......",
  "cat-run":
    "V....V.......V../VV..VVV..VV..VVV/VyV.VyV..VyV.VyV/VVVVVyVVVVVVVVVV/.......pp......./......p.pp....../ccc..ppppp...../.....pp..pp...../..ccpp....pp..../VVVVVVVVVVVVVVVV/vvvvvv..vvvvvvvv/................",
  "running-stitch":
    "nnnnpppppoooooyy/nnnnpppppoooooyy/nwnwpwpwpowowoyy/nnnnpppppoooooyy/cccccrrrrrnnnnnn/cccccrrrrrnnnnnn/cwcwcrwrwrnwnwnn/cccccrrrrrnnnnnn/yyyvvvvvvvcccccc/yyyvvvvvvvcccccc/ywywvwvwvwcwcwcc/yyyvvvvvvvcccccc",
  "burrowbell-2":
    "nnnnnnnnnnnnnnnn/NNNNNkkNNNNNNNNN/BBBBBkkBBBBBBBBB/BkkkkkkkkkBBBBBB/BkokkkkkkkkkBBBB/BBBBBBBBkkkkBBBB/BBBBBBBBBkkBBBBB/BBBkkkkkkkkkkBBB/BBBkkkkoyokkkBBB/BBBkkkkyoykkkBBB/BBBBBBBBBBBBBBBB/BBBBBBBBBBBBBBBB",
  "spent-words":
    ".....wwwwww...../....wwwwwwww..../...wwwwwwwwww.../...wkkwwwwkkw.../...wkkkwwkkkw.../...wwwwwwwwww.../....wwwkkwww..../....wwwwwwww..../.....wkwkww...../...rrrrrrrrrr.../..rrRrrrrRrrrr../......rr...rrr..",
  "climb-the-board":
    "S..............S/S....yyyyyy....S/S....k.k.k.....S/S......s.......S/S......s.......S/S..yyyysyyy....S/S..k.k.s.k.....S/S......s.......S/S......s.......S/S....yysyyyyy..S/S......s..k.k..S/S......s.......S",
};

const sheets = new Map();
/// Rows of palette letters, drawn once and kept.
function sprite(rows, palette, key) {
  let sheet = sheets.get(key);
  if (sheet) return sheet;
  const lines = rows.split("/");
  sheet = document.createElement("canvas");
  sheet.width = Math.max(...lines.map((l) => l.length));
  sheet.height = lines.length;
  const g = sheet.getContext("2d");
  lines.forEach((line, y) => {
    for (let x = 0; x < line.length; x++) {
      if (!palette[line[x]]) continue;
      g.fillStyle = palette[line[x]];
      g.fillRect(x, y, 1, 1);
    }
  });
  sheets.set(key, sheet);
  return sheet;
}
const projectArt = (slug) => sprite(ART[slug], PAL, "art-" + slug);
function stampSprite(g, image, x, y, scale = 1, flip = false) {
  g.imageSmoothingEnabled = false;
  x = Math.round(x);
  y = Math.round(y);
  const w = image.width * scale,
    h = image.height * scale;
  if (!flip) return g.drawImage(image, x, y, w, h);
  g.save();
  g.translate(x + w, y);
  g.scale(-1, 1);
  g.drawImage(image, 0, 0, w, h);
  g.restore();
}
/// A qat standing on y, with x in the middle.
function drawQat(g, coat, pose, x, y, scale = 1, flip = false) {
  const image = sprite(POSE[pose], COAT[coat], coat + pose);
  stampSprite(
    g,
    image,
    x - (image.width * scale) / 2,
    y - image.height * scale,
    scale,
    flip,
  );
}
// A 5 by 7 letter for each character from space to ~, eight bits a column.
const GLYPHS =
  "0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0008070300 001C224100 0041221C00 2A1C7F1C2A 08083E0808 0080703000 0808080808 0000606000 2010080402 3E5149453E 00427F4000 7249494946 2141494D33 1814127F10 2745454539 3C4A494931 4121110907 3649494936 464949291E 0000360000 0040340000 0008142241 1414141414 0041221408 0201590906 3E415D594E 7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E 7F09192946 2649494932 03017F0103 3F4040403F 1F2040201F 3F4038403F 6314081463 0304780403 6159494D43 007F414141 0204081020 004141417F 0402010204 4040404040 0003070800 2054547840 7F28444438 3844444428 384444287F 3854545418 00087E0902 18A4A49C78 7F08040478 00447D4000 2040403D00 7F10284400 00417F4000 7C04780478 7C08040478 3844444438 FC18242418 18242418FC 7C08040408 4854545424 04043F4424 3C4040207C 1C2040201C 3C4030403C 4428102844 4C9090907C 4464544C44 0008364100 0000770000 0041360800 0201020402".split(
    " ",
  );
const TYPOGRAPHIC = { "’": "'", "—": "-" };
/// Pixel lettering, six pixels to a letter.
function pixelText(g, text, x, y, ink, size = 1) {
  g.fillStyle = ink;
  x = Math.round(x);
  y = Math.round(y);
  for (const ch of text) {
    const columns =
      GLYPHS[(TYPOGRAPHIC[ch] ?? ch).charCodeAt(0) - 32] ?? GLYPHS[31];
    for (let i = 0; i < 5; i++) {
      const bits = parseInt(columns.slice(i * 2, i * 2 + 2), 16);
      for (let j = 0; j < 8; j++)
        if ((bits >> j) & 1) g.fillRect(x + i * size, y + j * size, size, size);
    }
    x += 6 * size;
  }
}
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const seeded = (seed) => () =>
  (seed = (seed * 16807) % 2147483647) / 2147483647;
const escapeText = (text) =>
  String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;");
/// A canvas as sharp as the screen. Draw in CSS pixels on what it returns.
function sharpCanvas(canvas, height) {
  const w = Math.max(1, canvas.clientWidth),
    ratio = Math.min(3, devicePixelRatio || 1);
  const a = Math.round(w * ratio),
    b = Math.round(height * ratio);
  if (canvas.width !== a || canvas.height !== b) {
    canvas.width = a;
    canvas.height = b;
    canvas.style.height = height + "px";
  }
  const g = canvas.getContext("2d");
  g.setTransform(ratio, 0, 0, ratio, 0, 0);
  return [g, w, height];
}
/// Run a handler for clicks on anything matching the selector, now or later.
function onClick(root, selector, run) {
  root.addEventListener("click", (e) => {
    const target = e.target.closest(selector);
    if (target && root.contains(target)) run(target, e);
  });
}
// One clock for everything that moves. It only runs while something that
// moves is on screen. With reduced motion, t stands still and dt goes on.
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const clocks = [];
let beating = 0,
  lastBeat = 0;
function beat(now) {
  const dt = Math.min(0.1, (now - lastBeat) / 1000);
  lastBeat = now;
  let busy = false;
  for (const clock of clocks) {
    if (!clock.seen) continue;
    busy = true;
    clock.wait += dt;
    if (clock.wait < clock.step) continue;
    const elapsed = clock.wait;
    clock.wait = 0;
    clock.t += elapsed;
    clock.tick(elapsed, calm.matches ? 1 : clock.t);
  }
  beating = busy ? requestAnimationFrame(beat) : 0;
}
function animate(element, tick, fps = 30) {
  const clock = { tick, step: 0.95 / fps, wait: 1, t: 0, seen: false };
  clocks.push(clock);
  new IntersectionObserver(
    (entries) => {
      clock.seen = entries.at(-1).isIntersecting;
      if (!clock.seen || beating) return;
      lastBeat = performance.now();
      beating = requestAnimationFrame(beat);
    },
    { rootMargin: "60px" },
  ).observe(element);
}
// The notes the Qat shell and the reqall game share. Memory only.
const hive = [];
const looksSecret = (text) =>
  /\b(sk-|ghp_|xox[a-z]-|akia)|(api.?key|password|secret|token)\s*[:=]/i.test(
    text,
  );
// What the board lets an open view do. machine.js fills it in.
const bbs = {};
