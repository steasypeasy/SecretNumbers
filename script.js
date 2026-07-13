//Screen elements
const homeScreen = document.getElementById("home-screen");
const playScreen = document.getElementById("play-screen");
const practiceScreen = document.getElementById("practice-screen");
const gameScreen = document.getElementById("game-screen");
const loadingScreen = document.getElementById("loading-screen");
const victoryScreen = document.getElementById("victory-screen");
const gameOverScreen = document.getElementById("gameover-screen");
const statisticsScreen = document.getElementById("statistics-screen");

//Button elements
const playButton = document.getElementById("playButton");
const practiceButton = document.getElementById("practiceButton");
const lengthButtons = document.querySelectorAll(".length-button");
const practiceBack = document.getElementById("practiceBack");
const backHome = document.getElementById("backHome");
const statsBack = document.getElementById("statsBack");
const statisticsButton = document.getElementById("statisticsButton");
const settingsButton = document.getElementById("settingsButton");

//guess screen elements
const guessInput = document.getElementById("guessInput");
const submitGuess = document.getElementById("submitGuess");
const guessCounter = document.getElementById("guessCounter");
const guessHistory = document.getElementById("guessHistory");
const guessError = document.getElementById("guessError");
const revealDelay = 150;
const revealSpeed = 250;
const endPause = 800;

//victory screen elements
const finalCode = document.getElementById("finalCode");
const finalGuesses = document.getElementById("finalGuesses");
const playAgain = document.getElementById("playAgain");
const victoryHome = document.getElementById("victoryHome");

//gameover screen elements
const gameOverCode = document.getElementById("gameOverCode");
const tryAgain = document.getElementById("tryAgain");
const gameOverHome = document.getElementById("gameOverHome");

//Statistics display elements
const statsPlayed = document.getElementById("statsPlayed");
const statsWon = document.getElementById("statsWon");
const statsRate = document.getElementById("statsRate");
const statsCurrent = document.getElementById("statsCurrent");
const statsBest = document.getElementById("statsBest");
const statsAverage = document.getElementById("statsAverage");

let secretCode = "";
let codeLength = 3;
let guessCount = 0;
let gameWon = false;
let maxGuesses = 8;
let statisticsRecorded = false;

//statistics object to track game stats
let statistics = JSON.parse(localStorage.getItem("statistics")) || {
    played: 0,
    won: 0,
    currentStreak: 0,
    bestStreak: 0,
    totalGuesses: 0
};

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
    statisticsRecorded = false;
    switch (codeLength) {

        case 3:
        maxGuesses = 8;
            break;

        case 4:
        case 5:
        maxGuesses = 10;
            break;

        case 6:
        case 7:
        maxGuesses = 12;
            break;

}

    guessCounter.textContent = `Guesses Remaining: ${maxGuesses}`;

    guessHistory.innerHTML = "";

    guessInput.value = "";

        startGameTransition();
        submitGuess.disabled = false;
        guessInput.disabled = false;
        guessInput.value = "";
        console.log("Secret Code:", secretCode);

}
submitGuess.addEventListener("click", () => {
    if (gameWon) return;
    const guess = guessInput.value.replace(/\D/g, ""); 
    guessError.textContent = "";   
    if (guess.length !== codeLength) {
        guessError.textContent = `Please enter exactly ${codeLength} digits.`;
        guessInput.classList.add("input-error");
        return;
}
    guessCount++;
    const guessesRemaining = maxGuesses - guessCount;
        guessCounter.textContent = `Guesses Remaining: ${guessesRemaining}`;
    const guessRow = document.createElement("div");
        guessRow.classList.add("guess-row");
    const result = evaluateGuess(guess);
    const revealTime = revealDelay + ((codeLength - 1) * revealSpeed);
        for (let i = 0; i < guess.length; i++) {
    const digit = document.createElement("div");
        digit.classList.add("digit");
        digit.textContent = guess[i];
        digit.style.visibility = "hidden";
        guessRow.appendChild(digit);
}
guessHistory.prepend(guessRow);
// Disable input while revealing
submitGuess.disabled = true;
guessInput.disabled = true;
//Reveal the tiles one by one
const digits = guessRow.querySelectorAll(".digit");
digits.forEach((digit, index) => {
    setTimeout(() => {
        digit.style.visibility = "visible";
        digit.classList.add(result[index]);
        digit.classList.add("reveal");
    }, revealDelay + index * revealSpeed);
});

// Wait until all tiles have finished revealing
setTimeout(() => {

    // Check for a win
    if (checkWin(result)) {

        gameWon = true;

        // Pop all the tiles
digits.forEach((digit, index) => {
    setTimeout(() => {
        digit.classList.add("pop");
    }, index * 70);
});

    // Wait for the pop animation before changing screen
    setTimeout(() => {
        recordGameResult(true, guessCount);
        showVictoryScreen();
    }, 700);

    return;

    }

    // Check for game over
    if (guessCount >= maxGuesses) {

    // Shake the whole row
    guessRow.classList.add("shake");

    // Wait for the shake animation
    setTimeout(() => {
        recordGameResult(false, guessCount);
        showGameOverScreen();
    }, 700);

    return;

    }

    // Otherwise, continue the game
    submitGuess.disabled = false;
    guessInput.disabled = false;

    guessInput.value = "";
    guessInput.focus();

}, revealTime + endPause);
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
    guessError.textContent = "";
    guessInput.classList.remove("input-error");
});

