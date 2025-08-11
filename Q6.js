// Ask number until correct (while loop, prompt)

let correctNum = 3;
let guess = parseInt(prompt("Enter Number between 1 to 10 "))

while(guess != correctNum){
    guess = parseInt(prompt("Enter Number between 1 to 10 "))
}

alert("correct the number was " + correctNum)