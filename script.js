
const board = document.querySelector(".board");

const scoreBox = document.getElementById("scorebox");
const highScoreBox = document.getElementById("hiscorebox");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const continueBtn = document.getElementById("continueBtn");
pauseBtn.disabled = true;
continueBtn.disabled = true;

const gameOverPopup = document.getElementById("gameOverPopup");
const finalScore = document.getElementById("finalScore");
const playAgainBtn = document.getElementById("playAgainBtn");

const upBtn = document.getElementById("upBtn");
const downBtn = document.getElementById("downBtn");
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

// ===========================
// SOUNDS
// ===========================

const foodSound = new Audio("music/food.mp3");
foodSound.volume = 0.6;

const moveSound = new Audio("music/move.mp3");
moveSound.volume = 0.4;

const gameOverSound = new Audio("music/gameover.mp3");
gameOverSound.volume = 0.7;

const bgMusic = new Audio("music/music.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.25;

const rows = 18;
const cols = 18;
const totalCells = rows * cols;
let snake = [3, 2, 1];
let direction = "RIGHT";
let food;
let score = 0;
let speed = 170;
let gameInterval = null;
let gameStarted = false;
let gamePaused = false;


let highScore = localStorage.getItem("highScore") || 0;
highScoreBox.innerText = `High Score : ${highScore}`;

function createBoard() {
    board.innerHTML = "";
    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        board.appendChild(cell);
    }
}
createBoard();
const cells = document.querySelectorAll(".cell");


function drawSnake() {
    snake.forEach((index, i) => {
        cells[index].classList.add("snake");
        if (i === 0) {
            cells[index].classList.add("head");
        }
    });
}

function clearSnake() {
    snake.forEach((index) => {
        cells[index].classList.remove("snake");
        cells[index].classList.remove("head");
    });
}

function createFood() {
    do {
        food = Math.floor(Math.random() * totalCells);
    }
    while (snake.includes(food));
}

function drawFood() {
    cells[food].classList.add("food");
}

function clearFood() {
    cells[food].classList.remove("food");

}

createFood();
drawSnake();
drawFood();


function gameOver() {
    bgMusic.pause();
    bgMusic.currentTime = 0;
    gameOverSound.currentTime = 0;
    gameOverSound.play();
    clearInterval(gameInterval);
    gameInterval = null;
    gameStarted = false;
    gamePaused = false;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    continueBtn.disabled = true;
    finalScore.innerText = `Score : ${score}`;
    gameOverPopup.style.display = "flex";
}

function checkCollision(newHead) {

    // LEFT WALL
    if (
        direction === "LEFT" &&
        snake[0] % cols === 0
    ) {
        return true;
    }

    // RIGHT WALL
    if (
        direction === "RIGHT" &&
        snake[0] % cols === cols - 1
    ) {
        return true;
    }

    // TOP WALL
    if (
        direction === "UP" &&
        newHead < 0
    ) {
        return true;
    }

    // BOTTOM WALL
    if (
        direction === "DOWN" &&
        newHead >= totalCells
    ) {
        return true;
    }

    // SELF COLLISION
    const body = snake.slice(0, snake.length - 1);

    if (body.includes(newHead)) {
        return true;
    }
    return false;
}

function updateScore() {
    scoreBox.innerText = `Score : ${score}`;
    if (score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", highScore);
        highScoreBox.innerText = `High Score : ${highScore}`;
    }

}

function moveSnake() {

    let head = snake[0];
    let newHead;
    // RIGHT
    if (direction === "RIGHT") {
        newHead = head + 1;
    }
    // LEFT
    else if (direction === "LEFT") {
        newHead = head - 1;
    }
    // UP
    else if (direction === "UP") {
        newHead = head - cols;
    }
    // DOWN
    else if (direction === "DOWN") {
        newHead = head + cols;
    }
    // COLLISION
    if (checkCollision(newHead)) {
        gameOver();
        return;
    }
    clearSnake();
    snake.unshift(newHead);
    // FOOD
    if (newHead === food) {
        score++;
        updateScore();
        foodSound.currentTime = 0;
        foodSound.play();
        clearFood();
        createFood();
        drawFood();
    }
    else {
        snake.pop();
    }
    drawSnake();
}

function startGame() {
    if (gameStarted) return;
    gameStarted = true;
    gamePaused = false;
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    continueBtn.disabled = true;
    bgMusic.play();
    gameInterval = setInterval(moveSnake, speed);
}

function pauseGame() {
    if (!gameStarted || gamePaused) return;
    bgMusic.pause();
    clearInterval(gameInterval);
    gamePaused = true;
    pauseBtn.disabled = true;
    continueBtn.disabled = false;
}

function continueGame() {
    if (!gameStarted || !gamePaused) return;
    bgMusic.play();
    gamePaused = false;
    pauseBtn.disabled = false;
    continueBtn.disabled = true;
    gameInterval = setInterval(moveSnake, speed);
}

function resetGame() {
    clearInterval(gameInterval);
    gameInterval = null;
    bgMusic.pause();
    bgMusic.currentTime = 0;
    gameStarted = false;
    gamePaused = false;
    score = 0;
    scoreBox.innerText = "Score : 0";
    direction = "RIGHT";
    clearSnake();
    clearFood();
    snake = [3, 2, 1];
    createFood();
    drawSnake();
    drawFood();
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    continueBtn.disabled = true;
    gameOverPopup.style.display = "none";
}

function restartGame() {
    bgMusic.pause();
    bgMusic.currentTime = 0;
    resetGame();
    startGame();
}

startBtn.addEventListener("click", startGame);
pauseBtn.addEventListener("click", pauseGame);
continueBtn.addEventListener("click", continueGame);
upBtn.addEventListener("click", () => {
    if (direction !== "DOWN") {
        direction = "UP";
        moveSound.currentTime = 0;
        moveSound.play();
    }
});

downBtn.addEventListener("click", () => {
    if (direction !== "UP") {
        direction = "DOWN";
        moveSound.currentTime = 0;
        moveSound.play();
    }
});

leftBtn.addEventListener("click", () => {
    if (direction !== "RIGHT") {
        direction = "LEFT";
        moveSound.currentTime = 0;
        moveSound.play();
    }
});

rightBtn.addEventListener("click", () => {
    if (direction !== "LEFT") {
        direction = "RIGHT";
        moveSound.currentTime = 0;
        moveSound.play();
    }
});

document.addEventListener("keydown", (e) => {
    if (!gameStarted) return;
    switch (e.key) {

        case "ArrowUp":
        case "w":
        case "W":

            if (direction !== "DOWN") {
                direction = "UP";
                moveSound.currentTime = 0;
                moveSound.play();
            }
            break;
        case "ArrowDown":
        case "s":
        case "S":
            if (direction !== "UP") {
                direction = "DOWN";
                moveSound.currentTime = 0;
                moveSound.play();
            }
            break;
        case "ArrowLeft":
        case "a":
        case "A":
            if (direction !== "RIGHT") {
                direction = "LEFT";
                moveSound.currentTime = 0;
                moveSound.play();
            }
            break;
        case "ArrowRight":
        case "d":
        case "D":
            if (direction !== "LEFT") {
                direction = "RIGHT";
                moveSound.currentTime = 0;
                moveSound.play();
            }
            break;
    }
});
playAgainBtn.addEventListener("click", restartGame);