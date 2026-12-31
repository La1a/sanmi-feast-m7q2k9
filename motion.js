const catModule=(()=>{const module={};// 坐标对应 1024 × 1536 的三咪原画。轮廓沿深色外线走，耳朵、眼睛和胡须跟着头转动。
const { sin, cos, PI } = Math;

function grey(c) {
  c.moveTo(59, 667);
  c.bezierCurveTo(54, 640, 46, 584, 64, 576);
  c.bezierCurveTo(80, 570, 114, 585, 137, 599);
  c.bezierCurveTo(174, 588, 220, 596, 246, 609);
  c.bezierCurveTo(287, 601, 318, 594, 331, 606);
  c.bezierCurveTo(342, 617, 324, 654, 321, 684);
  c.lineTo(332, 692);
  c.bezierCurveTo(344, 688, 345, 700, 337, 701);
  c.bezierCurveTo(341, 713, 346, 722, 342, 739);
  c.bezierCurveTo(340, 749, 345, 769, 350, 783);
  c.bezierCurveTo(345, 833, 304, 859, 247, 875);
  c.bezierCurveTo(223, 881, 210, 873, 194, 861);
  c.bezierCurveTo(173, 893, 99, 860, 55, 840);
  c.bezierCurveTo(9, 806, -8, 742, 45, 682);
  c.bezierCurveTo(31, 676, 42, 669, 48, 672);
  c.quadraticCurveTo(50, 666, 59, 667);
}

function tabby(c) {
  c.moveTo(356, 697);
  c.bezierCurveTo(352, 631, 395, 533, 425, 530);
  c.bezierCurveTo(451, 526, 456, 567, 482, 615);
  c.quadraticCurveTo(526, 614, 575, 625);
  c.bezierCurveTo(594, 602, 609, 552, 631, 547);
  c.bezierCurveTo(660, 542, 694, 644, 663, 719);
  c.bezierCurveTo(659, 733, 682, 764, 671, 793);
  c.bezierCurveTo(648, 856, 528, 877, 452, 855);
  c.bezierCurveTo(393, 839, 347, 805, 341, 761);
  c.quadraticCurveTo(336, 729, 356, 697);
}

function cream(c) {
  c.moveTo(693, 755);
  c.bezierCurveTo(681, 726, 689, 700, 694, 687);
  c.bezierCurveTo(688, 660, 696, 560, 719, 550);
  c.bezierCurveTo(740, 544, 806, 617, 828, 665);
  c.quadraticCurveTo(846, 660, 873, 672);
  c.bezierCurveTo(904, 642, 976, 594, 999, 605);
  c.bezierCurveTo(1025, 614, 1002, 713, 980, 732);
  c.quadraticCurveTo(980, 781, 952, 817);
  c.quadraticCurveTo(967, 807, 953, 832);
  c.quadraticCurveTo(969, 834, 945, 849);
  c.bezierCurveTo(893, 930, 723, 930, 679, 795);
  c.quadraticCurveTo(673, 786, 683, 784);
  c.quadraticCurveTo(669, 758, 686, 764);
  c.lineTo(693, 755);
}

const CATS = [
  {
    outline: grey, edge: "#112862", neck: [184, 850], tint: "#1e2f57",
    source: [0, 560, 355, 329], shoulder: [30, 830, 319, 834],
    eyes: [[127, 777, 47, 29, .17], [261, 792, 44, 28, .04]],
    blinks: [2.7, 7.65], duration: .49, period: 10.1, breath: 3.7,
  },
  {
    outline: tabby, edge: "#c83c24", neck: [509, 844], tint: "#c0220c",
    source: [332, 516, 350, 365], shoulder: [386, 828, 642, 833],
    eyes: [[434, 723, 47, 40, .32], [561, 743, 47, 38, -.06]],
    blinks: [.93, 4.37, 4.8, 8.17], duration: .29, period: 10.8, breath: 2.72,
  },
  {
    outline: cream, edge: "#d64427", neck: [817, 878], tint: "#ab150e",
    source: [665, 536, 359, 378], shoulder: [746, 883, 901, 884],
    eyes: [[747, 795, 46, 37, .4], [868, 822, 48, 37, -.03]],
    blinks: [1.86, 5.54], duration: .37, period: 8.09, breath: 3.1,
  },
];

function blink(cat, time) {
  for (const start of cat.blinks) {
    const u = (time % cat.period - start) / cat.duration;
    if (u < 0 || u > 1) continue;
    const progress = Math.min(1, u / .36, (1 - u) / .49);
    return progress * progress * (3 - 2 * progress);
  }
  return 0;
}

function oval(c, x, y, rx, ry, angle) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(rx, ry);
  c.beginPath();
  c.arc(0, 0, 1, 0, 2 * PI);
  c.restore();
}

// 用两条收合的弧线做上下眼睑，眼睛本身保持原有尺寸。橘猫还要接上鼻梁两侧的白毛。
function eyelid(c, image, index, side, eye, amount) {
  const [x, y, rx, ry, angle] = eye;
  c.save();
  if (index === 0) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.beginPath();
    c.moveTo(-rx - 1, -23);
    c.quadraticCurveTo(0, -27, rx + 1, -23);
    c.bezierCurveTo(rx + 11, 53, -rx - 13, 53, -rx - 1, -23);
    c.closePath();
    c.restore();
  } else {
    oval(c, x, y, rx + 2, ry + 2, angle);
  }
  c.fillStyle = ["#c1b1bb", "#fc9134", "#fde5cc"][index];
  c.fill();
  if (index === 1) {
    c.save();
    c.clip();
    c.beginPath();
    if (!side) {
      c.moveTo(370, 763);
      c.bezierCurveTo(418, 756, 449, 735, 476, 701);
      c.quadraticCurveTo(489, 684, 505, 687);
      c.lineTo(500, 790);
    } else {
      c.moveTo(512, 691);
      c.bezierCurveTo(534, 710, 514, 762, 555, 788);
      c.quadraticCurveTo(594, 818, 626, 811);
      c.lineTo(500, 826);
    }
    c.fillStyle = "#feeddf";
    c.fill();
    c.strokeStyle = "#d24136";
    c.lineWidth = 5;
    c.stroke();
    c.restore();
  }
  // 开眼时眼睑沿眼眶走，闭眼时合成弧线，不把瞳孔压扁。
  const width = rx * (1.05 - amount * .23);
  const arch = amount * (index === 0 ? 12 : -16);
  const gap = (ry + 3) * (1 - amount) * 1.34;
  const corner = width * (1.16 - amount * .82);
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.beginPath();
  c.moveTo(-width, 0);
  c.bezierCurveTo(-corner, arch - gap, corner, arch - gap, width, 0);
  c.bezierCurveTo(corner, arch + gap, -corner, arch + gap, -width, 0);
  c.closePath();
  c.restore();
  if (amount < .995) {
    c.save();
    c.clip();
    c.drawImage(image, x - 58, y - 52, 116, 104, x - 58, y - 52, 116, 104);
    c.restore();
  }
  c.lineJoin = "round";
  c.strokeStyle = "#182e67";
  c.lineWidth = 7;
  c.globalAlpha = Math.min(1, amount * 3.3);
  c.stroke();
  c.restore();
}

