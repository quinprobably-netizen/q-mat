function play(root, slug) {
  // The project on a bench, four times life size, doing the thing it does.
  // Every act draws over its own 16 by 12 picture. dot() takes art pixels.
  const acts = {
    evolution(dot, t) {
      const cells = "nnccop";
      for (let i = 0; i < 9; i++) {
        const age = Math.floor(t * 1.6 + i * 0.7);
        const at = (age * 7 + i * 29) % 192;
        dot(at % 16, Math.floor(at / 16), 1, 1, PAL[cells[(age + i) % 6]]);
      }
    },
    frank(dot, t) {
      for (let i = 0; i < 5; i++)
        dot(3 + i * 2, 3 + ((Math.floor(t * 7) + i) % 2), 1, 1, PAL.X);
      dot(12, 3, 1, 2, Math.floor(t * 3) % 2 ? PAL.x : PAL.o);
    },
    blackout(dot, t) {
      const step = Math.floor(t * 1.4) % 6;
      dot(2, 2, 12, 5, PAL.k);
      if (step > 0) dot(2, 4, 12, 1, PAL.w);
      if (step > 1) {
        dot(2, 2, 12, 5, PAL.V);
        dot(3, 3, 4, 3, PAL.w);
        dot(8, 3, 5, 1, PAL.v);
        dot(8, 5, 2 + (step % 4), 1, PAL.p);
      }
    },
    watch(dot, t) {
      dot(7, 6, 1, 1, Math.floor(t) % 2 ? PAL.w : PAL.k);
      const x = 4 + (Math.floor(t * 1.2) % 7);
      dot(x, 8, 2, 1, PAL.W);
      dot(x + 2, 7, 1, 1, PAL.k);
    },
    viz(dot, t) {
      dot(0, 0, 16, 12, "#0a2224");
      for (let i = 0; i < 16; i++) {
        const h =
          2 + Math.abs(Math.sin(t * 3.1 + i * 1.7) * Math.sin(t + i * 0.4)) * 9;
        dot(i, 6 - h / 2, 1, h, i % 3 === 2 ? PAL.B : PAL.b);
      }
    },
    squeeze(dot, t) {
      dot(5, 2, 6, 8, PAL.k);
      const typed = Math.floor(t * 5) % 26;
      for (let i = 0; i < typed; i++)
        if (i % 6 !== 5)
          dot(5 + (i % 6), 2 + Math.floor(i / 6) * 2, 1, 1, PAL.n);
      if (Math.floor(t * 3) % 2)
        dot(5 + (typed % 6), 2 + Math.floor(typed / 6) * 2, 1, 1, PAL.w);
    },
    requiem(dot, t) {
      const key = Math.floor(t * 4) % 4;
      dot(4 + key * 2, 6, 1, 3, PAL.y);
      dot(6, 1, 1, 1, t % 3 < 0.15 ? PAL.W : PAL.k);
      dot(8, 1, 1, 1, t % 3 < 0.15 ? PAL.W : PAL.k);
    },
    torque(dot, t) {
      const lit = Math.floor(t * 3) % 3;
      dot(10, 9, 1, 1, lit === 0 ? PAL.W : PAL.o);
      dot(9 + lit, 10, 1, 1, PAL.y);
      dot(10, 11, 1, 1, lit === 2 ? PAL.W : PAL.O);
    },
    "cat-run"(dot, t) {
      dot(0, 4, 16, 5, "#140720");
      const jump = Math.max(0, Math.sin(t * 2.2)) * 3;
      const y = 6 - jump;
      const step = Math.floor(t * 9) % 2;
      dot(5, y, 5, 2, PAL.p);
      dot(9, y - 1, 2, 2, PAL.p);
      dot(4, y - 1, 1, 1, PAL.p);
      dot(5 + step, y + 2, 1, 1, PAL.p);
      dot(9 - step, y + 2, 1, 1, PAL.p);
      for (let i = 0; i < 3; i++)
        dot(15 - ((t * 11 + i * 6) % 18), 5 + i, 2, 1, PAL.c);
      dot(15 - ((t * 8) % 22), 7, 2, 2, PAL.o);
      dot(0, 9, 16, 1, PAL.V);
    },
    "running-stitch"(dot, t) {
      const x = (t * 5) % 22;
      for (let i = 0; i < x && i < 16; i += 2) dot(i, 6, 1, 1, PAL.W);
      const y = 5 + Math.round(Math.sin(t * 4));
      dot(x - 2, y - 1, 3, 2, PAL.O);
      dot(x + 1, y - 2, 2, 2, PAL.O);
    },
    "burrowbell-2"(dot, t) {
      const swing = Math.round(Math.sin(t * 5));
      dot(7, 8, 3, 2, PAL.k);
      dot(7 + swing, 8, 1, 1, PAL.o);
      dot(8 + swing, 8, 1, 2, PAL.y);
      dot(9 + swing, 8, 1, 1, PAL.o);
      dot(2 + ((t * 2) % 6), 4, 1, 1, PAL.r);
    },
    "spent-words"(dot, t) {
      for (let i = 0; i < 6; i++)
        dot(
          11 + i * 0.8,
          10 + Math.round(Math.sin(t * 3 + i)) * 0.6,
          1,
          1,
          PAL.r,
        );
      if (t % 3.6 < 0.2) dot(4, 3, 8, 2, PAL.w);
    },
    "climb-the-board"(dot, t) {
      const y = 9 - ((t * 1.4) % 9);
      dot(7, y, 1, 3, PAL.s);
      dot(6, y, 3, 1, PAL.S);
      dot(8, y + 2, 2, 2, PAL.O);
    },
  };
  const canvas = root.querySelector("canvas");
  const g = canvas.getContext("2d");
  const { wing, coat } = PROJECTS.find((p) => p.slug === slug);
  const paint = bbs.skies[wing];
  const out = root.querySelector(".out");
  const rect = (x, y, w, h, color) => {
    g.fillStyle = color;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  root.querySelector(".ask").onclick = () => bbs.manager(slug);
  out.onclick = () => bbs.vend(slug);
  animate(
    canvas,
    (dt, t) => {
      const away = bbs.isOut(slug);
      out.textContent = away ? "Return the qat" : "Vend the qat";
      rect(0, 0, 180, 74, paint.sky[1]);
      for (let x = 6; x < 180; x += 12)
        for (let y = 6; y < 50; y += 12) rect(x, y, 1, 1, paint.sky[3]);
      rect(18, 4, 72, 3, paint.far[0]);
      rect(22, 7, 64, 1, paint.lit[2]);
      rect(0, 60, 180, 14, paint.far[1]);
      rect(0, 60, 180, 2, paint.sky[6]);
      for (let x = 8; x < 180; x += 40) rect(x, 66, 18, 1, paint.sky[4]);
      stampSprite(g, projectArt(slug), 22, 12, 4);
      g.save();
      g.beginPath();
      g.rect(22, 12, 64, 48);
      g.clip();
      acts[slug](
        (x, y, w, h, color) =>
          rect(
            22 + Math.round(x) * 4,
            12 + Math.round(y) * 4,
            Math.max(1, Math.round(w)) * 4,
            Math.max(1, Math.round(h)) * 4,
            color,
          ),
        t,
      );
      g.restore();
      if (away) pixelText(g, "OUT", 122, 40, paint.star[2], 2);
      else
        drawQat(
          g,
          coat,
          t % 4.2 < 0.16
            ? "blink"
            : Math.floor(t / 11) % 3 === 2
              ? "loaf"
              : "sit",
          138,
          60,
          2,
          true,
        );
    },
    15,
  );
}
