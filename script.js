const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "HyperText Markup Language",
      "HyperText Markdown Language",
      "Home Tool Markup Language"
    ],
    correct: 1
  },
  {
    question: "What does JavaScript do?",
    options: [
      "Styles the webpage",
      "Makes the webpage interactive",
      "Creates the structure of the webpage",
      "None of the above"
    ],
    correct: 1
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "let", "const", "all of the above"],
    correct: 3
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Creative Style System",
      "Computer Style Sheets",
      "Colorful Style Sheets"
    ],
    correct: 0
  },
  {
    question: "Which CSS property is used to change the text color?",
    options: ["color", "text-color", "font-color", "background-color"],
    correct: 0
  },


  {
    question: "Which CSS property is used to change the font of an element?",
    options: ["font-family", "font-style", "font-weight", "text-font"],
    correct: 0
  },

  {
    question: "What does .appendChild() do?",
    options: ["adds new class", "adds to end of element", "Deletes child", "Hides a section"],
    correct: 1
  },
  {
    question: "What is the correct CSS syntax to change the font size?",
    options: [
      "font-size: 16px;",
      "font-size = 16px;",
      "font-size: '16px';",
      "font-size: 16;"
    ],
    correct: 0
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    options: ["style", "class", "font", "styles"],
    correct: 0
  },
  {
    question: "Which is a valid JavaScript variable name?",
    options: ["2names", "my-name", "_username", "first name"],
    correct: 2
  },
  {
    question: "Booleans can be:",
    options: ["true/false", "0/1", "yes/no", "all of the above"],
    correct: 0
  },
  {
    question: "What does the DOM stand for?",
    options: [
      "Document Object Model",
      "Data Output Method",
      "Desktop Oriented Mode",
      "Document Operation Mode"
    ],
    correct: 0
  },
  {
    question: "Which is an array?",
    options: [
      "let a = 5;",
      "let arr = [1,2,3];",
      "let name = 'John';",
      "let obj = {};"
    ],
    correct: 1
  },
  {
    question: "Which loop repeats a block as long as a condition is true?",
    options: ["for", "switch", "while", "loop"],
    correct: 2
  },
  {
    question: "How do you declare a variable in JavaScript?",
    options: ["var name;", "variable name;", "let = name;", "declare name;"],
    correct: 0
  },
  {
    question: "What does Boolean(0) return?",
    options: ["true", "false", "null", "undefined"],
    correct: 1
  },
  {
    question: "Which method selects an element by ID in the DOM?",
    options: [
      "getElementByClass()",
      "querySelector()",
      "getElementById()",
      "getElementByName()"
    ],
    correct: 2
  },
  {
    question: "Which method adds an element to the end of an array?",
    options: [".pop()", ".shift()", ".unshift()", ".push()"],
    correct: 3
  },
  {
    question: "Which is NOT a JavaScript data type?",
    options: ["Number", "Boolean", "Float", "String"],
    correct: 2
  },
  {
    question: "what is the correct way to create a function in JavaScript?",
    options: [
      "function:myFunction() {}",
      "myFunction() = function {}",
      "function = myFunction() {}",
      "function myFunction() {}"
    ],
    correct: 3
  },
  {
    question: "what is the correct way to write an if statement in JavaScript?",
    options: [
      "if x > 10 then {}",
      "if (x > 10) {}",
      "if x > 10 {}",
      "if (x > 10) then {}"
    ],
    correct: 1
  },
];

// random questions
function getRandomQuestions(arr, num) {
  let shuffled = arr.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, num);
}