function hearts(c, x, y, elapsed) {
  for (let n = 0; n < 3; n++) {
    const u = (elapsed - n * .14) / 1.17;
    if (u < 0 || u > 1) continue;
    c.save();
    c.translate(x + (n - 1) * (21 + 28 * u) + 6 * sin(u * PI * 2), y - 90 * u);
    c.rotate((n - 1) * .24);
    const s = (n === 1 ? 1.15 : .75) * Math.min(1, u * 7);
    c.scale(s, s);
    c.globalAlpha = Math.min(1, (1 - u) * 3);
    c.fillStyle = n === 1 ? "#ff6d64" : "#ffbc32";
    c.beginPath();
    c.moveTo(0, 15);
    c.bezierCurveTo(-40, -7, -13, -28, 0, -11);
    c.bezierCurveTo(13, -28, 40, -7, 0, 15);
    c.strokeStyle = "#fff0b7";
    c.lineWidth = 5;
    c.stroke();
    c.fill();
    c.restore();
  }
}

// 头部独立绕颈部转动。衣领在下面补齐，前爪和桌面始终留在原地。
function drawCat(c, image, cat, index, t, shine, elapsed) {
  const [x, y] = cat.neck;
  const [l, ly, r, ry] = cat.shoulder;
  const inhale = sin(2 * PI * t / cat.breath + index * 2.1);
  const sway = sin(t * (1.36 + index * .2) + index * 1.83);
  const tilt = cos(t * .93 + index * 3.14);
  const nod = elapsed < .84 ? sin(PI * elapsed / .84) : 0;
  const closed = Math.max(blink(cat, t), Math.min(1, 1.6 * nod));
  const lift = 6 * inhale - 4 * closed - nod * 7;
  c.fillStyle = cat.tint;
  c.beginPath();
  c.moveTo(l, ly + 7);
  c.quadraticCurveTo(x, y - 161, r, ry + 7);
  c.quadraticCurveTo(x, y + [88, 59, 53][index], l, ly + 7);
  c.fill();

  // 盘扣和胸口随吸气上提，移动范围止于袖口上方。
  const [cx, cy, cw, ch] = [[154, 881, 73, 46], [469, 872, 73, 76], [793, 912, 54, 48]][index];
  c.save();
  c.beginPath();
  c.moveTo(cx, cy);
  c.lineTo(cx + cw, cy);
  c.quadraticCurveTo(cx + cw + 5, cy + ch + 9, cx + cw / 2, cy + ch);
  c.quadraticCurveTo(cx - 5, cy + ch + 9, cx, cy);
  c.clip();
  c.drawImage(image, cx, cy - 9, cw, ch + 18, cx, cy - 9 - inhale * 1.9, cw, ch + 18);
  c.restore();

  c.save();
  c.translate(x + (index === 0 ? 2 : 0) + 4.4 * sway, y - lift);
  c.rotate(.037 * tilt + .014 * sway + .047 * nod * (index === 2 ? -1 : 1));
  c.translate(-x, -y);
  c.beginPath();
  cat.outline(c);
  c.closePath();
  c.lineJoin = "round";
  c.save();
  c.clip();
  const [sx, sy, sw, sh] = cat.source;
  c.drawImage(image, sx, sy, sw, sh, sx, sy, sw, sh);
  c.restore();
  c.strokeStyle = cat.edge;
  c.lineWidth = index === 0 ? 6 : 4;
  c.stroke();
  if (closed > 0) {
    cat.eyes.forEach((eye, i) => eyelid(c, image, index, i, eye, closed));
  } else if (index) {
    const twinkle = Math.pow(Math.max(0, sin(3.7 * t + index * 2.4)), 6);
    if (twinkle > .03) {
      const points = index === 1 ? [[427, 712], [551, 735]] : [[746, 784], [859, 811]];
      points.forEach(([px, py]) => shine(c, px, py, 4 + 11 * twinkle, twinkle));
    }
  }
  c.restore();
  if (elapsed < 1.5) hearts(c, x, [573, 552, 572][index], elapsed);
}

