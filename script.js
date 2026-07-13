const homeScreen = document.getElementById("home-screen");
const playScreen = document.getElementById("play-screen");
const practiceScreen = document.getElementById("practice-screen");
const gameScreen = document.getElementById("game-screen");
const loadingScreen = document.getElementById("loading-screen");

const playButton = document.getElementById("playButton");
const practiceButton = document.getElementById("practiceButton");
const lengthButtons = document.querySelectorAll(".length-button");
const practiceBack = document.getElementById("practiceBack");
const backHome = document.getElementById("backHome");

const guessInput = document.getElementById("guessInput");
const submitGuess = document.getElementById("submitGuess");
const guessCounter = document.getElementById("guessCounter");
const guessHistory = document.getElementById("guessHistory");


let secretCode = "";
let codeLength = 3;
let guessCount = 0;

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

        startGameTransition();

        console.log("Secret Code:", secretCode);

}
submitGuess.addEventListener("click", () => {

    const guess = guessInput.value;

    if (guess.length !== codeLength) {

        alert(`Please enter exactly ${codeLength} digits.`);
        return;

    }

    guessCount++;

    guessCounter.textContent = `Guesses: ${guessCount}`;

    const guessRow = document.createElement("p");
    guessRow.textContent = guess;
    guessHistory.prepend(guessRow);

    guessInput.value = "";
    guessInput.focus();

});

function startGameTransition() {


    showScreen(loadingScreen);

    setTimeout(() => {

        showScreen(gameScreen);

    }, 800);

}