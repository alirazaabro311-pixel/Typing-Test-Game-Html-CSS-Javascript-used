"use strict";

/*=========================================================
                    DOM ELEMENTS
=========================================================*/

const paragraph = document.getElementById("paragraph");
const inputField = document.getElementById("inputField");

const timer = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");

const wpm = document.getElementById("wpm");
const accuracy = document.getElementById("accuracy");
const mistakes = document.getElementById("mistakes");
const correct = document.getElementById("correct");
const characters = document.getElementById("characters");
const bestScore = document.getElementById("bestScore");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const themeBtn = document.getElementById("themeBtn");

const difficulty = document.getElementById("difficulty");

const resultPopup = document.getElementById("resultPopup");

const finalWPM = document.getElementById("finalWPM");
const finalAccuracy = document.getElementById("finalAccuracy");
const finalMistakes = document.getElementById("finalMistakes");

const resultEmoji = document.getElementById("resultEmoji");

const closePopup = document.getElementById("closePopup");

const historyList = document.getElementById("historyList");

const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");
const finishSound = document.getElementById("finishSound");


/*=========================================================
                    GAME STATE
=========================================================*/

const state = {

    currentParagraph : "",

    timer : 60,

    timerID : null,

    timerStarted : false,

    currentIndex : 0,

    totalTyped : 0,

    correctChars : 0,

    wrongChars : 0,

    isGameFinished : false

};


/*=========================================================
                LOCAL STORAGE
=========================================================*/

const STORAGE = {

    BEST : "typingBestScore",

    HISTORY : "typingHistory",

    THEME : "typingTheme"

};


/*=========================================================
                PARAGRAPH DATABASE
=========================================================*/

const paragraphs = {

easy : [

"The sun rises in the east every morning.",

"I enjoy playing games with my friends.",

"Practice typing every day to improve speed.",

"Reading books helps us learn new things.",

"Computers make many tasks easier."

],

medium : [

"JavaScript allows developers to build interactive web applications with dynamic content.",

"Typing accurately is more important than typing quickly because accuracy leads to better productivity.",

"Consistent practice improves typing speed confidence and overall computer skills.",

"Learning web development opens many exciting career opportunities around the world."

],

hard : [

"Artificial intelligence and machine learning are transforming industries by improving automation predictive analytics and intelligent decision making across various business sectors.",

"The quick brown fox jumps over the lazy dog while experienced programmers develop efficient scalable secure and maintainable software applications every day.",

"Professional software engineers continuously improve their coding skills by solving challenging problems reviewing code collaborating with teammates and learning modern technologies."

]

};


/*=========================================================
            HELPER FUNCTIONS
=========================================================*/

function randomNumber(max){

    return Math.floor(Math.random()*max);

}


function getParagraphArray(){

    return paragraphs[difficulty.value];

}


function playSound(sound){

    if(!sound) return;

    sound.currentTime = 0;

    sound.play().catch(()=>{});

}


function saveData(key,data){

    localStorage.setItem(

        key,

        JSON.stringify(data)

    );

}


function loadData(key,defaultValue){

    const data = localStorage.getItem(key);

    return data ? JSON.parse(data) : defaultValue;

}


/*=========================================================
                RESET GAME STATE
=========================================================*/

function resetState(){

    state.timer = 60;

    state.timerStarted = false;

    state.currentIndex = 0;

    state.totalTyped = 0;

    state.correctChars = 0;

    state.wrongChars = 0;

    state.isGameFinished = false;

    clearInterval(state.timerID);

}


/*=========================================================
                RESET STATISTICS
=========================================================*/

function resetStatistics(){

    timer.textContent = "60";

    wpm.textContent = "0";

    accuracy.textContent = "100%";

    mistakes.textContent = "0";

    correct.textContent = "0";

    characters.textContent = "0";

    progressBar.style.width = "0%";

}


/*=========================================================
                BEST SCORE
=========================================================*/

function loadBestScore(){

    bestScore.textContent =

    loadData(STORAGE.BEST,0);

}


/*=========================================================
                HISTORY
=========================================================*/

