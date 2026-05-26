const button = document.querySelector("#calculateBtn")
const message = document.querySelector("#message")

function calculateScore(testOne, testTwo) {
    const total = testOne + testTwo;
    return total;
}

function showResult(name, score) {
    message.textContent = `${name}, your score total is ${score}`;
}

button.addEventListener("click", function() {
    const studentName = prompt()
    const firstScore = Number(prompt)("Enter first score")
    const secondScore = Number(prompt)("Enter second score")

    const finalScore = calculateScore(firstScore, secondScore);
    showResult(studentName, finalScore)
})