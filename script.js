const questions = [
    { 
        question: "Which OOP concept is used to achieve runtime polymorphism in Java?", 
        answers: [
            { text: "Method Overloading", correct: false }, { text: "Method Overriding", correct: true }, 
            { text: "Encapsulation", correct: false }, { text: "Abstraction", correct: false }
        ] 
    },
    { 
        question: "Which keyword prevents a class from being inherited in Java?", 
        answers: [
            { text: "static", correct: false }, { text: "final", correct: true }, 
            { text: "private", correct: false }, { text: "abstract", correct: false }
        ] 
    },
    { 
        question: "Hiding internal details and showing only functionality is?", 
        answers: [
            { text: "Inheritance", correct: false }, { text: "Encapsulation", correct: false }, 
            { text: "Abstraction", correct: true }, { text: "Interface", correct: false }
        ] 
    },
    { 
        question: "Which of these is NOT a pillar of OOPs?", 
        answers: [
            { text: "Inheritance", correct: false }, { text: "Compilation", correct: true }, 
            { text: "Polymorphism", correct: false }, { text: "Encapsulation", correct: false }
        ] 
    },
    { 
        question: "How many classes can a single Java class extend at once?", 
        answers: [
            { text: "Only one", correct: true }, { text: "Two", correct: false }, 
            { text: "Multiple", correct: false }, { text: "Unlimited", correct: false }
        ] 
    }
];

let shuffledQuestions, currentIdx, score, timer, timeLeft, currentUser = "";

// Elements
const loginScreen = document.getElementById('login-screen');
const startScreen = document.getElementById('start-screen');
const quizContainer = document.getElementById('quiz-container');
const resultScreen = document.getElementById('result-screen');
const loginBtn = document.getElementById('login-btn');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');

// --- 1. LOGIN ---
loginBtn.addEventListener('click', () => {
    const nameInput = document.getElementById('login-username').value;
    if (nameInput.trim() === "") return alert("Please enter your name!");
    currentUser = nameInput;
    document.getElementById('welcome-user').innerText = `🚀 Ready, ${currentUser}?`;
    loginScreen.classList.add('hide');
    startScreen.classList.remove('hide');
});

// --- 2. START ---
startBtn.addEventListener('click', () => {
    startScreen.classList.add('hide');
    quizContainer.classList.remove('hide');
    shuffledQuestions = questions.sort(() => Math.random() - 0.5);
    currentIdx = 0;
    score = 0;
    setNextQuestion();
});

function setNextQuestion() {
    resetState();
    showQuestion(shuffledQuestions[currentIdx]);
    updateProgress();
    startTimer();
}

function showQuestion(q) {
    document.getElementById('question').innerText = q.question;
    document.getElementById('current-q').innerText = currentIdx + 1;
    q.answers.forEach(ans => {
        const btn = document.createElement('button');
        btn.innerText = ans.text;
        if (ans.correct) btn.dataset.correct = true;
        btn.addEventListener('click', selectAnswer);
        document.getElementById('answer-buttons').appendChild(btn);
    });
}

function resetState() {
    clearInterval(timer);
    nextBtn.classList.add('hide');
    const btnArea = document.getElementById('answer-buttons');
    while (btnArea.firstChild) btnArea.removeChild(btnArea.firstChild);
}

// --- 3. SELECTION ---
function selectAnswer(e) {
    const isCorrect = e.target.dataset.correct === "true";
    if (isCorrect) score++;
    
    Array.from(document.getElementById('answer-buttons').children).forEach(btn => {
        btn.classList.add(btn.dataset.correct === "true" ? 'correct' : 'wrong');
        btn.disabled = true;
    });

    if (shuffledQuestions.length > currentIdx + 1) {
        nextBtn.classList.remove('hide');
    } else {
        setTimeout(showResults, 1000);
    }
    clearInterval(timer);
}

// --- 4. TIMER & PROGRESS ---
function startTimer() {
    timeLeft = 15;
    document.getElementById('time').innerText = timeLeft;
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('time').innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            Array.from(document.getElementById('answer-buttons').children).forEach(btn => btn.disabled = true);
            nextBtn.classList.remove('hide');
        }
    }, 1000);
}

function updateProgress() {
    document.getElementById('progress-bar').style.width = ((currentIdx + 1) / questions.length) * 100 + "%";
}

nextBtn.addEventListener('click', () => {
    currentIdx++;
    setNextQuestion();
});

// --- 5. RESULTS & CLEAR HISTORY ---
function showResults() {
    quizContainer.classList.add('hide');
    resultScreen.classList.remove('hide');
    document.getElementById('final-score').innerText = `${score} / ${questions.length}`;
    saveScore();
}

function saveScore() {
    const highScores = JSON.parse(localStorage.getItem('quizScores')) || [];
    highScores.push({ name: currentUser, score: score });
    highScores.sort((a, b) => b.score - a.score);
    highScores.splice(5);
    localStorage.setItem('quizScores', JSON.stringify(highScores));
    displayLeaderboard();
}

function displayLeaderboard() {
    const highScores = JSON.parse(localStorage.getItem('quizScores')) || [];
    const list = document.getElementById('high-scores-list');
    list.innerHTML = highScores.length > 0 
        ? highScores.map(s => `<li><span>${s.name}</span> <b>${s.score}</b></li>`).join('')
        : "<li>No scores yet!</li>";
}

// THE CLEAR HISTORY FUNCTION
function clearHistory() {
    if (confirm("Delete all score history?")) {
        localStorage.removeItem('quizScores');
        displayLeaderboard();
    }
}