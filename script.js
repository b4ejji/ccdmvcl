const CONFIG = {
  crushName: "Lê Ngọc Vân Anh",
  yourName: "tui",
  dateText: "04.09.2026",
  replyEndpoint: "",
  eyebrow: "Nói qua tin nhắn thì hơi khó",
  headline: "Tui thích bạn.",
  lead: "Nên tui làm cái này để nói cho đàng hoàng hơn một chút.",
  question: "Nếu bạn cũng thấy ổn, mình thử tìm hiểu nhau nha?",
  lines: [
    "Thật ra tui định nói mấy lần rồi, nhưng gõ xong lại xóa vì sợ tự nhiên làm bạn khó xử.",
    "Mình quen nhau qua tin nhắn, vậy mà càng nói chuyện tui càng thấy bạn cuốn theo kiểu rất khó giải thích.",
    "Tui thích cách bạn nhắn, thích mấy câu chuyện nhỏ nhỏ của bạn, và thích cảm giác chờ tin nhắn từ bạn.",
    "Nếu bạn cũng có chút cảm tình, mình thử tìm hiểu nhau nghiêm túc hơn nha. Không cần vội, cứ tự nhiên thôi."
  ],
  yesMessage: "Oke, tui vui nha.",
  waitMessage: "Không sao nha. Mình cứ từ từ."
};

const $ = (selector) => document.querySelector(selector);

const sky = $("#sky");
const ctx = sky.getContext("2d");
const openLetterButton = $("#openLetter");
const letterSection = $("#letterSection");
const letterLines = $("#letterLines");
const toast = $("#toast");
const yesButton = $("#yesButton");
const waitButton = $("#waitButton");
const replyStatus = $("#replyStatus");

let particles = [];
let reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function applyConfig() {
  $("#eyebrowText").textContent = CONFIG.eyebrow;
  $("#headline").textContent = CONFIG.headline;
  $("#leadText").textContent = CONFIG.lead;
  $("#letterDate").textContent = CONFIG.dateText;
  $("#letterTitle").textContent = `Gửi ${CONFIG.crushName},`;
  $("#signature").textContent = `- ${CONFIG.yourName}`;
  $("#questionText").textContent = CONFIG.question;
}

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  sky.width = Math.floor(window.innerWidth * pixelRatio);
  sky.height = Math.floor(window.innerHeight * pixelRatio);
  sky.style.width = `${window.innerWidth}px`;
  sky.style.height = `${window.innerHeight}px`;
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function makeParticle() {
  const colors = ["#e84d6a", "#ff7a59", "#3ab8b2", "#f1b84b", "#6652b8"];
  return {
    x: Math.random() * window.innerWidth,
    y: window.innerHeight + 30,
    size: 7 + Math.random() * 15,
    speed: 0.25 + Math.random() * 0.85,
    drift: -0.45 + Math.random() * 0.9,
    rotate: Math.random() * Math.PI,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 0.16 + Math.random() * 0.24
  };
}

function drawHeart(x, y, size, rotate, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotate);
  ctx.scale(size / 24, size / 24);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 7);
  ctx.bezierCurveTo(-12, -2, -11, -12, -3, -12);
  ctx.bezierCurveTo(2, -12, 5, -8, 6, -5);
  ctx.bezierCurveTo(7, -8, 10, -12, 15, -12);
  ctx.bezierCurveTo(23, -12, 24, -2, 12, 7);
  ctx.lineTo(0, 17);
  ctx.lineTo(-12, 7);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function animateSky() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  if (!reduceMotion && particles.length < 38 && Math.random() > 0.72) {
    particles.push(makeParticle());
  }

  particles = particles.filter((particle) => particle.y > -40);
  particles.forEach((particle) => {
    particle.y -= particle.speed;
    particle.x += particle.drift;
    particle.rotate += 0.004;
    drawHeart(particle.x, particle.y, particle.size, particle.rotate, particle.color, particle.alpha);
  });

  requestAnimationFrame(animateSky);
}

function typeLetter() {
  letterLines.innerHTML = "";
  CONFIG.lines.forEach((line, index) => {
    const paragraph = document.createElement("p");
    letterLines.append(paragraph);
    setTimeout(() => typeLine(paragraph, line), index * 780);
  });
}

function typeLine(node, text) {
  if (reduceMotion) {
    node.textContent = text;
    return;
  }

  let index = 0;
  const timer = setInterval(() => {
    node.textContent += text[index];
    index += 1;
    if (index >= text.length) {
      clearInterval(timer);
    }
  }, 20);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 4200);
}

function setReplyStatus(message) {
  replyStatus.hidden = false;
  replyStatus.textContent = message;
}

async function sendReply(answer, label) {
  const payload = {
    answer,
    label,
    crushName: CONFIG.crushName,
    page: window.location.href,
    sentAt: new Date().toISOString()
  };

  try {
    window.localStorage.setItem("confessionReply", JSON.stringify(payload));
  } catch (error) {
    // Some mobile private browsers block localStorage.
  }

  if (!CONFIG.replyEndpoint) {
    setReplyStatus(`Trang này chưa bật gửi tự động. Bạn gửi lại tui câu này nha: "${label}"`);
    return false;
  }

  try {
    const response = await fetch(CONFIG.replyEndpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error("Reply endpoint failed");
    }

    setReplyStatus("Câu trả lời đã được gửi về cho tui rồi.");
    return true;
  } catch (error) {
    setReplyStatus("Mạng hơi lỗi nên chưa gửi được. Nhưng câu trả lời vẫn hiện ở đây rồi nha.");
    return false;
  }
}

function createBurst(originX, originY) {
  const colors = ["#e84d6a", "#ff7a59", "#3ab8b2", "#f1b84b", "#6652b8"];
  const amount = reduceMotion ? 10 : 46;

  for (let i = 0; i < amount; i += 1) {
    const piece = document.createElement("span");
    const angle = (Math.PI * 2 * i) / amount;
    const distance = 80 + Math.random() * 180;

    piece.className = "burst";
    piece.style.left = `${originX}px`;
    piece.style.top = `${originY}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--y", `${Math.sin(angle) * distance}px`);

    document.body.append(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
}

openLetterButton.addEventListener("click", () => {
  typeLetter();
  letterSection.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
});

yesButton.addEventListener("click", (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  createBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
  showToast(CONFIG.yesMessage);
  sendReply("yes", "Có, thử nha");
  yesButton.textContent = "Mình bắt đầu nha";
});

waitButton.addEventListener("click", () => {
  showToast(CONFIG.waitMessage);
  sendReply("slow", "Mình cứ từ từ nha");
  waitButton.textContent = "Ừ, cứ từ từ";
});

window.addEventListener("resize", resizeCanvas);
window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (event) => {
  reduceMotion = event.matches;
});

applyConfig();
resizeCanvas();
animateSky();
