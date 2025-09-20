let canvasW = 400;
let canvasH = 400;
let ball, paddle, score;

function setup() {
  createCanvas(canvasW, canvasH);
  rectMode(CENTER); // draw rect by center so collisions match drawing

  ball = {
    x: canvasW / 2,
    y: canvasH / 2,      // fixed: use height not width
    w: 40,
    h: 40,
    r: 40 / 2,           // radius consistent with width
    color: 'rgb(255,255,255)',
    speedx: 2,
    speedy: 3
  };

  paddle = {
    x: canvasW / 2,
    y: canvasH - 30,
    w: 80,
    h: 20,
    color: 'green',
    speed: 5
  };

  score = {
    maxScore: 0,
    currentScore: 0
  };
}

function draw() {
  background('#000');

  // draw ball
  fill(ball.color);
  noStroke();
  ellipse(ball.x, ball.y, ball.w, ball.h);

  // draw paddle
  fill(paddle.color);
  rect(paddle.x, paddle.y, paddle.w, paddle.h);

  // paddle control (keyboard)
  if (keyIsDown(LEFT_ARROW)) paddle.x -= paddle.speed;
  if (keyIsDown(RIGHT_ARROW)) paddle.x += paddle.speed;
  // clamp paddle inside canvas
  paddle.x = constrain(paddle.x, paddle.w / 2, canvasW - paddle.w / 2);

  // ball movement
  ball.x += ball.speedx;
  ball.y += ball.speedy;

  // bounce on left/right walls
  if (ball.x - ball.r < 0 || ball.x + ball.r > canvasW) {
    ball.speedx *= -1;
    ball.color = 'white';
  }

  // bounce on top
  if (ball.y - ball.r < 0) {
    ball.speedy *= -1;
    ball.color = 'red';
  }

  // Paddle collision (only when ball is moving downward)
  let touchingPaddle = (
    ball.y + ball.r >= paddle.y - paddle.h / 2 &&
    ball.y - ball.r < paddle.y &&
    ball.x >= paddle.x - paddle.w / 2 &&
    ball.x <= paddle.x + paddle.w / 2
  );

  if (touchingPaddle && ball.speedy > 0) {
    ball.speedy = -ball.speedy; // bounce up
    ball.y = paddle.y - paddle.h / 2 - ball.r - 0.1; // place above paddle
    ball.color = 'white';

    // update score (single increment per hit)
    score.currentScore += 1;
    if (score.currentScore > score.maxScore) score.maxScore = score.currentScore;
  }

  // Game Over: ball fell below bottom
  if (ball.y - ball.r > canvasH) {
    fill('red');
    textSize(30);
    textAlign(CENTER, CENTER);
    text('Game Over', canvasW / 2, canvasH / 2 - 20);
    textSize(16);
    text('Press R to restart', canvasW / 2, canvasH / 2 + 20);

    // freeze movement visually (but allow restart with R)
    noLoop();
  }

  // draw scores
  fill(220);
  textSize(16);
  textAlign(LEFT, TOP);
  text('Score: ' + score.currentScore, 10, 10);
  text('Max Score: ' + score.maxScore, 10, 30);
}

// restart on R key
function keyPressed() {
  if (key === 'r' || key === 'R') {
    // reset ball and resume
    ball.x = canvasW / 2;
    ball.y = canvasH / 2;
    ball.speedx = random([-3, 3]);
    ball.speedy = 3;
    score.currentScore = 0;
    loop();
  }
}