function shuffleArray(array) {
  let arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

let currentQuestion = 0;
let score = 0;
let quizQuestions = [];
let userAnswers = [];

const questionEl = document.getElementById("questionText");
const optionsEl = document.getElementById("optionsList");
const submitBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

// Display current question and options
function showQuestion() {
  let q = quizQuestions[currentQuestion];
  questionEl.textContent = `${currentQuestion + 1}. ${q.question}`;
  optionsEl.innerHTML = "";

  // Shuffle options and keep track of the new correct index
  const originalOptions = q.options.map((opt, idx) => ({ text: opt, isCorrect: idx === q.correct }));
  const shuffledOptions = shuffleArray(originalOptions);

  // Store the new correct index for this question
  q.shuffledOptions = shuffledOptions.map(opt => opt.text);
  q.shuffledCorrect = shuffledOptions.findIndex(opt => opt.isCorrect);

  shuffledOptions.forEach((optionObj, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <label>
        <input type="radio" name="option" value="${index}" />
        ${optionObj.text}
      </label>
    `;
    optionsEl.appendChild(li);
  });

  // Change button text to "Submit" on last question
  submitBtn.textContent = (currentQuestion === quizQuestions.length - 1) ? "Submit" : "Next";
  submitBtn.disabled = true;

  // Custom logic to allow canceling selection
  const radios = optionsEl.querySelectorAll('input[type="radio"]');
  radios.forEach(radio => {
    radio.addEventListener('mousedown', function(e) {
      if (radio.checked) {
        setTimeout(() => { radio.checked = false; submitBtn.disabled = true; }, 0);
      }
    });
    radio.addEventListener('change', function() {
      submitBtn.disabled = !Array.from(radios).some(r => r.checked);
    });
  });
}

// Get selected option index
function getSelectedOption() {
  const options = document.getElementsByName("option");
  for (let opt of options) {
    if (opt.checked) return parseInt(opt.value);
  }
  return null;
}

// Handle Next button click
function handleSubmit() {
  const selected = getSelectedOption();
  if (selected === null) {
    alert("Please select an answer.");
    return;
  }

  userAnswers.push(selected);

  // Use shuffledCorrect for answer checking
  if (selected === quizQuestions[currentQuestion].shuffledCorrect) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizQuestions.length) {
    showQuestion();
    submitBtn.disabled = true;
  } else {
    showScore();
  }
}

function showScore() {
  questionEl.textContent = "";
  optionsEl.innerHTML = "";

  let summary = `<h2 style="font-size: 1.5em; margin-bottom: 0.5em;">Your Results</h2>`;
  summary += `<p>You got <strong>${score}</strong> out of <strong>${quizQuestions.length}</strong> correct.</p><br>`;

  quizQuestions.forEach((q, i) => {
    const userAnswer = userAnswers[i];
    const isCorrect = userAnswer === q.shuffledCorrect;

    summary += `<div style="margin-bottom: 1em; font-size: 0.95em; line-height: 1.4;">`;
    summary += `<p style="margin: 0;"><strong>Q${i + 1}:</strong> ${q.question}</p>`;

    if (isCorrect) {
      summary += `<p style="color: #2e7d32; margin: 2px 0;">✅ ${q.shuffledOptions[userAnswer]}</p>`;
    } else {
      let selected = q.shuffledOptions[userAnswer];
      if (selected === undefined) {
        selected = 'No answer';
      }
      summary += `<p style="margin: 2px 0;">Correct: <span style="color: #2e7d32;">${q.shuffledOptions[q.shuffledCorrect]}</span></p>`;
    }

    summary += `</div>`;
  });

  scoreEl.innerHTML = summary;
  submitBtn.textContent = "Restart Quiz";
  submitBtn.onclick = restartQuiz;
  submitBtn.disabled = false;
}

// Restart the quiz
function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  userAnswers = [];
  scoreEl.textContent = "";
  submitBtn.textContent = "Next";
  submitBtn.onclick = handleSubmit;
  quizQuestions = getRandomQuestions(questions, 5);
  showQuestion();
  submitBtn.disabled = true;
}

// Enable Next button when an option is selected
optionsEl.addEventListener("change", () => {
  submitBtn.disabled = false;
});

// Initialize quiz on page load
document.addEventListener("DOMContentLoaded", () => {
  quizQuestions = getRandomQuestions(questions, 5);
  showQuestion();
  submitBtn.onclick = handleSubmit;
});
