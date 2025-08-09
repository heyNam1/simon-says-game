let gameSeq = [];
let userSeq = [];
let started = false;
let level = 0;
let btns = ["yellow", "red", "purple", "green"];
let h2 = document.querySelector("h2");

document.getElementById("startBtn").addEventListener("click", function () {
  if (!started) {
    started = true;
    h2.innerText = "Level 0";
    levelUP();
    this.style.display = "none";
  }
});

let highScore = 0;
let highScoreDisplay = document.getElementById("highScoreDisplay");

function gameFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}

function userFlash(btn) {
  btn.classList.add("userFlash");
  setTimeout(function () {
    btn.classList.remove("userFlash");
  }, 250);
}

function levelUP() {
  userSeq = [];
  level++;
  if (level > highScore) {
    highScore = level;
    highScoreDisplay.innerText = `High Score : ${highScore}`;
  }
  h2.innerText = `Level ${level}`;
  let randIdx = Math.floor(Math.random() * btns.length);
  let randColor = btns[randIdx];
  let randBtn = document.querySelector(`.${randColor}`);
  gameSeq.push(randColor);
  gameFlash(randBtn);
}

function checkAns(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length === gameSeq.length) {
      setTimeout(levelUP, 1000);
    }
  } else {
    h2.innerHTML = `Game over! Your score was <b>${level}</b><br>Click Start to play again`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function () {
      document.querySelector("body").style.backgroundColor = "white";
    }, 150);
    reset();
  }
}

function btnPressed() {
  let btn = this;
  userFlash(btn);
  let userColor = btn.getAttribute("id");
  userSeq.push(userColor);
  checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
  btn.addEventListener("click", btnPressed);
}

function reset() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
  document.getElementById("startBtn").style.display = "inline-block";
}
