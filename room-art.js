const pinSets = [
  [
    [
      [293, 259],
      [108, 154],
      [361, 92],
      [499, 126],
      [436, 267],
      [393, 379],
      [515, 348],
      [225, 412],
    ],
    [
      [306, 257],
      [108, 154],
      [361, 92],
      [499, 126],
      [436, 267],
      [393, 379],
      [515, 348],
      [225, 412],
    ],
  ],
  [
    [132, 190],
    [331, 89],
    [586, 82],
    [362, 205],
    [345, 269],
    [626, 215],
    [624, 358],
    [449, 310],
  ],
  [
    [245, 112],
    [237, 276],
    [115, 212],
    [493, 154],
    [674, 317],
    [535, 280],
    [360, 414],
    [346, 179],
  ],
  [
    [
      [303, 372],
      [299, 240],
      [381, 301],
      [673, 186],
      [492, 339],
      [465, 242],
      [93, 176],
      [479, 416],
    ],
    [
      [285, 372],
      [240, 240],
      [344, 303],
      [673, 186],
      [523, 337],
      [495, 242],
      [93, 176],
      [479, 416],
    ],
  ],
  [
    [350, 138],
    [315, 257],
    [467, 249],
    [174, 340],
    [391, 303],
    [682, 180],
    [555, 219],
    [672, 342],
  ],
  [
    [350, 123],
    [293, 311],
    [139, 358],
    [497, 354],
    [700, 78],
    [657, 199],
    [686, 339],
    [366, 266],
  ],
  [
    [290, 210],
    [352, 78],
    [660, 121],
    [662, 205],
    [619, 295],
    [95, 286],
    [369, 27],
    [378, 426],
  ],
];
export function coords(r, v) {
  return r === 0 || r === 3 ? pinSets[r][v] : pinSets[r];
}
export function drawRoom(i, v) {
  const ink = "#2b4a50",
    white = "#fffcf1",
    wood = v ? "#ce8f62" : "#d4955d",
    gold = "#ffcc54",
    teal = v ? "#527bb5" : "#329c8c",
    soft = v ? "#adc9ee" : "#98d6bf",
    peach = v ? "#f8b472" : "#f0825c",
    metal = "#9fb9bb",
    dark = "#38565e",
    blue = "#81cbdf",
    cream = "#ffe5b3";
  let a = "";
  const add = (s) => (a += s);
  const rect = (x, y, w, h, c, r = 0, s = ink, b = 3) =>
    add(
      '<rect x="' +
        x +
        '" y="' +
        y +
        '" width="' +
        w +
        '" height="' +
        h +
        '" rx="' +
        r +
        '" fill="' +
        c +
        '" stroke="' +
        s +
        '" stroke-width="' +
        b +
        '"/>',
    );
  const path = (d, c = "none", s = ink, b = 3) =>
    add(
      '<path d="' +
        d +
        '" fill="' +
        c +
        '" stroke="' +
        s +
        '" stroke-width="' +
        b +
        '" stroke-linejoin="round" stroke-linecap="round"/>',
    );
  const oval = (x, y, rx, ry, c, s = ink, b = 3) =>
    add(
      '<ellipse cx="' +
        x +
        '" cy="' +
        y +
        '" rx="' +
        rx +
        '" ry="' +
        ry +
        '" fill="' +
        c +
        '" stroke="' +
        s +
        '" stroke-width="' +
        b +
        '"/>',
    );
  const circle = (x, y, r, c, s = ink, b = 3) => oval(x, y, r, r, c, s, b);

  const clock = (x, y, r) => {
    circle(x, y, r, peach);
    circle(x, y, r * 0.84, white);
    for (let k = 0; k < 12; k++)
      circle(
        x + Math.cos((k * Math.PI) / 6) * r * 0.7,
        y + Math.sin((k * Math.PI) / 6) * r * 0.7,
        1.7,
        ink,
        ink,
        0,
      );
    path("M" + (x - 12) + " " + (y - 7) + "L" + x + " " + y + "l8 -17", "none", ink, 4);
  };
  const side = (x, y, w, h, c) => {
    rect(x + 8, y + h - 4, 10, 14, ink, 2);
    rect(x + w - 18, y + h - 4, 10, 14, ink, 2);
    rect(x, y, w, h, c, 5);
    rect(x - 4, y - 4, w + 8, 12, wood, 4);
    rect(x + 7, y + 15, w - 14, h - 22, cream, 5);
    rect(x + w / 2 - 12, y + 23, 24, 5, wood, 2);
  };
  const plant = (x, y) => {
    path(
      "M" + x + " " + y + "q-44 -80 -52 -46q-4 23 52 46q-28 -99 1 -87q21 7 -1 87q31 -97 52 -58q10 19 -52 58",
      teal,
    );
    path("M" + (x - 33) + " " + y + "h66l-12 53h-42Z", peach);
    rect(x - 36, y - 4, 72, 13, cream, 4);
  };
  const picture = (x, y, w, h) => {
    rect(x, y, w, h, white, 4);
    rect(x + 8, y + 8, w - 16, h - 16, blue, 0, "none");
    circle(x + w * 0.68, y + h * 0.33, h * 0.14, gold, "none");
    path(
      "M" +
        (x + 8) +
        " " +
        (y + h - 8) +
        "l" +
        w * 0.3 +
        " -" +
        h * 0.43 +
        "l" +
        w * 0.22 +
        " " +
        h * 0.24 +
        "l" +
        w * 0.21 +
        " -" +
        h * 0.14 +
        "L" +
        (x + w - 8) +
        " " +
        (y + h - 8) +
        "Z",
      teal,
      "none",
    );
  };
  const lamp = (x, y, h) => {
    rect(x - 5, y, 10, h, wood, 3);
    oval(x, y + h, 34, 7, wood);
    path("M" + (x - 30) + " " + (y - 49) + "h60l19 68h-98Z", gold);
    path("M" + (x - 19) + " " + (y - 43) + "l-11 54", "none", cream, 6);
    path("M" + (x + 24) + " " + (y + 20) + "v29");
    circle(x + 24, y + 51, 4, peach);
  };
  const door = (x, y, w, h) => {
    rect(x, y, w, h, cream, 3);
    rect(x + 9, y + 10, w - 18, h - 20, "none", 2, wood, 2);
    rect(x + w - 22, y + h / 2 - 16, 6, 32, wood, 3);
  };
  const grid = (y, space, c) => {
    for (let x = 0; x < 801; x += space) path("M" + x + " 0V" + y, "none", c, 1.6);
    for (let yy = 0; yy < y; yy += space) path("M0 " + yy + "H800", "none", c, 1.6);
  };
  add(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 460" width="800" height="460" aria-hidden="true"><g stroke-linejoin="round">',
  );
  rect(0, 0, 800, 460, i === 6 ? "#c5d4db" : v ? "#e5edf8" : "#f8ecd1", 0, "none");
  if (i === 2 || i === 1) grid(351, 50, v ? "#c1d3de" : "#e6d6b9");
  rect(0, 350, 800, 110, i === 6 ? "#9baeb5" : i === 2 ? "#bdd9d9" : v ? "#dcbfa0" : "#e8ba84", 0, "none");
  for (let x = -200; x <= 1000; x += 115)
    path("M" + x + " 350l" + (x - 400) * 0.21 + " 110", "none", "#475761", 1.4);
  for (let y of [379, 423]) path("M0 " + y + "H800", "none", "#596c6d", 1.1);
  rect(-3, 334, 806, 18, white, 1, ink, 2);
  if (i === 0) {
    rect(207, 33, 295, 161, white, 5);
    rect(219, 45, 271, 137, blue, 1);
    circle(416, 85, 22, cream, "none");
    path("M220 145l70 -52 64 49 48 -25 86 38v25H220Z", soft, "none");
    path("M219 160l57 -20 46 18 47 -14 62 20 58 -22v38H219Z", teal, "none");
    rect(349, 43, 9, 141, white, 1, ink, 2);
    rect(196, 188, 318, 12, white, 3);
    rect(169, 24, 370, 8, wood, 4);
    for (let x of [184, 469]) {
      path("M" + x + " 31h57l-9 105 12 75h-70l16 -75Z", peach);
      path("M" + (x + 15) + " 43l1 92 -7 65m27 -157l-8 92 3 63", "none", cream, 4);
    }
    picture(602, 55, 119, 105);
    lamp(108, 146, 210);
    plant(682, 308);
    if (v) {
      rect(90, 364, 577, 78, soft, 12);
      rect(103, 373, 550, 58, "none", 8, white, 3);
    } else {
      oval(380, 396, 300, 48, soft);
      oval(380, 396, 279, 38, "none", white, 3);
    }
    rect(189, 330, 20, 44, wood, 5);
    rect(498, 330, 20, 44, wood, 5);
    rect(173, 218, 357, 125, teal, 26);
    for (let x of [186, 352]) rect(x, 228, 165, 80, soft, 18);
    rect(174, 293, 359, 61, teal, 16);
    rect(189, 292, 330, 34, soft, 15);
    path("M352 293v30");
    rect(153, 269, 51, 83, teal, 16);
    rect(501, 269, 51, 83, teal, 16);
    if (v) {
      rect(156, 321, 132, 69, teal, 14);
      rect(155, 304, 133, 63, soft, 15);
    }
    if (v) circle(434, 264, 31, gold);
    else path("M403 238Q428 244 462 235L475 287Q441 281 414 292Z", gold);
    path("M418 251l16 15 16 -18", "none", white, 4);
    for (let x of [325, 536]) path("M" + x + " 368l-6 46h12l9 -46Z", wood);
    rect(291, 362, 280, 25, wood, 11);
    if (v) rect(291, 344, 282, 25, cream, 4);
    else oval(431, 359, 140, 17, cream);
    rect(470, 341, 81, 17, dark, 7);
    circle(482, 349, 4, peach, "none");
    for (let x = 495; x < 544; x += 11) rect(x, 345, 6, 7, white, 2, "none");
  }
  if (i === 1) {
    rect(39, 46, 186, 342, v ? "#b6d5dc" : "#b8dbcc", 16);
    rect(48, 58, 168, 302, v ? "#d0e6ee" : "#d6eee0", 11, "none");
    if (!v) {
      path("M40 151h184");
      rect(53, 120, 57, 10, ink, 5);
      rect(53, 173, 10, 68, ink, 5);
    } else {
      path("M132 47v336");
      for (let x of [109, 144]) rect(x, 133, 10, 85, dark, 5);
    }
    rect(157, 83, 37, 45, white, 3);
    circle(177, 84, 6, peach);
    path("M164 98h19m-18 9h13", "none", teal, 3);
    rect(259, 39, 178, 113, white, 8);
    rect(270, 54, 115, 80, dark, 5);
    path("M288 113l43 -46m-27 53l40 -42", "none", metal, 4);
    rect(393, 59, 34, 18, teal, 3);
    circle(409, 109, 12, wood);
    for (let x of [464, 566, 668]) door(x, 32, 101, 121);
    rect(251, 264, 520, 113, wood, 4);
    for (let x of [256, 347]) door(x, 276, 87, 96);
    for (let y of [276, 326]) {
      rect(439, y, 83, 46, cream, 4);
      rect(461, y + 9, 40, 5, wood, 3);
    }
    rect(240, 250, 543, 25, white, 6);
    path("M272 252h137l-15 29H286Z", metal);
    path("M329 246v-34q0 -41 35 -31q15 4 15 26", "none", ink, 15);
    path("M329 246v-34q0 -41 35 -31q15 4 15 26", "none", metal, 9);
    rect(312, 240, 36, 10, metal, 4);
    rect(529, 253, 231, 128, metal, 6);
    rect(544, 290, 202, 79, dark, 5);
    rect(557, 298, 174, 9, white, 4);
    path("M564 339h160M564 350h160", "none", metal, 2);
    for (let x of [561, 609, 657, 705]) circle(x, 271, 9, white);
    rect(558, 204, 138, 14, dark, 5);
    rect(578, 197, 102, 52, peach, 12);
    rect(573, 189, 113, 12, cream, 6);
    rect(614, 179, 29, 10, dark, 4);
    rect(546, 245, 173, 8, ink, 3);
  }
  if (i === 2) {
    if (v) {
      rect(161, 25, 165, 146, wood, 10);
      rect(171, 35, 145, 126, blue, 7);
    } else {
      circle(244, 98, 81, wood);
      circle(244, 98, 72, blue);
    }
    path("M202 105l46 -52m-25 66l44 -49", "none", white, 7);
    rect(76, 244, 309, 132, teal, 8);
    door(87, 273, 137, 95);
    door(228, 273, 144, 95);
    rect(78, 235, 304, 25, white, 8);
    rect(222, 200, 16, 41, metal, 6);
    rect(220, 195, 49, 14, metal, 6);
    path("M158 242h148q0 52 -74 52q-75 0 -74 -52Z", white);
    oval(232, 245, 74, 10, metal);
    rect(100, 194, 36, 41, peach, 7);
    rect(111, 179, 14, 15, white, 3);
    path("M115 179h23", "none", ink, 5);
    rect(110, 209, 18, 12, white, 3, "none");
    path("M327 222l9 -51", "none", teal, 8);
    rect(333, 160, 15, 25, teal, 5);
    path("M334 165h12m-12 6h12m-12 6h12", "none", white, 3);
    path("M310 205h43l-4 30h-34Z", cream);
    rect(419, 79, 155, 10, metal, 5);
    rect(442, 76, 102, v ? 158 : 131, teal, 7);
    path("M445 180h96m-96 10h96", "none", cream, 4);
    rect(510, 252, 65, 10, metal, 4);
    rect(517, 253, 52, 49, white, 4);
    oval(543, 255, 26, 7, white);
    oval(543, 254, 10, 3, wood);
    path("M564 266v42h-43v-18", white);
    rect(635, 170, 115, 121, white, 16);
    rect(630, 166, 124, 16, white, 6);
    rect(675, 158, 34, 8, metal, 4);
    path("M603 281q0 54 46 61l-8 39h90l-7 -41q34 -13 34 -59Z", white);
    oval(681, 281, 78, 18, white);
    oval(681, 280, 60, 10, blue);
    rect(209, 388, 314, 55, soft, 20);
    rect(222, 398, 288, 33, "none", 14, white, 3);
  }
  if (i === 3) {
    picture(209, 35, 158, 99);
    rect(587, 28, 182, 353, wood, 9);
    door(593, 35, 85, 337);
    door(680, 35, 83, 337);
    rect(694, 186, 7, 36, wood, 3);
    lamp(94, 178, 185);
    const x = v ? 117 : 166,
      w = v ? 330 : 246;
    rect(x, 176, w, 174, wood, 15);
    rect(x + 11, 189, w - 22, 137, cream, 12);
    rect(x - 17, 295, w + 34, 92, wood, 10);
    rect(x - 17, 244, w + 34, 92, white, 21);
    if (v) {
      rect(127, 214, 149, 64, white, 15);
      rect(282, 214, 154, 64, white, 15);
    } else rect(198, 211, 176, 68, white, 18);
    rect(x - 21, 269, w + 42, 85, teal, 16);
    rect(x - 22, 265, w + 44, 27, soft, 10);
    path("M" + (x + 4) + " 316h" + (w - 10) + "m-" + (w - 10) + " 12h" + (w - 10), "none", cream, 4);
    const t = v ? 470 : 439;
    side(t, 272, 100, 96, peach);
    if (v) {
      rect(t + 6, 208, 78, 54, teal, 8);
      rect(t + 14, 216, 62, 38, dark, 4);
      path("M" + (t + 25) + " 223h8v22m7 -15v1m0 6v1m6 -15h9v22h-9v-22m15 0h9v22h-9v-22", "none", white, 2);
    } else clock(t + 41, 236, 32);
    for (let x of [436, 483]) {
      rect(x, 390, 34, 54, peach, 15);
      rect(x, 388, 34, 30, gold, 12);
    }
  }
  if (i === 4) {
    picture(52, 55, 116, 89);
    plant(80, 308);
    side(597, 253, 160, 119, metal);
    rect(599, 299, 156, 5, wood);
    rect(662, 319, 28, 9, wood, 3);
    rect(624, 119, 114, 74, white);
    path("M639 135h83m-83 14h59m-59 13h74", "none", metal, 3);
    rect(598, 165, 162, 81, white, 11);
    rect(615, 196, 128, 32, dark, 5);
    rect(629, 214, 100, 26, cream, 2);
    circle(742, 181, 5, teal);
    rect(325, 188, 35, 58, metal, 4);
    rect(287, 231, 116, 12, dark, 4);
    let x = v ? 191 : 229,
      w = v ? 326 : 240;
    rect(x, 54, w, 151, dark, 9);
    rect(x + 9, 64, w - 18, 120, "#183c53", 3, "none");
    for (let k = 0; k < 6; k++)
      rect(
        x + 28 + (k % 3) * 15,
        82 + k * 14,
        50 + ((k * 37) % 63),
        6,
        [gold, soft, peach][k % 3],
        3,
        "none",
      );
    for (let x of [149, 537]) rect(x, 297, 22, 89, wood, 4);
    path("M110 285l27 -42h421l28 42Z", cream);
    rect(109, 284, 479, 24, wood, 5);
    rect(252, 247, 156, 29, white, 6);
    for (let y of [253, 262]) for (let x = 260; x < 400; x += 12) rect(x, y, 8, 6, metal, 1, "none");
    oval(452, 260, 19, 13, teal);
    path("M452 247v11");
    circle(566, 225, 14, peach);
    circle(566, 225, 8, white);
    rect(518, 207, 44, 40, peach, 7);
    oval(540, 207, 22, 6, cream);
    rect(165, 349, 18, 60, metal, 4);
    path("M125 412l49 -10 49 10", "none", ink, 9);
    for (let x of [125, 223]) circle(x, 417, 7, dark);
    rect(111, 325, 148, 36, teal, 15);
    rect(103, v ? 202 : 228, 125, v ? 134 : 108, soft, v ? 10 : 25);
    path("M140 248v58m49 -58v58", "none", teal, 4);
  }
  if (i === 5) {
    rect(75, 40, 508, 176, wood, 4);
    rect(86, 50, 486, 154, v ? white : "#286457", 3);
    const line = v ? teal : white;
    path("M148 151l45 -68 45 68Zm45 -68v68M423 99h62m-31 -29v59m-17 32h48", "none", line, 5);
    circle(316, 120, 39, "none", line, 4);
    rect(65, 208, 527, 11, wood, 3);
    rect(455, 198, 58, 10, peach, 3);
    clock(702, 79, 45);
    rect(578, 249, 192, 136, wood, 4);
    for (let y of [259, 321]) {
      rect(586, y, 175, 53, cream, 2);
      for (let j = 0; j < 9; j++)
        rect(592 + j * 16, y + 7 + (j % 3) * 4, 15, 45 - (j % 3) * 4, [teal, peach, white, gold][j % 4], 1);
    }
    rect(621, 238, 81, 12, wood, 4);
    path("M661 212v28", "none", ink, 8);
    circle(661, 189, 46, blue);
    path("M623 172l17 -19 21 8 6 18 -19 17 -16 -7ZM675 190l30 -11 -1 24 -19 25 -16 -19Z", soft);
    path("M643 232l38 -87");
    for (let x of [213, 441]) rect(x, 301, 15, 91, wood, 3);
    rect(190, 279, 288, 37, wood, 4);
    path("M190 279l21 -28h248l19 28Z", cream);
    path("M312 274l12 -22h49l8 3 10 -3h44l10 22Z", white);
    path("M379 255l4 18M339 260h29m-31 6h33m28 -6h26m-26 6h29", "none", metal, 2);
    for (let x of [102, 183]) rect(x, 347, 12, 58, dark, 4);
    rect(88, 320, 128, 33, peach, 10);
    rect(95, 240, 96, 93, wood, 11);
    rect(488, 293, 42, 47, "none", 20, ink, 8);
    rect(459, 307, 101, 103, teal, v ? 5 : 23);
    rect(473, 349, 73, 49, soft, 13);
    path("M475 363h68", "none", ink, 3);
    rect(526, 365, 8, 13, wood, 3);
  }
  if (i === 6) {
    rect(0, 0, 800, 379, "#b4cbd1", 0, "none");
    for (let x of [26, 161, 554, 769]) path("M" + x + " 0v373", "none", "#809da5", 4);
    rect(220, 8, 292, 28, white, 12);
    rect(166, 106, 390, 278, dark, 4);
    rect(178, 116, 366, 264, metal, 3);
    let seam = v ? 446 : 360;
    for (let [l, r] of [
      [183, seam - 3],
      [seam + 3, 539],
    ]) {
      rect(l, 120, r - l, 254, "#dae5e5", 1);
      path("M" + (l + 11) + " 128v230", "none", white, 4);
      path("M" + (r - 9) + " 127v238", "none", metal, 6);
    }
    rect(298, 52, 124, 46, dark, 8);
    path("M320 82l10 -14 10 14Z", gold, "none");
    path("M392 63h-16v23h16V74h-16", "none", gold, 4);
    rect(584, 104, 151, 240, metal, 12);
    rect(595, 113, 129, 41, dark, 5);
    for (let y of [181, 226, 294]) for (let x of [628, 691]) circle(x, y, 20, white);
    circle(691, 181, 14, gold, "none");
    path("M613 293l9 -8v16Zm29 0l-9 -8v16Zm33 -8l10 8 -10 8Zm31 0l-10 8 10 8Z", dark, ink, 1);
    for (let y of [181, 226]) for (let x of [628, 691]) circle(x, y, 4, dark, "none");
    rect(-8, 274, 147, 23, white, 8);
    rect(7, 297, 12, 12, metal, 2);
    rect(120, 297, 12, 12, metal, 2);
    rect(0, 373, 800, 12, metal, 2);
    rect(175, 376, 372, 10, ink, 2);
    path("M178 380h362", "none", white, 2);
  }
  add("</g></svg>");
  return a;
}
