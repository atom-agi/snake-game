const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const startBtn = document.getElementById('startBtn');
const scoreEl = document.getElementById('score');

const tile = 20;
const cols = canvas.width / tile;
const rows = canvas.height / tile;

let snake, dir, food, running, score;

function reset(){
  snake = [{x: Math.floor(cols/2), y: Math.floor(rows/2)}];
  dir = {x:1, y:0};
  placeFood();
  running = false;
  score = 0;
  updateScore();
}

function placeFood(){
  food = {
    x: Math.floor(Math.random()*cols),
    y: Math.floor(Math.random()*rows)
  };
  // avoid placing on snake
  if(snake.some(s => s.x===food.x && s.y===food.y)) placeFood();
}

function updateScore(){ scoreEl.textContent = 'Score: ' + score }

function gameLoop(){
  if(!running) return;
  // move
  const head = {x: snake[0].x + dir.x, y: snake[0].y + dir.y};
  // wrap
  head.x = (head.x + cols) % cols;
  head.y = (head.y + rows) % rows;
  // collision
  if(snake.some(s => s.x===head.x && s.y===head.y)){
    running = false; alert('Game over! Score: ' + score); return;
  }
  snake.unshift(head);
  // eat
  if(head.x===food.x && head.y===food.y){
    score += 1; updateScore(); placeFood();
  } else {
    snake.pop();
  }
  draw();
}

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  // food
  ctx.fillStyle = '#ff4d4d';
  ctx.fillRect(food.x*tile, food.y*tile, tile, tile);
  // snake
  ctx.fillStyle = '#68d391';
  for(let i=0;i<snake.length;i++){
    ctx.fillRect(snake[i].x*tile, snake[i].y*tile, tile-1, tile-1);
  }
}

window.addEventListener('keydown', e => {
  const k = e.key;
  if(k==='ArrowUp' && dir.y!==1) dir = {x:0,y:-1};
  if(k==='ArrowDown' && dir.y!==-1) dir = {x:0,y:1};
  if(k==='ArrowLeft' && dir.x!==1) dir = {x:-1,y:0};
  if(k==='ArrowRight' && dir.x!==-1) dir = {x:1,y:0};
});

startBtn.addEventListener('click', ()=>{
  reset(); running = true;
});

// tick
setInterval(gameLoop, 120);

// init
reset(); draw();
