// ===== NAVIGARE ÎNTRE MODURI =====
function hideAllModes() {
  document.querySelectorAll('.mode').forEach(m => m.classList.add('hidden'));
}

function openMode(name) {
  hideAllModes();
  document.getElementById('main-menu').classList.add('hidden');
  const el = document.getElementById(`mode-${name}`);
  if (el) el.classList.remove('hidden');

  if (name === 'quiz') initQuiz();
  if (name === 'find-heart') initFindHeart();
  if (name === 'puzzle') initPuzzle();
}

function backToMenu() {
  hideAllModes();
  document.getElementById('main-menu').classList.remove('hidden');
}

// ===== MOD CLASIC =====
let classicMessageIndex = 0;
const classicMessages = [
  "Sigur?",
  "Gândește-te mai bine!",
  "Ești sigură că nu?",
  "Hai, nu fi rea!",
  "Ultima șansă!",
  "Chiar nu? 😭",
  "Mă faci să plâng..."
];

function handleValentineNo() {
  const noButton = document.querySelector('#mode-valentine .no-button');
  const yesButton = document.querySelector('#mode-valentine .yes-button');

  noButton.textContent = valentineMessages[valentineMessageIndex];
  valentineMessageIndex = (valentineMessageIndex + 1) % valentineMessages.length;

  const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = `${currentSize * 1.2}px`;
}


function handleNoClassic() {
  const noButton = document.querySelector('#mode-classic .no-button');
  const yesButton = document.querySelector('#mode-classic .yes-button');

  noButton.textContent = classicMessages[classicMessageIndex];
  classicMessageIndex = (classicMessageIndex + 1) % classicMessages.length;

  const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = `${currentSize * 1.2}px`;
}

function handleYesClassic() {
  playLoveMusic();
  openMode('final');
}

function runAway(button) {
  const parent = button.parentElement;
  const rect = parent.getBoundingClientRect();
  const maxX = rect.width - button.offsetWidth;
  const maxY = rect.height - button.offsetHeight;
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;
  button.style.position = 'relative';
  button.style.left = `${x}px`;
  button.style.top = `${y}px`;
}

// ===== MOD INIMIOARE & EFECTE =====
const canvas = document.getElementById('hearts-canvas');
const ctx = canvas.getContext('2d');
let hearts = [];
let heartsActive = true;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function createHeart() {
  return {
    x: Math.random() * canvas.width,
    y: -10,
    size: Math.random() * 20 + 10,
    speed: Math.random() * 2 + 1,
    opacity: Math.random() * 0.5 + 0.5
  };
}

function drawHeart(h) {
  ctx.globalAlpha = h.opacity;
  ctx.fillStyle = "#ff4d88";
  ctx.beginPath();
  ctx.moveTo(h.x, h.y);
  ctx.bezierCurveTo(h.x - h.size, h.y - h.size, h.x - h.size, h.y + h.size, h.x, h.y + h.size * 1.5);
  ctx.bezierCurveTo(h.x + h.size, h.y + h.size, h.x + h.size, h.y - h.size, h.x, h.y);
  ctx.fill();
}

function updateHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (heartsActive && Math.random() < 0.15) hearts.push(createHeart());

  hearts.forEach((h, i) => {
    h.y += h.speed;
    if (h.y > canvas.height + 50) hearts.splice(i, 1);
    drawHeart(h);
  });

  requestAnimationFrame(updateHearts);
}
updateHearts();

function toggleHearts() {
  heartsActive = !heartsActive;
}

// ===== MUZICĂ =====
function playLoveMusic() {
  const audio = document.getElementById('love-audio');
  if (audio) {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }
}

// ===== MOD QUIZ =====
const quizQuestions = [
  {
    q: "Unde ne-am cunoscut prima dată?",
    a: ["La școală", "În oraș", "Online", "La un sprit"],
    c: 3
  },
  {
    q: "Care e lucrul meu preferat la tine?",
    a: ["Zâmbetul tău", "Ochii tăi", "Felul cum râzi", "Totul"],
    c: 3
  },
  {
    q: "Ce aș alege mereu cu tine?",
    a: ["O plimbare", "Un film", "O pizza", "Orice, doar să fiu cu tine"],
    c: 3
  }
];

let currentQuizIndex = 0;
let quizAnswered = false;

function initQuiz() {
  currentQuizIndex = 0;
  showQuizQuestion();
}

function showQuizQuestion() {
  const container = document.getElementById('quiz-container');
  const q = quizQuestions[currentQuizIndex];
  quizAnswered = false;

  container.innerHTML = `
    <p><strong>${q.q}</strong></p>
    ${q.a.map((ans, i) => `
      <button class="quiz-answer" onclick="answerQuiz(${i})">${ans}</button>
    `).join('')}
  `;
}

