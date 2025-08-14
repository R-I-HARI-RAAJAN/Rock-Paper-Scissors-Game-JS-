function play(userChoice) {
  const choices = ["rock", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  let result = "";

  if (userChoice === computerChoice) {
    result = "It's a Draw!";
  } else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "scissors" && computerChoice === "paper") ||
    (userChoice === "paper" && computerChoice === "rock")
  ) {
    result = "You Win!";
  } else {
    result = "You Lose!";
  }

  document.getElementById("result").textContent = 
    `You chose ${userChoice}, computer chose ${computerChoice}. ${result}`;
  document.getElementById("result").style.display = "block";
}