function loadHistory(){

    const history =

    loadData(STORAGE.HISTORY,[]);

    historyList.innerHTML="";

    if(history.length===0){

        historyList.innerHTML=

        "<li>No history available.</li>";

        return;

    }

    history.forEach(item=>{

        const li=document.createElement("li");

        li.innerHTML=

        `<strong>${item.date}</strong><br>

        ⚡ WPM : ${item.wpm}

        | 🎯 Accuracy : ${item.accuracy}

        | ❌ Mistakes : ${item.mistakes}`;

        historyList.appendChild(li);

    });

}


/*=========================================================
            LOAD SAVED THEME
=========================================================*/

function loadTheme(){

    if(loadData(STORAGE.THEME,"light")==="dark"){

        document.body.classList.add("dark");

        themeBtn.innerHTML="☀️ Light Mode";

    }

}
/*=========================================================
                LOAD RANDOM PARAGRAPH
=========================================================*/

function loadParagraph() {

    const list = getParagraphArray();

    const randomIndex = randomNumber(list.length);

    state.currentParagraph = list[randomIndex];

    renderParagraph();

}


/*=========================================================
                RENDER PARAGRAPH
=========================================================*/

function renderParagraph() {

    paragraph.innerHTML = "";

    state.currentParagraph.split("").forEach(character => {

        const span = document.createElement("span");

        span.textContent = character;

        paragraph.appendChild(span);

    });

    const spans = paragraph.querySelectorAll("span");

    if (spans.length > 0) {

        spans[0].classList.add("current");

    }

}


/*=========================================================
                CLEAR INPUT
=========================================================*/

function clearInput() {

    inputField.value = "";

    inputField.focus();

}


/*=========================================================
                ENABLE GAME
=========================================================*/

function enableGame() {

    inputField.disabled = false;

    inputField.focus();

}


/*=========================================================
                DISABLE GAME
=========================================================*/

function disableGame() {

    inputField.disabled = true;

}


/*=========================================================
                START GAME
=========================================================*/

function startGame() {

    resetState();

    resetStatistics();

    loadParagraph();

    enableGame();

    clearInput();

    resultPopup.style.display = "none";

}


/*=========================================================
                RESTART GAME
=========================================================*/

function restartGame() {

    startGame();

}


/*=========================================================
                THEME TOGGLE
=========================================================*/

function toggleTheme() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.innerHTML = "☀️ Light Mode";

        saveData(STORAGE.THEME, "dark");

    }

    else {

        themeBtn.innerHTML = "🌙 Dark Mode";

        saveData(STORAGE.THEME, "light");

    }

}


/*=========================================================
                CLOSE RESULT POPUP
=========================================================*/

function closeResultPopup() {

    resultPopup.style.display = "none";

}


/*=========================================================
                PREVENT CHEATING
=========================================================*/

inputField.addEventListener("paste", function (e) {

    e.preventDefault();

});

inputField.addEventListener("drop", function (e) {

    e.preventDefault();

});

inputField.addEventListener("contextmenu", function (e) {

    e.preventDefault();

});


/*=========================================================
                BUTTON EVENTS
=========================================================*/

startBtn.addEventListener("click", startGame);

restartBtn.addEventListener("click", restartGame);

themeBtn.addEventListener("click", toggleTheme);

difficulty.addEventListener("change", loadParagraph);

closePopup.addEventListener("click", closeResultPopup);


/*=========================================================
                WINDOW EVENTS
=========================================================*/

window.addEventListener("click", function () {

    if (!inputField.disabled) {

        inputField.focus();

    }

});


window.addEventListener("beforeunload", function (e) {

    if (state.timerStarted && !state.isGameFinished) {

        e.preventDefault();

        e.returnValue = "";

    }

});


/*=========================================================
                INITIALIZE APPLICATION
=========================================================*/

function initializeApp() {

    disableGame();

    loadBestScore();

    loadHistory();

    loadTheme();

    loadParagraph();

}


initializeApp();
/*=========================================================
                START TIMER IF NEEDED
=========================================================*/

function startTimerIfNeeded() {

    if (state.timerStarted) return;

    state.timerStarted = true;

    startTimer();

}


/*=========================================================
                UPDATE CURRENT HIGHLIGHT
=========================================================*/

