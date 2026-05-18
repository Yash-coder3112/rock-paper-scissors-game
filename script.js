const choices = document.querySelectorAll(".choice");


const userScorepara=document.querySelector("#user-score")

const compScorepara=document.querySelector("#comp-score")
let userScore = 0;
let compScore = 0;

const msg = document.querySelector("#msg");

const showWinner = (userWin,userChoice,compChoice) => {
  if (userWin) {
    userScore++;
    userScorepara.innerText=userScore;
    msg.innerText = `You won your ${userChoice} beats ${compChoice}`;
  } else {
    compScore++;
    compScorepara.innerText=compScore;
    msg.innerText = `oh oh You lose ${compChoice}  beats your ${userChoice}`;
  }
};

const drawGame = () => {
  msg.innerText = "game was draw.";
};

const genCompChoice = () => {
  const options = ["rock", "paper", "scissor"];
  const randomIdx = Math.floor(Math.random() * 3);
  return options[randomIdx];
};

const playGame = (userChoice) => {
  console.log("user choice was ", userChoice);

  const compChoice = genCompChoice();
  console.log("comp choice was ", compChoice);

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissor" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin,userChoice,compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
