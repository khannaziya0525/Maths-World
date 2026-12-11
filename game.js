let num1, num2;
let score = 0;

// Generate a random question
function newQuestion() {

    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;

    document.getElementById("question").innerHTML =
        "What is " + num1 + " × " + num2 + "?";

    document.getElementById("answer").value = "";

    document.getElementById("result").innerHTML = "";
}

// Check the answer
function checkAnswer() {

    let userAnswer = document.getElementById("answer").value;

    let result = document.getElementById("result");

    if (userAnswer.trim() === "") {

        result.innerHTML = "Please enter your answer!";

    }

    else if (Number(userAnswer) === num1 * num2) {

        score++;

        result.innerHTML = "🎉 Correct! Well done!";

        document.getElementById("score").innerHTML =
            "Score: " + score;

        setTimeout(function() {
            newQuestion();
        }, 1000);

    }

    else {

        result.innerHTML = "😊 Incorrect! Try again!";

    }
}

// Display the first question automatically
newQuestion();