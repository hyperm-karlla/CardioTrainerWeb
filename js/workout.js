// ==========================================
// Cardio Trainer Pro Web
// workout.js
// ==========================================

let workout = null;

let currentRound = 1;
let currentExercise = 0;

// ----------------------------
// Trainingsphasen
// ----------------------------

const PHASES = {

    IDLE: "idle",

    PREPARE: "prepare",

    WORK: "work",

    REST: "rest",

    FINISHED: "finished"

};

let currentPhase = PHASES.IDLE;

// ----------------------------
// Workout laden
// ----------------------------

async function loadWorkout() {

    try {

        const response = await fetch("data/workout.json");

        if (!response.ok)
            throw new Error("workout.json konnte nicht geladen werden.");

        workout = await response.json();

        initializeWorkout();

    }
    catch (error) {

        console.error(error);

    }

}

// ----------------------------
// Initialisierung
// ----------------------------

function initializeWorkout() {

    currentRound = 1;
    currentExercise = 0;

    showExercise(currentExercise);

    updateRound(currentRound);

    updateNextExercise(currentExercise + 1);

    updateRemainingTime("Bereit");

    setPhase(PHASES.IDLE);

    resetTimer(workout.workTime);

}

// ----------------------------
// Training starten
// ----------------------------

function startWorkout() {

    if (currentPhase !== PHASES.IDLE)
        return;

    setPhase(PHASES.PREPARE);

    resetTimer(workout.prepareTime);

    startTimer();

}

// ----------------------------
// Nächste Phase
// ----------------------------

function nextPhase() {

    switch (currentPhase) {

        case PHASES.PREPARE:

            setPhase(PHASES.WORK);

            resetTimer(workout.workTime);

            startTimer();

            break;

        case PHASES.WORK:

            setPhase(PHASES.REST);

            resetTimer(workout.restTime);

            startTimer();

            break;

        case PHASES.REST:

            nextExercise();

            break;

    }

}

// ----------------------------
// Nächste Übung
// ----------------------------

function nextExercise() {

    currentExercise++;

    if (currentExercise >= workout.exercises.length) {

        currentExercise = 0;

        nextRound();

        return;

    }

    showExercise(currentExercise);

    updateNextExercise(currentExercise + 1);

    setPhase(PHASES.PREPARE);

    resetTimer(workout.prepareTime);

    startTimer();

}

// ----------------------------
// Nächste Runde
// ----------------------------

function nextRound() {

    currentRound++;

    if (currentRound > workout.rounds) {

        finishWorkout();

        return;

    }

    updateRound(currentRound);

    currentExercise = 0;

    showExercise(currentExercise);

    updateNextExercise(currentExercise + 1);

    setPhase(PHASES.PREPARE);

    resetTimer(workout.prepareTime);

    startTimer();

}

// ----------------------------
// Training beendet
// ----------------------------

function finishWorkout() {

    stopTimer();

    setPhase(PHASES.FINISHED);

    updateRemainingTime("Fertig");

    updateNextExercise(workout.exercises.length);

}