function answerQuiz(index) {
  if (quizAnswered) return;
  quizAnswered = true;

  const q = quizQuestions[currentQuizIndex];
  const buttons = document.querySelectorAll('#mode-quiz .quiz-answer');

  buttons.forEach((btn, i) => {
    if (i === q.c) {
      btn.style.background = '#28a745';
    } else if (i === index) {
      btn.style.background = '#dc3545';
    }
  });
}

function nextQuizQuestion() {
  if (currentQuizIndex < quizQuestions.length - 1) {
    currentQuizIndex++;
    showQuizQuestion();
  } else {
    const container = document.getElementById('quiz-container');
    container.innerHTML = `<p>Ai terminat quizul! Răspunsul corect era mereu: <strong>Te iubesc ❤️</strong></p>`;
  }
}

// ===== MOD GĂSEȘTE INIMA =====
let heartScore = 0;

function initFindHeart() {
  heartScore = 0;
  document.getElementById('heart-score').textContent = heartScore;
  moveHeartRandom();
}

function moveHeartRandom() {
  const area = document.getElementById('find-heart-area');
  const heart = document.getElementById('moving-heart');
  const rect = area.getBoundingClientRect();

  const maxX = rect.width - 40;
  const maxY = rect.height - 40;
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
}

function catchHeart() {
  heartScore++;
  document.getElementById('heart-score').textContent = heartScore;

  // când ajunge la 10 → arată surpriza
  if (heartScore === 10) {
    document.getElementById('heart-surprise').classList.remove('hidden');
    playLoveMusic(); // opțional, dacă vrei să pornească muzica
  }

  moveHeartRandom();
}

// ===== MOD SPUNE „TE IUBESC” =====
function checkLovePhrase() {
  const input = document.getElementById('love-input');
  const msg = document.getElementById('love-message');
  const text = input.value.trim().toLowerCase();

  if (text === "te iubesc cel mai mult") {
    msg.textContent = "Și eu te iubesc cel mai mult ❤️";
    msg.style.color = "#d63384";
    playLoveMusic();
  } 
  else if (text === "te iubesc") {
    msg.textContent = "Hmm... parcă lipsește ceva. 😏";
    msg.style.color = "#555";
  } 
  else {
    msg.textContent = "Nu cred că asta era... încearcă din nou 😘";
    msg.style.color = "#555";
  }
}

// ===== MOD PUZZLE =====
let puzzleOrder = [];
let firstSelected = null;

function initPuzzle() {
  const grid = document.getElementById('puzzle-grid');
  puzzleOrder = [...Array(9).keys()];
  grid.innerHTML = '';
  puzzleOrder.forEach((i) => {
    const piece = document.createElement('div');
    piece.className = 'puzzle-piece';
    const row = Math.floor(i / 3);
    const col = i % 3;
    piece.style.backgroundPosition = `-${col * 100}px -${row * 100}px`;
    piece.dataset.index = i;
    piece.onclick = () => selectPuzzlePiece(piece);
    grid.appendChild(piece);
  });
  shufflePuzzle();
  document.getElementById('puzzle-status').textContent = '';
}

function shufflePuzzle() {
  puzzleOrder.sort(() => Math.random() - 0.5);
  const pieces = document.querySelectorAll('.puzzle-piece');
  pieces.forEach((piece, i) => {
    const idx = puzzleOrder[i];
    const row = Math.floor(idx / 3);
    const col = idx % 3;
    piece.style.backgroundPosition = `-${col * 100}px -${row * 100}px`;
    piece.dataset.current = idx;
  });
  firstSelected = null;
  document.getElementById('puzzle-status').textContent = 'Amestecat!';
}

function selectPuzzlePiece(piece) {
  if (!firstSelected) {
    firstSelected = piece;
    piece.style.outline = "3px solid #ff4d88";
  } else if (firstSelected === piece) {
    piece.style.outline = "none";
    firstSelected = null;
  } else {
    const tempPos = firstSelected.style.backgroundPosition;
    const tempCur = firstSelected.dataset.current;

    firstSelected.style.backgroundPosition = piece.style.backgroundPosition;
    firstSelected.dataset.current = piece.dataset.current;

    piece.style.backgroundPosition = tempPos;
    piece.dataset.current = tempCur;

    firstSelected.style.outline = "none";
    firstSelected = null;

    checkPuzzleSolved();
  }
}

function checkPuzzleSolved() {
  const pieces = document.querySelectorAll('.puzzle-piece');
  const solved = Array.from(pieces).every((p, i) => Number(p.dataset.current) === i);
  if (solved) {
    document.getElementById('puzzle-status').textContent = "Perfect! Suntem întregi împreună ❤️";
    playLoveMusic();
  }
}
