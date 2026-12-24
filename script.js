/**
 * 圣诞夜电影画册版（YG → UU）
 * 保留专属时间线节点，按本地时间每秒持续往前推进
 */
const CHRISTMAS_CONFIG = {
  herName: "UU",
  myName: "YG",
  dateLabel: "2026年12月24日 · 平安夜",
  milestones: [
    "2025-11-13", // 那天雪还没落，心里已经先有了季节。
    "2026-05-01", // 后来所有普通的风，都有了你的名字。
    "2026-05-23"  // 不再只是悄悄喜欢，是认真走向你。
  ],
  letterLines: [
    "这一年其实没做什么了不起的事，",
    "只是把很多本该匆匆走过的日子，",
    "都过成了想见你的日子。",
    "",
    "外面在降温，街灯在亮起，",
    "我不需要圣诞老人再送什么礼物了——",
    "能把 2026 年的最后一个冬天交给你，就已经很好。",
    "",
    "圣诞快乐。",
    "愿你永远自由、明朗，",
    "也愿我的以后，一直有你。"
  ],
  treeWishes: [
    "冬夜很长，雪只落向你。",
    "你的笑容比树顶的星更亮。",
    "愿你自由、明朗、岁岁平安。",
    "能把最后一个冬天交给你，就已经很好。",
    "今天圣诞，往后都算我们。"
  ]
};

// ===== Apply Identity =====
document.getElementById("coverTo").textContent = CHRISTMAS_CONFIG.herName;
document.getElementById("letterTo").textContent = `${CHRISTMAS_CONFIG.herName}：`;
document.getElementById("letterFrom").textContent = `—— ${CHRISTMAS_CONFIG.myName}`;
document.getElementById("letterDate").textContent = CHRISTMAS_CONFIG.dateLabel;

// ===== Live Ticking Clocks & Christmas Day Auto-Transform =====
const pad2 = (n) => String(Math.floor(Math.max(0, n))).padStart(2, "0");

function parseLocalMidnight(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d, 0, 0, 0, 0);
}