function updateCurrentCharacter(spans) {

    spans.forEach(span => span.classList.remove("current"));

    if (state.currentIndex < spans.length) {

        spans[state.currentIndex].classList.add("current");

    }

}


/*=========================================================
                UPDATE CHARACTER COLORS
=========================================================*/

function updateCharacterColors(spans, typedText) {

    state.correctChars = 0;

    state.wrongChars = 0;

    for (let i = 0; i < spans.length; i++) {

        spans[i].classList.remove("correct");
        spans[i].classList.remove("wrong");

    }

    for (let i = 0; i < typedText.length; i++) {

        if (!spans[i]) break;

        if (typedText[i] === state.currentParagraph[i]) {

            spans[i].classList.add("correct");

            state.correctChars++;

        }

        else {

            spans[i].classList.add("wrong");

            state.wrongChars++;

        }

    }

}


/*=========================================================
                UPDATE STATISTICS
=========================================================*/

function updateStatistics() {

    state.totalTyped = inputField.value.length;

    characters.textContent = state.totalTyped;

    correct.textContent = state.correctChars;

    mistakes.textContent = state.wrongChars;

}


/*=========================================================
                PLAY KEY SOUND
=========================================================*/

function playTypingSound() {

    if (state.currentIndex === 0) return;

    const typedCharacter =

        inputField.value[state.currentIndex - 1];

    const actualCharacter =

        state.currentParagraph[state.currentIndex - 1];

    if (typedCharacter === actualCharacter) {

        playSound(correctSound);

    }

    else {

        playSound(wrongSound);

    }

}


/*=========================================================
                CHECK FINISHED
=========================================================*/

function checkCompletion() {

    if (state.currentIndex >= state.currentParagraph.length) {

        finishGame();

    }

}


/*=========================================================
                MAIN TYPING ENGINE
=========================================================*/

function typingEngine() {

    if (state.isGameFinished) return;

    startTimerIfNeeded();

    const typedText = inputField.value;

    const spans = paragraph.querySelectorAll("span");

    state.currentIndex = typedText.length;

    updateCharacterColors(spans, typedText);

    updateCurrentCharacter(spans);

    updateStatistics();

    playTypingSound();

    calculateAccuracy();

    calculateWPM();

    updateProgressBar();

    checkCompletion();

}


/*=========================================================
                INPUT EVENT
=========================================================*/

inputField.addEventListener("input", typingEngine);
/*=========================================================
                START TIMER
=========================================================*/

function startTimer() {

    state.timerID = setInterval(() => {

        state.timer--;

        timer.textContent = state.timer;

        updateProgressBar();

        if (state.timer <= 0) {

            finishGame();

        }

    }, 1000);

}


/*=========================================================
                CALCULATE WPM
=========================================================*/

function calculateWPM() {

    const elapsedSeconds = 60 - state.timer;

    if (elapsedSeconds <= 0) {

        wpm.textContent = "0";

        return;

    }

    const minutes = elapsedSeconds / 60;

    const wordsTyped = state.correctChars / 5;

    const speed = Math.round(wordsTyped / minutes);

    wpm.textContent = Math.max(speed, 0);

}


/*=========================================================
                CALCULATE ACCURACY
=========================================================*/

function calculateAccuracy() {

    if (state.totalTyped === 0) {

        accuracy.textContent = "100%";

        return;

    }

    const percent = Math.round(

        (state.correctChars / state.totalTyped) * 100

    );

    accuracy.textContent = percent + "%";

}


/*=========================================================
                UPDATE PROGRESS BAR
=========================================================*/

function updateProgressBar() {

    const progress =

        (state.currentIndex /

        state.currentParagraph.length) * 100;

    progressBar.style.width =

        Math.min(progress, 100) + "%";

}


/*=========================================================
                GET EMOJI RATING
=========================================================*/

function getEmojiRating(score) {

    if (score >= 80) return "🏆 Excellent";

    if (score >= 60) return "😃 Great";

    if (score >= 40) return "🙂 Good";

    if (score >= 20) return "😐 Average";

    return "😢 Keep Practicing";

}


/*=========================================================
                SAVE BEST SCORE
=========================================================*/

