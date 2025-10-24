const quizData = [
    {
                question: "Which keyword is used to declare a variable in JavaScript?",
                options: ["var", "let", "const", "All of the above"],
                correct: 3
            },
            {
                question: "What will 'typeof null' return in JavaScript?",
                options: ["null", "undefined", "object", "string"],
                correct: 2
            },
            {
                question: "Which method is used to add an element to the end of an array?",
                options: ["push()", "pop()", "shift()", "unshift()"],
                correct: 0
            },
            {
                question: "What does the '===' operator do?",
                options: [
                    "Checks for equality without type conversion",
                    "Checks for equality with type conversion",
                    "Assigns a value to a variable",
                    "Compares two values and returns a boolean"
                ],
                correct: 0
            },
            {
                question: "Which of the following is NOT a JavaScript data type?",
                options: ["string", "boolean", "integer", "symbol"],
                correct: 2
            }
];

const $ = id => document.getElementById(id);

const quizEL  = $('quiz');
const resultEl = $('results');
const questionEL = $('question');
const prevBtn = $('prev-btn');
const nextBtn = $('next-btn');
const sumbitBtn = $('submit-btn');
const optionsEL = $('options');
const progressEl = ('progress');
const scoreEl = $('score');
const restartBtn = $('restart-btn');

let currentQuestion = 0;
let userAnswers = new Array(quizData.length).fill(null);
let score = 0;


function loadQuestion()
{
    const currentQuizData = quizData[currentQuestion];
    questionEL.textContent = currentQuizData.question;
    optionsEL.innerHTML = '';

    currentQuizData.options.forEach((option, index) => {
        const li = document.createElement('li');
        li.className = 'option';

        if (userAnswers[currentQuestion] === index)
        {
            li.classList.add('selected');
        }

        li.textContent = option;
        li.addEventListener('click', () => selectOption(index));
        optionsEL.appendChild(li);
    });

    progressEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;


    // Update Btn States
    prevBtn.disabled = currentQuestion === 0;
    nextBtn.disabled = false;

    if (currentQuestion === quizData.length - 1) {
        nextBtn.style.display = 'none';
        sumbitBtn.style.display = 'inline-block';
    }else {
        nextBtn.style.display = 'inline-block';
        sumbitBtn.style.display = 'none';
    }

}


function selectOption(index)
{
    userAnswers[currentQuestion] = index;
    const options = optionsEL.querySelectorAll('.option');
    options.forEach((option, i) => {
        if (i === index){
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
}



function showResults()
{
    quizEL.style.display = 'none';
    resultEl.style.display = 'block';

    score = 0;
    quizData.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            score++;
        }
    });

    scoreEl.textContent = `You scored ${score} of out ${quizData.length}`;
}


function restartQuiz() {
    currentQuestion = 0;
    score  = 0;
    userAnswers = new Array(quizData.length).fill(null);
    quizEL.style.display = 'block';
    resultEl.style.display = "none";
    loadQuestion();
}


prevBtn.addEventListener('click', () => {
    if (currentQuestion > 0)
    {
        currentQuestion--;
        loadQuestion();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentQuestion < quizData.length - 1)
    {
        currentQuestion++;
        loadQuestion();
    }
});

sumbitBtn.addEventListener('click', showResults);
restartBtn.addEventListener('click', restartQuiz);

loadQuestion();