// The scene is drawn on a small integer grid to keep the pixel edges crisp.
const palettes = [
  "4eacff b4ecff fffef3 cce6ff 81c6ef 538dc7 277ace 47c9f0 18448b 102654 1c615d 359574 87c779 fff5df f45a45",
  "797cee ffd1a3 ffeead ffa594 c284af 8e6a9d 745aac f49a94 473e80 302755 51426c 80557b cd8077 ffdeb5 fc5555",
  "111544 4c6fc5 bddaff 485ca2 394b92 273979 193379 3360ae 151f55 0b102e 142651 203977 37589b 8396d4 f96665",
];
export function coast(canvas, mode) {
  const ctx = canvas.getContext("2d");
  const [
    sky,
    haze,
    light,
    shade,
    far,
    hill,
    sea,
    wave,
    steel,
    ink,
    leaf,
    green,
    grass,
    cream,
    red,
  ] = palettes[mode].split(" ").map((s) => "#" + s);
  let seed = 512;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function box(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
  }
  function disk(x, y, r, color, ratio = 1) {
    for (let i = -r; i <= r; i++) {
      const a = Math.floor(Math.sqrt(r * r - i * i) * ratio);
      box(x - a, y + i, 2 * a + 1, 1, color);
    }
  }
  const gradient = ctx.createLinearGradient(0, 0, 0, 88);
  gradient.addColorStop(0, sky);
  gradient.addColorStop(1, haze);
  box(0, 0, 480, 160, gradient);
  if (mode === 2)
    for (let i = 0; i < 120; i++) box(rand() * 480, rand() * 78, 1, 1, light);
  const sunY = [29, 72, 30][mode];
  disk(284, sunY, mode === 1 ? 15 : 10, "#fff9d5");
  function cloud(x, y, size) {
    const puffs = Array.from({ length: 40 }, () => {
      const dx = rand() * 2 - 1;
      return [
        x + dx * size,
        y - size * (1 - dx * dx) * rand() * 0.58,
        Math.ceil(1 + size * rand() * 0.26),
      ];
    });
    for (const [a, b, r] of puffs) disk(a, b, r, shade, 1.35);
    for (const [a, b, r] of puffs)
      disk(a - 2, b - Math.ceil(r * 0.36), r, light, 1.26);
    for (let i = 0; i < 20; i++)
      box(
        x + (rand() * 2 - 1) * size * 1.45,
        y + rand() * 6,
        rand() * size * 0.65,
        1,
        light,
      );
  }
  cloud(60, 69, 70);
  cloud(135, 74, 35);
  cloud(348, 72, 42);
  cloud(423, 69, 76);
  cloud(219, 55, 14);
  for (let i = 0; i < 44; i++)
    box(rand() * 480, 45 + rand() * 36, rand() * 16, 1, shade);
  // Distant headlands and reflected sky.
  for (let x = 0; x < 480; x++) {
    const h = Math.max(
      0,
      Math.abs(x - 261) * 0.13 +
        Math.sin(x / 15) * 4 +
        Math.sin(x / 6) * 1.2 +
        rand() -
        4,
    );
    box(x, 88 - h, 1, h + 2, far);
    if (x < 166 || x > 350) box(x, 91 - h * 0.76, 1, h + 3, hill);
  }
  box(0, 88, 480, 50, sea);
  box(0, 88, 480, 3, wave);
  for (let i = 0; i < 1050; i++) {
    const x = rand() * 480,
      y = rand() * 40;
    box(
      x,
      y + 89,
      rand() * 7,
      1,
      Math.abs(x - 284) < rand() * (9 + y * 0.8)
        ? "#fff3ce"
        : rand() < 0.16
          ? light
          : wave,
    );
  }
  for (const [x, y] of [
    [211, 94],
    [316, 99],
  ]) {
    box(x, y, 9, 1, ink);
    box(x + 4, y - 6, 1, 6, light);
    for (let i = 0; i < 4; i++) box(x + 5, y - 5 + i, i, 1, light);
  }
  for (let i = 0; i < 75; i++) {
    const x = rand() * 152,
      y = 80 + rand() * 23;
    box(x, y, 12, 29, cream);
    box(x - 1, y, 14, 2, steel);
    box(x + 2, y + 3, 2, 3, hill);
    box(x + 6, y + 3, 3, 3, hill);
  }
  for (const [x, y] of [
    [181, 31],
    [195, 37],
    [170, 40],
    [328, 52],
  ]) {
    for (let i = -4; i <= 4; i++)
      box(x + i, y - Math.floor(Math.abs(i) * 0.5), 1, 1, ink);
  }
  // Catenary, viaduct and a local electric train.
  for (let x = 0; x < 480; x += 76) {
    box(x, 125, 11, 35, steel);
    box(x, 125, 4, 35, ink);
    box(x - 4, 129, 19, 6, ink);
    box(x + 7, 81, 2, 42, steel);
    box(x + 4, 82, 13, 2, steel);
    for (let i = 0; i < 76; i++)
      box(x + i, 83 + 4 * Math.sin((i / 76) * Math.PI), 1, 1, steel);
  }
  box(0, 122, 480, 9, ink);
  box(0, 125, 480, 3, steel);
  for (let x = -43; x < 280; x += 82) {
    box(x + 3, 95, 74, 26, ink);
    box(x + 1, 98, 78, 20, ink);
    box(x + 3, 97, 74, 20, cream);
    box(x + 2, 99, 76, 16, cream);
    box(x + 6, 93, 24, 2, steel);
    box(x + 47, 93, 22, 2, steel);
    box(x + 2, 112, 76, 3, red);
    box(x + 2, 110, 76, 1, red);
    for (let j = 0; j < 7; j++) {
      const a = x + 5 + 10 * j;
      if (j === 1 || j === 5) box(a - 1, 100, 10, 17, hill);
      box(a, 101, 8, 8, ink);
      box(a + 1, 102, 6, 6, mode === 2 ? "#ffcd7d" : steel);
      box(a + 1, 102, 3, 5, mode === 2 ? "#fff6c8" : wave);
    }
    box(x + 74, 100, 4, 9, ink);
    box(x + 75, 111, 2, 2, "#ffed98");
  }
  // Utility wires sag between poles.
  for (let i = 0; i < 3; i++)
    for (let x = 0; x < 480; x++) {
      const t = (x - 48) / 349;
      box(
        x,
        11 + 7 * i + 4 * t + Math.sin(t * Math.PI) * (27 - i * 5),
        1,
        1,
        ink,
      );
    }
  for (const x of [48, 397]) {
    box(x - 2, 0, 5, 160, ink);
    box(x + 1, 0, 1, 156, steel);
    for (const y of [10, 24, 36]) {
      box(x - 13, y, 27, 2, ink);
      for (const dx of [-11, -6, 7, 12]) box(x + dx, y - 3, 2, 3, ink);
    }
    box(x - 9, 43, 9, 16, steel);
    box(x - 9, 43, 3, 16, hill);
    box(x - 10, 41, 11, 2, ink);
    box(x + 2, 60, 14, 2, ink);
    box(x + 11, 62, 7, 3, cream);
  }
  function bush(x, y, r) {
    for (let i = 0; i < 90; i++) {
      const dx = (rand() * 2 - 1) * r,
        dy = rand() * r;
      disk(
        x + dx,
        y + dy + ((dx * dx) / r) * 0.58,
        Math.ceil(rand() * r * 0.22),
        dy < r * 0.2 ? grass : dy < r * 0.5 ? green : leaf,
      );
    }
  }
  bush(2, 65, 45);
  bush(473, 52, 48);
  bush(435, 93, 35);
  for (let i = 0; i < 480; i += 14) bush(i, 132 + 7 * Math.sin(i / 31), 13);
  box(0, 146, 480, 14, ink);
  box(0, 145, 480, 3, cream);
  for (let x = 0; x < 480; x += 31) box(x, 148, 30, 11, steel);
  // Cat on the sea wall.
  const sprite = [
    "   #       #   ",
    "   ##     ##   ",
    "   ###   ###   ",
    "   #########   ",
    "  ###########  ",
    "  ###########  ",
    "  ###########  ",
    "   #########   ",
    "    #######    ",
    "    rrrrrrr    ",
    "   #########   ",
    "   #########   ",
    "  ###########  ",
    "  ###########  ",
    "  ###########  ",
    "  ###########  ",
    " ############# ",
    " ############# ",
    " ############# ",
    "  ###########  ",
  ];
  const fur = "#0b1022";
  sprite.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (ch !== " ")
        box(327 + x * 2, 106 + y * 2, 2, 2, ch === "r" ? red : fur);
    }),
  );
  for (let i = 0; i < 24; i++)
    box(
      349 + i,
      142 + Math.sin(i * 0.15) * 3 - Math.max(0, i - 16) * 0.8,
      3,
      4,
      fur,
    );
  for (const x of [0, 20, 448, 472]) {
    bush(x, 131, 23);
    for (let i = 0; i < 14; i++)
      disk(x + rand() * 25, 134 + rand() * 25, 1, rand() < 0.5 ? red : light);
  }
}