// 封面单独沿衣袖和前爪取形，爪子搭在袋口上，碗和桌面留到展开时才出现。
function jacket(c, image, index) {
  c.save();
  c.beginPath();
  if (index === 0) {
    c.moveTo(40, 824);
    c.bezierCurveTo(-10, 874, -29, 980, 57, 991);
    c.bezierCurveTo(93, 1019, 158, 994, 152, 950);
    c.lineTo(249, 950);
    c.bezierCurveTo(245, 1012, 334, 1000, 340, 962);
    c.quadraticCurveTo(370, 922, 314, 829);
  } else if (index === 1) {
    c.moveTo(389, 823);
    c.bezierCurveTo(348, 870, 329, 953, 395, 966);
    c.bezierCurveTo(422, 980, 473, 973, 468, 930);
    c.lineTo(542, 930);
    c.bezierCurveTo(547, 995, 645, 985, 654, 945);
    c.quadraticCurveTo(702, 900, 635, 828);
  } else {
    c.moveTo(751, 873);
    c.quadraticCurveTo(702, 939, 736, 972);
    c.bezierCurveTo(748, 995, 799, 988, 797, 947);
    c.lineTo(843, 947);
    c.bezierCurveTo(842, 999, 922, 1000, 922, 950);
    c.quadraticCurveTo(932, 912, 890, 875);
  }
  c.closePath();
  c.clip();
  c.drawImage(image, 0, 819, 1024, 198, 0, 819, 1024, 198);
  c.restore();
}

function drawCats(c, image, time, shine, hits) {
  CATS.forEach((cat, i) => drawCat(c, image, cat, i, time, shine, time - hits[i]));
}

