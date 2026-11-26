console.log("Welcome to Rock-Paper-Scissors!");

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

let getPlayerChoice = () => {
    // let choice = prompt("Please enter your choice (rock, paper, or scissors):");
    
    if (checkChoice(choice)) {
        return choice;
    } else {
        console.log('Please enter a valid choice.');
        getPlayerChoice();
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

let humanScore = 0;
let computerScore = 0;

let playRound = (playerChoice, computerChoice) => {
    let winner = "";
    if (playerChoice === computerChoice) {
        winner = "It's a tie!";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        winner = `You win! ${playerChoice} beats ${computerChoice}.`;
    } else {
        computerScore++;
        winner = `You lose! ${computerChoice} beats ${playerChoice}.`;
    }
    console.log(`You chose ${playerChoice} and the computer chose ${computerChoice}.`);
    console.log(`${winner} \n Current score - You: ${humanScore}, Computer: ${computerScore}`);
    return;
};

const buttons = document.querySelectorAll('button');
console.log(buttons);
buttons.forEach((button) => {
    button.addEventListener('click', (e) => {
        let playerSelection = e.currentTarget.textContent;
        let lowerSelection = playerSelection.toLowerCase();
        console.log(lowerSelection);
        playRound(lowerSelection, getComputerChoice());
    });
});
