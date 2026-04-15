const basket = document.getElementById("basket");
const fruit = document.getElementById("fruit");
const bg = document.getElementById("bg");

const scoreText = document.getElementById("scoreBox");
const livesText = document.getElementById("livesBox");

const catchSound = document.getElementById("catchSound");
const loseSound = document.getElementById("loseSound");
const bgMusic = document.getElementById("bgMusic");

const gameOverDiv = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");

const fruits = [
    "img/buah1.png",
    "img/buah2.png",
    "img/buah3.png",
    "img/buah4.png",
    "img/buah5.png"
];

let basketX = 160;
let targetX = 160;

let fruitX = 0;
let fruitY = 0;

let score = 0;
let miss = 0;

let gameRunning = false;
let gameStarted = false;

let speed = 5;
let isNight = false;

bgMusic.volume = 0.25;

function startGame() {
    document.getElementById("startScreen").style.display = "none";
    gameRunning = true;
    gameStarted = true;
    bgMusic.play();
}

document.addEventListener("mousemove", (e) => {
    if (!gameRunning) return;
    targetX = e.clientX - 27;
});

function updateLives() {
    let hearts = "";
    for (let i = 0; i < 5 - miss; i++) hearts += "❤️";
    for (let i = 0; i < miss; i++) hearts += "🤍";
    livesText.textContent = hearts;
}

function resetFruit() {
    fruitY = 0;
    fruitX = Math.random() * (window.innerWidth - 40);
    fruit.src = fruits[Math.floor(Math.random() * fruits.length)];
}

function toggleDayNight() {
    isNight = !isNight;

    if (isNight) {
        speed += 1.5;
        if (speed > 15) speed = 15;

        bg.classList.add("night");
    } else {
        bg.classList.remove("night");
    }
}

function update() {
    if (!gameStarted || !gameRunning) return;

    const gameWidth = window.innerWidth;
    const gameHeight = window.innerHeight;

    basketX += (targetX - basketX) * 0.2;

    if (basketX < 0) basketX = 0;
    if (basketX > gameWidth - 55) basketX = gameWidth - 55;

    basket.style.left = basketX + "px";

    fruitY += speed;
    fruit.style.top = fruitY + "px";
    fruit.style.left = fruitX + "px";

    const basketRect = basket.getBoundingClientRect();
    const fruitRect = fruit.getBoundingClientRect();

    if (
        fruitRect.bottom >= basketRect.top &&
        fruitRect.bottom <= basketRect.top + 10 &&
        fruitRect.left < basketRect.right &&
        fruitRect.right > basketRect.left
    ) {
        score++;
        scoreText.textContent = "Skor: " + score;
        catchSound.cloneNode().play();

        if (score % 10 === 0) toggleDayNight();

        resetFruit();
    }

    if (fruitY > gameHeight) {
        miss++;
        updateLives();
        loseSound.cloneNode().play();
        resetFruit();
    }

    if (miss >= 5) {
        gameRunning = false;
        bgMusic.pause();

        finalScore.textContent = "Skor kamu: " + score;
        gameOverDiv.classList.add("show");
    }
}

function gameLoop() {
    update();
    requestAnimationFrame(gameLoop);
}

function restartGame() {
    location.reload();
}

updateLives();
resetFruit();
gameLoop();