function peek(c, image, time, shine, ms) {
  CATS.forEach((cat, i) => {
    const p = Math.min(1, Math.max(0, (ms - [40, 0, 65][i]) / 280));
    const lip = [950, 930, 947][i];
    c.save();
    c.beginPath();
    c.rect(0, 0, 1024, 768 + 59 * Math.max(0, 1 - p * 4));
    c.clip();
    c.translate(0, 768 - lip + 463 * p * p - 37 * sin(PI * p));
    jacket(c, image, i);
    drawCat(c, image, cat, i, time, shine, Infinity);
    c.restore();
  });
}

// 只垫头部原来的位置，保留周围的纸张纹理和衣服。
function backing(c, image) {
  c.save();
  c.beginPath();
  c.moveTo(0, 542);
  c.quadraticCurveTo(175, 544, 280, 529);
  c.quadraticCurveTo(535, 508, 815, 517);
  c.quadraticCurveTo(900, 516, 1024, 546);
  c.lineTo(1024, 850);
  c.lineTo(960, 850);
  c.quadraticCurveTo(825, 967, 691, 856);
  c.lineTo(670, 819);
  c.lineTo(643, 832);
  c.quadraticCurveTo(512, 901, 384, 831);
  c.lineTo(353, 817);
  c.lineTo(323, 840);
  c.quadraticCurveTo(182, 929, 33, 831);
  c.lineTo(0, 815);
  c.closePath();
  c.clip();
  // 交替镜像同一块无字纸面，避免大幅拉伸纸纹、原耳尖残留。
  c.translate(0, 510);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      c.save();
      c.translate(256 * (col + col % 2), 112 * (row + row % 2));
      c.scale(col % 2 ? -1 : 1, row % 2 ? -1 : 1);
      c.drawImage(image, 365, 2, 205, 91, -.5, -.5, 257, 113);
      c.restore();
    }
  }
  c.restore();
}

module.exports = { drawCats, peek, backing };
;return module.exports})();const motion=(()=>{const module={};const require=()=>catModule;const { drawCats, peek, backing } = require("./cats");
const { PI, cos, sin } = Math;
const TAU = PI * 2;
const GOLD = "#ffbb43";

function line(c, color, width) {
  c.lineWidth = width;
  c.strokeStyle = color;
  c.stroke();
}

function dot(c, x, y, radius, color) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, radius, 0, TAU);
  c.fill();
}

function shine(c, x, y, r, opacity) {
  c.save();
  c.translate(x, y);
  c.globalAlpha = opacity;
  c.fillStyle = "#fffcea";
  c.beginPath();
  c.moveTo(0, -r);
  c.quadraticCurveTo(.09 * r, -.08 * r, r * .76, 0);
  c.quadraticCurveTo(.09 * r, .08 * r, 0, r);
  c.quadraticCurveTo(-.09 * r, .08 * r, -r * .76, 0);
  c.quadraticCurveTo(-.09 * r, -.08 * r, 0, -r);
  c.fill();
  c.restore();
}

// 只在启动时从原图的文字区域读取一次像素。半分辨率的透明字形供每轮扫光重用。
function lettering(image, createSurface) {
  if (!createSurface) return null;
  try {
    const mask = createSurface(512, 256);
    const ctx = mask.getContext("2d");
    ctx.drawImage(image, 0, 0, 1024, 512, 0, 0, 512, 256);
    const data = ctx.getImageData(0, 0, 512, 256);
    const pixels = data.data;
    for (let i = 0; i < pixels.length; i += 4) {
      const x = (i / 4) % 512;
      const y = Math.floor(i / 2048);
      // 边距跟随两行笔画，避开原画右侧的烟花和左下角的金纸屑。
      const left = y < 78 ? 150 : y < 102 ? 46 : y < 217 ? 21 : 76;
      const right = y < 180 ? 470 : 440;
      const inside = y > 46 && y < 252 && x > left && x < right;
      const alpha = inside ? Math.max(0, Math.min(255, (pixels[i + 1] - 81) * 3.5)) : 0;
      pixels[i] = 255;
      pixels[i + 1] = 255;
      pixels[i + 2] = 249;
      pixels[i + 3] = alpha;
    }
    ctx.putImageData(data, 0, 0);
    return mask;
  } catch (error) {
    return null;
  }
}