let christmasBurstDone = false;
function updateLiveClocks() {
  const now = new Date();
  const start = parseLocalMidnight(CHRISTMAS_CONFIG.milestones[0]);
  const totalSec = Math.floor(Math.max(0, now - start) / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  const coverLive = document.getElementById("coverLiveText");
  if (coverLive) coverLive.textContent = `DAY ${days} · ${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;

  document.getElementById("elDays").textContent = String(days);
  document.getElementById("elHours").textContent = pad2(hours);
  document.getElementById("elMinutes").textContent = pad2(minutes);
  document.getElementById("elSeconds").textContent = pad2(seconds);

  const ticketDays = document.getElementById("ticketDays");
  if (ticketDays) ticketDays.textContent = `${days} DAYS`;

  CHRISTMAS_CONFIG.milestones.forEach((m, idx) => {
    const el = document.getElementById(`tlCount${idx}`);
    if (!el) return;
    const d = Math.floor((now - parseLocalMidnight(m)) / 86400000);
    el.textContent = d >= 0 ? `第 ${d} 天` : `还有 ${Math.abs(d)} 天`;
  });

  const year = now.getFullYear();
  const xmasStart = new Date(year, 11, 25, 0, 0, 0, 0);
  const xmasEnd = new Date(year, 11, 26, 0, 0, 0, 0);
  const isChristmasDay = now >= xmasStart && now < xmasEnd;
  const xmasLine = document.getElementById("xmasLiveLine");
  const coverEyebrow = document.getElementById("coverEyebrow");
  const headerOccasion = document.getElementById("headerOccasion");

  if (isChristmasDay) {
    if (xmasLine) xmasLine.textContent = `圣诞快乐 ${CHRISTMAS_CONFIG.herName} · 往后都算我们`;
    if (coverEyebrow) coverEyebrow.textContent = `CHRISTMAS DAY · ${year}`;
    if (headerOccasion) headerOccasion.textContent = `DEC 25 · ${year}`;
    if (!christmasBurstDone) {
      christmasBurstDone = true;
      launchFireworkBurst(3);
    }
  } else {
    const target = now < xmasStart ? xmasStart : new Date(year + 1, 11, 25, 0, 0, 0, 0);
    const diffSec = Math.floor((target - now) / 1000);
    const cd = Math.floor(diffSec / 86400);
    const ch = Math.floor((diffSec % 86400) / 3600);
    const cm = Math.floor((diffSec % 3600) / 60);
    const cs = diffSec % 60;
    if (xmasLine) {
      xmasLine.textContent = `距 ${target.getFullYear()} 圣诞节 · ${cd} 天 ${pad2(ch)}:${pad2(cm)}:${pad2(cs)}`;
    }
  }
}
updateLiveClocks();
setInterval(updateLiveClocks, 1000);

// ===== Scene Navigation & Ambient Mood Switch =====
const scenes = Array.from(document.querySelectorAll(".scene"));
const railDots = Array.from(document.querySelectorAll(".rail-dot"));
let currentScene = 0;

function goToScene(index) {
  if (index < 0 || index >= scenes.length || index === currentScene) return;
  currentScene = index;
  document.body.dataset.scene = String(index);
  scenes.forEach((s, i) => s.classList.toggle("active", i === index));
  railDots.forEach((d, i) => d.classList.toggle("active", i === index));
  if (index === 1) resizeTreeCanvas();
  if (index === 5) launchFireworkBurst(2);
}

railDots.forEach((d) => d.addEventListener("click", () => goToScene(Number(d.dataset.step))));
document.querySelectorAll(".next-btn").forEach((b) => b.addEventListener("click", () => goToScene(Number(b.dataset.next))));
document.getElementById("replayBtn").addEventListener("click", () => goToScene(0));

let touchStartY = 0;
let touchStartX = 0;
document.getElementById("app").addEventListener("touchstart", (e) => {
  touchStartY = e.touches[0].clientY;
  touchStartX = e.touches[0].clientX;
}, { passive: true });
document.getElementById("app").addEventListener("touchend", (e) => {
  const dy = touchStartY - e.changedTouches[0].clientY;
  const dx = Math.abs(touchStartX - e.changedTouches[0].clientX);
  if (dx > 60 || Math.abs(dy) < 62 || currentScene === 0) return;
  if (dy > 62 && currentScene < scenes.length - 1) goToScene(currentScene + 1);
  if (dy < -62 && currentScene > 0) goToScene(currentScene - 1);
}, { passive: true });

// ===== Web Audio Music Box with Smooth Fade =====
const musicBox = (() => {
  let ctx = null;
  let timer = null;
  let isPlaying = false;
  let step = 0;
  let masterGain = null;
  const btn = document.getElementById("musicBtn");
  const label = btn.querySelector(".music-label");

  const melody = [
    [293.66, 1], [392.00, 1], [392.00, 0.5], [440.00, 0.5], [392.00, 0.5], [369.99, 0.5],
    [329.63, 1], [329.63, 1], [329.63, 1], [440.00, 1], [440.00, 0.5], [493.88, 0.5],
    [440.00, 0.5], [392.00, 0.5], [369.99, 1], [293.66, 1], [293.66, 1],
    [493.88, 1], [493.88, 0.5], [523.25, 0.5], [493.88, 0.5], [440.00, 0.5],
    [392.00, 1], [329.63, 1], [293.66, 0.5], [293.66, 0.5],
    [329.63, 1], [440.00, 1], [369.99, 1], [392.00, 2],
    [0, 0.9]
  ];

  function playNote(freq, durSec) {
    if (!ctx || !masterGain || freq === 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const g2 = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);
    g2.gain.value = 0.2;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec * 1.5);

    osc.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + durSec * 1.55);
    osc2.stop(now + durSec * 1.55);
  }

  function tick() {
    if (!isPlaying) return;
    const [freq, beats] = melody[step % melody.length];
    const durSec = beats * 0.52;
    playNote(freq, durSec);
    step++;
    timer = setTimeout(tick, durSec * 1000);
  }

  function start() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.001;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    if (isPlaying) return;
    isPlaying = true;
    btn.classList.add("playing");
    label.textContent = "ON";
    masterGain.gain.cancelScheduledValues(ctx.currentTime);
    masterGain.gain.setValueAtTime(masterGain.gain.value, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(1.0, ctx.currentTime + 1.4);
    tick();
  }

  function stop() {
    if (!isPlaying) return;
    isPlaying = false;
    clearTimeout(timer);
    btn.classList.remove("playing");
    label.textContent = "SOUND";
  }

  btn.addEventListener("click", () => (isPlaying ? stop() : start()));
  return { start, stop };
})();

// ===== Scene 0: Hold-to-Light Opening Star Ritual =====
const holdBtn = document.getElementById("holdBtn");
const ringFill = document.getElementById("ringFill");
const holdCaption = document.getElementById("holdCaption");
const CIRC = 326.73;
let holdVal = 0;
let holdTimer = null;

function completeOpening() {
  clearInterval(holdTimer);
  holdBtn.classList.remove("holding");
  musicBox.start();
  navigator.vibrate?.([20, 30, 50]);
  launchFireworkBurst(2);
  holdCaption.textContent = "第一颗星已亮起";
  setTimeout(() => goToScene(1), 300);
}

function startHold(e) {
  e.preventDefault();
  if (holdVal >= 100) return;
  holdBtn.classList.add("holding");
  clearInterval(holdTimer);
  holdTimer = setInterval(() => {
    holdVal = Math.min(100, holdVal + 4);
    ringFill.style.strokeDashoffset = String(CIRC * (1 - holdVal / 100));
    holdCaption.textContent = `星光汇聚中 · ${holdVal}%`;
    if (holdVal >= 100) completeOpening();
  }, 24);
}

function stopHold() {
  clearInterval(holdTimer);
  holdBtn.classList.remove("holding");
  if (holdVal < 100) {
    holdVal = 0;
    ringFill.style.strokeDashoffset = String(CIRC);
    holdCaption.textContent = "长按点亮今夜的第一颗星";
  }
}

holdBtn.addEventListener("pointerdown", startHold);
holdBtn.addEventListener("pointerup", stopHold);
holdBtn.addEventListener("pointerleave", stopHold);
holdBtn.addEventListener("pointercancel", stopHold);
document.getElementById("quickEnterBtn").addEventListener("click", () => {
  musicBox.start();
  launchFireworkBurst(1);
  goToScene(1);
});

// ===== Fullscreen Depth Sky Canvas =====
const skyCanvas = document.getElementById("skyCanvas");
const skyCtx = skyCanvas.getContext("2d");
let W = 0;
let H = 0;
const stars = [];
const snowLayers = [];
const particles = [];
const shootingStars = [];
// Global physics state: gyro parallax & shake snow-globe storm
let tiltX = 0;
let tiltY = 0;
let smoothTiltX = 0;
let smoothTiltY = 0;
let snowStorm = 0;

function resizeSky() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  skyCanvas.width = W * dpr;
  skyCanvas.height = H * dpr;
  skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeSky();
window.addEventListener("resize", resizeSky);

for (let i = 0; i < 120; i++) {
  stars.push({
    x: Math.random(),
    y: Math.random() * 0.88,
    r: Math.random() * 1.3 + 0.3,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.016 + 0.005
  });
}

const layerConfigs = [
  { count: 44, rMin: 0.6, rMax: 1.3, vyMin: 0.22, vyMax: 0.5, aMin: 0.16, aMax: 0.34 },
  { count: 32, rMin: 1.3, rMax: 2.3, vyMin: 0.5, vyMax: 0.9, aMin: 0.32, aMax: 0.54 },
  { count: 16, rMin: 2.8, rMax: 4.8, vyMin: 0.85, vyMax: 1.35, aMin: 0.14, aMax: 0.3 }
];
layerConfigs.forEach((cfg, layerIdx) => {
  for (let i = 0; i < cfg.count; i++) {
    snowLayers.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: cfg.rMin + Math.random() * (cfg.rMax - cfg.rMin),
      vy: cfg.vyMin + Math.random() * (cfg.vyMax - cfg.vyMin),
      vx: (Math.random() - 0.5) * 0.32,
      alpha: cfg.aMin + Math.random() * (cfg.aMax - cfg.aMin),
      sway: Math.random() * Math.PI * 2,
      layer: layerIdx
    });
  }
});

function spawnFirework(x, y, colors) {
  const count = 48;
  const palette = colors || ["#faecd0", "#e6c687", "#d63d54", "#c8a056", "#88d4b4"];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.26;
    const speed = Math.random() * 3.4 + 0.8;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: Math.random() * 0.013 + 0.009,
      color: palette[Math.floor(Math.random() * palette.length)],
      size: Math.random() * 2.1 + 0.9
    });
  }
}

function launchFireworkBurst(times = 2) {
  for (let i = 0; i < times; i++) {
    setTimeout(() => {
      spawnFirework(W * (0.2 + Math.random() * 0.6), H * (0.14 + Math.random() * 0.32));
    }, i * 320);
  }
}

function drawSky() {
  skyCtx.clearRect(0, 0, W, H);

  for (const s of stars) {
    s.phase += s.speed;
    const a = 0.18 + 0.64 * (0.5 + 0.5 * Math.sin(s.phase));
    skyCtx.beginPath();
    skyCtx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
    skyCtx.fillStyle = `rgba(250, 236, 208, ${a})`;
    skyCtx.fill();
  }

  if (Math.random() < 0.0045 && shootingStars.length < 1) {
    shootingStars.push({
      x: Math.random() * W * 0.65,
      y: Math.random() * H * 0.26,
      vx: 6.5 + Math.random() * 3,
      vy: 2.0 + Math.random() * 1.5,
      life: 1
    });
  }
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const ss = shootingStars[i];
    ss.x += ss.vx;
    ss.y += ss.vy;
    ss.life -= 0.017;
    if (ss.life <= 0) { shootingStars.splice(i, 1); continue; }
    const grad = skyCtx.createLinearGradient(ss.x, ss.y, ss.x - ss.vx * 14, ss.y - ss.vy * 14);
    grad.addColorStop(0, `rgba(250, 236, 208, ${ss.life})`);
    grad.addColorStop(1, "rgba(250, 236, 208, 0)");
    skyCtx.strokeStyle = grad;
    skyCtx.lineWidth = 1.4;
    skyCtx.beginPath();
    skyCtx.moveTo(ss.x, ss.y);
    skyCtx.lineTo(ss.x - ss.vx * 14, ss.y - ss.vy * 14);
    skyCtx.stroke();
  }

  smoothTiltX += (tiltX - smoothTiltX) * 0.08;
  smoothTiltY += (tiltY - smoothTiltY) * 0.08;
  if (snowStorm > 0) snowStorm = Math.max(0, snowStorm - 0.008);

  for (const f of snowLayers) {
    f.sway += 0.01 + f.layer * 0.004 + snowStorm * 0.04;
    f.y += f.vy * (1 + snowStorm * 2.2);
    f.x += f.vx + Math.sin(f.sway) * (0.18 + f.layer * 0.16 + snowStorm * 1.4) + smoothTiltX * (f.layer + 1) * 0.85;
    if (f.y > H + 12) { f.y = -12; f.x = Math.random() * W; }
    if (f.x > W + 12) f.x = -12;
    if (f.x < -12) f.x = W + 12;
    const parallaxX = smoothTiltX * (f.layer + 1) * 24;
    const parallaxY = smoothTiltY * (f.layer + 1) * 14;
    skyCtx.beginPath();
    skyCtx.arc(f.x + parallaxX, f.y + parallaxY, f.r * (1 + snowStorm * 0.25), 0, Math.PI * 2);
    skyCtx.fillStyle = snowStorm > 0.25 && f.layer === 2
      ? `rgba(250, 236, 208, ${Math.min(0.85, f.alpha + snowStorm * 0.35)})`
      : `rgba(255, 250, 240, ${f.alpha})`;
    skyCtx.fill();
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.032;
    p.vx *= 0.985;
    p.life -= p.decay;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    skyCtx.globalAlpha = Math.max(p.life, 0);
    skyCtx.beginPath();
    skyCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    skyCtx.fillStyle = p.color;
    skyCtx.fill();
  }
  skyCtx.globalAlpha = 1;
  requestAnimationFrame(drawSky);
}
drawSky();

// ===== Scene 1: Hero-Scale 900+ Particle Starlight Tree + Mirror Snow Reflection =====
const treeCanvas = document.getElementById("treeCanvas");
const treeCtx = treeCanvas.getContext("2d");
let tW = 360;
let tH = 440;
let treeTime = 0;
let treeRotBias = 0;
let lastDragX = null;

function resizeTreeCanvas() {
  const rect = treeCanvas.parentElement.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  tW = Math.max(280, rect.width || 360);
  tH = Math.max(360, rect.height || 440);
  treeCanvas.width = tW * dpr;
  treeCanvas.height = tH * dpr;
  treeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeTreeCanvas();
window.addEventListener("resize", resizeTreeCanvas);

const TREE_COUNT = 920;
const treeDots = [];
for (let i = 0; i < TREE_COUNT; i++) {
  const u = Math.pow(Math.random(), 0.78); // Denser near the lush bottom tiers
  const isGold = Math.random() < 0.34;
  const isRuby = !isGold && Math.random() < 0.09;
  treeDots.push({
    u,
    angle: u * Math.PI * 20 + Math.random() * 0.9,
    spread: 0.18 + Math.random() * 0.82,
    size: isGold ? Math.random() * 1.9 + 0.9 : isRuby ? Math.random() * 2.2 + 1.4 : Math.random() * 1.5 + 0.65,
    color: isGold
      ? (Math.random() < 0.45 ? "#faecd0" : "#e6c687")
      : isRuby
      ? "#d63d54"
      : (Math.random() < 0.5 ? "#2f7a60" : "#56a687"),
    phase: Math.random() * Math.PI * 2,
    twinkle: isGold || isRuby
  });
}

function drawFlareStar(ctx, cx, cy, r) {
  const glow = ctx.createRadialGradient(cx, cy, 1, cx, cy, r * 3.8);
  glow.addColorStop(0, "rgba(255, 248, 224, 0.95)");
  glow.addColorStop(0.28, "rgba(230, 198, 135, 0.45)");
  glow.addColorStop(1, "rgba(230, 198, 135, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 3.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 248, 224, 0.9)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx - r * 1.7, cy);
  ctx.lineTo(cx + r * 1.7, cy);
  ctx.moveTo(cx, cy - r * 1.7);
  ctx.lineTo(cx, cy + r * 1.7);
  ctx.stroke();

  ctx.fillStyle = "#fff8e6";
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
  ctx.fill();
}

function drawTree() {
  treeTime += 0.0085;
  treeCtx.clearRect(0, 0, tW, tH);

  const cx = tW / 2;
  const topY = tH * 0.11;
  const treeH = tH * 0.68;
  const floorY = topY + treeH;
  const maxRadius = Math.min(tW * 0.39, treeH * 0.46);
  const spin = treeTime + treeRotBias + smoothTiltX * 0.85;

  // Snow floor mirror glow
  const floorGlow = treeCtx.createRadialGradient(cx, floorY + 6, 8, cx, floorY + 12, maxRadius * 1.25);
  floorGlow.addColorStop(0, "rgba(230, 198, 135, 0.28)");
  floorGlow.addColorStop(0.45, "rgba(47, 122, 96, 0.14)");
  floorGlow.addColorStop(1, "rgba(4, 12, 10, 0)");
  treeCtx.fillStyle = floorGlow;
  treeCtx.beginPath();
  treeCtx.ellipse(cx, floorY + 10, maxRadius * 1.3, 28, 0, 0, Math.PI * 2);
  treeCtx.fill();

  // Additive glowing 920-particle tree + soft mirror reflection
  treeCtx.save();
  treeCtx.globalCompositeOperation = "lighter";

  for (let i = 0; i < treeDots.length; i++) {
    const d = treeDots[i];
    const r = (4 + d.u * maxRadius) * d.spread;
    const a = d.angle + spin;
    const z = Math.sin(a);
    const x = cx + Math.cos(a) * r;
    const y = topY + d.u * treeH + z * 8;
    const tw = d.twinkle ? 0.5 + 0.5 * Math.sin(treeTime * 6 + d.phase) : 0.72;
    const alpha = (0.28 + 0.72 * ((z + 1) / 2)) * tw;

    treeCtx.globalAlpha = alpha;
    treeCtx.fillStyle = d.color;
    treeCtx.beginPath();
    treeCtx.arc(x, y, d.size, 0, Math.PI * 2);
    treeCtx.fill();

    // Subtle mirror reflection beneath lower half of tree
    if (d.u > 0.55 && i % 3 === 0) {
      const refY = floorY + (floorY - y) * 0.28 + 4;
      treeCtx.globalAlpha = alpha * 0.18;
      treeCtx.beginPath();
      treeCtx.arc(x, refY, d.size * 0.9, 0, Math.PI * 2);
      treeCtx.fill();
    }
  }

  // Dual swirling champagne-gold ribbons
  [0, Math.PI].forEach((offset, idx) => {
    treeCtx.beginPath();
    for (let s = 0; s <= 110; s++) {
      const u = s / 110;
      const a = u * Math.PI * 10 + spin * 1.08 + offset;
      const r = 5 + u * (maxRadius * 1.02);
      const x = cx + Math.cos(a) * r;
      const y = topY + u * treeH + Math.sin(a) * 7;
      if (s === 0) treeCtx.moveTo(x, y);
      else treeCtx.lineTo(x, y);
    }
    treeCtx.strokeStyle = idx === 0 ? "rgba(250, 236, 208, 0.26)" : "rgba(230, 198, 135, 0.16)";
    treeCtx.lineWidth = idx === 0 ? 1.2 : 0.8;
    treeCtx.stroke();
  });

  // Top lens-flare star
  drawFlareStar(treeCtx, cx, topY - 4, 11 + Math.sin(treeTime * 4) * 1.6);
  treeCtx.restore();

  requestAnimationFrame(drawTree);
}
drawTree();

// Drag to rotate + tap to scatter golden stardust & wish
let tapCount = 0;
let wishTimer = null;
const floatingWish = document.getElementById("floatingWish");
const tapCountEl = document.getElementById("tapCount");

treeCanvas.addEventListener("pointerdown", (e) => { lastDragX = e.clientX; });
treeCanvas.addEventListener("pointermove", (e) => {
  if (lastDragX === null || !e.buttons) return;
  const dx = e.clientX - lastDragX;
  lastDragX = e.clientX;
  treeRotBias += dx * 0.008;
});
treeCanvas.addEventListener("pointerup", () => { lastDragX = null; });
treeCanvas.addEventListener("click", (e) => {
  spawnFirework(e.clientX, e.clientY, ["#faecd0", "#e6c687", "#d63d54"]);
  navigator.vibrate?.(15);
  const msg = CHRISTMAS_CONFIG.treeWishes[tapCount % CHRISTMAS_CONFIG.treeWishes.length];
  tapCount++;
  tapCountEl.textContent = Math.min(tapCount, 3);
  if (tapCount >= 3) {
    document.getElementById("treeTapHint").textContent = "三句祝愿已点亮 · 向上滑继续";
  }
  floatingWish.textContent = msg;
  floatingWish.classList.add("show");
  clearTimeout(wishTimer);
  wishTimer = setTimeout(() => floatingWish.classList.remove("show"), 2600);
});

// ===== Scene 3: Warm Amber Wax-Seal Letter (Elastic Tear + 2-Stage Flip-then-Rise) =====
const envelope = document.getElementById("envelope");
const letterBody = document.getElementById("letterBody");
const envelopeTip = document.getElementById("envelopeTip");
const waxSeal = document.getElementById("waxSeal");
const tearFill = document.getElementById("tearFill");
let letterOpened = false;
let openingInProgress = false;
let typeTimer = null;

function typeLetter(text) {
  clearTimeout(typeTimer);
  letterBody.textContent = "";
  let i = 0;
  function next() {
    if (!letterOpened) return;
    if (i < text.length) {
      letterBody.textContent += text[i];
      i++;
      typeTimer = setTimeout(next, text[i - 1] === "\n" ? 190 : 42);
    }
  }
  next();
}

function openEnvelopeNow() {
  if (letterOpened || openingInProgress) return;
  openingInProgress = true;
  letterOpened = true;
  musicBox.start();
  navigator.vibrate?.([18, 25, 42]);

  // Stage 1: Dissolve seal & flip top flap open in 3D
  waxSeal.classList.remove("dragging");
  waxSeal.style.transform = "";
  tearFill.style.width = "100%";
  envelope.classList.add("flap-open");
  envelopeTip.textContent = "火漆已启 · 信笺展开中";

  // Stage 2: After flap finishes flipping, glide the cream letter sheet upward
  setTimeout(() => {
    if (!letterOpened) return;
    envelope.classList.add("letter-out");
    envelopeTip.textContent = "慢慢读，写给 UU 的";
    launchFireworkBurst(1);
    setTimeout(() => {
      typeLetter(CHRISTMAS_CONFIG.letterLines.join("\n"));
      openingInProgress = false;
    }, 360);
  }, 520);
}

function closeEnvelope() {
  if (!letterOpened || openingInProgress) return;
  clearTimeout(typeTimer);
  letterOpened = false;
  envelope.classList.remove("letter-out");
  setTimeout(() => {
    envelope.classList.remove("flap-open");
    tearFill.style.width = "0%";
    waxSeal.style.transform = "";
    envelopeTip.textContent = "按住火漆向右滑开封口 · 也可轻点启封";
  }, 420);
}

// Horizontal tear gesture on the wax seal with crisp elastic snap-back
let tearStartX = null;
let tearMoved = false;

waxSeal.addEventListener("pointerdown", (e) => {
  if (letterOpened || openingInProgress) return;
  e.stopPropagation();
  tearStartX = e.clientX;
  tearMoved = false;
  waxSeal.classList.add("dragging");
  waxSeal.setPointerCapture?.(e.pointerId);
});

waxSeal.addEventListener("pointermove", (e) => {
  if (tearStartX === null || letterOpened || openingInProgress) return;
  e.stopPropagation();
  const dx = Math.max(0, Math.min(130, e.clientX - tearStartX));
  if (dx > 8) tearMoved = true;
  const ratio = dx / 130;
  waxSeal.style.transform = `translateX(calc(-50% + ${dx}px)) scale(${1 - ratio * 0.14})`;
  tearFill.style.width = `${Math.min(100, ratio * 100)}%`;
  envelopeTip.textContent = ratio >= 0.62 ? "松手即可翻开信封" : `向右滑开封口 · ${Math.round(ratio * 100)}%`;
  if (ratio >= 0.82) {
    tearStartX = null;
    openEnvelopeNow();
  }
});

function handleTearRelease(e) {
  if (tearStartX === null) return;
  e.stopPropagation();
  const dx = Math.max(0, e.clientX - tearStartX);
  tearStartX = null;
  waxSeal.classList.remove("dragging");

  if (!letterOpened && !openingInProgress) {
    if (dx >= 78 || !tearMoved) {
      openEnvelopeNow();
    } else {
      // Partial swipe: elastically snap back without changing opened state
      waxSeal.style.transform = "";
      tearFill.style.width = "0%";
      envelopeTip.textContent = "按住火漆向右滑开封口 · 也可轻点启封";
    }
  }
}

waxSeal.addEventListener("pointerup", handleTearRelease);
waxSeal.addEventListener("pointercancel", () => {
  tearStartX = null;
  waxSeal.classList.remove("dragging");
  if (!letterOpened) {
    waxSeal.style.transform = "";
    tearFill.style.width = "0%";
    envelopeTip.textContent = "按住火漆向右滑开封口 · 也可轻点启封";
  }
});

envelope.addEventListener("click", (e) => {
  if (e.target.closest("#waxSeal")) return;
  if (letterOpened) closeEnvelope();
  else openEnvelopeNow();
});
envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    if (letterOpened) closeEnvelope();
    else openEnvelopeNow();
  }
});

// ===== Scene 4: Editorial Flip Cards =====
document.querySelectorAll(".flip-card").forEach((card) => {
  const flip = () => {
    card.classList.toggle("flipped");
    navigator.vibrate?.(15);
    const r = card.getBoundingClientRect();
    spawnFirework(r.left + r.width / 2, r.top + r.height / 2, ["#faecd0", "#e6c687", "#d63d54"]);
  };
  card.addEventListener("click", flip);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") flip();
  });
});

// ===== Scene 5: Velvet Foil Ticket & HD Export =====
const wishInput = document.getElementById("wishInput");
const sendWishBtn = document.getElementById("sendWishBtn");
const ticketWishText = document.getElementById("ticketWishText");
const saveTicketBtn = document.getElementById("saveTicketBtn");
const fireworkBtn = document.getElementById("fireworkBtn");
const WISH_KEY = "yu_christmas_2026_wish";

const savedWish = localStorage.getItem(WISH_KEY);
if (savedWish) ticketWishText.textContent = savedWish;

sendWishBtn.addEventListener("click", () => {
  const val = wishInput.value.trim();
  if (!val) { wishInput.focus(); return; }
  localStorage.setItem(WISH_KEY, val);
  ticketWishText.textContent = val;
  wishInput.value = "";
  navigator.vibrate?.([20, 30, 40]);
  launchFireworkBurst(4);
});

fireworkBtn.addEventListener("click", () => {
  navigator.vibrate?.(20);
  launchFireworkBurst(3);
});

saveTicketBtn.addEventListener("click", () => {
  const c = document.createElement("canvas");
  c.width = 960;
  c.height = 600;
  const ctx = c.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, 960, 600);
  bg.addColorStop(0, "#3c101b");
  bg.addColorStop(0.6, "#1e080e");
  bg.addColorStop(1, "#120508");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 960, 600);

  ctx.strokeStyle = "rgba(230, 198, 135, 0.58)";
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, 900, 540);
  ctx.strokeStyle = "rgba(230, 198, 135, 0.22)";
  ctx.strokeRect(40, 40, 880, 520);

  ctx.fillStyle = "#e6c687";
  ctx.font = "500 18px sans-serif";
  ctx.fillText("CHRISTMAS EVE · ADMIT TWO", 78, 108);

  ctx.fillStyle = "#f7f2e8";
  ctx.font = "400 78px Georgia, serif";
  ctx.fillText("Y & U", 78, 198);

  ctx.strokeStyle = "rgba(230, 198, 135, 0.45)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(696, 82, 186, 76);
  ctx.fillStyle = "#e6c687";
  ctx.font = "500 14px sans-serif";
  ctx.fillText("EDITION", 720, 114);
  ctx.fillStyle = "#f7f2e8";
  ctx.font = "700 22px sans-serif";
  ctx.fillText("2026 · 1224", 720, 144);

  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = "rgba(230, 198, 135, 0.4)";
  ctx.beginPath();
  ctx.moveTo(40, 250);
  ctx.lineTo(920, 250);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#e6c687";
  ctx.font = "500 16px sans-serif";
  ctx.fillText("SEALED TONIGHT", 78, 314);

  ctx.fillStyle = "#faecd0";
  ctx.font = "400 32px Georgia, serif";
  const wish = ticketWishText.textContent || "愿这个冬天漫长而温暖，往后的雪，我们一起看。";
  wrapText(ctx, wish, 78, 370, 800, 48);

  ctx.strokeStyle = "rgba(230, 198, 135, 0.28)";
  ctx.beginPath();
  ctx.moveTo(78, 466);
  ctx.lineTo(882, 466);
  ctx.stroke();

  const daysText = document.getElementById("ticketDays").textContent;
  ctx.fillStyle = "rgba(247, 242, 232, 0.56)";
  ctx.font = "500 14px sans-serif";
  ctx.fillText("SINCE", 78, 500);
  ctx.fillText("ELAPSED", 380, 500);
  ctx.fillText("FOR", 690, 500);

  ctx.fillStyle = "#f7f2e8";
  ctx.font = "600 21px sans-serif";
  ctx.fillText("2025.11.13", 78, 532);
  ctx.fillText(daysText, 380, 532);
  ctx.fillText("YG → UU", 690, 532);

  const link = document.createElement("a");
  link.download = "Y-and-U-Christmas-2026-Velvet.png";
  link.href = c.toDataURL("image/png");
  link.click();

  document.getElementById("saveHint").textContent = "高清票根已导出（微信内也可直接截图留念）";
});

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  let line = "";
  for (const ch of text) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = ch;
      y += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, y);
}

// ===== Interaction 1: Frosted Winter Window Scratch-to-Reveal =====
(function initFrostWindow() {
  const overlay = document.getElementById("frostOverlay");
  const canvas = document.getElementById("frostCanvas");
  const hint = document.getElementById("frostHint");
  const skipBtn = document.getElementById("skipFrostBtn");
  if (!overlay || !canvas) return;

  const ctx = canvas.getContext("2d");
  let fW = 0;
  let fH = 0;
  let cleared = false;
  let wiping = false;
  let strokeCount = 0;

  function paintFrost() {
    fW = window.innerWidth;
    fH = window.innerHeight;
    canvas.width = fW;
    canvas.height = fH;

    // Truly opaque thick winter frost so underlying text stays hidden until wiped!
    const g = ctx.createLinearGradient(0, 0, fW, fH);
    g.addColorStop(0, "rgba(222, 232, 229, 0.99)");
    g.addColorStop(0.5, "rgba(196, 211, 208, 0.985)");
    g.addColorStop(1, "rgba(170, 190, 187, 0.99)");
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, fW, fH);

    // Subtle warm backlit bokeh blobs behind thick frost
    for (let i = 0; i < 18; i++) {
      const bx = Math.random() * fW;
      const by = Math.random() * fH;
      const br = 45 + Math.random() * 85;
      const bg = ctx.createRadialGradient(bx, by, 4, bx, by, br);
      bg.addColorStop(0, i % 3 === 0 ? "rgba(255, 240, 204, 0.24)" : "rgba(255, 255, 255, 0.22)");
      bg.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine frozen crystal speckles
    for (let i = 0; i < 240; i++) {
      ctx.fillStyle = `rgba(255, 255, 255, ${0.28 + Math.random() * 0.42})`;
      ctx.fillRect(Math.random() * fW, Math.random() * fH, 1.6, 1.6);
    }
  }

  function revealAll() {
    if (cleared) return;
    cleared = true;
    overlay.classList.add("cleared");
    requestMotionPermission();
    musicBox.start();
    navigator.vibrate?.([15, 25, 40]);
    launchFireworkBurst(2);
  }

  function checkClearedRatio() {
    const step = 28;
    const data = ctx.getImageData(0, 0, fW, fH).data;
    let total = 0;
    let transparent = 0;
    for (let y = 0; y < fH; y += step) {
      for (let x = 0; x < fW; x += step) {
        total++;
        if (data[(y * fW + x) * 4 + 3] < 80) transparent++;
      }
    }
    if (total > 0 && transparent / total >= 0.36) {
      revealAll();
    }
  }

  function eraseAt(x, y) {
    if (cleared) return;
    hint?.classList.add("faded");
    ctx.globalCompositeOperation = "destination-out";
    const rad = Math.max(46, Math.min(68, fW * 0.13));
    const brush = ctx.createRadialGradient(x, y, rad * 0.25, x, y, rad);
    brush.addColorStop(0, "rgba(0,0,0,1)");
    brush.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = brush;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();

    // Soft golden condensation ember occasionally
    if (strokeCount % 3 === 0) {
      particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 1.4,
        vy: (Math.random() - 0.8) * 1.4,
        life: 0.9,
        decay: 0.03,
        color: "#faecd0",
        size: Math.random() * 1.8 + 0.8
      });
    }
    strokeCount++;
    if (strokeCount % 12 === 0) checkClearedRatio();
  }

  paintFrost();
  canvas.addEventListener("pointerdown", (e) => {
    wiping = true;
    eraseAt(e.clientX, e.clientY);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!wiping) return;
    eraseAt(e.clientX, e.clientY);
  });
  canvas.addEventListener("pointerup", () => {
    wiping = false;
    checkClearedRatio();
  });
  canvas.addEventListener("pointercancel", () => { wiping = false; });
  skipBtn?.addEventListener("click", revealAll);
})();

// ===== Interaction 3: Gyroscope Parallax + Ticket 3D Foil Sheen + Shake Snow Globe =====
const ticketCard = document.getElementById("ticketCard");
const globeToast = document.getElementById("globeToast");
let motionBound = false;
let lastShakeTime = 0;
let toastTimer = null;

function applyTicketTilt(nx, ny) {
  if (ticketCard) {
    const rx = (-ny * 10).toFixed(2);
    const ry = (nx * 13).toFixed(2);
    ticketCard.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    ticketCard.style.setProperty("--sheen-x", `${50 + nx * 46}%`);
    ticketCard.style.setProperty("--sheen-y", `${42 + ny * 40}%`);
  }
  const hero = document.querySelector(".hero-stage");
  if (hero) {
    hero.style.transform = `translate3d(${(-nx * 10).toFixed(1)}px, ${(-ny * 6).toFixed(1)}px, 0)`;
  }
  const monument = document.querySelector(".monument-clock");
  if (monument) {
    monument.style.transform = `translate3d(${(nx * 9).toFixed(1)}px, ${(ny * 5).toFixed(1)}px, 0)`;
  }
  const beam = document.querySelector(".moonbeam");
  if (beam) {
    beam.style.transform = `rotate(${(-18 + nx * 4).toFixed(1)}deg) translateX(${(nx * 24).toFixed(1)}px)`;
  }
}

function triggerSnowGlobe() {
  const now = Date.now();
  if (now - lastShakeTime < 2200) return;
  lastShakeTime = now;
  snowStorm = 1.0;
  navigator.vibrate?.([22, 30, 22]);
  launchFireworkBurst(2);
  if (globeToast) {
    globeToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => globeToast.classList.remove("show"), 2600);
  }
}

function bindMotionListeners() {
  if (motionBound) return;
  motionBound = true;

  window.addEventListener("deviceorientation", (e) => {
    if (e.gamma === null || e.beta === null) return;
    tiltX = Math.max(-1, Math.min(1, e.gamma / 28));
    tiltY = Math.max(-1, Math.min(1, (e.beta - 42) / 30));
    applyTicketTilt(tiltX, tiltY);
  }, { passive: true });

  window.addEventListener("devicemotion", (e) => {
    const acc = e.accelerationIncludingGravity;
    if (!acc) return;
    const total = Math.hypot(acc.x || 0, acc.y || 0, acc.z || 0);
    if (total > 23) triggerSnowGlobe();
  }, { passive: true });
}

function requestMotionPermission() {
  try {
    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
      DeviceOrientationEvent.requestPermission().then((res) => {
        if (res === "granted") bindMotionListeners();
      }).catch(() => {});
    } else {
      bindMotionListeners();
    }
    if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
      DeviceMotionEvent.requestPermission().then((res) => {
        if (res === "granted") bindMotionListeners();
      }).catch(() => {});
    }
  } catch (_) {}
}

// Desktop pointer fallback for Ticket 3D Foil & subtle parallax
window.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  const nx = (e.clientX / window.innerWidth - 0.5) * 2;
  const ny = (e.clientY / window.innerHeight - 0.5) * 2;
  tiltX = nx * 0.5;
  tiltY = ny * 0.5;
  applyTicketTilt(nx * 0.75, ny * 0.75);
}, { passive: true });

// Bind non-iOS immediately
if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission !== "function") {
  bindMotionListeners();
}
