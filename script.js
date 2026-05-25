const gridcontainer = document.querySelector('#grid-container');
let secretNumber = Math.floor(Math.random() * 100) + 1;

function gameRound() {
    // Build the grid (runs once)
    for (let i = 1; i <= 100; i++) {
        const boxelement = document.createElement('div');
        boxelement.classList.add("box");
        boxelement.textContent = i;
        gridcontainer.appendChild(boxelement);
        setTimeout(startGame, 100);
    }

    // Yield to the browser so it can paint the grid before prompts block the UI

}

function startGame() {
    // Game loop (separate counter for guess attempts)
    for (let i = 1; i <= 10; i++) {
        let userInput = prompt("Guess the number");

        if (secretNumber == userInput) {
            alert("You Win!");
            return;
        } else if (i == 10) {
            alert("You lose");
            return;

            //if number is too low
        } else if (secretNumber < userInput) {
            prompt(`Try again, it's lower than ${userInput}. You have ${10 - i} tries left`);
            //turn all boxes that represent numbers less than the guessed number
            const boxes = document.querySelectorAll('.box')
            console.log(boxes)
            //loop over the boxes array and give us one box at a time
            for (let box of boxes) {
                //grab the number from the box (and convert it into a number data type)
                let boxNum = Number(box.textContent)

                //check if the box number is less than or equal 
                if (boxNum <= userInput) {
                    //change box color to red
                    box.style.backgroundColor = 'red';

                    //if number is too high
                } else if (secretNumber > userInput) {
                    prompt(`Try again, it's higher than ${userInput}. You have ${10 - i} tries left`);
                    if (boxNum >= userInput) {
                        //change box color to red
                        box.style.backgroundColor = 'blue';
                    }
                }
            }
        }
    }
}

setTimeout(gameRound, 1);

