//Screen elements
const homeScreen = document.getElementById("home-screen");
const playScreen = document.getElementById("play-screen");
const practiceScreen = document.getElementById("practice-screen");
const gameScreen = document.getElementById("game-screen");
const loadingScreen = document.getElementById("loading-screen");
const victoryScreen = document.getElementById("victory-screen");
const gameOverScreen = document.getElementById("gameover-screen");
const statisticsScreen = document.getElementById("statistics-screen");
const settingsScreen = document.getElementById("settings-screen");

//Settings screen elements
const soundToggle = document.getElementById("soundToggle");
const confettiToggle = document.getElementById("confettiToggle");
const animationToggle = document.getElementById("animationToggle");
const settingsBack = document.getElementById("settingsBack");

//Button elements
const playButton = document.getElementById("playButton");
const practiceButton = document.getElementById("practiceButton");
const lengthButtons = document.querySelectorAll(".length-button");
const practiceBack = document.getElementById("practiceBack");
const backHome = document.getElementById("backHome");
const statsBack = document.getElementById("statsBack");
const statisticsButton = document.getElementById("statisticsButton");
const settingsButton = document.getElementById("settingsButton");
const settingsBackButton = document.getElementById("settingsBack");

//guess screen elements
const guessInput = document.getElementById("guessInput");
const submitGuess = document.getElementById("submitGuess");
const guessCounter = document.getElementById("guessCounter");
const guessHistory = document.getElementById("guessHistory");
const guessError = document.getElementById("guessError");

const guessLimits = {
    3: 6,
    4: 8,
    5: 10,
    6: 12,
    7: 12
};

//Animation timing
const revealDelay = 150;
const revealSpeed = 250;
const endPause = 800;
const gameTransitionDelay = 800;
const gameoverScreenDelay = 700;
const victoryTilePopSpeed = 120;
const victoryAnimationDelay = 250;
const confettiDuration = 4000;
const LaunchConfettiDelay = 700;

//victory screen elements
const finalCode = document.getElementById("finalCode");
const finalGuesses = document.getElementById("finalGuesses");
const playAgain = document.getElementById("playAgain");
const victoryHome = document.getElementById("victoryHome");
const confetti = document.getElementById("confetti");
const confettiAmount = 200;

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

//Settings
let settings = JSON.parse(localStorage.getItem("settings")) || {
    sound: true,
    confetti: true,
    animations: true
};



// Sound effects
const sounds = {
    click: new Audio("sounds/click.mp3"),
    click2: new Audio("sounds/click2.mp3"),
    reveal: new Audio("sounds/reveal.mp3"),
    correct: new Audio("sounds/correct.mp3"),
    misplaced: new Audio("sounds/misplaced.mp3"),
    wrong: new Audio("sounds/wrong.mp3"),
    victory: new Audio("sounds/victory.mp3"),
    gameOver: new Audio("sounds/gameover.mp3")
};

// Sound volume settings
sounds.click.volume = 0.3;
sounds.reveal.volume = 0.2;
sounds.correct.volume = 0.5;
sounds.misplaced.volume = 0.4;
sounds.victory.volume = 0.7;
sounds.gameOver.volume = 0.7;


console.log("Loading:", loadingScreen);
console.log("Game:", gameScreen);

function saveSettings() {
    localStorage.setItem("settings", JSON.stringify(settings));
}




function showScreen(screenToShow) {

document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.add("hidden");
    });

    screenToShow.classList.remove("hidden");
}
playButton.addEventListener("click", () => {
    playSound(sounds.click2);
    showScreen(playScreen);
});
practiceButton.addEventListener("click", () => {
    playSound(sounds.click2);
    showScreen(practiceScreen);
});
backHome.addEventListener("click", () => {
    playSound(sounds.click2);
    showScreen(homeScreen);
});

practiceBack.addEventListener("click", () => {
    playSound(sounds.click2);
    showScreen(homeScreen);
});
settingsButton.addEventListener("click", () => {
    playSound(sounds.click2);
    showScreen(settingsScreen);
});
settingsBackButton.addEventListener("click", () => {
    playSound(sounds.click2);
    showScreen(homeScreen);
});    


lengthButtons.forEach(button => {

    button.addEventListener("click", () => {
        playSound(sounds.click2);
        codeLength = Number(button.dataset.length);

        generateSecretCode();

    });

});

function resetGameUI() {
    guessHistory.innerHTML = "";
    guessInput.value = "";
    guessInput.disabled = false;
    submitGuess.disabled = true;
    guessError.textContent = "";
    guessInput.classList.remove("input-error");
}


