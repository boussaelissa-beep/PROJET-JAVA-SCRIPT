const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tabular Markup Language",
            "Hyperlinks Text Management Language"
        ],
        correct: 0
    },
    {
        question: "Which CSS property is used to change the text color?",
        options: [
            "text-style",
            "color",
            "font-color",
            "background-color"
        ],
        correct: 1
    },
    {
        question: "Which HTML tag is used to link an external JavaScript file?",
        options: [
            "<link>",
            "<js>",
            "<script>",
            "<javascript>"
        ],
        correct: 2
    },
    {
        question: "How do you declare a variable in JavaScript that cannot be reassigned?",
        options: [
            "let",
            "var",
            "const",
            "fixed"
        ],
        correct: 2
    },
    {
        question: "Which of the following is used to structure a web page?",
        options: [
            "CSS",
            "HTML",
            "JavaScript",
            "PHP"
        ],
        correct: 1
    }
];

class QuizApp {
    constructor(questions) {
        this.questions = questions;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.timer = null;
        this.timeLeft = 15;

        // DOM Elements
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultScreen = document.getElementById('result-screen');
        this.questionText = document.getElementById('question-text');
        this.optionsContainer = document.getElementById('options-container');
        this.feedback = document.getElementById('feedback');
        this.btnNext = document.getElementById('btn-next');
        this.btnRestart = document.getElementById('btn-restart');
        this.progressText = document.getElementById('progress');
        this.progressBarFill = document.getElementById('progress-bar-fill');
        this.timerDisplay = document.getElementById('timer');
        this.finalScoreDisplay = document.getElementById('final-score');
        this.totalQuestionsDisplay = document.getElementById('total-questions');
        this.resultMessage = document.getElementById('result-message');

        // Event Listeners
        this.btnNext.addEventListener('click', () => this.nextQuestion());
        this.btnRestart.addEventListener('click', () => this.restartQuiz());
    }

    start() {
        this.shuffleQuestions();
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.quizScreen.classList.remove('hidden');
        this.resultScreen.classList.add('hidden');
        this.loadQuestion();
    }

    shuffleQuestions() {
        this.questions.sort(() => Math.random() - 0.5);
    }

    loadQuestion() {
        this.resetState();
        const currentQuestion = this.questions[this.currentQuestionIndex];
        
        this.questionText.textContent = currentQuestion.question;
        this.progressText.textContent = `Question ${this.currentQuestionIndex + 1}/${this.questions.length}`;
        
        const progressPercentage = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        this.progressBarFill.style.width = `${progressPercentage}%`;

        currentQuestion.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.textContent = option;
            button.classList.add('option-btn');
            button.addEventListener('click', () => this.checkAnswer(index, button));
            this.optionsContainer.appendChild(button);
        });

        this.startTimer();
    }

    resetState() {
        clearInterval(this.timer);
        this.timeLeft = 15;
        this.timerDisplay.textContent = `${this.timeLeft}s`;
        this.feedback.textContent = '';
        this.feedback.className = 'feedback';
        this.optionsContainer.innerHTML = '';
        this.btnNext.disabled = true;
    }

    startTimer() {
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.timerDisplay.textContent = `${this.timeLeft}s`;

            if (this.timeLeft <= 0) {
                clearInterval(this.timer);
                this.handleTimeout();
            }
        }, 1000);
    }

    handleTimeout() {
        this.feedback.textContent = "Time's up! Pas correct";
        this.feedback.classList.add('incorrect');
        this.revealCorrectAnswer();
        this.disableOptions();
        this.btnNext.disabled = false;
    }

    checkAnswer(selectedIndex, selectedButton) {
        clearInterval(this.timer);
        const currentQuestion = this.questions[this.currentQuestionIndex];
        this.disableOptions();

        if (selectedIndex === currentQuestion.correct) {
            this.score++;
            selectedButton.classList.add('correct');
            this.feedback.textContent = "Correct! 🎉";
            this.feedback.classList.add('correct');
        } else {
            selectedButton.classList.add('incorrect');
            this.feedback.textContent = "Pas correct ❌";
            this.feedback.classList.add('incorrect');
            this.revealCorrectAnswer();
        }

        this.btnNext.disabled = false;
    }

    revealCorrectAnswer() {
        const currentQuestion = this.questions[this.currentQuestionIndex];
        const buttons = this.optionsContainer.querySelectorAll('.option-btn');
        buttons[currentQuestion.correct].classList.add('correct');
    }

    disableOptions() {
        const buttons = this.optionsContainer.querySelectorAll('.option-btn');
        buttons.forEach(button => button.disabled = true);
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        if (this.currentQuestionIndex < this.questions.length) {
            this.loadQuestion();
        } else {
            this.showResults();
        }
    }

    showResults() {
        this.quizScreen.classList.add('hidden');
        this.resultScreen.classList.remove('hidden');
        this.finalScoreDisplay.textContent = this.score;
        this.totalQuestionsDisplay.textContent = this.questions.length;

        // Custom feedback messages depending on the score
        if (this.score === this.questions.length) {
            this.resultMessage.textContent = "Excellent! 🌟";
        } else if (this.score >= Math.ceil(this.questions.length / 2)) {
            this.resultMessage.textContent = "Bon travail! 👍";
        } else {
            this.resultMessage.textContent = "Essaye encore! 📚";
        }
    }

    restartQuiz() {
        this.start();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new QuizApp(quizData);
    app.start();
});