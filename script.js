let secretNumber = Math.floor(Math.random() * 100) + 1;

let attemptsLeft = 5;
let hintUsed = false;

document.getElementById("attempts").textContent = "Attempts left: " + attemptsLeft;
function checkGuess() {
    let guess = document.getElementById("guessInput").value;
    attemptsLeft--;
    let difference = Math.abs(guess - secretNumber);

    if (guess == secretNumber) {
        document.getElementById("result").textContent = "Yayy you won!! ";
    }
    else if (guess < secretNumber) {

        if (difference > 20) {
            document.getElementById("result").textContent = "Too low ";
        } else if (difference > 10) {
            document.getElementById("result").textContent = "Low (getting closer)";
        } else {
            document.getElementById("result").textContent = "Very close ";
        }

    }
    else {

        if (difference > 20) {
            document.getElementById("result").textContent = "Too high ";
        } else if (difference > 10) {
            document.getElementById("result").textContent = "High (getting closer)";
        } else {
            document.getElementById("result").textContent = "Very close ";
        }
    }

    document.getElementById("attempts").textContent = "Attempts left: " + attemptsLeft;

    if (attemptsLeft === 0 && guess != secretNumber) {
        document.getElementById("result").textContent =
            "You lost! The number was " + secretNumber;
    }

    document.getElementById("guessInput").value = "";
}

function giveHint() {

    if (hintUsed) {
        document.getElementById("result").textContent = "Hint already used!";
        return;
    }

    hintUsed = true;

    if (secretNumber % 2 === 0) {
        document.getElementById("result").textContent = "Hint: Even number";
    } else {
        document.getElementById("result").textContent = "Hint: Odd number";
    }
}