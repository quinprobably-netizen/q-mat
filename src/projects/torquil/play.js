function play(root) {
  const input = root.querySelector("#tq-input");
  const resetBtn = root.querySelector(".tq-reset");
  const keys = [...root.querySelectorAll(".tq-key")];
  const framesEl = root.querySelector(".tq-frames");
  const meterEl = root.querySelector(".tq-meter");
  const noteEl = root.querySelector(".tq-note");

  const ART = {
    shock: [
      "#f5683f",
      "#28131d",
      '<circle cx="44" cy="23" r="16"/><ellipse cx="44" cy="29" rx="6" ry="7" fill="BG"/><circle cx="38" cy="18" r="2.6" fill="BG"/><circle cx="50" cy="18" r="2.6" fill="BG"/><path d="M126 22H78L88 12M78 22L88 32" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="square"/><rect x="132" y="14" width="18" height="16"/>',
    ],
    mega: [
      "#ffbc4f",
      "#3e2115",
      '<path d="M22 20L64 8V36L22 25Z"/><rect x="16" y="19" width="8" height="9"/><path d="M30 26L35 38H42L37 27Z"/><path d="M78 13L102 9L93 18L124 14M78 22H134M78 31L104 35L97 26L132 31" fill="none" stroke="currentColor" stroke-width="3.5"/>',
    ],
    warn: [
      "#ee826d",
      "#2a1222",
      '<path d="M80 5L114 39H46Z"/><rect x="77" y="15" width="6" height="13" fill="BG"/><rect x="77" y="31" width="6" height="5" fill="BG"/><path d="M16 14L38 22M144 14L122 22" stroke="currentColor" stroke-width="4"/>',
    ],
    spiral: [
      "#9694f6",
      "#1b173a",
      '<circle cx="48" cy="22" r="15" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="48" cy="22" r="7" fill="none" stroke="currentColor" stroke-width="3.5"/><circle cx="48" cy="22" r="2.5"/><path d="M86 11H124L138 22L124 33H86Z"/><circle cx="123" cy="22" r="3.5" fill="BG"/>',
    ],
    cat: [
      "#ffafcf",
      "#4a1a40",
      '<path d="M52 7L67 16H93L108 7V29Q104 41 80 41T52 29Z"/><ellipse cx="69" cy="25" rx="3.2" ry="6.2" fill="BG"/><ellipse cx="91" cy="25" rx="3.2" ry="6.2" fill="BG"/><path d="M76 31H84L80 34Z" fill="BG"/><path d="M24 23H48M28 29H48M112 23H136M112 29H132" stroke="currentColor" stroke-width="2.5"/>',
    ],
    crash: [
      "#79e6e1",
      "#113343",
      '<path d="M14 11L46 15L66 25L88 18L124 36" fill="none" stroke="currentColor" stroke-width="4.5"/><path d="M113 37H128V22" fill="none" stroke="currentColor" stroke-width="4.5"/>',
    ],
    tape: [
      "#ffbc4f",
      "#3e2115",
      '<rect x="26" y="7" width="108" height="30" rx="2"/><circle cx="56" cy="22" r="8" fill="BG"/><circle cx="104" cy="22" r="8" fill="BG"/><rect x="68" y="18" width="24" height="8" fill="BG"/><circle cx="56" cy="22" r="3"/><circle cx="104" cy="22" r="3"/>',
    ],
    fan: [
      "#79e6e1",
      "#113343",
      '<circle cx="80" cy="22" r="18" fill="none" stroke="currentColor" stroke-width="3.5"/><circle cx="80" cy="22" r="4.5"/><ellipse cx="80" cy="11" rx="3.5" ry="6"/><ellipse cx="80" cy="33" rx="3.5" ry="6"/><ellipse cx="69" cy="22" rx="6" ry="3.5"/><ellipse cx="91" cy="22" rx="6" ry="3.5"/>',
    ],
    solder: [
      "#d2fc66",
      "#233426",
      '<path d="M18 35L68 15L74 22L26 40Z"/><path d="M72 17L96 10L75 21Z"/><path d="M102 6V16M97 11H107M114 26H142" stroke="currentColor" stroke-width="3.5"/><circle cx="110" cy="26" r="5"/>',
    ],
    crt: [
      "#9694f6",
      "#1b173a",
      '<rect x="44" y="6" width="72" height="28"/><rect x="51" y="11" width="58" height="18" fill="BG"/><path d="M62 25L74 13M74 25L82 17" stroke="currentColor" stroke-width="3"/><rect x="64" y="36" width="32" height="4"/>',
    ],
    wrench: [
      "#f5683f",
      "#28131d",
      '<circle cx="48" cy="22" r="13"/><circle cx="48" cy="22" r="5" fill="BG"/><path d="M76 22H128" stroke="currentColor" stroke-width="7"/><circle cx="128" cy="22" r="10"/><rect x="128" y="18" width="12" height="8" fill="BG"/>',
    ],
    bolt: [
      "#ee826d",
      "#2a1222",
      '<polygon points="48,10 66,10 74,22 66,34 48,34 40,22"/><circle cx="57" cy="22" r="5" fill="BG"/><path d="M90 8L108 18L98 22L122 36" fill="none" stroke="currentColor" stroke-width="4"/>',
    ],
    wave: [
      "#79e6e1",
      "#113343",
      '<path d="M6 22H24L34 8L48 36L62 14L74 30L90 7L106 37L120 17L132 22H154" fill="none" stroke="currentColor" stroke-width="3.8"/>',
    ],
    keys: [
      "#f5683f",
      "#28131d",
      '<rect x="20" y="9" width="120" height="26"/><path d="M37 9V35M54 9V35M71 9V35M88 9V35M105 9V35M122 9V35" stroke="BG" stroke-width="2"/><rect x="32" y="9" width="9" height="15" fill="BG"/><rect x="49" y="9" width="9" height="15" fill="BG"/><rect x="83" y="9" width="9" height="15" fill="BG"/><rect x="100" y="9" width="9" height="15" fill="BG"/>',
    ],
    spring: [
      "#d2fc66",
      "#233426",
      '<path d="M16 22H32L42 10L54 34L66 10L78 34L90 10L102 34L114 10L126 22H144" fill="none" stroke="currentColor" stroke-width="3.8"/>',
    ],
    patch: [
      "#9694f6",
      "#1b173a",
      '<circle cx="38" cy="14" r="6"/><circle cx="80" cy="14" r="6"/><circle cx="122" cy="14" r="6"/><path d="M38 14Q59 42 80 14M80 14Q101 42 122 14" fill="none" stroke="currentColor" stroke-width="3.5"/>',
    ],
    knobs: [
      "#ffbc4f",
      "#3e2115",
      '<circle cx="36" cy="22" r="11"/><circle cx="80" cy="22" r="11"/><circle cx="124" cy="22" r="11"/><path d="M36 22L42 13M80 22L72 15M124 22L133 17" stroke="BG" stroke-width="3"/>',
    ],
    saturn: [
      "#9694f6",
      "#1b173a",
      '<circle cx="80" cy="22" r="12"/><ellipse cx="80" cy="22" rx="34" ry="6" transform="rotate(-18 80 22)" fill="none" stroke="BG" stroke-width="5"/><ellipse cx="80" cy="22" rx="34" ry="6" transform="rotate(-18 80 22)" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="30" cy="11" r="2.5"/><circle cx="132" cy="31" r="2"/>',
    ],
    moon: [
      "#ffbc4f",
      "#3e2115",
      '<circle cx="76" cy="22" r="15"/><circle cx="84" cy="18" r="13" fill="BG"/><circle cx="34" cy="13" r="2"/><circle cx="126" cy="12" r="2.5"/><circle cx="118" cy="32" r="1.8"/>',
    ],
    orion: [
      "#79e6e1",
      "#113343",
      '<path d="M34 10L66 22L80 22L94 22L124 12M66 22L52 36M94 22L110 36" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="34" cy="10" r="3.5"/><circle cx="66" cy="22" r="3.2"/><circle cx="80" cy="22" r="3.2"/><circle cx="94" cy="22" r="3.2"/><circle cx="124" cy="12" r="3.5"/><circle cx="52" cy="36" r="3"/><circle cx="110" cy="36" r="3"/>',
    ],
    iss: [
      "#d2fc66",
      "#233426",
      '<path d="M18 33Q80 8 142 30" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 5"/><rect x="74" y="13" width="12" height="12"/><rect x="52" y="16" width="18" height="6"/><rect x="90" y="16" width="18" height="6"/>',
    ],
    meteor: [
      "#ffafcf",
      "#4a1a40",
      '<path d="M22 39L56 20L82 32L108 24L142 39Z"/><path d="M126 7L88 22M106 6L76 18" stroke="currentColor" stroke-width="3"/>',
    ],
    raincat: [
      "#ffafcf",
      "#4a1a40",
      '<path d="M36 12L46 19H62L72 12V36H36Z"/><path d="M92 8L82 20M112 8L102 20M132 8L122 20M102 24L92 36M122 24L112 36" stroke="currentColor" stroke-width="2.5"/>',
    ],
    routercat: [
      "#79e6e1",
      "#113343",
      '<rect x="34" y="25" width="92" height="12"/><circle cx="48" cy="31" r="2.2" fill="BG"/><circle cx="58" cy="31" r="2.2" fill="BG"/><circle cx="68" cy="31" r="2.2" fill="BG"/><path d="M84 9L93 15H105L114 9V25H84Z"/>',
    ],
    paw: [
      "#ffbc4f",
      "#3e2115",
      '<rect x="26" y="10" width="38" height="25"/><rect x="31" y="14" width="28" height="17" fill="BG"/><path d="M47 17V25Q47 28 43 28" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="100" cy="24" r="10"/><circle cx="86" cy="14" r="4.5"/><circle cx="98" cy="11" r="4.5"/><circle cx="110" cy="14" r="4.5"/>',
    ],
    boxcat: [
      "#d2fc66",
      "#233426",
      '<rect x="44" y="17" width="72" height="22"/><path d="M44 17L30 11L44 10M116 17L130 11L116 10"/><path d="M62 8L71 15H89L98 8V17H62Z"/><circle cx="72" cy="15" r="2" fill="BG"/><circle cx="88" cy="15" r="2" fill="BG"/>',
    ],
    claw: [
      "#f5683f",
      "#28131d",
      '<path d="M36 7L58 37M60 7L82 37M84 7L106 37" stroke="currentColor" stroke-width="5"/><rect x="122" y="9" width="6" height="16"/><rect x="122" y="29" width="6" height="6"/>',
    ],
    film: [
      "#9694f6",
      "#1b173a",
      '<rect x="26" y="8" width="108" height="28" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M58 8V36M102 8V36" stroke="currentColor" stroke-width="3"/><polygon points="75,16 89,22 75,28"/>',
    ],
    ridge: [
      "#d2fc66",
      "#233426",
      '<circle cx="114" cy="13" r="7"/><path d="M10 38L52 10L78 29L100 17L148 38Z"/>',
    ],
    mug: [
      "#ffbc4f",
      "#3e2115",
      '<rect x="54" y="15" width="38" height="22"/><circle cx="96" cy="25" r="7" fill="none" stroke="currentColor" stroke-width="4"/><path d="M66 12Q62 7 68 4M80 12Q76 7 82 4" fill="none" stroke="currentColor" stroke-width="2.5"/>',
    ],
  };

  const POOLS = {
    algo: [
      {
        t: "I MICROWAVED 99 ROUTERS",
        c: "TechPanic",
        v: "2.4M views",
        d: "41:18",
        m: 41,
        loud: "YELLING",
        a: "shock",
      },
      {
        t: "HE SAID WHAT?! (PART 9)",
        c: "SlopCast",
        v: "890K views",
        d: "3:42:09",
        m: 222,
        loud: "DRAMA",
        a: "mega",
      },
      {
        t: "STOP USING LINUX RIGHT NOW",
        c: "ClickForge",
        v: "1.1M views",
        d: "19:04",
        m: 19,
        loud: "PANIC",
        a: "warn",
      },
      {
        t: "BUY THESE 50 GADGETS TODAY",
        c: "HaulTube",
        v: "3.8M views",
        d: "28:55",
        m: 28,
        loud: "HYPE",
        a: "spiral",
      },
      {
        t: "Cat sits on keyboard for 10h",
        c: "desk cam",
        v: "4.6M views",
        d: "10:00:00",
        m: 600,
        loud: false,
        a: "cat",
      },
      {
        t: "WHY EVERYTHING IS OVER",
        c: "DoomLoop",
        v: "620K views",
        d: "1:14:22",
        m: 74,
        loud: "DOOM",
        a: "crash",
      },
    ],
    repairs: [
      {
        t: "1998 tape deck belt swap",
        c: "bench notes",
        v: "18K views",
        d: "11:42",
        m: 11,
        loud: false,
        a: "tape",
      },
      {
        t: "Quiet laptop fan bearing fix",
        c: "cold iron",
        v: "9.4K views",
        d: "08:15",
        m: 8,
        loud: false,
        a: "fan",
      },
      {
        t: "Soldering a loose synth jack",
        c: "rosin & tin",
        v: "6.2K views",
        d: "13:04",
        m: 13,
        loud: false,
        a: "solder",
      },
      {
        t: "Cleaning a dusty CRT bezel",
        c: "cathode lab",
        v: "24K views",
        d: "10:28",
        m: 10,
        loud: false,
        a: "crt",
      },
      {
        t: "Full lathe teardown & oiling",
        c: "shed light",
        v: "41K views",
        d: "44:10",
        m: 44,
        loud: false,
        a: "wrench",
      },
      {
        t: "THIS SCREW RUINED MY LIFE!!",
        c: "RageFix",
        v: "1.3M views",
        d: "12:19",
        m: 12,
        loud: "YELLING",
        a: "bolt",
      },
    ],
    synths: [
      {
        t: "Four-track cassette rain loop",
        c: "oxide room",
        v: "14K views",
        d: "09:30",
        m: 9,
        loud: false,
        a: "wave",
      },
      {
        t: "Toy keyboard bent into a drone",
        c: "solder tone",
        v: "22K views",
        d: "11:05",
        m: 11,
        loud: false,
        a: "keys",
      },
      {
        t: "Spring reverb in a cookie tin",
        c: "tin echoes",
        v: "31K views",
        d: "07:48",
        m: 7,
        loud: false,
        a: "spring",
      },
      {
        t: "No-talking patch from scratch",
        c: "patchbook",
        v: "8.1K views",
        d: "14:22",
        m: 14,
        loud: false,
        a: "patch",
      },
      {
        t: "3-hour modular live set",
        c: "night wire",
        v: "19K views",
        d: "2:58:10",
        m: 178,
        loud: false,
        a: "knobs",
      },
      {
        t: "THE ONLY SYNTH YOU NEED?!",
        c: "GearScream",
        v: "740K views",
        d: "13:45",
        m: 13,
        loud: "HYPE",
        a: "mega",
      },
    ],
    sky: [
      {
        t: "Saturn through a 6-inch scope",
        c: "backyard sky",
        v: "16K views",
        d: "06:40",
        m: 6,
        loud: false,
        a: "saturn",
      },
      {
        t: "Stacking 200 moon frames",
        c: "clear glass",
        v: "12K views",
        d: "12:15",
        m: 12,
        loud: false,
        a: "moon",
      },
      {
        t: "Why streetlights hide Orion",
        c: "dark zenith",
        v: "29K views",
        d: "10:02",
        m: 10,
        loud: false,
        a: "orion",
      },
      {
        t: "Tracking the ISS by hand",
        c: "roof deck",
        v: "7.8K views",
        d: "05:19",
        m: 5,
        loud: false,
        a: "iss",
      },
      {
        t: "All-night Perseid meteor log",
        c: "ridge watch",
        v: "35K views",
        d: "52:00",
        m: 52,
        loud: false,
        a: "meteor",
      },
      {
        t: "NASA IS HIDING THIS ROCK!!",
        c: "OrbitBait",
        v: "2.9M views",
        d: "11:50",
        m: 11,
        loud: "CLICKBAIT",
        a: "warn",
      },
    ],
    cats: [
      {
        t: "Cat watches rain on window",
        c: "window sill",
        v: "54K views",
        d: "06:14",
        m: 6,
        loud: false,
        a: "raincat",
      },
      {
        t: "Cat inspects warm router LEDs",
        c: "packet cat",
        v: "19K views",
        d: "04:38",
        m: 4,
        loud: false,
        a: "routercat",
      },
      {
        t: "jjjjjjjjjjjjjjjjjjjjjjjjjj",
        c: "the keyboard",
        v: "11K views",
        d: "02:18",
        m: 2,
        loud: false,
        a: "paw",
      },
      {
        t: "Tuxedo cat discovers a box",
        c: "cardboard",
        v: "33K views",
        d: "08:05",
        m: 8,
        loud: false,
        a: "boxcat",
      },
      {
        t: "Cat sits on keyboard for 10h",
        c: "desk cam",
        v: "4.6M views",
        d: "10:00:00",
        m: 600,
        loud: false,
        a: "cat",
      },
      {
        t: "CAT DESTROYS $9,000 SOFA!!",
        c: "PetChaos",
        v: "3.2M views",
        d: "10:44",
        m: 10,
        loud: "YELLING",
        a: "claw",
      },
    ],
  };

  const TOPIC_MATCHERS = [
    [
      "repairs",
      /\b(repair|repairs|fix|solder|hardware|linux|fan|crt|bench|restore|gadget|broken)\b/,
    ],
    [
      "synths",
      /\b(synth|synths|music|audio|tape|modular|ambient|noise|drum|patch|weird)\b/,
    ],
    [
      "sky",
      /\b(sky|astro|astronomy|space|star|stars|moon|saturn|planet|telescope|night)\b/,
    ],
    ["cats", /\b(cat|cats|kitty|meow|purr|kitten)\b/],
  ];

  let selectedIdx = -1;
  let currentCards = [];

  function renderArt(key) {
    const [bg, fg, paths] = ART[key] || ART.film;
    return (
      '<svg viewBox="0 0 160 44" aria-hidden="true" style="background:' +
      bg +
      ";color:" +
      fg +
      '"><g fill="currentColor">' +
      paths.replaceAll("BG", bg) +
      "</g></svg>"
    );
  }

  function customPool(subject) {
    const label = subject.slice(0, 22).trim();
    const cap = label.charAt(0).toUpperCase() + label.slice(1);
    const arts = ["film", "ridge", "mug", "crt", "knobs", "shock"];
    return [
      {
        t: "Quiet " + label + " from scratch",
        c: "field notes",
        v: "14K views",
        d: "09:20",
        m: 9,
        loud: false,
        a: arts[0],
      },
      {
        t: "How " + label + " actually works",
        c: "plain craft",
        v: "23K views",
        d: "11:45",
        m: 11,
        loud: false,
        a: arts[1],
      },
      {
        t: cap + ", no background music",
        c: "slow shelf",
        v: "7.1K views",
        d: "06:50",
        m: 6,
        loud: false,
        a: arts[2],
      },
      {
        t: "Bench notes on " + label,
        c: "night desk",
        v: "9.8K views",
        d: "13:10",
        m: 13,
        loud: false,
        a: arts[3],
      },
      {
        t: "Uncut " + label + " archive",
        c: "long tape",
        v: "18K views",
        d: "46:15",
        m: 46,
        loud: false,
        a: arts[4],
      },
      {
        t: "YOU'RE DOING " + label.toUpperCase() + " WRONG!!",
        c: "SlopTube",
        v: "1.8M views",
        d: "10:30",
        m: 10,
        loud: "YELLING",
        a: arts[5],
      },
    ];
  }

  function parsePrompt(raw) {
    const text = raw.trim();
    const low = text.toLowerCase();
    if (!text)
      return {
        mode: "algo",
        maxMin: null,
        noLoud: false,
        topics: [],
        custom: "",
      };

    let maxMin = null;
    const underMatch = low.match(
      /(?:\b(?:under|max)|<=?)\s*(\d{1,3})\s*(?:m|min|mins|minutes?)?\b/,
    );
    if (underMatch) maxMin = Math.max(1, parseInt(underMatch[1], 10));
    else if (/\b(short|quick|brief)\b/.test(low)) maxMin = 15;

    const noLoud =
      /\b(no\s+yelling|no\s+clickbait|no\s+drama|no\s+hype|no\s+caps|quiet|calm|chill|silent|no\s+talking)\b/.test(
        low,
      );

    const topics = [];
    for (const [id, rx] of TOPIC_MATCHERS) {
      if (rx.test(low)) topics.push(id);
    }

    const stripped = low
      .replace(
        /(?:\b(?:under|max)|<=?)\s*\d{1,3}\s*(?:m|min|mins|minutes?)?\b/g,
        "",
      )
      .replace(
        /\b(no\s+yelling|no\s+clickbait|no\s+drama|no\s+hype|no\s+caps|quiet|calm|chill|silent|no\s+talking|short|quick|brief|videos?|feed|show|me|just|with|and)\b/g,
        "",
      )
      .replace(/[,.;:/]+/g, " ")
      .trim();

    const hasFilter = maxMin !== null || noLoud;
    if (!topics.length && !stripped && !hasFilter) {
      return {
        mode: "words",
        maxMin: null,
        noLoud: false,
        topics: [],
        custom: text,
      };
    }

    return {
      mode: topics.length || stripped ? "words" : "filter",
      maxMin,
      noLoud,
      topics,
      custom: topics.length ? "" : stripped,
    };
  }

  function pickSix(parsed) {
    if (parsed.mode === "algo" || parsed.mode === "filter") return POOLS.algo;
    if (parsed.custom) return customPool(parsed.custom);
    if (parsed.topics.length === 1) return POOLS[parsed.topics[0]];
    const out = [];
    const seen = new Set();
    const add = (item) => {
      if (item && !seen.has(item.t) && out.length < 6) {
        seen.add(item.t);
        out.push(item);
      }
    };
    for (let slot = 0; out.length < 4 && slot < 4; slot++) {
      for (const id of parsed.topics) {
        if (out.length < 4) add(POOLS[id][slot]);
      }
    }
    add(POOLS[parsed.topics[0]][4]);
    add(POOLS[parsed.topics[parsed.topics.length - 1]][5]);
    return out;
  }

  function evaluate(item, parsed) {
    if (parsed.noLoud && item.loud) return "CUT · " + item.loud;
    if (parsed.maxMin !== null && item.m >= parsed.maxMin) {
      const dur = item.m >= 60 ? Math.floor(item.m / 60) + "h+" : item.d;
      return "CUT · " + dur;
    }
    return null;
  }

  function summaryNote(parsed, kept, cut, cards) {
    if (parsed.mode === "algo") {
      return "Unsupervised algorithm. Press a word key or type what you want.";
    }
    if (kept === 0) {
      return parsed.mode === "filter"
        ? "0 of 6 survived. Even the 10h cat failed. Add a topic."
        : "All six got cut. Try a longer time limit.";
    }
    if (parsed.mode === "filter") {
      if (kept === 1 && cards.some((c) => !c.reason && c.item.a === "cat")) {
        return (
          cut +
          " of 6 cut from the algorithm’s feed. Only the 10h cat survived."
        );
      }
      return (
        cut + " of 6 algorithm guesses cut. Add a topic to replace the rest."
      );
    }
    if (cut > 0) {
      return (
        kept +
        " kept, " +
        cut +
        " cut by your words. Click any frame to inspect."
      );
    }
    if (parsed.topics.includes("cats") && parsed.topics.length === 1) {
      return "Cats on your terms. Add “under 15m” or “no yelling” to trim outliers.";
    }
    return "6 frames matched your words. Try “under 15m” or “no yelling” to cut more.";
  }

  function syncKeys() {
    const low = input.value.toLowerCase();
    keys.forEach((btn) => {
      const phrase = btn.dataset.phrase;
      btn.setAttribute("aria-pressed", low.includes(phrase) ? "true" : "false");
    });
  }

  function render(customNote) {
    const parsed = parsePrompt(input.value);
    const list = pickSix(parsed);
    let kept = 0;
    let cut = 0;

    currentCards = list.map((item) => {
      const reason = evaluate(item, parsed);
      if (reason) cut++;
      else kept++;
      return { item, reason };
    });

    if (selectedIdx >= currentCards.length) selectedIdx = -1;

    currentCards.forEach(({ item, reason }, i) => {
      const btn = framesEl.children[i] || document.createElement("button");
      btn.type = "button";
      btn.className = "tq-frame" + (reason ? " is-cut" : "");
      btn.setAttribute("aria-pressed", i === selectedIdx ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        (reason ? reason + ": " : "") +
          item.t +
          ", " +
          item.c +
          ", " +
          item.v +
          ", " +
          item.d,
      );
      btn.innerHTML =
        '<span class="tq-art">' +
        renderArt(item.a) +
        '<span class="tq-idx">0' +
        (i + 1) +
        "</span>" +
        '<span class="tq-dur">' +
        item.d +
        "</span>" +
        '<span class="tq-slash" aria-hidden="true"><span class="tq-stamp"></span></span>' +
        "</span>" +
        '<span class="tq-meta">' +
        '<span class="tq-title"></span>' +
        '<span class="tq-sub"></span>' +
        "</span>";
      btn.querySelector(".tq-stamp").textContent = reason || "";
      btn.querySelector(".tq-title").textContent = item.t;
      btn.querySelector(".tq-sub").textContent = item.c + " · " + item.v;
      btn.onclick = () => {
        selectedIdx = selectedIdx === i ? -1 : i;
        updateSelection();
      };
      if (!btn.isConnected) framesEl.append(btn);
    });

    if (parsed.mode === "algo") {
      meterEl.textContent = "ALGO · 6 GUESSES";
      meterEl.dataset.mode = "algo";
    } else if (kept === 0) {
      meterEl.textContent = "0 KEPT · 6 CUT";
      meterEl.dataset.mode = "empty";
    } else {
      meterEl.textContent = kept + " KEPT · " + cut + " CUT";
      meterEl.dataset.mode = "words";
    }

    noteEl.textContent =
      customNote || summaryNote(parsed, kept, cut, currentCards);
    syncKeys();
  }

  function updateSelection() {
    [...framesEl.children].forEach((btn, i) => {
      btn.setAttribute("aria-pressed", i === selectedIdx ? "true" : "false");
    });
    if (selectedIdx < 0) {
      const parsed = parsePrompt(input.value);
      const cut = currentCards.filter((c) => c.reason).length;
      noteEl.textContent = summaryNote(
        parsed,
        currentCards.length - cut,
        cut,
        currentCards,
      );
      return;
    }
    const { item, reason } = currentCards[selectedIdx];
    if (reason) {
      noteEl.textContent =
        "Blocked (" +
        reason.replace("CUT · ", "") +
        "): “" +
        item.t +
        "” stays off your strip.";
    } else if (!input.value.trim()) {
      noteEl.textContent =
        "Algorithm guess: “" +
        item.t +
        "” (" +
        item.d +
        "). Describe your feed to evict it.";
    } else {
      noteEl.textContent =
        "Selected: “" +
        item.t +
        "” (" +
        item.d +
        "). Ends cleanly—no autoplay.";
    }
  }

  keys.forEach((btn) => {
    btn.onclick = () => {
      const phrase = btn.dataset.phrase;
      const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const has = new RegExp(
        "(?:^|[\\s,])" + escaped + "(?=$|[\\s,])",
        "i",
      ).test(input.value);
      if (has) {
        input.value = input.value
          .replace(
            new RegExp("(?:^|,\\s*|\\s+)" + escaped + "(?=$|\\s|,)", "gi"),
            "",
          )
          .replace(/\s*,\s*,+/g, ", ")
          .replace(/^[\s,]+|[\s,]+$/g, "");
      } else {
        const cur = input.value.trim().replace(/,+$/, "");
        input.value = cur ? cur + ", " + phrase : phrase;
      }
      selectedIdx = -1;
      render();
    };
  });

  input.addEventListener("input", () => {
    selectedIdx = -1;
    render();
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      framesEl.firstElementChild?.focus();
    }
  });

  resetBtn.onclick = () => {
    const hadText = input.value.trim().length > 0;
    input.value = "";
    selectedIdx = -1;
    render(
      hadText
        ? "Back to the algorithm’s guesses. Press a word key or type a feed to evict it."
        : "Already on unsupervised algorithm guesses. Press any word key to take over.",
    );
  };

  render();
}
