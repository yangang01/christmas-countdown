/**
 * 🎄 个性化配置区 — 只需修改这里，就能换成你们的专属圣诞礼物！
 */
const CHRISTMAS_CONFIG = {
  herName: "UU",
  myName: "YG",
  dateLabel: "2026年12月24日 · 平安夜",
  letterLines: [
    "平安夜的风有点凉，",
    "但一想到你，这个冬天好像就变得柔软又暖和。",
    "",
    "今年从「一封会呼吸的情书」走到现在，",
    "谢谢你把那么多笑容、偏爱和温柔，都带进我的生活里。",
    "",
    "圣诞快乐呀，UU。",
    "愿你永远被爱包围，自由、开心、健康，",
    "往后的每一个平安夜、跨年和普通日子，",
    "我都想和你一起，慢慢过。"
  ],
  treeWishes: [
    "✨ UU，愿你今晚做个甜甜的梦",
    "🎄 你的笑容比圣诞树的星星还亮",
    "🍎 平安夜要平平安安、快快乐乐",
    "❄️ 雪花落在肩上，YG 想牵起你的手",
    "🎁 今年最棒的礼物，就是 Y 遇见了 U"
  ],
  // 源自 yu-h5 的专属时间节点（按本地时间实时往前推进，永不停下）
  milestones: [
    "2025-11-13", // 第一次偏向你
    "2026-05-01", // 听见你的回音
    "2026-05-23"  // 不再把喜欢藏起来
  ]
};

// ===== Live Ticking Y & U Timeline & Christmas Clock =====
const pad2 = (n) => String(Math.floor(Math.max(0, n))).padStart(2, "0");

function parseLocalMidnight(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d, 0, 0, 0, 0);
}

