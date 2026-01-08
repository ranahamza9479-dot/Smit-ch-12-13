// Question No 1

var ch = prompt("Enter a character:");
var ascii = ch.charCodeAt(0);

if (ascii >= 48 && ascii <= 57) {
    alert("It is a Number");
} 
else if (ascii >= 65 && ascii <= 90) {
    alert("It is an Uppercase Letter");
} 
else if (ascii >= 97 && ascii <= 122) {
    alert("It is a Lowercase Letter");
} 
else {
    alert("Invalid input");
}

// Question No 2

var num1 = parseInt(prompt("Enter first integer:"));
var num2 = parseInt(prompt("Enter second integer:"));

if (num1 > num2) {
    alert(num1 + " is larger");
} 
else if (num2 > num1) {
    alert(num2 + " is larger");
} 
else {
    alert("Both integers are equal");
}

// Question No 3

var num = parseInt(prompt("Enter a number:"));

if (num > 0) {
    alert("Number is Positive");
} 
else if (num < 0) {
    alert("Number is Negative");
} 
else {
    alert("Number is Zero");
}

// Question No 4

var ch = prompt("Enter a single character:");
ch = ch.toLowerCase();

if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
    alert(true);
} else {
    alert(false);
}

// Question No 5

// a. Store correct password
var correctPassword = "abc123";

// b. Ask user to enter password
var userPassword = prompt("Enter your password");

// c. Validate passwords
if (!userPassword) {
    alert("Please enter your password");
} 
else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
} 
else {
    alert("Incorrect password");
}

// Question No 6

var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

alert(greeting);

// Question No 7

var time = parseInt(prompt("Enter time in 24-hour format (e.g. 1900):"));

if (time >= 0 && time < 1200) {
    alert("Good Morning");
} 
else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon");
} 
else if (time >= 1700 && time < 2100) {
    alert("Good Evening");
} 
else if (time >= 2100 && time <= 2359) {
    alert("Good Night");
} 
else {
    alert("Invalid time");
}



