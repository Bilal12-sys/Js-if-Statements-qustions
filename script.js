function checkChar() {
  let ch = prompt("Enter a character:");
  let result = "";

  if (!isNaN(ch)) {
    result = "It is a NUMBER";
  }
  else if (ch >= 'A' && ch <= 'Z') {
    result = "It is an UPPERCASE letter";
  }
  else if (ch >= 'a' && ch <= 'z') {
    result = "It is a LOWERCASE letter";
  }
  else {
    result = "Other character";
  }

  document.getElementById("result1").innerText = result;
}



// 2. Larger of Two Numbers
function largerNumber() {
  let a = +prompt("Enter first number:");
  let b = +prompt("Enter second number:");
  let result = "";

  if (a > b) {
    result = a + " is larger";
  }
  else if (b > a) {
    result = b + " is larger";
  }
  else {
    result = "Both numbers are EQUAL";
  }

  document.getElementById("result2").innerText = result;
}



// 3. Positive / Negative / Zero
function checkNumber() {
  let num = +prompt("Enter a number:");
  let result = "";

  if (num > 0) {
    result = "Positive number";
  }
  else if (num < 0) {
    result = "Negative number";
  }
  else {
    result = "Zero";
  }

  document.getElementById("result3").innerText = result;
}



// 4. Check Vowel
function checkVowel() {
  let char = prompt("Enter a letter:");
  let result = "";

  if (!char) {
    result = "No input given!";
  } 
  else {
    char = char.toLowerCase();

    if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
      result = "True (It is a vowel)";
    }
    else {
      result = "False (Not a vowel)";
    }
  }

  document.getElementById("result4").innerText = result;
}



// 5. Password Check
function checkPassword() {
  let correctPassword = "12345";
  let userPassword = prompt("Enter your password:");
  let result = "";

  if (userPassword === "" || userPassword === null) {
    result = "Please enter your password";
  }
  else if (userPassword === correctPassword) {
    result = "Correct! The password matches";
  }
  else {
    result = "Incorrect password";
  }

  document.getElementById("result5").innerText = result;
}



// 6. Fix If/Else Error
function fixGreeting() {
  let hour = 13;
  let greeting = "";

  if (hour < 18) {
    greeting = "Good day";
  } else {
    greeting = "Good evening";
  }

  document.getElementById("result6").innerText = greeting;
}



// 7. Time Checker
function checkTime() {
  let time = +prompt("Enter time in 24-hour format (e.g. 1900):");
  let output = "";

  if (time >= 0 && time < 1200) {
    output = "Good Morning!";
  } 
  else if (time >= 1200 && time < 1700) {
    output = "Good Afternoon!";
  } 
  else if (time >= 1700 && time < 2100) {
    output = "Good Evening!";
  } 
  else if (time >= 2100 && time <= 2359) {
    output = "Good Night!";
  } 
  else {
    output = "Invalid time!";
  }

  document.getElementById("result7").innerText = output;
}



// -------------------------------
// NEW FUNCTIONS FROM YOUR MESSAGE
// -------------------------------


// A — City Check
function A() {
  var a = prompt("Enter your city name:");
  if (a === "karachi") {
      alert("Welcome to the city of lights");
  }
}


// B — Gender Greeting
function B() {
  var b = prompt("What is your Gender?");
  if (b === "male") {
      alert("Good Morning Sir");
  } else if (b === "female") {
      alert("Good Morning Ma'am");
  }
}


// C — Traffic Signal
function C() {
  var c = prompt("Enter the color of road traffic signal:");
  if (c === "red") {
      alert("Must Stop");
  } else if (c === "yellow") {
      alert("Ready to move");
  } else if (c === "green") {
      alert("Move now");
  }
}


// D — Fuel Warning
function D() { 
  var d = +prompt("How much fuel is remaining in your car?");
  if (d < 0.25) {
      alert("Please refill the fuel in your car");
  } else {
      alert("You have enough fuel");
  } 
}


// E — Grade Calculator
function E() {
  var subj1 = +prompt("Enter marks obtained in Subject 1:");
  var subj2 = +prompt("Enter marks obtained in Subject 2:");
  var subj3 = +prompt("Enter marks obtained in Subject 3:");
  var totalMarks = +prompt("Enter total marks for each subject:");

  var obtainedMarks = subj1 + subj2 + subj3;
  var percentage = (obtainedMarks / (totalMarks * 3)) * 100;

  var grade;
  if (percentage >= 80) {
      grade = 'A';
  } else if (percentage >= 60) {
      grade = 'B';
  } else if (percentage >= 40) {
      grade = 'C';
  } else {
      grade = 'F';
  }

  alert("Percentage: " + percentage.toFixed(2) + "%\nGrade: " + grade);
}



// 7 — Guess Game
function guessGame() {
  var secret = 7;
  var guess = +prompt("Guess a number (1-10):");

  if (guess === secret) {
      alert("Bingo! Correct answer");
  } else if (guess + 1 === secret) {
      alert("Close enough to the correct answer");
  } else {
      alert("Try again!");
  }
}



// 8 — Divisible by 3
function checkDivisible() {
  var num = +prompt("Enter a number:");

  if (num % 3 === 0) {
      alert("The number is divisible by 3");
  } else {
      alert("The number is NOT divisible by 3");
  }
}



// 9 — Even or Odd
function checkEvenOdd() {
  var num = +prompt("Enter a number:");

  if (num % 2 === 0) {
      alert("The number is EVEN");
  } else {
      alert("The number is ODD");
  }
}



// 10 — Temperature Checker
function checkTemperature() {
  var T = +prompt("Enter temperature:");

  if (T > 40) {
      alert("It is too hot outside.");
  } else if (T > 30) {
      alert("The Weather today is Normal.");
  } else if (T > 20) {
      alert("Today's Weather is cool.");
  } else if (T > 10) {
      alert("OMG! Today’s weather is so Cool.");
  } else {
      alert("It's very cold.");
  }
}



// 11 — Simple Calculator
function calculator() {
  var num1 = +prompt("Enter first number:");
  var num2 = +prompt("Enter second number:");
  var op = prompt("Enter operation (+, -, *, /, %)");

  var result;

  if (op === "+") {
      result = num1 + num2;
  } else if (op === "-") {
      result = num1 - num2;
  } else if (op === "*") {
      result = num1 * num2;
  } else if (op === "/") {
      result = num1 / num2;
  } else if (op === "%") {
      result = num1 % num2;
  } else {
      alert("Invalid operation");
      return;
  }

  alert("Result: " + result);
}
