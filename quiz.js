const urlParams = new URLSearchParams(window.location.search);
const topic = urlParams.get('topic');

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const quizTitle = document.getElementById('quiz-title');
const startBtn = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressFill = document.getElementById('progress-bar');
const questionCountEl = document.getElementById('question-count');
const scoreEl = document.getElementById('score-display');

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

// Topic Mapping
const topicNames = {
    'logic': 'AI Thinking & Logic',
    'prompt': 'The Master of Prompts',
    'classroom': 'Automated Learning Space',
    'media': 'Creative Media Generation',
    'architect': 'Gen-AI Lesson Architect',
    'ethics': 'AI Ethics & Digital Citizenship'
};

// Initialize
if (topic && quizData[topic]) {
    quizTitle.innerText = topicNames[topic] || 'AI Quiz';
    currentQuestions = quizData[topic]; // No shuffle needed as requested, or can shuffle if wanted
} else {
    quizTitle.innerText = "ไม่พบหัวข้อที่เลือก";
    startBtn.style.display = 'none';
}

startBtn.addEventListener('click', startQuiz);

function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    const q = currentQuestions[currentQuestionIndex];
    questionText.innerText = q.q;
    questionCountEl.innerText = `คำถามที่ ${currentQuestionIndex + 1}/${currentQuestions.length}`;
    scoreEl.innerText = `คะแนน: ${score}`;

    // Update progress bar
    const progress = ((currentQuestionIndex) / currentQuestions.length) * 100;
    progressFill.style.width = `${progress}%`;

    optionsContainer.innerHTML = '';

    q.a.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.innerText = option;
        btn.addEventListener('click', () => checkAnswer(index, btn));
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, btn) {
    const q = currentQuestions[currentQuestionIndex];
    const buttons = optionsContainer.querySelectorAll('.option-btn');

    // Disable all buttons
    buttons.forEach(b => b.disabled = true);

    if (selectedIndex === q.correct) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('wrong');
        // Show correct one
        buttons[q.correct].classList.add('correct');
    }

    // Wait and go to next
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuestions.length) {
            showQuestion();
        } else {
            endQuiz();
        }
    }, 1500);
}

function endQuiz() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    document.getElementById('final-score').innerText = `คะแนนของคุณ: ${score} / ${currentQuestions.length}`;
    const feedback = document.getElementById('feedback-text');

    const percentage = (score / currentQuestions.length) * 100;

    if (percentage >= 80) {
        feedback.innerText = "สุดยอด! คุณคือสุดยอดนวัตกร AI (Excellent Creator!)";
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });
    } else if (percentage >= 50) {
        feedback.innerText = "ทำได้ดี! พยายามอีกนิดคุณจะเซียน (Good Job!)";
    } else {
        feedback.innerText = "อย่าเพิ่งท้อ ฝึกฝนรับรองเก่งแน่ (Keep Practicing!)";
    }
}
