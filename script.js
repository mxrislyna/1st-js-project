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
      resultsDiv = ("It's a tie!");
    } else if (humanChoice === "rock" && computerChoice === "scissors"
      || humanChoice === "scissors" && computerChoice === "paper"
      || humanChoice === "paper" && computerChoice === "rock") {
      resultsDiv = (`You win! ${capitalize(humanChoice)} beats ${capitalize(computerChoice)}!`);
      humanScore ++;
    } else {
    resultsDiv = (`You lost. ${capitalize(computerChoice)} beats ${capitalize(humanChoice)}`);
    computerScore ++;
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
