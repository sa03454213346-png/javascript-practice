
const startBtn          = document.getElementById("start-btn");
const nextBtn           = document.getElementById("next-btn");
const restartBtn        = document.getElementById("restart-btn");
const questionContainer = document.getElementById("question-container");
const questionText      = document.getElementById("question-text");
const choicesList       = document.getElementById("choices-list");
const resultContainer   = document.getElementById("result-container");
const scoreDisplay      = document.getElementById("score");


const questions = [
  {
    question: "What is the capital of France?",
    choices: ["Paris", "London", "Berlin", "Madrid"],
    answer: "Paris",
  },
  {
    question: "Which planet is known as the Red Planet?",
    choices: ["Mars", "Venus", "Jupiter", "Saturn"],
    answer: "Mars",
  },
  {
    question: "Who wrote 'Hamlet'?",
    choices: ["Charles Dickens", "Jane Austen", "William Shakespeare", "Mark Twain"],
    answer: "William Shakespeare",
  },
];


let currentQuestionIndex = 0;
let score = 0;

startBtn.addEventListener("click",startquiz)
function startquiz() {
    startBtn.classList.add("hidden")
    questionContainer.classList.remove("hidden")
    showQuestion()
}
function showQuestion() {
    nextBtn.classList.add("hidden")
    const currentquestion=questions[currentQuestionIndex]
    questionText.textContent=currentquestion.question
    choicesList.innerHTML=""
    currentquestion.choices.forEach(choice => {
        const newli=document.createElement("li")
        newli.textContent=choice
        newli.addEventListener("click", () => selectanswer(choice))   
        choicesList.append(newli)
    });
}
function selectanswer(choice) {
    const correctans=questions[currentQuestionIndex].answer
    if(choice===correctans){
        score++
    }
    nextBtn.classList.remove("hidden")
}
nextBtn.addEventListener("click",() =>{
    currentQuestionIndex++
    if(currentQuestionIndex<questions.length){
        showQuestion()
    }else{
        showresult()
    }
})
restartBtn.addEventListener("click",()=>{
    currentQuestionIndex=0
    score=0
    resultContainer.classList.add("hidden")
    startquiz()
})
function showresult() {
    questionContainer.classList.add("hidden")
    resultContainer.classList.remove("hidden")
    scoreDisplay.textContent = `${score} out of ${questions.length}`
}