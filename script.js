const playArea = document.getElementById("playingArea");
const scoreArea = document.getElementById("scoreBoard");
const rockChoice = document.querySelector("#rockBtn");
const paperChoice = document.querySelector("#paperBtn");
const scissorsChoice = document.querySelector("#scissorBtn");
const roundMsg = document.createElement("p");
const humanScoreAdd = document.getElementById("humanRoundScore");
const computerScoreAdd = document.getElementById("computerRoundScore");
const resultArea = document.createElement("div");
const winnerAnnounse = document.createElement("h2");

playArea.appendChild(roundMsg);
playArea.appendChild(winnerAnnounse);
winnerAnnounse.after(scoreArea);

let humanChoice = ``;
let computerChoice = ``;
let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 0;

function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 100);

    if (randomNumber <= 40) {
        return (`Rock`);
    } else if (randomNumber <= 70) {
        return (`Paper`);
    } else {
        return (`Scissor`);
    }

}

rockChoice.addEventListener("click", () => {
    humanChoice = `Rock`;
    setTimeout(() => {
        computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }, 1000);
});

paperChoice.addEventListener("click", () => {
    humanChoice = `Paper`;
    setTimeout(() => {
        computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }, 1000);

});

scissorsChoice.addEventListener("click", () => {
    humanChoice = `Scissor`;
    setTimeout(() => {
        computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }, 1000);
});


function playRound(humanMove, computerMove) {

    if (humanMove === computerMove) {
        roundMsg.textContent = `No one won this round!`;
    } else if (
        humanMove === `Rock` && computerMove === `Paper` ||
        humanMove === `Paper` && computerMove === `Scissor` ||
        humanMove === `Scissor` && computerMove === `Rock`) {
        roundMsg.textContent = `Computer Win this round!`;
        computerScore++;
        computerScoreAdd.textContent = computerScore;
    } else {
        roundMsg.textContent = `You Win this round!`;
        humanScore++;
        humanScoreAdd.textContent = humanScore;
    }
    out ();
}

function out() {
    roundsPlayed++;

    if (computerScore === 5 || humanScore === 5) {
        if (humanScore > computerScore) {
            winnerAnnounse.textContent = `You Win the Game`;
        } else if (humanScore < computerScore) {
            winnerAnnounse.textContent = `Computer Won the Game`;
        } else {
            winnerAnnounse.textContent = `No Ones Win the Game, It's a Tie!`;
        }

    }

}