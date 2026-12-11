
let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const msg = document.querySelector("#msg");
const restartBtn = document.querySelector("#restart");

const maxScore = 10;

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
};

const drawGame = () => {
    msg.innerText = "Game Draw! Play Again.";
};

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `Computer Wins! ${compChoice} beats ${userChoice}`;
    }

    if (userScore === maxScore) {
        msg.innerText = "🎉 Congratulations! You Won the Game!";
        endGame();
    } else if (compScore === maxScore) {
        msg.innerText = "Computer Won the Game! Try Again.";
        endGame();
    }
};

let gameOver = false;

const endGame = () => {
    gameOver = true;
};

const playGame = (userChoice) => {

    if (gameOver) return;

    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } 
        else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } 
        else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

restartBtn.addEventListener("click", () => {
    userScore = 0;
    compScore = 0;
    gameOver = false;

    userScorePara.innerText = 0;
    compScorePara.innerText = 0;
    msg.innerText = "Play Your Move!";
});