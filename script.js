// script.js
document.addEventListener('DOMContentLoaded', () => {
    const timerDisplay = document.getElementById('timer-display');
    const timerModeRadios = document.querySelectorAll('input[name="timer-mode"]');
    const startPauseButton = document.getElementById('start-pause-button');
    const startButtonText = startPauseButton.querySelector('span:last-child');
    const startButtonIcon = startPauseButton.querySelector('span:first-child');
    const resetButton = document.getElementById('reset-button');
    const circle = document.querySelector('.stroke-primary');

    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;
    circle.style.strokeDasharray = circumference;

    let timer;
    let timeInSeconds = 25 * 60;
    let isPaused = true;

    const timeSettings = {
        'Focus': 25 * 60,
        'Short Break': 5 * 60,
        'Long Break': 15 * 60
    };

    function updateDisplay(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    function setProgress(seconds, totalSeconds) {
        const offset = circumference - (seconds / totalSeconds) * circumference;
        circle.style.strokeDashoffset = offset;
    }

    function startTimer() {
        isPaused = false;
        startButtonText.textContent = '暂停';
        startButtonIcon.textContent = 'pause';
        timer = setInterval(() => {
            if (timeInSeconds > 0) {
                timeInSeconds--;
                updateDisplay(timeInSeconds);
                setProgress(timeInSeconds, timeSettings[document.querySelector('input[name="timer-mode"]:checked').value]);
            } else {
                clearInterval(timer);
                alert('Time is up!');
                resetTimer();
            }
        }, 1000);
    }

    function pauseTimer() {
        isPaused = true;
        startButtonText.textContent = '开始';
        startButtonIcon.textContent = 'play_arrow';
        clearInterval(timer);
    }

    function resetTimer() {
        pauseTimer();
        const currentMode = document.querySelector('input[name="timer-mode"]:checked').value;
        timeInSeconds = timeSettings[currentMode];
        updateDisplay(timeInSeconds);
        setProgress(timeInSeconds, timeInSeconds);
    }

    timerModeRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            resetTimer();
        });
    });

    startPauseButton.addEventListener('click', () => {
        if (isPaused) {
            startTimer();
        } else {
            pauseTimer();
        }
    });

    resetButton.addEventListener('click', resetTimer);

    resetTimer();
});