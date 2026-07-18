// ==========================================
// Cardio Trainer Pro Web
// ui.js
// ==========================================

// ----------------------------
// Phase anzeigen
// ----------------------------

function setPhase(newPhase) {

    currentPhase = newPhase;

    switch (newPhase) {

        case PHASES.IDLE:

            phase.textContent = "BEREIT";
            phase.style.color = "#00D26A";
            break;

        case PHASES.PREPARE:

            phase.textContent = "VORBEREITUNG";
            phase.style.color = "#FFD54F";
            break;

        case PHASES.WORK:

            phase.textContent = "BELASTUNG";
            phase.style.color = "#00D26A";
            break;

        case PHASES.REST:

            phase.textContent = "PAUSE";
            phase.style.color = "#4FC3F7";
            break;

        case PHASES.FINISHED:

            phase.textContent = "FERTIG";
            phase.style.color = "#FF5252";
            break;

    }

}

// ----------------------------
// Timer aktualisieren
// ----------------------------

function updateDisplay() {

    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;

    timer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    updateProgress();

}

// ----------------------------
// Fortschrittsbalken
// ----------------------------

function updateProgress() {

    if (!workout)
        return;

    const percent =
        ((workout.workTime - remainingSeconds) / workout.workTime) * 100;

    progressBar.style.width = percent + "%";

}

// ----------------------------
// Übung anzeigen
// ----------------------------

function showExercise(index) {

    const exercise = workout.exercises[index];

    exerciseName.textContent = exercise.name;

    exerciseImage.src = exercise.image;

    description.textContent = exercise.description;

}

// ----------------------------
// Runde anzeigen
// ----------------------------

function updateRound(currentRound) {

    round.textContent =
        `${currentRound} / ${workout.rounds}`;

}

// ----------------------------
// Nächste Übung anzeigen
// ----------------------------

function updateNextExercise(index) {

    const nextExerciseLabel =
        document.getElementById("nextExercise");

    if (index >= workout.exercises.length) {

        nextExerciseLabel.textContent = "-";

        return;

    }

    nextExerciseLabel.textContent =
        workout.exercises[index].name;

}

// ----------------------------
// Verbleibende Trainingszeit
// ----------------------------

function updateRemainingTime(text) {

    remainingTime.textContent = text;

}