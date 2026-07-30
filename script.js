//Helper function for capitalization
function capitalize(word) {
    if (!word) return "";
    return word.charAt(0).toUpperCase() + word.slice(1);
}

function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 3);
    if (randomNumber === 0) return "rock";
    if (randomNumber === 1) return "paper";
    return "scissors"
}

//Display elements
    let humanScore = 0;
    let computerScore = 0;

    const rockBtn = document.querySelector("#rock-btn");
    const paperBtn = document.querySelector("#paper-btn");
    const scissorsBtn = document.querySelector("#scissors-btn");
    const resultsDiv = document.querySelector("#results");
    
//Main round    
  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      resultsDiv.textContent = "It's a tie!";
    } else if (humanChoice === "rock" && computerChoice === "scissors"
      || humanChoice === "scissors" && computerChoice === "paper"
      || humanChoice === "paper" && computerChoice === "rock") {
      humanScore ++;
      resultsDiv.textContent = `You win! ${capitalize(humanChoice)} beats ${capitalize(computerChoice)}. Score: ${humanScore} - ${computerScore}`;
      
    } else {
    computerScore ++;
    resultsDiv.textContent = `You lost. ${capitalize(computerChoice)} beats ${capitalize(humanChoice)}. Score: ${humanScore} - ${computerScore}`;  
    }

    //Announce winner
    if (humanScore === 5) {
        resultsDiv.textContent = "5 points! You win!"
    } else if (computerScore === 5) {
        resultsDiv.textContent = "The computer have 5 points. You lost."
    }
}   

//Event Listeners
rockBtn.addEventListener("click", () => {
    const computerSelection = getComputerChoice()
    playRound("rock", computerSelection);
});

paperBtn.addEventListener("click", () => {
    const computerSelection = getComputerChoice()
    playRound("paper", computerSelection);
});

scissorsBtn.addEventListener("click", () => {
    const computerSelection = getComputerChoice()
    playRound("scissors", computerSelection);
});