function checkWin(result) {
    return result.every(status => status === "correct");
}

function showVictoryScreen() {
    finalCode.innerHTML = "";
    for (const number of secretCode) {
    const digit = document.createElement("div");
    digit.classList.add("digit");
    digit.classList.add("correct");
    digit.textContent = number;
    finalCode.appendChild(digit);

}
    finalGuesses.textContent = `Solved in ${guessCount} guesses`;
    showScreen(victoryScreen);
}
playAgain.addEventListener("click", () => {
    generateSecretCode();
    submitGuess.disabled = false;
    guessInput.disabled = false;
    guessInput.value = "";
    guessInput.focus();
});

victoryHome.addEventListener("click", () => {
    showScreen(homeScreen);
});

//gameover functionality
function showGameOverScreen() {

    gameOverCode.innerHTML = "";

    for (const number of secretCode) {

        const digit = document.createElement("div");

        digit.classList.add("digit");
        digit.classList.add("secret-digit");

        digit.textContent = number;

        gameOverCode.appendChild(digit);

    }
    showScreen(gameOverScreen);
}

tryAgain.addEventListener("click", () => {
    generateSecretCode();
    submitGuess.disabled = false;
    guessInput.disabled = false;
    guessInput.value = "";
    guessInput.focus();
});

gameOverHome.addEventListener("click", () => {
    showScreen(homeScreen);
});

statisticsButton.addEventListener("click", () => {
    updateStatisticsScreen();
    showScreen(statisticsScreen);
});

statsBack.addEventListener("click", () => {
    showScreen(homeScreen);

});

function updateStatisticsScreen() {
    statsPlayed.textContent = statistics.played;
    statsWon.textContent = statistics.won;
    const winRate = statistics.played === 0
        ? 0
        : Math.round((statistics.won / statistics.played) * 100);
    statsRate.textContent = `${winRate}%`;
    statsCurrent.textContent = statistics.currentStreak;
    statsBest.textContent = statistics.bestStreak;
    const average = statistics.won === 0
        ? 0
        : (statistics.totalGuesses / statistics.won).toFixed(1);
    statsAverage.textContent = average;
}

function saveStatistics() {
    localStorage.setItem("statistics", JSON.stringify(statistics));
}

function recordGameResult(won, guessesUsed) {

    if (statisticsRecorded) return;
    statisticsRecorded = true;
    statistics.played++;
    statistics.totalGuesses += guessesUsed;

    if (won) {
        statistics.won++;
        statistics.currentStreak++;
        if (statistics.currentStreak > statistics.bestStreak) {
            statistics.bestStreak = statistics.currentStreak;
        }
    } else {
        statistics.currentStreak = 0;
    }
    saveStatistics();
}