function updateLiveClocks() {
  const now = new Date();
  const start = parseLocalMidnight(CHRISTMAS_CONFIG.milestones[0]);
  const elapsedMs = Math.max(0, now - start);
  const totalSec = Math.floor(elapsedMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  // Cover live pill
  const coverLive = document.getElementById("coverLiveText");
  if (coverLive) {
    coverLive.textContent = `喜欢 ${CHRISTMAS_CONFIG.herName} 的第 ${days} 天 · ${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;
  }

  // Timeline elapsed clock
  const elDays = document.getElementById("elDays");
  const elHours = document.getElementById("elHours");
  const elMinutes = document.getElementById("elMinutes");
  const elSeconds = document.getElementById("elSeconds");
  if (elDays) elDays.textContent = String(days);
  if (elHours) elHours.textContent = pad2(hours);
  if (elMinutes) elMinutes.textContent = pad2(minutes);
  if (elSeconds) elSeconds.textContent = pad2(seconds);

  // Each milestone day count (never stops counting forward)
  CHRISTMAS_CONFIG.milestones.forEach((m, idx) => {
    const el = document.getElementById(`tlCount${idx}`);
    if (!el) return;
    const d = Math.floor((now - parseLocalMidnight(m)) / 86400000);
    el.textContent = d >= 0 ? `第 ${d} 天` : `还有 ${Math.abs(d)} 天`;
  });

  // Live Christmas status line
  const xmasLine = document.getElementById("xmasLiveLine");
  if (xmasLine) {
    const year = now.getFullYear();
    const xmasThisYear = new Date(year, 11, 25, 0, 0, 0, 0);
    const xmasEndThisYear = new Date(year, 11, 26, 0, 0, 0, 0);
    if (now >= xmasThisYear && now < xmasEndThisYear) {
      xmasLine.textContent = `🎅 圣诞快乐 ${CHRISTMAS_CONFIG.herName}！这是 Y & U 正在度过的圣诞节`;
    } else {
      const target = now < xmasThisYear ? xmasThisYear : new Date(year + 1, 11, 25, 0, 0, 0, 0);
      const diffSec = Math.floor((target - now) / 1000);
      const cd = Math.floor(diffSec / 86400);
      const ch = Math.floor((diffSec % 86400) / 3600);
      const cm = Math.floor((diffSec % 3600) / 60);
      const cs = diffSec % 60;
      xmasLine.textContent = `🔔 距 ${target.getFullYear()} 圣诞节还有 ${cd} 天 ${pad2(ch)}:${pad2(cm)}:${pad2(cs)}`;
    }
  }
}

updateLiveClocks();
setInterval(updateLiveClocks, 1000);

// ===== Apply Personalized Config =====
document.getElementById("coverTo").textContent = `致 ${CHRISTMAS_CONFIG.herName}`;
document.getElementById("letterTo").textContent = `${CHRISTMAS_CONFIG.herName}：`;
document.getElementById("letterFrom").textContent = CHRISTMAS_CONFIG.myName;
document.getElementById("letterDate").textContent = CHRISTMAS_CONFIG.dateLabel;

// ===== Scene Navigation =====
const scenes = Array.from(document.querySelectorAll(".scene"));
const dots = Array.from(document.querySelectorAll(".dot"));
let currentScene = 0;

function goToScene(index) {
  if (index < 0 || index >= scenes.length) return;
  currentScene = index;
  scenes.forEach((s, i) => s.classList.toggle("active", i === index));
  dots.forEach((d, i) => d.classList.toggle("active", i === index));

  if (index === 5) {
    launchFireworkBurst(2);
  }
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    goToScene(Number(dot.dataset.step));
  });
});

document.querySelectorAll(".next-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    goToScene(Number(btn.dataset.next));
  });
});

document.getElementById("startBtn").addEventListener("click", () => {
  musicBox.start();
  launchFireworkBurst(1);
  goToScene(1);
});

document.getElementById("replayBtn").addEventListener("click", () => {
  goToScene(0);
});

// ===== Web Audio Music Box (Zero external MP3 required) =====
const musicBox = (() => {
  let ctx = null;
  let timer = null;
  let isPlaying = false;
  let step = 0;
  const btn = document.getElementById("musicBtn");

  // Gentle "We Wish You a Merry Christmas" music box notes [freq, durationBeats]
  const melody = [
    [293.66, 1], [392.00, 1], [392.00, 0.5], [440.00, 0.5], [392.00, 0.5], [369.99, 0.5],
    [329.63, 1], [329.63, 1], [329.63, 1], [440.00, 1], [440.00, 0.5], [493.88, 0.5],
    [440.00, 0.5], [392.00, 0.5], [369.99, 1], [293.66, 1], [293.66, 1],
    [493.88, 1], [493.88, 0.5], [523.25, 0.5], [493.88, 0.5], [440.00, 0.5],
    [392.00, 1], [329.63, 1], [293.66, 0.5], [293.66, 0.5],
    [329.63, 1], [440.00, 1], [369.99, 1], [392.00, 2],
    [0, 0.6]
  ];

  function playNote(freq, durSec) {
    if (!ctx || freq === 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec * 1.35);

    const g2 = ctx.createGain();
    g2.gain.value = 0.25;

    osc.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + durSec * 1.4);
    osc2.stop(now + durSec * 1.4);
  }

  function tick() {
    if (!isPlaying) return;
    const [freq, beats] = melody[step % melody.length];
    const durSec = beats * 0.48;
    playNote(freq, durSec);
    step++;
    timer = setTimeout(tick, durSec * 1000);
  }

  function start() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") ctx.resume();
    if (isPlaying) return;
    isPlaying = true;
    btn.classList.add("playing");
    tick();
  }

  function stop() {
    isPlaying = false;
    clearTimeout(timer);
    btn.classList.remove("playing");
  }

  btn.addEventListener("click", () => {
    if (isPlaying) stop();
    else start();
  });

  return { start, stop };
})();

// ===== Fullscreen Sky Canvas: Stars, Snow, Fireworks =====
const skyCanvas = document.getElementById("skyCanvas");
const skyCtx = skyCanvas.getContext("2d");
let W = 0;
let H = 0;
const stars = [];
const snowflakes = [];
const particles = [];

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

for (let i = 0; i < 95; i++) {
  stars.push({
    x: Math.random(),
    y: Math.random() * 0.78,
    r: Math.random() * 1.5 + 0.4,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.02 + 0.008
  });
}

for (let i = 0; i < 65; i++) {
  snowflakes.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 2.4 + 0.9,
    vy: Math.random() * 0.9 + 0.4,
    vx: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.55 + 0.3,
    sway: Math.random() * Math.PI * 2
  });
}

function spawnFirework(x, y, colors) {
  const count = 42;
  const palette = colors || ["#ffd166", "#ff9f68", "#ff6b81", "#ffe8a3", "#a8e6cf"];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
    const speed = Math.random() * 3.4 + 1.2;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: Math.random() * 0.014 + 0.011,
      color: palette[Math.floor(Math.random() * palette.length)],
      size: Math.random() * 2.2 + 1.2
    });
  }
}

function launchFireworkBurst(times = 2) {
  for (let i = 0; i < times; i++) {
    setTimeout(() => {
      spawnFirework(
        W * (0.2 + Math.random() * 0.6),
        H * (0.16 + Math.random() * 0.34)
      );
    }, i * 320);
  }
}

function drawSky() {
  skyCtx.clearRect(0, 0, W, H);

  // Subtle aurora shimmer
  const grad = skyCtx.createRadialGradient(W * 0.5, H * 0.12, 20, W * 0.5, H * 0.18, W * 0.72);
  grad.addColorStop(0, "rgba(72, 169, 166, 0.16)");
  grad.addColorStop(0.5, "rgba(255, 196, 112, 0.06)");
  grad.addColorStop(1, "rgba(7, 13, 31, 0)");
  skyCtx.fillStyle = grad;
  skyCtx.fillRect(0, 0, W, H);

  // Stars
  for (const s of stars) {
    s.phase += s.speed;
    const a = 0.28 + 0.62 * (0.5 + 0.5 * Math.sin(s.phase));
    skyCtx.beginPath();
    skyCtx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
    skyCtx.fillStyle = `rgba(255, 244, 214, ${a})`;
    skyCtx.fill();
  }

  // Snowfall
  for (const f of snowflakes) {
    f.sway += 0.014;
    f.y += f.vy;
    f.x += f.vx + Math.sin(f.sway) * 0.35;
    if (f.y > H + 10) {
      f.y = -10;
      f.x = Math.random() * W;
    }
    if (f.x > W + 10) f.x = -10;
    if (f.x < -10) f.x = W + 10;
    skyCtx.beginPath();
    skyCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    skyCtx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
    skyCtx.fill();
  }

  // Fireworks / Sparkles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.04;
    p.vx *= 0.985;
    p.life -= p.decay;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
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

// ===== Scene 1: Interactive Particle Christmas Tree =====
const treeCanvas = document.getElementById("treeCanvas");
const treeCtx = treeCanvas.getContext("2d");
const TW = treeCanvas.width;
const TH = treeCanvas.height;
const treeDots = [];
const ornaments = [];
let treeTime = 0;

// Generate spiral glowing Christmas tree points
for (let i = 0; i < 240; i++) {
  const t = i / 240; // 0 top -> 1 bottom
  const y = 52 + t * 276;
  const maxR = 8 + t * 112;
  const angle = t * Math.PI * 16 + Math.random() * 0.6;
  const radius = maxR * (0.28 + Math.random() * 0.72);
  const isLight = Math.random() < 0.22;
  treeDots.push({
    angle,
    radius,
    y,
    size: isLight ? Math.random() * 2.4 + 2.2 : Math.random() * 1.8 + 1.1,
    color: isLight
      ? ["#ffd166", "#ff6b81", "#ffe8a3", "#ff9f68"][Math.floor(Math.random() * 4)]
      : ["#2d6a4f", "#40916c", "#52b788", "#74c69d"][Math.floor(Math.random() * 4)],
    phase: Math.random() * Math.PI * 2,
    isLight
  });
}

// Golden garland ribbon
for (let i = 0; i < 90; i++) {
  const t = i / 90;
  ornaments.push({
    angle: t * Math.PI * 10,
    radius: 6 + t * 114,
    y: 56 + t * 268
  });
}

function drawTree() {
  treeTime += 0.012;
  treeCtx.clearRect(0, 0, TW, TH);

  const cx = TW / 2;

  // Trunk
  treeCtx.fillStyle = "#5c3d2e";
  treeCtx.fillRect(cx - 12, 326, 24, 34);

  // Soft floor glow
  const glow = treeCtx.createRadialGradient(cx, 336, 10, cx, 336, 110);
  glow.addColorStop(0, "rgba(255, 209, 102, 0.35)");
  glow.addColorStop(1, "rgba(255, 209, 102, 0)");
  treeCtx.fillStyle = glow;
  treeCtx.beginPath();
  treeCtx.ellipse(cx, 336, 115, 26, 0, 0, Math.PI * 2);
  treeCtx.fill();

  // Sort dots by depth (z) for 3D rotating look
  const projected = treeDots.map((d) => {
    const a = d.angle + treeTime;
    return {
      x: cx + Math.cos(a) * d.radius,
      y: d.y + Math.sin(a) * 6,
      z: Math.sin(a),
      d
    };
  });
  projected.sort((a, b) => a.z - b.z);

  for (const p of projected) {
    const twinkle = p.d.isLight ? 0.6 + 0.4 * Math.sin(treeTime * 6 + p.d.phase) : 0.85;
    treeCtx.globalAlpha = (0.55 + 0.45 * (p.z + 1) / 2) * twinkle;
    treeCtx.beginPath();
    treeCtx.arc(p.x, p.y, p.d.size * (p.d.isLight ? 1.05 : 1), 0, Math.PI * 2);
    treeCtx.fillStyle = p.d.color;
    if (p.d.isLight) {
      treeCtx.shadowBlur = 12;
      treeCtx.shadowColor = p.d.color;
    } else {
      treeCtx.shadowBlur = 0;
    }
    treeCtx.fill();
  }
  treeCtx.shadowBlur = 0;
  treeCtx.globalAlpha = 1;

  // Golden spiral ribbon
  treeCtx.beginPath();
  ornaments.forEach((o, i) => {
    const a = o.angle + treeTime * 1.05;
    const x = cx + Math.cos(a) * o.radius;
    const y = o.y + Math.sin(a) * 5;
    if (i === 0) treeCtx.moveTo(x, y);
    else treeCtx.lineTo(x, y);
  });
  treeCtx.strokeStyle = "rgba(255, 224, 130, 0.35)";
  treeCtx.lineWidth = 1.6;
  treeCtx.stroke();

  // Top star
  const starPulse = 1 + 0.12 * Math.sin(treeTime * 5);
  treeCtx.save();
  treeCtx.translate(cx, 38);
  treeCtx.scale(starPulse, starPulse);
  treeCtx.fillStyle = "#ffd166";
  treeCtx.shadowBlur = 22;
  treeCtx.shadowColor = "#ffd166";
  drawStar(treeCtx, 0, 0, 5, 16, 7);
  treeCtx.fill();
  treeCtx.restore();

  requestAnimationFrame(drawTree);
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
drawTree();

// Tree Tap Interaction
let tapCount = 0;
let wishTimer = null;
const floatingWish = document.getElementById("floatingWish");
const tapCountEl = document.getElementById("tapCount");

treeCanvas.addEventListener("click", (e) => {
  const rect = treeCanvas.getBoundingClientRect();
  spawnFirework(e.clientX, e.clientY, ["#ffd166", "#ffe8a3", "#ff9f68", "#fff"]);

  const msg = CHRISTMAS_CONFIG.treeWishes[tapCount % CHRISTMAS_CONFIG.treeWishes.length];
  tapCount++;
  tapCountEl.textContent = Math.min(tapCount, 3);
  if (tapCount >= 3) {
    document.getElementById("treeTapHint").textContent = "祝福已收集满啦，去拆开树下的信吧 💌";
  }

  floatingWish.textContent = msg;
  floatingWish.classList.add("show");
  clearTimeout(wishTimer);
  wishTimer = setTimeout(() => floatingWish.classList.remove("show"), 2600);
});

// ===== Scene 2: Envelope & Typewriter Letter =====
const envelope = document.getElementById("envelope");
const letterBody = document.getElementById("letterBody");
const envelopeTip = document.getElementById("envelopeTip");
let letterOpened = false;

function typeLetter(text) {
  letterBody.textContent = "";
  let i = 0;
  function nextChar() {
    if (i < text.length) {
      letterBody.textContent += text[i];
      i++;
      setTimeout(nextChar, text[i - 1] === "\n" ? 220 : 48);
    }
  }
  nextChar();
}

function toggleEnvelope() {
  musicBox.start();
  if (!letterOpened) {
    envelope.classList.add("open");
    letterOpened = true;
    envelopeTip.textContent = "信已经拆开啦，慢慢看 ✨";
    typeLetter(CHRISTMAS_CONFIG.letterLines.join("\n"));
    launchFireworkBurst(1);
  } else {
    envelope.classList.remove("open");
    letterOpened = false;
    envelopeTip.textContent = "轻点红色火漆印，再拆开一次";
  }
}

envelope.addEventListener("click", toggleEnvelope);
envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") toggleEnvelope();
});

// ===== Scene 3: Flip Cards =====
document.querySelectorAll(".flip-card").forEach((card) => {
  const flip = (e) => {
    card.classList.toggle("flipped");
    const rect = card.getBoundingClientRect();
    spawnFirework(rect.left + rect.width / 2, rect.top + rect.height / 2, ["#ffd166", "#ff6b81", "#ffe8a3"]);
  };
  card.addEventListener("click", flip);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") flip(e);
  });
});

// ===== Scene 4: Wish Jar & Fireworks =====
const wishInput = document.getElementById("wishInput");
const sendWishBtn = document.getElementById("sendWishBtn");
const savedWishBox = document.getElementById("savedWishBox");
const savedWishText = document.getElementById("savedWishText");
const fireworkBtn = document.getElementById("fireworkBtn");

const WISH_KEY = "christmas_2026_wish";
const previousWish = localStorage.getItem(WISH_KEY);
if (previousWish) {
  savedWishText.textContent = previousWish;
  savedWishBox.classList.remove("hidden");
}

sendWishBtn.addEventListener("click", () => {
  const val = wishInput.value.trim();
  if (!val) {
    wishInput.focus();
    return;
  }
  localStorage.setItem(WISH_KEY, val);
  savedWishText.textContent = val;
  savedWishBox.classList.remove("hidden");
  wishInput.value = "";
  launchFireworkBurst(4);
});

fireworkBtn.addEventListener("click", () => {
  launchFireworkBurst(3);
});
