const questions = [
    {
        q: "What does the 'typeof' operator do?", a: [
            { t: "Changes the value", c: false },
            { t: "Returns the type of a variable", c: true },
            { t: "Deletes memory", c: false },
            { t: "Does nothing", c: false }
        ]
    },
    {
        q: "Which keyword is used to declare a constant?", a: [
            { t: "var", c: false },
            { t: "let", c: false },
            { t: "constant", c: false },
            { t: "const", c: true }
        ]
    },
    {
        q: "What is the index of the first element in an array?", a: [
            { t: "0", c: true },
            { t: "1", c: false },
            { t: "-1", c: false },
            { t: "None", c: false }
        ]
    },
    {
        q: "What is the full form of NaN?", a: [
            { t: "Not a Number", c: true },
            { t: "New and Normal", c: false },
            { t: "Node and Network", c: false },
            { t: "None", c: false }
        ]
    },
    {
        q: "What does DOM stand for?", a: [
            { t: "Data Object Model", c: false },
            { t: "Document Object Model", c: true },
            { t: "Digital Object Model", c: false },
            { t: "Direct Object Model", c: false }
        ]
    },
    {
        q: "Which function executes asynchronously?", a: [
            { t: "for loop", c: false },
            { t: "console.log", c: false },
            { t: "setTimeout", c: true },
            { t: "if else", c: false }
        ]
    },
    {
        q: "Which operator checks both value and type?", a: [
            { t: "==", c: false },
            { t: "===", c: true },
            { t: "=", c: false },
            { t: "!=", c: false }
        ]
    },
    {
        q: "A variable declared inside a function is called?", a: [
            { t: "Global", c: false },
            { t: "Local", c: true },
            { t: "Outer", c: false },
            { t: "None", c: false }
        ]
    },
    {
        q: "What type is an empty array?", a: [
            { t: "array", c: false },
            { t: "list", c: false },
            { t: "object", c: true },
            { t: "undefined", c: false }
        ]
    },
    {
        q: "Who invented JavaScript?", a: [
            { t: "Brendan Eich", c: true },
            { t: "Bill Gates", c: false },
            { t: "Steve Jobs", c: false },
            { t: "Mark Zuckerberg", c: false }
        ]
    },
    {
        q: "Which method shows a popup alert?", a: [
            { t: "window.alert()", c: true },
            { t: "console.log()", c: false },
            { t: "document.write()", c: false },
            { t: "window.print()", c: false }
        ]
    },
    {
        q: "JSON stands for?", a: [
            { t: "JavaScript Object Notation", c: true },
            { t: "Java Standard Object", c: false },
            { t: "JavaScript Output Node", c: false },
            { t: "None", c: false }
        ]
    },
    {
        q: "Which symbol is used for template literals?", a: [
            { t: "` (backtick)", c: true },
            { t: "'", c: false },
            { t: '"', c: false },
            { t: "/", c: false }
        ]
    },
    {
        q: "Which method adds an item to the end of an array?", a: [
            { t: "push()", c: true },
            { t: "pop()", c: false },
            { t: "shift()", c: false },
            { t: "add()", c: false }
        ]
    },
    {
        q: "Which operator is logical AND?", a: [
            { t: "&&", c: true },
            { t: "||", c: false },
            { t: "!", c: false },
            { t: "&", c: false }
        ]
    },
    {
        q: "Which function converts a string to number?", a: [
            { t: "parseInt()", c: true },
            { t: "toNumber()", c: false },
            { t: "parseString()", c: false },
            { t: "None", c: false }
        ]
    },
    {
        q: "What is the type of 'null'?", a: [
            { t: "object", c: true },
            { t: "null", c: false },
            { t: "undefined", c: false },
            { t: "string", c: false }
        ]
    },
    {
        q: "How do you reload the page in JS?", a: [
            { t: "location.reload()", c: true },
            { t: "window.reload()", c: false },
            { t: "page.refresh()", c: false },
            { t: "browser.back()", c: false }
        ]
    },
    {
        q: "Which loop is NOT in JS?", a: [
            { t: "for", c: false },
            { t: "while", c: false },
            { t: "foreach", c: false },
            { t: "loop-next", c: true }
        ]
    },
    {
        q: "What is a closure?", a: [
            { t: "Function with its lexical environment", c: true },
            { t: "Loop ending", c: false },
            { t: "File closing", c: false },
            { t: "Error handling", c: false }
        ]
    },
    {
        q: "Which method removes the last item from an array?", a: [
            { t: "pop()", c: true },
            { t: "push()", c: false },
            { t: "shift()", c: false },
            { t: "delete()", c: false }
        ]
    },
    {
        q: "Which method shows output in console?", a: [
            { t: "console.log()", c: true },
            { t: "alert()", c: false },
            { t: "document.write()", c: false },
            { t: "print()", c: false }
        ]
    },
    {
        q: "Can variable names start with a number?", a: [
            { t: "Yes", c: false },
            { t: "No", c: true },
            { t: "$", c: false },
            { t: "_", c: false }
        ]
    },
    {
        q: "What does prompt() do?", a: [
            { t: "Displays text", c: false },
            { t: "Takes user input", c: true },
            { t: "Redirects page", c: false },
            { t: "Does nothing", c: false }
        ]
    },
    {
        q: "Where are global variables declared?", a: [
            { t: "Inside a function", c: false },
            { t: "Outside a function", c: true },
            { t: "Inside a loop", c: false },
            { t: "In CSS", c: false }
        ]
    },
    {
        q: "Arrow function syntax is?", a: [
            { t: "()=>{}", c: true },
            { t: "function()", c: false },
            { t: "=>{}", c: false },
            { t: "goto()", c: false }
        ]
    },
    {
        q: "Which keyword declares block-scoped variable?", a: [
            { t: "var", c: false },
            { t: "let", c: true },
            { t: "const", c: false },
            { t: "static", c: false }
        ]
    },
    {
        q: "Which value is NOT falsy?", a: [
            { t: "0", c: false },
            { t: "null", c: false },
            { t: "undefined", c: false },
            { t: "'false'", c: true }
        ]
    },
    {
        q: "Boolean can have how many values?", a: [
            { t: "2", c: true },
            { t: "1", c: false },
            { t: "3", c: false },
            { t: "Unlimited", c: false }
        ]
    },
    {
        q: "What is Math.random() range?", a: [
            { t: "0 to 1", c: true },
            { t: "1 to 10", c: false },
            { t: "0 to 100", c: false },
            { t: "No range", c: false }
        ]
    },
    {
        q: "JavaScript is case-sensitive?", a: [
            { t: "Yes", c: true },
            { t: "No", c: false },
            { t: "Only strings", c: false },
            { t: "Only variables", c: false }
        ]
    },
    {
        q: "Which statement exits a loop?", a: [
            { t: "break", c: true },
            { t: "stop", c: false },
            { t: "exit", c: false },
            { t: "continue", c: false }
        ]
    },
    {
        q: "Which operator concatenates strings?", a: [
            { t: "+", c: true },
            { t: "*", c: false },
            { t: "&", c: false },
            { t: "&&", c: false }
        ]
    },
    {
        q: "What is the extension of JS file?", a: [
            { t: ".js", c: true },
            { t: ".java", c: false },
            { t: ".javascript", c: false },
            { t: ".script", c: false }
        ]
    },
    {
        q: "Undefined + 1 gives?", a: [
            { t: "NaN", c: true },
            { t: "1", c: false },
            { t: "undefined", c: false },
            { t: "Error", c: false }
        ]
    },
    {
        q: "How to add an event listener?", a: [
            { t: "addEventListener()", c: true },
            { t: "onClick()", c: false },
            { t: "setEvent()", c: false },
            { t: "None", c: false }
        ]
    }
];

