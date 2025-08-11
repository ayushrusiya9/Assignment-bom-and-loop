// Ask name and confirm to greet (prompt, confirm, alert)

let Name = prompt("Enter Your Name: ")

if(Name){
    let cnfrm = confirm("Do you want greet?")
    if(cnfrm){
        alert("Hello " + Name + " Welcome!")
    }else{
        alert("okay, no greeting!")
    }
}else{
    alert("Please enter your name!")
}