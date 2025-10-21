let secretNumber;
let attemptsLeft;
const maxAttempts = 3;

const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const resultMessage = document.getElementById("resultMessage");
const attemptsLeftText = document.getElementById("attemptsLeft");

function generateNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

function resetGame() {
  secretNumber = generateNumber();
  attemptsLeft = maxAttempts;
  resultMessage.textContent = "";
  guessInput.value = "";
  guessInput.disabled = false;
  submitBtn.disabled = false;
  attemptsLeftText.textContent = `Attempts left: ${attemptsLeft}`;
}

function checkGuess() {
  const userGuess = Number(guessInput.value);

  if (!userGuess || userGuess < 1 || userGuess > 100) {
    resultMessage.textContent = " Please enter a number between 1 and 100.";
    return;
  }

  attemptsLeft--;

  if (userGuess === secretNumber) {
    resultMessage.textContent = ` Correct! The number was ${secretNumber}.`;
    endGame();
  } else if (attemptsLeft === 0) {
    resultMessage.textContent = ` Out of attempts! The number was ${secretNumber}.`;
    endGame();
  } else {
    resultMessage.textContent = userGuess > secretNumber ? " Too high!" : " Too low!";
    attemptsLeftText.textContent = `Attempts left: ${attemptsLeft}`;
  }

  guessInput.value = "";
}

function endGame() {
  guessInput.disabled = true;
  submitBtn.disabled = true;
  attemptsLeftText.textContent = "Game Over";
}

submitBtn.addEventListener("click", checkGuess);
resetBtn.addEventListener("click", resetGame);
resetGame();
