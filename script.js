
const puzzle = document.getElementById("puzzle");
const movesDisplay = document.getElementById("moves");
const matchesDisplay = document.getElementById("matches");
const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("score");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart");
const levelDisplay = document.getElementById("level");

const emojis = [
    "🍎", "🍌", "🍇", "🍊", "🍓",
    "🍉", "🍍", "🥝", "🍒", "🥑",
    "🐱", "🐶", "🐼", "🦁", "🐸",
    "🐵", "🐰", "🦊", "🐻", "🐯",
    "🚗", "🚕", "🚙", "🚓", "🚑",
    "✈️", "🚀", "🚲", "🚂", "🚁",
    "⚽", "🏀", "🏈", "🎾", "🏆",
    "🎸", "🎹", "🎺", "🥁", "🎻",
    "🌞", "🌙", "⭐", "🌈", "☁️",
    "🌸", "🌻", "🌵", "🍀", "🌺"
];

let level = 1;
let moves = 0;
let matches = 0;
let score = 0;
let seconds = 0;

let firstCard = null;
let secondCard = null;

let locked = false;
let timer = null;
let started = false;

// Jumlah pasangan kartu
function getPairs() {
    return Math.min(
        8 + Math.floor((level - 1) / 2),
        24
    );
}

// Mengacak kartu
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// Memperbarui statistik
function updateStats() {

    movesDisplay.textContent = moves;

    matchesDisplay.textContent =
        `${matches} / ${getPairs()}`;

    scoreDisplay.textContent = score;

    timerDisplay.textContent =
        `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

// Timer permainan
function startTimer() {

    if (started) return;

    started = true;

    timer = setInterval(() => {

        seconds++;

        updateStats();

    }, 1000);
}

// Membuat permainan
function createGame() {

    clearInterval(timer);

    moves = 0;
    matches = 0;
    seconds = 0;

    firstCard = null;
    secondCard = null;

    locked = false;
    started = false;

    puzzle.innerHTML = "";
    message.innerHTML = "";

    const totalPairs = getPairs();

    levelDisplay.textContent =
        `LEVEL ${level} / 100`;

    const cards = shuffle([
        ...emojis.slice(0, totalPairs),
        ...emojis.slice(0, totalPairs)
    ]);

    const columns = Math.min(
        4 + Math.floor((level - 1) / 15),
        8
    );

    puzzle.style.gridTemplateColumns =
        `repeat(${columns}, 1fr)`;

    cards.forEach((emoji) => {

        const card = document.createElement("button");

        card.className = "puzzle-card";
        card.textContent = "?";

        card.dataset.emoji = emoji;

        card.addEventListener("click", () => {
            flipCard(card);
        });

        puzzle.appendChild(card);

    });

    updateStats();
}

// Membuka kartu
function flipCard(card) {

    if (
        locked ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) {
        return;
    }

    startTimer();

    card.textContent = card.dataset.emoji;

    card.classList.add("flipped");

    if (!firstCard) {

        firstCard = card;

        return;
    }

    secondCard = card;

    moves++;

    // Jika kartu cocok
    if (
        firstCard.dataset.emoji ===
        secondCard.dataset.emoji
    ) {

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matches++;

        score += 100;

        firstCard = null;
        secondCard = null;

        updateStats();

        // Semua pasangan ditemukan
        if (matches === getPairs()) {
            finishLevel();
        }

    } else {

        // Jika kartu tidak cocok
        locked = true;

        setTimeout(() => {

            firstCard.textContent = "?";
            secondCard.textContent = "?";

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard = null;
            secondCard = null;

            locked = false;

        }, 800);

        updateStats();
    }
}

// Menyelesaikan level
function finishLevel() {

    clearInterval(timer);

    // Bonus waktu
    score += Math.max(0, 500 - seconds * 2);

    updateStats();

    if (level === 100) {

        message.innerHTML = `
            🏆 LUAR BIASA!<br>
            Kamu berhasil menyelesaikan
            seluruh 100 LEVEL!<br>
            🎉 Selamat menjadi Master EduPlay!
        `;

        return;
    }

    message.innerHTML = `
        🎉 Hebat!<br>
        Level ${level} berhasil diselesaikan!
    `;

    const nextButton = document.createElement("button");

    nextButton.textContent =
        "➡️ Level Selanjutnya";

    nextButton.className = "restart-button";

    nextButton.addEventListener("click", () => {

        level++;

        createGame();

    });

    message.appendChild(nextButton);
}

// Mengulang permainan pada level sekarang
restartButton.addEventListener("click", () => {

    createGame();

});

// Memulai permainan
createGame();
