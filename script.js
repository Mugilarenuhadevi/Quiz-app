const questions = [
  {
    question: "1. C language was developed by?",
    choices: ["Dennis Rechard", "Dennis M. Ritchie", "Bjarne Stroustrup", "Anders Hejlsberg"],
    answer: "Dennis M. Ritchie"
  },
  {
    question: "Which is not a valid keyword in C language?",
    choices: ["for","while","do-while","switch"],
    answer: "do-while"
  },
  {
    question: "The C source file is processed by the _____?",
    choices: ["Interpreter","Compiler","Both Interpreter and Compiler","Assembler"],
    answer: "Compiler"
  },
  {
    question: "Can we place comments between the statement to comments a part of the code?",
    choices: ["Yes","No"],
    answer: "Yes"
  },
  {
    question: "What is the extension of a C language source file?",
    choices: [".c",".cpp",".c99",".h"],
    answer: ".c"
  },
  {
    question:"____ is considered to be a partitioned area of computer memory that stores and set of operations that can access the data.",
    choices: ["Classes","Objects","Variables","Functions"],
    answer: "Objects"
  },
  {
    question: "Objects are the variables of the type ____?",
    choices: ["String","Boolean","Class","All data types can be included"],
    answer: "Class"
  },
  {
    question: "Which approach among the following supports all the features along with inheritance and dynamic binding?",
    choices: ["Object-based approach","Object-oriented approach"],
    answer: "Object-oriented approach"
  },
  {
    question: "Which feature's behavior of OOP depends upon the types of data used in the operation?",
    choices: ["Inheritance","Polymorphism","Abstraction","Encapsulation"],
    answer: " Polymorphism"
  },
  {
    question: "Procedure-oriented languages follow which approach?",
    choices: ["Top-down approach","Bottom-up approach"],
    answer: "Top-down approach"
  }

];

let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let timerInterval;
const timeEl = document.getElementById("time");

const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  choicesEl.innerHTML = "";

  q.choices.forEach(choice => {
    const li = document.createElement("li");
    li.textContent = choice;
    li.onclick = () => selectAnswer(choice);
    choicesEl.appendChild(li);
  });

  // Reset and start timer
  timeLeft = 10;
  timeEl.textContent = timeLeft;
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      autoSubmit();
    }
  }, 1000);
}

function selectAnswer(choice) {
    clearInterval(timerInterval);
  const correct = questions[currentQuestion].answer;
  const feedbackEl=document.getElementById("feedback");
  if (choice === correct) {
    score++;
    feedbackEl.textContent="✅Correct!";
    feedbackEl.className="correct";
  }
  else{
    feedbackEl.textContent=`Incorrect! Correct answer: ${correct}`;
    feedbackEl.className="incorrect";
  }
  feedbackEl.classList.remove("hidden");
  nextBtn.classList.remove("hidden");
  Array.from(choicesEl.children).forEach(li => {
    li.style.pointerEvents = "none";
    if (li.textContent === correct) {
      li.style.backgroundColor = "#0b4e0dff"; // green
    } else if (li.textContent === choice) {
      li.style.backgroundColor = "#e0162aff"; // red
    }
  });
}

nextBtn.onclick = () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
    nextBtn.classList.add("hidden");
  } else {
    showScore();
  }
};

function showScore() {
  questionEl.textContent = "🎉 Quiz Completed!";
  choicesEl.innerHTML = "";
  nextBtn.classList.add("hidden");
  document.getElementById("feedback").classList.add("hidden");
  scoreEl.textContent = `Your Score: ${score} / ${questions.length}`;
  scoreEl.classList.remove("hidden");
  nextBtn.textContent = "Restart Quiz";
  nextBtn.onclick = () => {
    currentQuestion = 0;
    score = 0;
    scoreEl.classList.add("hidden");
    nextBtn.textContent = "Next";
    loadQuestion();
  };

}
const restartBtn = document.createElement("button");
restartBtn.textContent = "Restart Quiz";
restartBtn.className = "btn";
restartBtn.onclick = () => location.reload();
scoreEl.appendChild(restartBtn);
  



document.getElementById("start-btn").onclick = () => {
  document.getElementById("start-btn").style.display = "none";
  loadQuestion();
};
document.getElementById("timeout-sound").play();
try {
  document.getElementById("timeout-sound").play();
} catch (err) {
  console.warn("Audio playback failed:", err);
}
function autoSubmit() {
  const correct = questions[currentQuestion].answer.trim();
  const feedbackEl = document.getElementById("feedback");

  // Play timeout sound
  ;

  feedbackEl.textContent = `⏰ Time's up! Correct answer: ${correct}`;
  feedbackEl.className = "incorrect";
  feedbackEl.classList.remove("hidden");
  nextBtn.classList.remove("hidden");

  Array.from(choicesEl.children).forEach(li => {
    li.style.pointerEvents = "none";
    if (li.textContent === correct) {
      li.style.backgroundColor = "#c8e6c9"; // green
    }
  });
}