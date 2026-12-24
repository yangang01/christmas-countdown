/**
 * 圣诞夜高定版配置区（YG → UU）
 * 保留专属时间线（按本地时间每秒持续往前推进，永不停下）
 */
const CHRISTMAS_CONFIG = {
  herName: "UU",
  myName: "YG",
  dateLabel: "2026年12月24日 · 平安夜",
  milestones: [
    "2025-11-13", // 心动的开始
    "2026-05-01", // 春风里的回应
    "2026-05-23"  // 正式出发的日子
  ],
  letterLines: [
    "平安夜的风有点凉，",
    "但一想到你，这个冬天好像就变得柔软又暖和。",
    "",
    "从去年的十一月走到今年的圣诞夜，",
    "谢谢你把那么多笑容、偏爱和温柔，都带进我的生活里。",
    "",
    "圣诞快乐呀，UU。",
    "愿你永远被爱包围，自由、开心、健康，",
    "往后的每一个平安夜、跨年和普通日子，",
    "YG 都想陪你一起，慢慢过。"
  ],
  treeWishes: [
    "UU，愿你今晚做个甜甜的梦",
    "你的笑容比圣诞树的星星还亮",
    "平安夜要平平安安、快快乐乐",
    "雪花落在肩上，YG 想牵起你的手",
    "今年最棒的礼物，就是 Y 遇见了 U"
  ]
};

// ===== Apply Personalized Identity =====
document.getElementById("coverTo").textContent = `致 ${CHRISTMAS_CONFIG.herName}`;
document.getElementById("letterTo").textContent = `${CHRISTMAS_CONFIG.herName}：`;
document.getElementById("letterFrom").textContent = CHRISTMAS_CONFIG.myName;
document.getElementById("letterDate").textContent = CHRISTMAS_CONFIG.dateLabel;

// ===== Live Ticking Clocks & Christmas Midnight Auto-Transform =====
const pad2 = (n) => String(Math.floor(Math.max(0, n))).padStart(2, "0");

function parseLocalMidnight(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d, 0, 0, 0, 0);
}

