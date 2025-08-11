// Simple Calculator (switch, prompt, alert)

let user = parseInt(prompt("1. for addition \n2. for subtract\n3. for multiplication \n4. for devide"))

switch (user) {
    case 1:
        let a = parseInt(prompt("Enter first Number: "));
        let b =  parseInt(prompt("Enter Second Number: "));
        alert(a + b);
        break;
    case 2:
        let first = parseInt(prompt("Enter first Number: "));
        let second =  parseInt(prompt("Enter Second Number: "))
        alert(first - second)
        break; 
    case 3:
        let f = parseInt(prompt("Enter first Number: "));
        let s = parseInt(prompt("Enter Second Number: "))
        alert(f * s)
        break;
    case 4:
        let fir = parseInt(prompt("Enter first Number: "));
        let sec = parseInt(prompt("Enter Second Number: "))
        alert(fir / sec)
        break;
    default:
        break;
}

