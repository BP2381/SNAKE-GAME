const board = document.querySelector(".board");

const startButtom = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector('.start-game');
const gameOverModal = document.querySelector('.game-over');
const restartButton = document.querySelector('.btn-restart');
const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

const blockHeight = 30;
const blockWidth = 30;
let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = `00-00`;

highScoreElement.innerText = highScore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timerIntervalId = null;

let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
};

const blocks = [];

// ❌ const snake → reassigned later
let snake = [{ x: 1, y: 3 }];

let direction = 'left';

// create board
for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add("block");
        blocks[`${row}-${col}`] = block;
        board.appendChild(block);
    }
}

function render() {

    // clear old snake
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    // draw food
    blocks[`${food.x}-${food.y}`].classList.add("food");

    let head = null;

    // ❌ = used instead of ===
    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    } else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y };
    } else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y };
    }

    // ❌ wrong boundary check
    if (
        head.x < 0 ||
        head.x >= rows ||
        head.y < 0 ||
        head.y >= cols
    ) {
        clearInterval(intervalId);
        modal.style.display = "flex";
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";
        return;
    }

    // food eaten
    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove("food");

        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        };

        score += 10;
        scoreElement.innerText = score;

        if (score > highScore) {
            highScore = score;
            localStorage.setItem("highScore", highScore);
        }

        snake.unshift(head); // grow
    } else {
        snake.unshift(head);
        snake.pop(); // move normally
    }

    // ❌ block → blocks typo
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    });
}

startButtom.addEventListener("click", () => {
    modal.style.display = "none";

    intervalId = setInterval(render, 400);

    timerIntervalId = setInterval(() => {
        let [min, sec] = time.split("-").map(Number);

        // ❌ min+1 did nothing
        if (sec === 59) {
            min += 1;
            sec = 0;
        } else {
            sec += 1;
        }

        time = `${min}-${sec}`;
        timeElement.innerText = time;
    }, 1000);
});

restartButton.addEventListener("click", restartGame);

function restartGame() {

    blocks[`${food.x}-${food.y}`].classList.remove("food");

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    score = 0;
    time = `00-00`;

    scoreElement.innerText = score;
    timeElement.innerText = time;
    highScoreElement.innerText = highScore;

    modal.style.display = "none";

    snake = [{ x: 1, y: 3 }];

    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    };

    intervalId = setInterval(render, 400);
}

// ❌ "Left" vs "left"
addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
        direction = "right";
    } else if (event.key === "ArrowUp") {
        direction = "up";
    } else if (event.key === "ArrowLeft") {
        direction = "left";
    } else if (event.key === "ArrowDown") {
        direction = "down";
    }
});
