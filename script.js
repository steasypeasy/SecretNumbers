const homeScreen = document.getElementById("home-screen");
const playScreen = document.getElementById("play-screen");
const practiceScreen = document.getElementById("practice-screen");

const playButton = document.getElementById("playButton");
const backHome = document.getElementById("backHome");

const practiceButton = document.getElementById("practiceButton");
const practiceBack = document.getElementById("practiceBack");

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

console.log("Script loaded successfully");

practiceBack.addEventListener("click", () => {
    console.log("Practice Back clicked");
    showScreen(homeScreen);
});