const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

// snake array
let snake = [
    { x: 5, y: 5 }
];

const boxSize = 20;
const tileCount = canvas.width / boxSize;

// 🍎 food
let food = {
    x: 10,
    y: 10
};

// direction
let direction = "RIGHT";

// 🧠 draw everything
function draw() {

    // clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // draw snake
    snake.forEach(segment => {
        ctx.fillStyle = "green";
        ctx.fillRect(
            segment.x * boxSize,
            segment.y * boxSize,
            boxSize,
            boxSize
        );
    });

    // draw food
    ctx.fillStyle = "red";
    ctx.fillRect(
        food.x * boxSize,
        food.y * boxSize,
        boxSize,
        boxSize
    );
}

// 🧠 move snake
function moveSnake() {

    let head = snake[0];

    let newHead = { x: head.x, y: head.y };

    if(direction === "RIGHT") newHead.x++;
    if(direction === "LEFT") newHead.x--;
    if(direction === "UP") newHead.y--;
    if(direction === "DOWN") newHead.y++;

    snake.unshift(newHead);

    // 🍎 check eating
    if(newHead.x === food.x && newHead.y === food.y){

        // generate new food
        food = {
            x: Math.floor(Math.random() * tileCount),
            y: Math.floor(Math.random() * tileCount)
        };

        // ❌ do NOT pop → snake grows
    } else {
        // normal move
        snake.pop();
    }
}

// 🧠 game loop
function gameLoop(){
    moveSnake();
    draw();
    setTimeout(gameLoop, 200);
}

// start game
gameLoop();