let currentIdx = 0;
let score = 0;
let timeLeft = 50 * 60;
let timerInterval;

const startBtn = document.getElementById('start-btn');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const timeDisplay = document.getElementById('time-display');
const optionsContainer = document.getElementById('options-container');

startBtn.onclick = () => {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    startTimer();
    loadQuestion();
};

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        let m = Math.floor(timeLeft / 60);
        let s = timeLeft % 60;
        timeDisplay.innerText = `${m}:${s < 10 ? '0' : ''}${s}`;
        if (timeLeft <= 0) endQuiz();
    }, 1000);
}

function loadQuestion() {
    optionsContainer.innerHTML = '';
    const qData = questions[currentIdx];
    document.getElementById('progress').innerText = `Question ${currentIdx + 1} / ${questions.length}`;
    document.getElementById('question-text').innerText = qData.q;

    qData.a.forEach(ans => {
        const btn = document.createElement('button');
        btn.innerText = ans.t;
        btn.onclick = () => {
            if (ans.c) score++;
            nextStep();
        };
        optionsContainer.appendChild(btn);
    });
}

function nextStep() {
    currentIdx++;
    if (currentIdx < questions.length) {
        loadQuestion();
    } else {
        endQuiz();
    }
}

function endQuiz() {
    clearInterval(timerInterval);
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    let finalScore = (score / questions.length) * 100;
    document.getElementById('score-big').innerText = Math.round(finalScore) + "%";
    document.getElementById('detailed-score').innerText = `You got ${score} out of ${questions.length} questions correct!`;
}
