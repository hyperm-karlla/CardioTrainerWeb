// ==========================================
// Cardio Trainer Pro Web
// timer.js
// ==========================================

let interval = null;
let running = false;

// ----------------------------
// Timer starten
// ----------------------------

function startTimer() {

    if (running)
        return;

    running = true;

    interval = setInterval(tick, 1000);

}

// ----------------------------
// Timer pausieren
// ----------------------------

function pauseTimer() {

    if (!running)
        return;

    clearInterval(interval);

    interval = null;

    running = false;

}

// ----------------------------
// Timer stoppen
// ----------------------------

function stopTimer() {

    clearInterval(interval);

    interval = null;

    running = false;

    if (workout) {

        resetTimer(workout.workTime);

    }

}

// ----------------------------
// Timer zurücksetzen
// ----------------------------

function resetTimer(seconds) {

    remainingSeconds = seconds;

    updateDisplay();

}

// ----------------------------
// Ein Timer-Tick
// ----------------------------

function tick() {

    if (remainingSeconds > 0) {

        remainingSeconds--;

        updateDisplay();

        return;

    }

    clearInterval(interval);

    interval = null;

    running = false;

    nextPhase();

}