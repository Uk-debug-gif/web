let canvas = document.querySelector("canvas");
let pen = canvas.getContext("2d");
let arr = [[0, 0]]; // snake body: each part is [x, y]; last item = head
let cell = 50; // size of one block
let direction =
"right";
// Change direction with arrow keys
document.addEventListener("keydown"
if (e.key ==
"ArrowUp") {
direction =
"up";
} else if (e.key ==
"ArrowDown") {
direction =
"down";
} else if (e.key ==
"ArrowLeft") {
direction =
"left";
} else {
direction =
"right";
, (e) => {
}
});
// Draw the snake
function shape() {
pen.clearRect(0, 0, 1200, 600); for (let i of arr) {
pen.fillStyle =
"red";
pen.fillRect(i[0], i[1], cell, cell);
// clear old frame
}
}
// Move the snake one cell
function update() {
let headX = arr[arr.length - 1][0];
let headY = arr[arr.length - 1][1];
let newX, newY;
if (direction ==
"right") {
newX = headX + cell; newY = headY;
} else if (direction ==
"left") {
newX = headX - cell; newY = headY;
} else if (direction ==
// Game loop: draw + move every 100 ms
setInterval(() => {
shape();
update();
}, 100);