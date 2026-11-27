
let getComputerChoice = () => {
    let choice = Math.floor(Math.random() * 3);
    if (choice === 0) {
        return "rock";
    } else if (choice === 1) {
        return "paper";
    } else {
        return "scissors";
    }
};

let checkChoice = (choice) => {
    if ( 
        (choice.toLowerCase() === 'rock') ||
        (choice.toLowerCase() === 'paper') ||
        (choice.toLowerCase() === 'scissors')
    ) { 
        return true;
    } else { return false; }
};

const humanScoreElem = document.getElementById('human');
let humanScore = humanScoreElem.textContent;

const compScoreElem = document.getElementById('computer');
let compScore = compScoreElem.textContent;

const h2 = document.querySelector('h2');
let resultText = document.createElement('h3');
resultText.classList = "roundText";

let playRound = (playerChoice, computerChoice) => {
    let winner = "";
    if (playerChoice === computerChoice) {
        winner = "It's a tie!";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore = String(Number(humanScore) + 1);
        humanScoreElem.textContent = humanScore;
        winner = `You win! ${playerChoice} beats ${computerChoice}.`;
    } else {
        compScore = String(Number(compScore) + 1);
        compScoreElem.textContent = compScore;
        winner = `You lose! ${computerChoice} beats ${playerChoice}.`;
    }
    resultText.textContent = `You chose ${playerChoice} and the computer chose ${computerChoice}.
    \n${winner}`;
    h2.after(resultText);
    return;
};

const buttons = document.querySelectorAll('button');
buttons.forEach((button) => {
    button.addEventListener('click', (e) => {     
        resultText.textContent = "";

        let playerSelection = e.currentTarget.textContent;
        let lowerSelection = playerSelection.toLowerCase();
        playRound(lowerSelection, getComputerChoice());
    });
});
