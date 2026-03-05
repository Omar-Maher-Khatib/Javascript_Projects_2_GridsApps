// A1-A8: if / else / else if

console.log("--- A1: Age Status ---");
// Challenge 1
let age = 15;
let status;

if (age < 13) {
  status = "child";
} else if (age >= 13 && age <= 17) {
  status = "teen";
} else {
  status = "adult";
}
console.log(`Age ${age}: ${status}`);

console.log("\n--- A2: Predict Output ---");
// Challenge 2
let x = 0;
if (x) {
  console.log("truthy");
} else {
  console.log("falsy");
}
// Output: "falsy" (because 0 is falsy in JavaScript)

console.log("\n--- A3: Positive/Negative/Zero ---");
// Challenge 3
let num = -5;
if (num > 0) {
  console.log("positive");
} else if (num < 0) {
  console.log("negative");
} else {
  console.log("zero");
}

console.log("\n--- A4: == vs === Comparison ---");
// Challenge 4
let a = "10";
let b = 10;

if (a == b) {
  console.log("a == b is true (type coercion occurs)");
} else {
  console.log("a == b is false");
}

if (a === b) {
  console.log("a === b is true");
} else {
  console.log("a === b is false (different types: string vs number)");
}

console.log("\n--- A5: Grade System ---");
// Challenge 5
let score = 85;

if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
} else if (score >= 70) {
  console.log("C");
} else if (score >= 60) {
  console.log("D");
} else {
  console.log("F");
}

console.log("\n--- A6: Fix Temperature Logic ---");
// Challenge 6
let temp = 30;
if (temp > 30) {
  console.log("hot");
} else if (temp >= 20) {
  console.log("warm");
} else {
  console.log("cold");
}

console.log("\n--- A7: Even or Odd ---");
// Challenge 7
let n = 7;
if (n % 2 === 0) {
  console.log("even");
} else {
  console.log("odd");
}

console.log("\n--- A8: User Permission Check ---");
// Challenge 8
const user = { role: "editor", active: true };

if ((user.role === "admin" || user.role === "editor") && user.active === true) {
  console.log("can-edit");
}

// A9-A16: Loops (for, while, do...while)

console.log("\n--- A9: Sum 1 to 100 ---");
// Challenge 9
let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum += i;
}
console.log(`Sum of 1 to 100: ${sum}`);

console.log("\n--- A10: Countdown with While ---");
// Challenge 10
let countdown = 5;
while (countdown >= 1) {
  console.log(countdown);
  countdown--;
}

console.log("\n--- A11: Do-While Loop ---");
// Challenge 11
let count = 0;
do {
  count++;
  console.log(`Count: ${count} (do-while runs at least once)`);
} while (count < 3);

console.log("\n--- A12: First 10 Multiples of 3 ---");
// Challenge 12
for (let i = 1; i <= 10; i++) {
  console.log(3 * i);
}

console.log("\n--- A13: Fix Infinite Loop ---");
// Challenge 13
let i = 0;
while (i < 3) {
  console.log(i);
  i++;
}

console.log("\n--- A14: Factorial ---");
// Challenge 14
let factorialNum = 5;
let factorial = 1;
for (let j = 1; j <= factorialNum; j++) {
  factorial *= j;
}
console.log(`Factorial of ${factorialNum}: ${factorial}`);

console.log("\n--- A15: Build String with Loop ---");
// Challenge 15
let hashString = "";
for (let k = 0; k < 5; k++) {
  hashString += "#";
}
console.log(hashString);

console.log("\n--- A16: Count Divisible by 2 and 5 ---");
// Challenge 16
let divisibleCount = 0;
for (let m = 1; m <= 50; m++) {
  if (m % 2 === 0 && m % 5 === 0) {
    divisibleCount++;
  }
}
console.log(`Numbers divisible by both 2 and 5: ${divisibleCount}`);

// A17-A20: switch

console.log("\n--- A17: Weekday or Weekend ---");
// Challenge 17
let day = "Sat";
switch (day) {
  case "Mon":
  case "Tue":
  case "Wed":
  case "Thu":
  case "Fri":
    console.log("weekday");
    break;
  case "Sat":
  case "Sun":
    console.log("weekend");
    break;
  default:
    console.log("invalid day");
}

console.log("\n--- A18: Month to Season ---");
// Challenge 18
let month = 7;
let season;

switch (month) {
  case 12:
  case 1:
  case 2:
    season = "Winter";
    break;
  case 3:
  case 4:
  case 5:
    season = "Spring";
    break;
  case 6:
  case 7:
  case 8:
    season = "Summer";
    break;
  case 9:
  case 10:
  case 11:
    season = "Autumn";
    break;
  default:
    season = "Invalid month";
}
console.log(`Month ${month}: ${season}`);

console.log("\n--- A19: Predict Switch Output ---");
// Challenge 19
const color = "green";
switch (color) {
  case "red":
    console.log("stop");
    break;
  case "yellow":
    console.log("slow");
    break;
  default:
    console.log("go");
}
// Output: "go" 

console.log("\n--- A20: Command Switch ---");
// Challenge 20
function start() {
  console.log("Starting...");
}

function stop() {
  console.log("Stopping...");
}

function pause() {
  console.log("Pausing...");
}

let command = "start";
switch (command) {
  case "start":
    start();
    break;
  case "stop":
    stop();
    break;
  case "pause":
    pause();
    break;
  default:
    console.log("unknown");
}

console.log("\n===== SECTION B: FUNCTIONS (10 Challenges) =====\n");

// B1-B5: Declarations, Expressions, Anonymous