function generateSecretCode() {
    secretCode = "";
    for (let i = 0; i < codeLength; i++) {
        secretCode += Math.floor(Math.random() * 10);
    }
    guessCount = 0;
    gameWon = false;
    statisticsRecorded = false;
    maxGuesses = guessLimits[codeLength];
    console.log("codeLength:", codeLength);
    console.log("maxGuesses:", maxGuesses);

    guessCounter.textContent = `Guesses Remaining: ${maxGuesses}`;

    resetGameUI();

        startGameTransition();
        console.log("Secret Code:", secretCode);

}
submitGuess.addEventListener("click", () => {
    playSound(sounds.click2);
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
    const revealTime = settings.animations
    ? revealDelay + ((codeLength - 1) * revealSpeed)
    : 0;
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

// Reveal the tiles
const digits = guessRow.querySelectorAll(".digit");
digits.forEach((digit, index) => {
    const delay = settings.animations
        ? revealDelay + index * revealSpeed
        : 0;
    setTimeout(() => {
        if (result[index] === "correct") {
            playSound(sounds.correct);
        } else if (result[index] === "misplaced") {
            playSound(sounds.misplaced);
//        } else {
//            playSound(sounds.wrong);
        }
        digit.style.visibility = "visible";
        digit.classList.add(result[index]);
        if (settings.animations) {
            digit.classList.add("reveal");
        }
    }, delay);
});

// Wait until all tiles have finished revealing
setTimeout(() => {

// Check for a win
    if (checkWin(result)) {
    gameWon = true;
    showVictoryScreen();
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
}, gameoverScreenDelay);

    return;

    }

    // Otherwise, continue the game
    guessInput.disabled = false;
    guessInput.value = "";
    submitGuess.disabled = true;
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
        guessInput.focus();
}, gameTransitionDelay);
}
guessInput.addEventListener("input", () => {
    guessInput.value = guessInput.value.replace(/\D/g, "");
    guessError.textContent = "";
    guessInput.classList.remove("input-error");
    submitGuess.disabled =
    guessInput.value.length !== codeLength;
});
guessInput.addEventListener("keydown", (event) => {
    if (
        event.key === "Enter" &&
        !submitGuess.disabled
    ) {
        submitGuess.click();
        playSound(sounds.click2);
    }
});    


function checkWin(result) {
    return result.every(status => status === "correct");
}

function showVictoryScreen() {
        setTimeout(() => {
        recordGameResult(true, guessCount);
    finalCode.innerHTML = "";
    for (const number of secretCode) {
    const digit = document.createElement("div");
    digit.classList.add("digit");
    digit.classList.add("correct");
    digit.textContent = number;
    finalCode.appendChild(digit);
}
// Pop all the tiles
const digits = finalCode.querySelectorAll(".digit");
setTimeout(() => {
    digits.forEach((digit, index) => {
        setTimeout(() => {
            digit.classList.add("pop");
        }, index * victoryTilePopSpeed);
    });
}, victoryAnimationDelay);
    finalGuesses.textContent = `Solved in ${guessCount} guesses`;
    playSound(sounds.victory);
    showScreen(victoryScreen);
    if (settings.confetti) {
    launchConfetti();
}
        }, LaunchConfettiDelay);
}



playAgain.addEventListener("click", () => {
    generateSecretCode();
});

victoryHome.addEventListener("click", () => {
    playSound(sounds.click2);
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
    playSound(sounds.gameOver);
    showScreen(gameOverScreen);
}

tryAgain.addEventListener("click", () => {
    playSound(sounds.click2);
    generateSecretCode();
});

gameOverHome.addEventListener("click", () => {
    playSound(sounds.click2);
    showScreen(homeScreen);
});

statisticsButton.addEventListener("click", () => {
    playSound(sounds.click2);
    updateStatisticsScreen();
    showScreen(statisticsScreen);
});

statsBack.addEventListener("click", () => {
    playSound(sounds.click2);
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

function launchConfetti() {

    confetti.innerHTML = "";

    const colours = [
        "#34C759",
        "#FF9F0A",
        "#FFFFFF",
        "#8E8E93"
    ];

    for (let i = 0; i < confettiAmount; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.background =
            colours[Math.floor(Math.random() * colours.length)];

        piece.style.animationDelay =
            Math.random() * 0.5 + "s";

        piece.style.animationDuration =
            2 + Math.random() * 2 + "s";

        confetti.appendChild(piece);

    }

    setTimeout(() => {

        confetti.innerHTML = "";

    }, confettiDuration);

}

function playSound(sound) {
    if (!settings.sound) return;
    sound.currentTime = 0;
    sound.play().catch(() => {});
}

settingsButton.addEventListener("click", () => {

    soundToggle.checked = settings.sound;
    confettiToggle.checked = settings.confetti;
    animationToggle.checked = settings.animations;

    showScreen(settingsScreen);

});

soundToggle.addEventListener("change", () => {

    settings.sound = soundToggle.checked;
    saveSettings();

});

confettiToggle.addEventListener("change", () => {

    settings.confetti = confettiToggle.checked;
    saveSettings();

});

animationToggle.addEventListener("change", () => {

    settings.animations = animationToggle.checked;
    saveSettings();

});