function titleLight(c, mask, t) {
  const x = ((t + .25) % 4.6) * 672 - 240;
  if (x > 1340) return;
  if (mask) {
    for (const [w, opacity] of [[94, .16], [62, .22], [31, .57], [10, .64]]) {
      c.save();
      c.globalAlpha = opacity;
      c.beginPath();
      c.moveTo(x - w, 0);
      c.lineTo(x + w, 0);
      c.lineTo(x + w - 186, 512);
      c.lineTo(x - w - 186, 512);
      c.clip();
      try {
        c.drawImage(mask, 0, 0, 1024, 512);
      } finally {
        c.restore();
      }
    }
  }
  for (const [px, py] of [[105, 304], [258, 205], [426, 145], [486, 280],
    [647, 218], [742, 298], [887, 190], [337, 426], [662, 420]]) {
    const k = Math.max(0, 1 - Math.abs(px - x + .36 * py) / 112);
    if (k) shine(c, px, py, 26 * k, k);
  }
}

// 用原画顶部的同色纸纹垫在活动层后面，避免灯穗、烟花和猫耳移动时留下原来的轮廓。
function backdrop(c, image) {
  c.drawImage(image, 0, 0, 1024, 1536);
  // 纸纹的边缘分层淡出，避免方形的色块出现在烟花背后。
  const paper = (x, y, rx, ry) => {
    c.save();
    c.translate(x, y);
    c.scale(rx, ry);
    for (const size of [1.22, 1.12, 1]) {
      c.globalAlpha = size === 1 ? 1 : size === 1.12 ? .5 : .28;
      c.beginPath();
      c.arc(0, 0, size, 0, TAU);
      c.clip();
      c.drawImage(image, 365, 2, 205, 91, -1.23, -1.23, 2.46, 2.46);
    }
    c.restore();
  };
  paper(124, 83, 119, 83);
  paper(48, 179, 16, 23);
  paper(963, 455, 83, 88);
  paper(982, 237, 42, 62);
  paper(52, 502, 20, 20);
  paper(717, 50, 17, 19);
  paper(332, 61, 22, 20);
  backing(c, image);
}

function lantern(c, t) {
  const swing = .18 * sin(t * 2.5) + .055 * sin(t * 4.2);
  c.save();
  c.translate(992, 164);
  c.rotate(.16 + swing);
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(0, 27);
  line(c, "#fbbe3a", 8);
  // 不同长度的穗丝相对吊绳略微滞后。
  for (let i = -4; i <= 4; i++) {
    const lag = 14 * sin(t * 2.5 - .75 + i * .09) + 3 * sin(t * 5 + i * .44);
    const dx = -11 - lag + i * 5;
    c.beginPath();
    c.moveTo(i * 1.85, 28);
    c.bezierCurveTo(i * 2.9 + 4, 51, i * 4 - lag * .22, 87, dx, 115 + 5 * cos(i * 1.3));
    line(c, ["#ed8621", "#ffba30", "#ffce4c"][(i + 4) % 3], 6);
  }
  dot(c, 0, 24, 14, "#ea821d");
  dot(c, -1, 22, 12, GOLD);
  dot(c, -5, 18, 4, "#ffe99b");
  c.restore();
  const glow = .5 + .48 * sin(t * 2.5);
  shine(c, 959, 120, 8 + glow * 14, glow);
}

// 烟花各自使用连续时间，先向外展开，火星随后减速、下坠并渐隐。
function firework(c, t, x, y, radius, period, seed) {
  const age = (t % period) / period;
  if (age > .92) return;
  const phase = Math.floor(t / period) * .41 + seed;
  const expand = 1 - Math.pow(1 - age, 4);
  const fade = Math.min(1, (.92 - age) * 2.25);
  c.save();
  c.translate(x, y);
  c.globalAlpha = Math.min(fade, .94);
  dot(c, 0, 0, 2 + 7 * (1 - expand), "#ffdf80");
  for (let i = 0; i < 14; i++) {
    const angle = TAU * i / 14 + phase;
    const size = radius * (i % 2 ? .72 : .99) * (.98 + .12 * sin(phase + i * 3.7));
    const vx = cos(angle) * size;
    const vy = sin(angle) * size * .78;
    const fall = age * age * radius * .48;
    const tail = Math.max(0, expand - .85 * (1 - age));
    const endX = vx * expand;
    const endY = vy * expand + fall;
    c.beginPath();
    c.moveTo(vx * tail, vy * tail + fall * tail * .6);
    c.quadraticCurveTo(vx * (expand + tail) * .5, vy * (expand + tail) * .5 - size * .11 + fall * .6, endX, endY);
    line(c, i % 2 ? "#ffcf64" : "#ffac37", (1 - age) * 8 + 1.2);
    dot(c, endX, endY, age * 2 + 2, i % 2 ? "#fff1bb" : "#ffda65");
    if (i % 5 === 0 && age > .27) shine(c, endX, endY, radius * .13, fade);
  }
  c.restore();
}