let christmasCelebrated = false;
function updateLiveClocks() {
  const now = new Date();
  const start = parseLocalMidnight(CHRISTMAS_CONFIG.milestones[0]);
  const totalSec = Math.floor(Math.max(0, now - start) / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  // Cover live ticker
  const coverLive = document.getElementById("coverLiveText");
  if (coverLive) {
    coverLive.textContent = `喜欢 ${CHRISTMAS_CONFIG.herName} 的第 ${days} 天 · ${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;
  }

  // Timeline elapsed clock
  document.getElementById("elDays").textContent = String(days);
  document.getElementById("elHours").textContent = pad2(hours);
  document.getElementById("elMinutes").textContent = pad2(minutes);
  document.getElementById("elSeconds").textContent = pad2(seconds);

  // Ticket elapsed days
  const ticketDays = document.getElementById("ticketDays");
  if (ticketDays) ticketDays.textContent = `${days} DAYS`;

  // Milestones day counts
  CHRISTMAS_CONFIG.milestones.forEach((m, idx) => {
    const el = document.getElementById(`tlCount${idx}`);
    if (!el) return;
    const d = Math.floor((now - parseLocalMidnight(m)) / 86400000);
    el.textContent = d >= 0 ? `第 ${d} 天` : `还有 ${Math.abs(d)} 天`;
  });

  // Christmas midnight auto-transform
  const year = now.getFullYear();
  const xmasStart = new Date(year, 11, 25, 0, 0, 0, 0);
  const xmasEnd = new Date(year, 11, 26, 0, 0, 0, 0);
  const isChristmasDay = now >= xmasStart && now < xmasEnd;
  const xmasLine = document.getElementById("xmasLiveLine");
  const coverEyebrow = document.getElementById("coverEyebrow");
  const headerOccasion = document.getElementById("headerOccasion");

  if (isChristmasDay) {
    if (xmasLine) xmasLine.textContent = `圣诞快乐 ${CHRISTMAS_CONFIG.herName} · 这是我们正在度过的圣诞节`;
    if (coverEyebrow) coverEyebrow.textContent = `NO. ${year} · CHRISTMAS DAY`;
    if (headerOccasion) headerOccasion.textContent = `MERRY · ${year}`;
    if (!christmasCelebrated) {
      christmasCelebrated = true;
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
      xmasLine.textContent = `距 ${target.getFullYear()} 圣诞节还有 ${cd} 天 ${pad2(ch)}:${pad2(cm)}:${pad2(cs)}`;
    }
  }
}
updateLiveClocks();
setInterval(updateLiveClocks, 1000);

// ===== Scene Navigation + Vertical Swipe Gestures =====
const scenes = Array.from(document.querySelectorAll(".scene"));
const railDots = Array.from(document.querySelectorAll(".rail-dot"));
let currentScene = 0;

function goToScene(index) {
  if (index < 0 || index >= scenes.length || index === currentScene) return;
  currentScene = index;
  scenes.forEach((s, i) => s.classList.toggle("active", i === index));
  railDots.forEach((d, i) => d.classList.toggle("active", i === index));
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
  if (dx > 60 || Math.abs(dy) < 62) return;
  if (currentScene === 0) return; // Keep opening ritual intentional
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
    [0, 0.8]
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
    g2.gain.value = 0.22;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.085, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec * 1.45);

    osc.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + durSec * 1.5);
    osc2.stop(now + durSec * 1.5);
  }

  function tick() {
    if (!isPlaying) return;
    const [freq, beats] = melody[step % melody.length];
    const durSec = beats * 0.5;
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
    masterGain.gain.linearRampToValueAtTime(1.0, ctx.currentTime + 1.2);
    tick();
  }

  function stop() {
    if (!isPlaying) return;
    isPlaying = false;
    clearTimeout(timer);
    btn.classList.remove("playing");
    label.textContent = "OFF";
  }

  btn.addEventListener("click", () => (isPlaying ? stop() : start()));
  return { start, stop };
})();

// ===== Scene 0: Hold-to-Light Opening Star Ritual =====
const holdBtn = document.getElementById("holdBtn");
const ringFill = document.getElementById("ringFill");
const holdCaption = document.getElementById("holdCaption");
const CIRC = 314.16;
let holdVal = 0;
let holdTimer = null;

function completeOpening() {
  clearInterval(holdTimer);
  holdBtn.classList.remove("holding");
  musicBox.start();
  navigator.vibrate?.([25, 35, 50]);
  launchFireworkBurst(2);
  holdCaption.textContent = "顶星已点亮";
  setTimeout(() => goToScene(1), 280);
}

function startHold(e) {
  e.preventDefault();
  if (holdVal >= 100) return;
  holdBtn.classList.add("holding");
  clearInterval(holdTimer);
  holdTimer = setInterval(() => {
    holdVal = Math.min(100, holdVal + 4);
    ringFill.style.strokeDashoffset = String(CIRC * (1 - holdVal / 100));
    holdCaption.textContent = `正在汇聚星光 · ${holdVal}%`;
    if (holdVal >= 100) completeOpening();
  }, 26);
}

function stopHold() {
  clearInterval(holdTimer);
  holdBtn.classList.remove("holding");
  if (holdVal < 100) {
    holdVal = 0;
    ringFill.style.strokeDashoffset = String(CIRC);
    holdCaption.textContent = "长按点亮圣诞顶星 · 开启音乐与冬夜";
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

// ===== Fullscreen Canvas: Stars, Shooting Stars, 3-Layer Depth Snow, Golden Fireworks =====
const skyCanvas = document.getElementById("skyCanvas");
const skyCtx = skyCanvas.getContext("2d");
let W = 0;
let H = 0;
const stars = [];
const snowLayers = [];
const particles = [];
const shootingStars = [];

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

for (let i = 0; i < 110; i++) {
  stars.push({
    x: Math.random(),
    y: Math.random() * 0.85,
    r: Math.random() * 1.4 + 0.35,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.018 + 0.006
  });
}

// 3-layer depth snowfall: far (small/slow), mid, near (large/soft)
const layerConfigs = [
  { count: 38, rMin: 0.7, rMax: 1.4, vyMin: 0.25, vyMax: 0.55, aMin: 0.18, aMax: 0.35 },
  { count: 28, rMin: 1.4, rMax: 2.3, vyMin: 0.55, vyMax: 0.95, aMin: 0.34, aMax: 0.56 },
  { count: 14, rMin: 2.6, rMax: 4.0, vyMin: 0.95, vyMax: 1.45, aMin: 0.22, aMax: 0.42 }
];
layerConfigs.forEach((cfg, layerIdx) => {
  for (let i = 0; i < cfg.count; i++) {
    snowLayers.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: cfg.rMin + Math.random() * (cfg.rMax - cfg.rMin),
      vy: cfg.vyMin + Math.random() * (cfg.vyMax - cfg.vyMin),
      vx: (Math.random() - 0.5) * 0.35,
      alpha: cfg.aMin + Math.random() * (cfg.aMax - cfg.aMin),
      sway: Math.random() * Math.PI * 2,
      layer: layerIdx
    });
  }
});

function spawnFirework(x, y, colors) {
  const count = 46;
  const palette = colors || ["#f7e4b6", "#e8c888", "#e0465c", "#c8a056", "#a8e6cf"];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.24;
    const speed = Math.random() * 3.2 + 0.9;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: Math.random() * 0.013 + 0.01,
      color: palette[Math.floor(Math.random() * palette.length)],
      size: Math.random() * 2.1 + 1.0
    });
  }
}

function launchFireworkBurst(times = 2) {
  for (let i = 0; i < times; i++) {
    setTimeout(() => {
      spawnFirework(W * (0.2 + Math.random() * 0.6), H * (0.16 + Math.random() * 0.32));
    }, i * 320);
  }
}

function maybeSpawnShootingStar() {
  if (Math.random() < 0.004 && shootingStars.length < 1) {
    shootingStars.push({
      x: Math.random() * W * 0.7,
      y: Math.random() * H * 0.28,
      vx: 6 + Math.random() * 3,
      vy: 2.2 + Math.random() * 1.4,
      life: 1
    });
  }
}

function drawSky() {
  skyCtx.clearRect(0, 0, W, H);

  // Warm ambient pine-gold halo
  const g = skyCtx.createRadialGradient(W * 0.5, H * 0.06, 20, W * 0.5, H * 0.16, W * 0.78);
  g.addColorStop(0, "rgba(232, 200, 136, 0.12)");
  g.addColorStop(0.45, "rgba(47, 122, 96, 0.10)");
  g.addColorStop(1, "rgba(5, 15, 13, 0)");
  skyCtx.fillStyle = g;
  skyCtx.fillRect(0, 0, W, H);

  // Twinkling stars
  for (const s of stars) {
    s.phase += s.speed;
    const a = 0.22 + 0.62 * (0.5 + 0.5 * Math.sin(s.phase));
    skyCtx.beginPath();
    skyCtx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
    skyCtx.fillStyle = `rgba(247, 232, 198, ${a})`;
    skyCtx.fill();
  }

  // Occasional shooting star
  maybeSpawnShootingStar();
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const ss = shootingStars[i];
    ss.x += ss.vx;
    ss.y += ss.vy;
    ss.life -= 0.018;
    if (ss.life <= 0) {
      shootingStars.splice(i, 1);
      continue;
    }
    const grad = skyCtx.createLinearGradient(ss.x, ss.y, ss.x - ss.vx * 12, ss.y - ss.vy * 12);
    grad.addColorStop(0, `rgba(247, 228, 182, ${ss.life})`);
    grad.addColorStop(1, "rgba(247, 228, 182, 0)");
    skyCtx.strokeStyle = grad;
    skyCtx.lineWidth = 1.6;
    skyCtx.beginPath();
    skyCtx.moveTo(ss.x, ss.y);
    skyCtx.lineTo(ss.x - ss.vx * 12, ss.y - ss.vy * 12);
    skyCtx.stroke();
  }

  // 3-layer depth snowfall
  for (const f of snowLayers) {
    f.sway += 0.011 + f.layer * 0.004;
    f.y += f.vy;
    f.x += f.vx + Math.sin(f.sway) * (0.2 + f.layer * 0.16);
    if (f.y > H + 12) { f.y = -12; f.x = Math.random() * W; }
    if (f.x > W + 12) f.x = -12;
    if (f.x < -12) f.x = W + 12;
    skyCtx.beginPath();
    skyCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    skyCtx.fillStyle = `rgba(255, 250, 240, ${f.alpha})`;
    skyCtx.fill();
  }

  // Fireworks / Golden Embers
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.036;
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

// ===== Scene 1: 3D Rotating Champagne-Gold & Pine Particle Tree =====
const treeCanvas = document.getElementById("treeCanvas");
const treeCtx = treeCanvas.getContext("2d");
const TW = treeCanvas.width;
const TH = treeCanvas.height;
const treeDots = [];
const garland = [];
let treeTime = 0;

for (let i = 0; i < 270; i++) {
  const t = i / 270;
  const y = 52 + t * 276;
  const maxR = 8 + t * 112;
  const angle = t * Math.PI * 16 + Math.random() * 0.6;
  const radius = maxR * (0.25 + Math.random() * 0.75);
  const isLight = Math.random() < 0.24;
  treeDots.push({
    angle, radius, y,
    size: isLight ? Math.random() * 2.2 + 2.0 : Math.random() * 1.7 + 1.0,
    color: isLight
      ? ["#f7e4b6", "#e8c888", "#e0465c", "#f3cfa0"][Math.floor(Math.random() * 4)]
      : ["#1f5e4a", "#2f7a60", "#459b7c", "#64b493"][Math.floor(Math.random() * 4)],
    phase: Math.random() * Math.PI * 2,
    isLight
  });
}

for (let i = 0; i < 96; i++) {
  const t = i / 96;
  garland.push({ angle: t * Math.PI * 10, radius: 6 + t * 115, y: 56 + t * 268 });
}

function drawStar(ctx, cx, cy, spikes, outerR, innerR) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
}

function drawTree() {
  treeTime += 0.011;
  treeCtx.clearRect(0, 0, TW, TH);
  const cx = TW / 2;

  treeCtx.fillStyle = "#4d3528";
  treeCtx.fillRect(cx - 10, 326, 20, 34);

  const glow = treeCtx.createRadialGradient(cx, 336, 10, cx, 336, 118);
  glow.addColorStop(0, "rgba(232, 200, 136, 0.32)");
  glow.addColorStop(1, "rgba(232, 200, 136, 0)");
  treeCtx.fillStyle = glow;
  treeCtx.beginPath();
  treeCtx.ellipse(cx, 336, 118, 26, 0, 0, Math.PI * 2);
  treeCtx.fill();

  const projected = treeDots.map((d) => {
    const a = d.angle + treeTime;
    return { x: cx + Math.cos(a) * d.radius, y: d.y + Math.sin(a) * 6, z: Math.sin(a), d };
  });
  projected.sort((a, b) => a.z - b.z);

  for (const p of projected) {
    const twinkle = p.d.isLight ? 0.55 + 0.45 * Math.sin(treeTime * 6 + p.d.phase) : 0.85;
    treeCtx.globalAlpha = (0.5 + 0.5 * (p.z + 1) / 2) * twinkle;
    treeCtx.beginPath();
    treeCtx.arc(p.x, p.y, p.d.size, 0, Math.PI * 2);
    treeCtx.fillStyle = p.d.color;
    if (p.d.isLight) { treeCtx.shadowBlur = 13; treeCtx.shadowColor = p.d.color; }
    else { treeCtx.shadowBlur = 0; }
    treeCtx.fill();
  }
  treeCtx.shadowBlur = 0;
  treeCtx.globalAlpha = 1;

  treeCtx.beginPath();
  garland.forEach((o, i) => {
    const a = o.angle + treeTime * 1.05;
    const x = cx + Math.cos(a) * o.radius;
    const y = o.y + Math.sin(a) * 5;
    if (i === 0) treeCtx.moveTo(x, y);
    else treeCtx.lineTo(x, y);
  });
  treeCtx.strokeStyle = "rgba(232, 200, 136, 0.34)";
  treeCtx.lineWidth = 1.4;
  treeCtx.stroke();

  const pulse = 1 + 0.1 * Math.sin(treeTime * 4.5);
  treeCtx.save();
  treeCtx.translate(cx, 38);
  treeCtx.scale(pulse, pulse);
  treeCtx.fillStyle = "#f7e4b6";
  treeCtx.shadowBlur = 24;
  treeCtx.shadowColor = "#e8c888";
  drawStar(treeCtx, 0, 0, 5, 16, 7);
  treeCtx.fill();
  treeCtx.restore();

  requestAnimationFrame(drawTree);
}
drawTree();

let tapCount = 0;
let wishTimer = null;
const floatingWish = document.getElementById("floatingWish");
const tapCountEl = document.getElementById("tapCount");

treeCanvas.addEventListener("click", (e) => {
  spawnFirework(e.clientX, e.clientY, ["#f7e4b6", "#e8c888", "#e0465c"]);
  navigator.vibrate?.(15);
  const msg = CHRISTMAS_CONFIG.treeWishes[tapCount % CHRISTMAS_CONFIG.treeWishes.length];
  tapCount++;
  tapCountEl.textContent = Math.min(tapCount, 3);
  if (tapCount >= 3) {
    document.getElementById("treeTapHint").textContent = "三句祝愿已点亮，去看看我们的时间线吧";
  }
  floatingWish.textContent = msg;
  floatingWish.classList.add("show");
  clearTimeout(wishTimer);
  wishTimer = setTimeout(() => floatingWish.classList.remove("show"), 2600);
});

// ===== Scene 3: Wax Seal Envelope =====
const envelope = document.getElementById("envelope");
const letterBody = document.getElementById("letterBody");
const envelopeTip = document.getElementById("envelopeTip");
let letterOpened = false;

function typeLetter(text) {
  letterBody.textContent = "";
  let i = 0;
  function next() {
    if (i < text.length) {
      letterBody.textContent += text[i];
      i++;
      setTimeout(next, text[i - 1] === "\n" ? 210 : 46);
    }
  }
  next();
}

function toggleEnvelope() {
  musicBox.start();
  navigator.vibrate?.(20);
  if (!letterOpened) {
    envelope.classList.add("open");
    letterOpened = true;
    envelopeTip.textContent = "信笺已展开，慢慢读";
    typeLetter(CHRISTMAS_CONFIG.letterLines.join("\n"));
    launchFireworkBurst(1);
  } else {
    envelope.classList.remove("open");
    letterOpened = false;
    envelopeTip.textContent = "轻点绯红火漆印，再拆开一次";
  }
}
envelope.addEventListener("click", toggleEnvelope);
envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") toggleEnvelope();
});

// ===== Scene 4: Fine-Line SVG Flip Cards =====
document.querySelectorAll(".flip-card").forEach((card) => {
  const flip = () => {
    card.classList.toggle("flipped");
    navigator.vibrate?.(15);
    const r = card.getBoundingClientRect();
    spawnFirework(r.left + r.width / 2, r.top + r.height / 2, ["#f7e4b6", "#e8c888", "#e0465c"]);
  };
  card.addEventListener("click", flip);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") flip();
  });
});

// ===== Scene 5: Wish & Exportable Keepsake Ticket Poster =====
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

// Render crisp high-DPI keepsake poster to PNG for saving
saveTicketBtn.addEventListener("click", () => {
  const c = document.createElement("canvas");
  c.width = 960;
  c.height = 600;
  const ctx = c.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, 960, 600);
  bg.addColorStop(0, "#102b25");
  bg.addColorStop(0.65, "#091a16");
  bg.addColorStop(1, "#16141a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 960, 600);

  // Outer gold border
  ctx.strokeStyle = "rgba(232, 200, 136, 0.55)";
  ctx.lineWidth = 3;
  ctx.strokeRect(32, 32, 896, 536);

  ctx.fillStyle = "#e8c888";
  ctx.font = "600 20px sans-serif";
  ctx.fillText("CHRISTMAS EVE · ADMIT TWO", 76, 108);

  ctx.fillStyle = "#f6f1e7";
  ctx.font = "400 76px Georgia, serif";
  ctx.fillText("Y & U", 76, 198);

  // Stamp box
  ctx.strokeStyle = "rgba(232, 200, 136, 0.5)";
  ctx.lineWidth = 2;
  ctx.strokeRect(700, 82, 184, 78);
  ctx.fillStyle = "#e8c888";
  ctx.font = "500 16px sans-serif";
  ctx.fillText("TICKET NO.", 724, 114);
  ctx.fillStyle = "#f6f1e7";
  ctx.font = "700 22px sans-serif";
  ctx.fillText("2026 · 1224", 724, 144);

  // Perforated dashed line
  ctx.setLineDash([10, 10]);
  ctx.strokeStyle = "rgba(232, 200, 136, 0.4)";
  ctx.beginPath();
  ctx.moveTo(32, 250);
  ctx.lineTo(928, 250);
  ctx.stroke();
  ctx.setLineDash([]);

  // Wish text
  ctx.fillStyle = "#e8c888";
  ctx.font = "600 18px sans-serif";
  ctx.fillText("WISH SEALED TONIGHT", 76, 314);

  ctx.fillStyle = "#f7e4b6";
  ctx.font = "400 32px Georgia, serif";
  const wish = ticketWishText.textContent || "愿我们平安喜乐，岁岁年年都相逢。";
  wrapText(ctx, wish, 76, 368, 800, 48);

  // Bottom metadata
  ctx.strokeStyle = "rgba(232, 200, 136, 0.25)";
  ctx.beginPath();
  ctx.moveTo(76, 466);
  ctx.lineTo(884, 466);
  ctx.stroke();

  const daysText = document.getElementById("ticketDays").textContent;
  ctx.fillStyle = "rgba(246, 241, 231, 0.6)";
  ctx.font = "500 15px sans-serif";
  ctx.fillText("SINCE", 76, 502);
  ctx.fillText("ELAPSED", 380, 502);
  ctx.fillText("ISSUED BY", 690, 502);

  ctx.fillStyle = "#f6f1e7";
  ctx.font = "600 22px sans-serif";
  ctx.fillText("2025.11.13", 76, 534);
  ctx.fillText(daysText, 380, 534);
  ctx.fillText("YG → UU", 690, 534);

  const link = document.createElement("a");
  link.download = "Y-and-U-Christmas-2026.png";
  link.href = c.toDataURL("image/png");
  link.click();

  const hint = document.getElementById("saveHint");
  hint.textContent = "纪念票根已生成下载（微信内也可直接截图保存）";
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
