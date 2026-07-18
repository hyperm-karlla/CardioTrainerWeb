// ==========================================
// Cardio Trainer Pro Web
// app.js
// ==========================================

// ----------------------------
// HTML Elemente
// ----------------------------

const phase = document.getElementById("phase");
const timer = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");

const exerciseName = document.getElementById("exerciseName");
const exerciseImage = document.getElementById("exerciseImage");
const description = document.getElementById("description");

const round = document.getElementById("round");
const remainingTime = document.getElementById("remainingTime");

const startButton = document.getElementById("startButton");
const pauseButton = document.getElementById("pauseButton");
const stopButton = document.getElementById("stopButton");

// ----------------------------
// Gemeinsame Variablen
// ----------------------------

let remainingSeconds = 0;

// ----------------------------
// Buttons
// ----------------------------

startButton.addEventListener("click", () => {

    if (currentPhase === PHASES.IDLE) {

        startWorkout();

    } else {

        startTimer();

    }

});

pauseButton.addEventListener("click", () => {

    pauseTimer();

});

stopButton.addEventListener("click", () => {

    stopTimer();

    initializeWorkout();

});

// ----------------------------
// Tastatur
// ----------------------------

document.addEventListener("keydown", (event) => {

    if (event.code !== "Space")
        return;

    event.preventDefault();

    if (running) {

        pauseTimer();

    } else {

        if (currentPhase === PHASES.IDLE) {

            startWorkout();

        } else {

            startTimer();

        }

    }

});

// ----------------------------
// Anwendung starten
// ----------------------------

loadWorkout();