function ribbons(c, t) {
  // 长卷带从纸边飘下，短金箔翻转时会露出颜色较深的背面。
  for (let i = 0; i < 6; i++) {
    const phase = i * 2.4;
    const p = (t / (5.2 + i * .24) + i * .425) % 1;
    const x = (i % 2 ? 979 : 34) + 20 * sin(phase + p * 9);
    const y = 825 * p - 76;
    c.save();
    c.translate(x, y);
    c.globalAlpha = Math.min(1, (1 - p) * 6) * (i % 2 ? .92 : .83);
    c.rotate(.44 * cos(phase + t * 1.4));
    for (let j = 0; j < 3; j++) {
      const side = 16 * sin(t * 2.3 + phase + j * PI);
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(side, 8, side, 15, 0, 23);
      line(c, j === 1 ? "#e77e22" : "#ffcd58", 6 - j);
      c.translate(0, 22);
    }
    c.restore();
  }
  for (let i = 0; i < 25; i++) {
    const phase = i * 2.399;
    const p = (t / (4.6 + i % 5 * .47) + .618 * i) % 1;
    const x = 36 + (i * 181 % 951) + 27 * sin(p * 9 + phase) + 11 * cos(p * 18);
    const y = p * 935 - 38;
    // 字面放在飘带前，猫咪的脸和眼睛始终清楚。
    const distance = Math.max(80 - x, x - 914, 141 - y, y - 473);
    const alpha = Math.max(0, Math.min(1, (distance + 18) / 48, (820 - y) / 100));
    if (!alpha) continue;
    c.save();
    c.globalAlpha = alpha;
    c.translate(x, y);
    c.rotate(phase + .85 * sin(phase + t * 2.3) + p * 2);
    const turn = cos(phase + t * 3.35);
    c.scale(.18 + .82 * Math.abs(turn), 1);
    const len = 19 + 4 * (i % 4);
    c.fillStyle = turn < 0 ? "#ee8e22" : (i % 4 ? "#ffcf60" : "#ffeb97");
    c.beginPath();
    c.moveTo(-6, -len * .5);
    c.quadraticCurveTo(3, 0, -9, len * .5);
    c.lineTo(4, len * .5);
    c.quadraticCurveTo(14, 0, 5, -len * .5);
    c.fill();
    c.restore();
  }
}

// 每股蒸汽都是一条随高度变细、随空气偏移的曲线，在到达猫脸之前消散。
const HOT_SPOTS = [
  [200, 957, 87], [496, 953, 90], [822, 961, 80],
  [231, 1136, 122], [781, 1145, 120], [485, 1343, 146],
];

function steam(c, t) {
  c.save();
  HOT_SPOTS.forEach(([x, y, height], i) => {
    const rows = i < 3 ? 2 : 3;
    for (let j = 0; j < rows; j++) {
      const seed = i * 4.1 + j * 2.6;
      const p = (t / (2.5 + .23 * (i % 3)) + i * .284 + j / rows) % 1;
      const alpha = .67 * sin(p * PI);
      const cx = x + (j - (rows - 1) * .5) * height * .36 + 6 * sin(t + seed);
      const base = y - p * height * .7;
      const h = (.26 + .53 * p) * height;
      const curl = (i < 3 ? 12 : 17) * sin(seed + t * 1.9);
      const dx = 8 * sin(seed + t) - 4;
      c.beginPath();
      c.moveTo(cx, base);
      c.bezierCurveTo(cx - curl, base - .26 * h, cx + curl, base - .38 * h, cx + dx, base - .64 * h);
      c.quadraticCurveTo(cx + dx - curl * .6, base - .85 * h, cx + dx + 3, base - h);
      c.globalAlpha = alpha * .3;
      line(c, "#fff5ce", height * .13);
      c.globalAlpha = alpha;
      line(c, "#fff9df", height * .049);
    }
  });
  c.restore();
}

