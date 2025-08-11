// Multiplication Table (prompt, for loop, alert)

let num = parseInt(prompt("Enter number: "))

let table = "";

for(let i = 1; i <= 10; i++){
    table = table +  `${num} x ${i} = ${num*i}\n`
}

alert(table)