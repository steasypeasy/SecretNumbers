const homeScreen = document.getElementById("home-screen");
const playScreen = document.getElementById("play-screen");
const practiceScreen = document.getElementById("practice-screen");
const gameScreen = document.getElementById("game-screen");
const loadingScreen = document.getElementById("loading-screen");
const victoryScreen = document.getElementById("victory-screen");

const playButton = document.getElementById("playButton");
const practiceButton = document.getElementById("practiceButton");
const lengthButtons = document.querySelectorAll(".length-button");
const practiceBack = document.getElementById("practiceBack");
const backHome = document.getElementById("backHome");

//guess screen elements
const guessInput = document.getElementById("guessInput");
const submitGuess = document.getElementById("submitGuess");
const guessCounter = document.getElementById("guessCounter");
const guessHistory = document.getElementById("guessHistory");

//victory screen elements
const finalCode = document.getElementById("finalCode");
const finalGuesses = document.getElementById("finalGuesses");
const playAgain = document.getElementById("playAgain");
const victoryHome = document.getElementById("victoryHome");


let secretCode = "";
let codeLength = 3;
let guessCount = 0;
let gameWon = false;

console.log("Loading:", loadingScreen);
console.log("Game:", gameScreen);

function showScreen(screenToShow) {

document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.add("hidden");
    });

    screenToShow.classList.remove("hidden");

}
playButton.addEventListener("click", () => {

    showScreen(playScreen);

});
practiceButton.addEventListener("click", () => {

    showScreen(practiceScreen);

});
backHome.addEventListener("click", () => {

    showScreen(homeScreen);

});

practiceBack.addEventListener("click", () => {

    showScreen(homeScreen);
});

lengthButtons.forEach(button => {

    button.addEventListener("click", () => {

        codeLength = Number(button.dataset.length);

        generateSecretCode();

    });

});
function generateSecretCode() {

    secretCode = "";

    for (let i = 0; i < codeLength; i++) {

        secretCode += Math.floor(Math.random() * 10);

    }

    guessCount = 0;
    gameWon = false;

    guessCounter.textContent = "Guesses: 0";

    guessHistory.innerHTML = "";

    guessInput.value = "";

        startGameTransition();

        console.log("Secret Code:", secretCode);

}
submitGuess.addEventListener("click", () => {

    if (gameWon) return;

    const guess = guessInput.value.replace(/\D/g, "");

    if (guess.length !== codeLength) {

        alert(`Please enter exactly ${codeLength} digits.`);
        return;

    }

    guessCount++;

    guessCounter.textContent = `Guesses: ${guessCount}`;

    const guessRow = document.createElement("div");

guessRow.classList.add("guess-row");

const result = evaluateGuess(guess);

for (let i = 0; i < guess.length; i++) {

    const digit = document.createElement("div");

    digit.classList.add("digit");

    digit.classList.add(result[i]);

    digit.textContent = guess[i];

    guessRow.appendChild(digit);

}

guessHistory.prepend(guessRow);

  if (checkWin(result)) {

        gameWon = true;
        
        setTimeout(() => {

        showVictoryScreen();

    }, 1000);

}
    guessInput.value = "";
    guessInput.focus();

});

function evaluateGuess(guess) {

    const result = new Array(codeLength).fill("wrong");

    const secretDigits = secretCode.split("");

    const guessDigits = guess.split("");

    // Pass 1: Correct digit, correct position
    for (let i = 0; i < codeLength; i++) {

        if (guessDigits[i] === secretDigits[i]) {

            result[i] = "correct";

            secretDigits[i] = null;
            guessDigits[i] = null;
        }
    }

    // Pass 2: Correct digit, wrong position
    for (let i = 0; i < codeLength; i++) {

        if (guessDigits[i] === null) continue;

        const index = secretDigits.indexOf(guessDigits[i]);

        if (index !== -1) {

            result[i] = "misplaced";

            secretDigits[index] = null;
        }
    }
    return result;
}

function startGameTransition() {

    showScreen(loadingScreen);
    setTimeout(() => {
        showScreen(gameScreen);
    }, 800);
}

guessInput.addEventListener("input", () => {
    guessInput.value = guessInput.value.replace(/\D/g, "");
});
function checkWin(result) {
    return result.every(status => status === "correct");
}
function showVictoryScreen() {
    finalCode.textContent = `Secret Code: ${secretCode}`;
    finalGuesses.textContent = `Solved in ${guessCount} guesses`;
    showScreen(victoryScreen);
}

playAgain.addEventListener("click", () => {

    generateSecretCode();

});

victoryHome.addEventListener("click", () => {

    showScreen(homeScreen);

});