function fizz(c, t) {
  c.save();
  // 杯内保留冰块和吸管，分三股上升，接近液面时破裂。
  for (let i = 0; i < 15; i++) {
    const lane = i % 3;
    const p = (t * (.64 + .127 * lane) + Math.floor(i / 3) / 5 + lane * .47) % 1;
    const x = 625 + lane * 19 + sin(11 * p + 3 * i) * 5.3;
    const y = 1060 - p * (i % 2 ? 56 : 60);
    const r = (2.6 + (i % 4)) * (.65 + .49 * p);
    c.globalAlpha = Math.min(1, p * 6, (1 - p) * 9);
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    line(c, "#ffce6a", 1.7);
    dot(c, x - r * .37, y - r * .36, r * .44, "#fff4c8");
  }
  c.restore();
}

const SPARKS = [[191, 892], [499, 888], [822, 920], [651, 998], [135, 1112], [742, 1146],
  [482, 1340], [86, 1345], [855, 1427], [693, 1487], [127, 1420], [344, 1196]];

function tableLight(c, t) {
  SPARKS.forEach(([x, y], i) => {
    const p = (t * .227 + i * .73) % 1;
    if (p < .18) {
      const glow = sin(p / .18 * PI);
      shine(c, x, y, 18 * glow, glow);
    }
  });
}

// 把原画的题字和三只猫单独放在封套上。揭印时，三只猫先后躲进袋口。
function cover(c, image, mask, t, ms) {
  c.clearRect(0, 0, 1024, 1536);
  c.save();
  c.globalAlpha = Math.max(0, 1 - ms / 285);
  firework(c, t + .58, 122, 240, 104, 2.8, 2);
  firework(c, t + 1.28, 904, 138, 96, 2.4, .3);
  if (mask) {
    c.translate(165, 28 + 6 * sin(t * 2));
    c.scale(.71, .71);
    // 保留“元”的长撇，避开第二行小字。
    c.beginPath();
    c.moveTo(40, 209);
    c.lineTo(100, 193);
    c.lineTo(186, 158);
    c.lineTo(287, 158);
    c.lineTo(308, 95);
    c.lineTo(730, 95);
    c.lineTo(787, 137);
    c.lineTo(879, 137);
    c.lineTo(940, 184);
    c.lineTo(940, 396);
    c.lineTo(774, 396);
    c.lineTo(715, 372);
    c.lineTo(160, 372);
    c.lineTo(160, 436);
    c.lineTo(40, 436);
    c.clip();
    try {
      c.drawImage(mask, 0, 0, 1024, 512);
    } finally {
      c.restore();
    }
  } else {
    c.fillStyle = "#ffe5ac";
    c.textAlign = "center";
    c.font = "bold 138px serif";
    c.fillText("元旦家宴", 512, 272);
    c.restore();
  }
  c.save();
  c.beginPath();
  c.rect(0, 0, 1024, 769);
  c.clip();
  ribbons(c, t);
  c.restore();
  c.save();
  c.translate(31, 46);
  c.scale(.94, .94);
  peek(c, image, t, shine, ms);
  c.restore();
}

// 共用同一时间轴。单帧只绘制活动层，不通过 setData 传送像素或位置。
function createScene(c, image, createSurface) {
  const mask = lettering(image, createSurface);
  let base;
  if (createSurface) {
    try {
      base = createSurface(1024, 924);
      backdrop(base.getContext("2d"), image);
    } catch (error) {
      base = null;
    }
  }
  c.lineCap = "round";
  c.lineJoin = "round";
  return function render(t, hits = [-Infinity, -Infinity, -Infinity], openingMs = Infinity) {
    if (openingMs < 360) return cover(c, image, mask, t, openingMs);
    if (base) {
      c.drawImage(base, 0, 0, 1024, 924);
      c.drawImage(image, 0, 923, 1024, 613, 0, 923, 1024, 613);
    } else {
      backdrop(c, image);
    }
    firework(c, t + .4, 126, 89, 109, 2.64, .72);
    firework(c, t + 1.58, 962, 452, 89, 2.3, .2);
    firework(c, t + .95, 681, 66, 62, 3.28, 2);
    ribbons(c, t);
    lantern(c, t);
    titleLight(c, mask, t);
    drawCats(c, image, t, shine, hits);
    steam(c, t);
    fizz(c, t);
    tableLight(c, t);
  };
}

module.exports = { createScene };
;return module.exports})();;
