let name = prompt("What is your name?");
let age = prompt("What is your age?");
let batchcode = prompt("What is your batch code?");
let fees = prompt("What are your fees?");

document.querySelector("h1").innerHTML = "Name: " + name;
document.querySelector("h2").innerHTML = "Age: " + age;
document.querySelector("h3").innerHTML = "Batch Code: " + batchcode;
document.querySelector("h4").innerHTML = "Fees: " + fees;