function updateBestScore() {

    let best = loadData(STORAGE.BEST, 0);

    const current = Number(wpm.textContent);

    if (current > best) {

        best = current;

        saveData(STORAGE.BEST, best);

    }

    bestScore.textContent = best;

}


/*=========================================================
                SAVE HISTORY
=========================================================*/

function saveHistory() {

    const history =

        loadData(STORAGE.HISTORY, []);

    history.unshift({

        date: new Date().toLocaleString(),

        wpm: wpm.textContent,

        accuracy: accuracy.textContent,

        mistakes: mistakes.textContent

    });

    if (history.length > 10) {

        history.pop();

    }

    saveData(STORAGE.HISTORY, history);

}


/*=========================================================
                FINISH GAME
=========================================================*/

function finishGame() {

    if (state.isGameFinished) return;

    state.isGameFinished = true;

    clearInterval(state.timerID);

    disableGame();

    playSound(finishSound);

    updateBestScore();

    saveHistory();

    loadHistory();

    finalWPM.textContent = wpm.textContent;

    finalAccuracy.textContent = accuracy.textContent;

    finalMistakes.textContent = mistakes.textContent;

    resultEmoji.textContent =

        getEmojiRating(

            Number(wpm.textContent)

        );

    resultPopup.style.display = "flex";

}
/*=========================================================
                RESTART GAME
=========================================================*/

function restartGame() {

    clearInterval(state.timerID);

    resetState();

    resetStatistics();

    loadParagraph();

    inputField.value = "";

    enableGame();

    resultPopup.style.display = "none";

}


/*=========================================================
                CONFETTI CELEBRATION
=========================================================*/

function launchConfetti() {

    for (let i = 0; i < 80; i++) {

        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left = Math.random() * window.innerWidth + "px";

        confetti.style.animationDuration =
            (Math.random() * 2 + 2) + "s";

        confetti.style.background =
            `hsl(${Math.random() * 360},100%,50%)`;

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 4000);

    }

}


/*=========================================================
                ENHANCE FINISH GAME
=========================================================*/

const originalFinishGame = finishGame;

finishGame = function () {

    originalFinishGame();

    launchConfetti();

};


/*=========================================================
                KEYBOARD SHORTCUTS
=========================================================*/

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        inputField.blur();

    }

    if (e.key === "F2") {

        e.preventDefault();

        restartGame();

    }

    if (e.ctrlKey && e.key === "r") {

        e.preventDefault();

        restartGame();

    }

    if (e.ctrlKey && e.key === "Enter") {

        e.preventDefault();

        startGame();

    }

});


/*=========================================================
                AUTO FOCUS
=========================================================*/

window.addEventListener("click", function () {

    if (!inputField.disabled) {

        inputField.focus();

    }

});


/*=========================================================
                WINDOW BLUR / FOCUS
=========================================================*/

window.addEventListener("blur", function () {

    if (state.timerStarted && !state.isGameFinished) {

        clearInterval(state.timerID);

    }

});


window.addEventListener("focus", function () {

    if (
        state.timerStarted &&
        !state.isGameFinished &&
        state.timer > 0
    ) {

        startTimer();

    }

});


/*=========================================================
                BUTTON EVENTS
=========================================================*/

restartBtn.addEventListener("click", restartGame);

closePopup.addEventListener("click", function () {

    resultPopup.style.display = "none";

});


/*=========================================================
                ANIMATION CLASSES
=========================================================*/

document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mouseenter", function () {

        this.style.transform = "translateY(-10px) scale(1.05)";

    });

    card.addEventListener("mouseleave", function () {

        this.style.transform = "translateY(0px) scale(1)";

    });

});


/*=========================================================
                SAVE THEME
=========================================================*/

themeBtn.addEventListener("click", function () {

    if (document.body.classList.contains("dark")) {

        saveData(STORAGE.THEME, "dark");

    }

    else {

        saveData(STORAGE.THEME, "light");

    }

});


/*=========================================================
                FINAL INITIALIZATION
=========================================================*/

window.addEventListener("load", function () {

    loadBestScore();

    loadHistory();

    loadTheme();

});


console.log("Typing Speed Test Loaded Successfully!");