console.log("--- B21: Function Declaration ---");
// Challenge 21
function add(a, b) {
  return a + b;
}
console.log(`add(5, 3) = ${add(5, 3)}`);

console.log("\n--- B22: Function Expression ---");
// Challenge 22
const greet = function (name) {
  return `Hello, ${name}`;
};
console.log(greet("Nader"));

console.log("\n--- B23: Anonymous Function ---");
// Challenge 23
setTimeout(function () {
  console.log("done");
}, 500);
console.log("(setTimeout will log 'done' after 500ms)");

console.log("\n--- B24: Hoisting Comparison ---");
// Challenge 24
console.log(declared()); // Returns "A"
// console.log(expressed());  // Would throw error

function declared() {
  return "A";
}

const expressed = function () {
  return "B";
};

console.log(expressed()); // Now works, returns "B"
console.log(
  "Explanation: Function declarations are hoisted, but const/let are not.",
);

console.log("\n--- B25: isEven Function ---");
// Challenge 25
function isEven(n) {
  return n % 2 === 0;
}

if (isEven(4)) {
  console.log("even");
} else {
  console.log("odd");
}

// B6-B10: Default Parameters & More

console.log("\n--- B26: Default Parameter - Power ---");
// Challenge 26
function pow(base, exp = 2) {
  return Math.pow(base, exp);
}
console.log(`pow(5) = ${pow(5)}`); // 5^2 = 25
console.log(`pow(2, 3) = ${pow(2, 3)}`); // 2^3 = 8

console.log("\n--- B27: Format Name ---");
// Challenge 27
function formatName(first, last = "") {
  return (first + " " + last).trim();
}
console.log(`formatName("John", "Doe"): "${formatName("John", "Doe")}"`);
console.log(`formatName("Jane"): "${formatName("Jane")}"`);

console.log("\n--- B28: Safe Divide ---");
// Challenge 28
function safeDivide(a, b = 1) {
  if (b === 0) {
    return "∞";
  }
  return a / b;
}
console.log(`safeDivide(10, 2) = ${safeDivide(10, 2)}`);
console.log(`safeDivide(10, 0) = ${safeDivide(10, 0)}`);
console.log(`safeDivide(10) = ${safeDivide(10)}`);

console.log("\n--- B29: Apply Discount ---");
// Challenge 29
function applyDiscount(price, percent = 10) {
  return price - (price * percent) / 100;
}
console.log(`applyDiscount(100) = ${applyDiscount(100)}`); // 90
console.log(`applyDiscount(100, 20) = ${applyDiscount(100, 20)}`); // 80

console.log("\n--- B30: Repeat Text ---");
// Challenge 30
function repeatText(text, times = 1) {
  let result = "";
  for (let i = 0; i < times; i++) {
    result += text;
  }
  return result;
}
console.log(`repeatText("Hi", 3) = "${repeatText("Hi", 3)}"`);
console.log(`repeatText("Go") = "${repeatText("Go")}"`);

console.log("\n===== SECTION C: OBJECTS & ARRAYS (10 Challenges) =====\n");

// C1-C5: Object Literals & Basic Ops

console.log("--- C31: Create Object ---");
// Challenge 31
const book = {
  title: "JavaScript Guide",
  author: "MDN Contributors",
  year: 2024,
};
console.log(`Book title: ${book.title}`);

console.log("\n--- C32: Add and Delete Properties ---");
// Challenge 32
console.log("Before:", book);
book.pages = 350;
console.log("After adding pages:", book);
delete book.year;
console.log("After deleting year:", book);

console.log("\n--- C33: Full Name from Object ---");
// Challenge 33
function fullName(user) {
  return `${user.first} ${user.last}`;
}

const userObj = { first: "Nader", last: "Hantash" };
console.log(`Full name: ${fullName(userObj)}`);

console.log("\n--- C34: Update Object Property ---");
// Challenge 34
const person = { name: "Lina", age: 25 };
console.log("Before:", person);
person.age = 26;
console.log("After:", person);

console.log("\n--- C35: Toggle Theme ---");
// Challenge 35
const settings = { theme: "light", lang: "en" };
console.log("Before:", settings);

if (settings.theme === "light") {
  settings.theme = "dark";
}
console.log("After:", settings);

// C6-C10: Arrays - Methods, Sorting, Add/Remove

console.log("\n--- C36: Array Add/Remove ---");
// Challenge 36
let nums = [5, 2, 9, 1];
console.log("Original:", nums);

nums.push(10); // Add to end
console.log("After push(10):", nums);

nums.shift(); // Remove from start
console.log("After shift():", nums);
console.log("Length:", nums.length);

console.log("\n--- C37: Sort Letters ---");
// Challenge 37
let letters = ["b", "a", "c"];
console.log("Before:", letters);
letters.sort();
console.log("After sort():", letters);

console.log("\n--- C38: Sort Numbers ---");
// Challenge 38
let scores = [40, 100, 1, 5, 25, 10];
console.log("Before:", scores);

scores.sort(function (a, b) {
  return a - b; // Ascending order
});
console.log("After numeric sort:", scores);

console.log("\n--- C39: Splice Insert ---");
// Challenge 39
let colors = ["red", "green"];
console.log("Before:", colors);

colors.splice(1, 0, "blue"); // At index 1, delete 0, insert "blue"
console.log("After splice:", colors);

console.log("\n--- C40: Splice Remove ---");
// Challenge 40
let cities = ["Cairo", "Dubai", "Amman", "Doha", "Riyadh"];
console.log("Before:", cities);

cities.splice(1, 2); // At index 1, remove 2 items
console.log("After splice:", cities);

