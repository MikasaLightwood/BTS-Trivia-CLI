// IMPORT READLINE MODULE
const readline = require("readline");

// CREATE INTERFACE FOR USER INPUT
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// LISTEN FOR PLAYER INPUT
//rl.on("line", function(input) {
  //console.log("You entered: " + input);
//});

// ARRAY OF BTS TRIVIA QUESTIONS
// Each question is stored as an object.
// Each object contains the question, four answer options,
// the correct answer and an explanation.
const questions = [
  {
    question: "In which year did BTS officially debut?",
    options: {
      A: "2010",
      B: "2011",
      C: "2013",
      D: "2015"
    },
    answer: "C",
    explanation: "BTS officially debuted on June 13, 2013."
  },
  {
    question: "What was BTS's debut single album?",
    options: {
      A: "O!RUL8,2?",
      B: "2 Cool 4 Skool",
      C: "Skool Luv Affair",
      D: "Dark & Wild"
    },
    answer: "B",
    explanation: "2 Cool 4 Skool was BTS's debut single album."
  },
  {
    question: "Who is the leader of BTS?",
    options: {
      A: "Jin",
      B: "SUGA",
      C: "J-Hope",
      D: "RM"
    },
    answer: "D",
    explanation: "RM is the leader of BTS."
  },
  {
    question: "Which BTS member is known as the Golden Maknae?",
    options: {
      A: "Jimin",
      B: "Jungkook",
      C: "V",
      D: "Jin"
    },
    answer: "B",
    explanation: "Jungkook is known as the Golden Maknae."
  },
  {
    question: "What was BTS's first entirely English-language single?",
    options: {
      A: "Butter",
      B: "Permission to Dance",
      C: "Dynamite",
      D: "Life Goes On"
    },
    answer: "C",
    explanation: "Dynamite was BTS's first entirely English-language single."
  },
  {
    question: "Which artist collaborated with BTS on Boy With Luv?",
    options: {
      A: "Halsey",
      B: "Adele",
      C: "Taylor Swift",
      D: "Ariana Grande"
    },
    answer: "A",
    explanation: "Halsey collaborated with BTS on Boy With Luv."
  },
  {
    question: "Which album features the song Black Swan?",
    options: {
      A: "BE",
      B: "Love Yourself: Tear",
      C: "Wings",
      D: "Map of the Soul: 7"
    },
    answer: "D",
    explanation: "Black Swan appears on Map of the Soul: 7."
  },
  {
    question: "What is BTS's official fandom name?",
    options: {
      A: "BLINK",
      B: "ARMY",
      C: "MOA",
      D: "EXO-L"
    },
    answer: "B",
    explanation: "BTS fans are officially known as ARMY."
  },
  {
    question: "What is V's real name?",
    options: {
      A: "Park Jimin",
      B: "Jeon Jungkook",
      C: "Kim Taehyung",
      D: "Kim Seokjin"
    },
    answer: "C",
    explanation: "V's real name is Kim Taehyung."
  },
  {
    question: "Which song made BTS the first Korean act to top the Billboard Hot 100?",
    options: {
      A: "DNA",
      B: "Fake Love",
      C: "Boy With Luv",
      D: "Dynamite"
    },
    answer: "D",
    explanation: "Dynamite became BTS's first Billboard Hot 100 number-one hit."
  }
];

//Player's Score
let score = 0;

// Track the Player's ANSWERS
const answerHistory = [];

// Track the CURRENT question
let currentQuestionIndex = 0;

// Set TIME LIMIT for each question
const timeLimit = 15000;

// STORE the timer
let questionTimer;

// STORE the countdown interval
let countdownInterval;

// STORE the countdown starting timer
let countdownStartTimer;

// STORE the CURRENT question
let currentQuestion;

// CHECK whether the current question has been answered
let questionFinished = true;

// CHECK whether the game is transitioning between questions
let isTransitioning = false;

// Function to DISPLAY question
function displayQuestion(question) {
  console.log("\n" + question.question);

  const options = Object.entries(question.options);
  let index = 0;

  while (index < options.length) {
    console.log(options[index][0] + ". " + options[index][1]);
    index++;
  }
}

// Function to GET the Player's Answer
rl.on("line", function(input) {

  // Ignore input if the question is finished or transitioning
  if (questionFinished || isTransitioning) {
    return;
  }

  // Convert answer to uppercase
  const answer = input.trim().toUpperCase();

  // Check whether the answer is valid
  if (answer !== "A" && answer !== "B" && answer !== "C" && answer !== "D") {
    console.log("Invalid answer. Please choose A, B, C or D.");
    return;
  }

  // Mark question as finished
  questionFinished = true;

  // Cancel the timer
  clearTimeout(questionTimer);

  // Cancel the countdown timers
  clearTimeout(countdownStartTimer);
  clearInterval(countdownInterval);

  // Check the player's answer
  checkAnswer(answer, currentQuestion);

  // Move to the next question
  nextQuestion();
});

// Function to CHECK the Player's Answer
function checkAnswer(answer, question) {
  if (answer.toUpperCase() === question.answer) {
    console.log("Correct! 🎉");
    answerHistory.push(true);
    score += 1;
  } else {
    console.log("Incorrect!");
    answerHistory.push(false);
  }

  console.log(question.explanation);
  console.log("You score :", score);
}

// Function to MOVE to the NEXT question
function nextQuestion() {
  isTransitioning = true;

  currentQuestionIndex += 1;

  if (currentQuestionIndex < questions.length) {
  setTimeout(function() {
    startGame();
  }, 500);
  } else {
    const correctAnswers = answerHistory.filter(function(result) {
      return result === true;
    });

    console.log("Game over!");
    console.log("Final score: " + correctAnswers.length + "/" + questions.length);

    rl.close();
  }
}

// Function to START GAME
function startGame() {
  currentQuestion = questions[currentQuestionIndex];

  questionFinished = false;
  isTransitioning = false;

  displayQuestion(currentQuestion);

  // Display the answer prompt
  process.stdout.write("Your answer (A, B, C or D): ");

  // Start countdown during the final 5 seconds
  countdownStartTimer = setTimeout(function() {
    let secondsRemaining = 5;

    console.log("\n5 seconds remaining!");

    countdownInterval = setInterval(function() {
      secondsRemaining--;

      if (secondsRemaining > 0) {
        console.log(secondsRemaining + " seconds remaining!");
      }
    }, 1000);
  }, timeLimit - 5000);

  // Start the question timer
  questionTimer = setTimeout(function() {
    questionFinished = true;

    clearInterval(countdownInterval);

    console.log("\nTime is up!");
    console.log("You ran out of time. This question counts as incorrect.");

    answerHistory.push(false);

    nextQuestion();
  }, timeLimit);
}

startGame();